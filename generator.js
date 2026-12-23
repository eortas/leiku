// Generador procedural offline de casos Murdoku (4x4, 5x5, 6x6) con verificador de solución única y modo Hardcore
window.LeikuGenerator = (() => {
  function mulberry32(seed) {
    let a = seed >>> 0;
    return () => {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function shuffle(arr, rnd) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rnd() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // Construimos un particionado conexo en nRooms salas sobre una cuadrícula n x n
  function buildRooms(n, nRooms, rnd) {
    const grid = new Array(n * n).fill(-1);
    const seeds = shuffle(Array.from({ length: n * n }, (_, i) => i), rnd).slice(0, nRooms);
    const queues = seeds.map((s, idx) => {
      grid[s] = idx;
      return [s];
    });
    let remaining = n * n - nRooms;
    while (remaining > 0) {
      let progressed = false;
      for (let rIdx = 0; rIdx < nRooms && remaining > 0; rIdx++) {
        const q = queues[rIdx];
        if (!q.length) continue;
        const pick = Math.floor(rnd() * q.length);
        const cur = q[pick];
        const r = Math.floor(cur / n);
        const c = cur % n;
        const neigh = [];
        if (r > 0 && grid[cur - n] === -1) neigh.push(cur - n);
        if (r < n - 1 && grid[cur + n] === -1) neigh.push(cur + n);
        if (c > 0 && grid[cur - 1] === -1) neigh.push(cur - 1);
        if (c < n - 1 && grid[cur + 1] === -1) neigh.push(cur + 1);
        if (neigh.length > 0) {
          const nxt = neigh[Math.floor(rnd() * neigh.length)];
          grid[nxt] = rIdx;
          q.push(nxt);
          remaining--;
          progressed = true;
        } else {
          q.splice(pick, 1);
        }
      }
      if (!progressed) break;
    }
    for (let i = 0; i < grid.length; i++) if (grid[i] === -1) grid[i] = 0;
    return grid;
  }

  // Solucionador exacto por backtracking que cuenta hasta maxSol soluciones
  function countSolutions(n, allowedSets, maxSol = 2) {
    let count = 0;
    const usedRow = new Array(n).fill(false);
    const usedCol = new Array(n).fill(false);
    const order = Array.from({ length: n }, (_, i) => i).sort((a, b) => allowedSets[a].length - allowedSets[b].length);

    function dfs(depth) {
      if (count >= maxSol) return;
      if (depth === n) {
        count++;
        return;
      }
      const k = order[depth];
      const cells = allowedSets[k];
      for (let i = 0; i < cells.length; i++) {
        const cell = cells[i];
        const r = Math.floor(cell / n);
        const c = cell % n;
        if (usedRow[r] || usedCol[c]) continue;
        usedRow[r] = true;
        usedCol[c] = true;
        dfs(depth + 1);
        usedRow[r] = false;
        usedCol[c] = false;
        if (count >= maxSol) return;
      }
    }
    dfs(0);
    return count;
  }

  function formatClue(type, payload, data) {
    if (type === "room") {
      const rObj = data.rooms[payload.roomId];
      return {
        fr: `Était dans *${rObj.names.fr}*.`,
        es: `Estaba en *${rObj.names.es}*.`,
        en: `Was in *${rObj.names.en}*.`,
        eu: `*${rObj.names.eu}* gelan zegoen.`
      };
    }
    if (type === "row") {
      const num = payload.row + 1;
      return {
        fr: `Était dans la *ligne ${num}*.`,
        es: `Estaba en la *fila ${num}*.`,
        en: `Was in *row ${num}*.`,
        eu: `*${num}. errenkadan* zegoen.`
      };
    }
    if (type === "col") {
      const num = payload.col + 1;
      return {
        fr: `Était dans la *colonne ${num}*.`,
        es: `Estaba en la *columna ${num}*.`,
        en: `Was in *column ${num}*.`,
        eu: `*${num}. zutabean* zegoen.`
      };
    }
    if (type === "corner") {
      return {
        fr: "Était dans un *coin* du plan.",
        es: "Estaba en una *esquina* del mapa.",
        en: "Was in a *corner* of the map.",
        eu: "Maparen *izkina* batean zegoen."
      };
    }
    if (type === "lit") {
      return payload.lit
        ? {
            fr: "Était sur une case *éclairée*.",
            es: "Estaba en una casilla *iluminada*.",
            en: "Was on a *lit* square.",
            eu: "*Argiztatutako* lauki batean zegoen."
          }
        : {
            fr: "Était *dans le noir*.",
            es: "Estaba *a oscuras*.",
            en: "Was *in the dark*.",
            eu: "*Ilunpetan* zegoen."
          };
    }
    if (type === "obj") {
      const oObj = data.objects[payload.objIdx];
      return {
        fr: `Était sur : *${oObj.names.fr}*.`,
        es: `Estaba junto a: *${oObj.names.es}*.`,
        en: `Was at: *${oObj.names.en}*.`,
        eu: `Ondoan zegoen: *${oObj.names.eu}*.`
      };
    }
    if (type === "room_lit") {
      const rObj = data.rooms[payload.roomId];
      return payload.lit
        ? {
            fr: `Dans *${rObj.names.fr}* et *à la lumière*.`,
            es: `En *${rObj.names.es}* y *con luz*.`,
            en: `In *${rObj.names.en}* and *lit*.`,
            eu: `*${rObj.names.eu}* gelan eta *argiztatuta*.`
          }
        : {
            fr: `Dans *${rObj.names.fr}* et *dans le noir*.`,
            es: `En *${rObj.names.es}* y *a oscuras*.`,
            en: `In *${rObj.names.en}* and *in the dark*.`,
            eu: `*${rObj.names.eu}* gelan eta *ilunpetan*.`
          };
    }
    return { fr: "", es: "", en: "", eu: "" };
  }

  function generateCase(data, opts = {}) {
    const n = Math.max(4, Math.min(6, opts.n || 5));
    const seed = opts.seed || (Date.now() ^ Math.floor(Math.random() * 1e9));
    const hardcore = Boolean(opts.hardcore);
    const rnd = mulberry32(seed);
    const nRooms = n === 4 ? 3 : n === 5 ? 4 : 5;
    const objPool = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];

    for (let attempt = 0; attempt < 40; attempt++) {
      const roomsArr = buildRooms(n, nRooms, rnd);
      const solR = shuffle(Array.from({ length: n }, (_, i) => i), rnd);
      const solC = shuffle(Array.from({ length: n }, (_, i) => i), rnd);

      // Comprobamos que exista una sala con exactamente 2 personas (víctima + culpable)
      const byRoom = Array.from({ length: nRooms }, () => []);
      for (let k = 0; k < n; k++) {
        byRoom[roomsArr[solR[k] * n + solC[k]]].push(k);
      }
      const pairRoom = byRoom.findIndex((arr) => arr.length === 2);
      if (pairRoom === -1) continue;

      const victimIdx = byRoom[pairRoom][0];
      const culpritIdx = byRoom[pairRoom][1];

      // Generamos iluminación y muebles únicos/variados
      const litArr = Array.from({ length: n * n }, () => (rnd() < 0.5 ? "1" : "0"));
      const objsArr = new Array(n * n).fill(".");
      const pickedObjs = shuffle(objPool, rnd).slice(0, Math.min(n + 2, objPool.length));
      const objCells = shuffle(Array.from({ length: n * n }, (_, i) => i), rnd).slice(0, pickedObjs.length);
      objCells.forEach((cell, i) => {
        objsArr[cell] = String.fromCharCode(65 + pickedObjs[i]);
      });

      const roomIds = shuffle(Array.from({ length: 40 }, (_, i) => i), rnd).slice(0, nRooms);
      const suspectIds = shuffle(Array.from({ length: 45 }, (_, i) => i), rnd).slice(0, n);

      // Construimos candidatos de pista por sospechoso y seleccionamos los que garantizan solución única
      const chosenClues = [];
      const allowedSets = [];
      for (let k = 0; k < n; k++) {
        const r = solR[k];
        const c = solC[k];
        const idx = r * n + c;
        const rm = roomsArr[idx];
        const isLit = litArr[idx] === "1";
        const ch = objsArr[idx];
        const cands = [];

        // Pista de objeto (muy específica)
        if (ch !== ".") {
          const objIdx = ch.charCodeAt(0) - 65;
          const cells = [];
          for (let j = 0; j < n * n; j++) if (objsArr[j] === ch) cells.push(j);
          cands.push({ type: "obj", payload: { objIdx }, cells });
        }
        // Pista de esquina
        if ((r === 0 || r === n - 1) && (c === 0 || c === n - 1)) {
          cands.push({ type: "corner", payload: {}, cells: [0, n - 1, (n - 1) * n, n * n - 1] });
        }
        // Pista de sala + iluminación
        {
          const cells = [];
          for (let j = 0; j < n * n; j++) if (roomsArr[j] === rm && (litArr[j] === "1") === isLit) cells.push(j);
          cands.push({ type: "room_lit", payload: { roomId: roomIds[rm], lit: isLit }, cells });
        }
        // Pista de sala
        {
          const cells = [];
          for (let j = 0; j < n * n; j++) if (roomsArr[j] === rm) cells.push(j);
          cands.push({ type: "room", payload: { roomId: roomIds[rm] }, cells });
        }
        // Pista de fila o columna
        {
          const rCells = Array.from({ length: n }, (_, j) => r * n + j);
          const cCells = Array.from({ length: n }, (_, j) => j * n + c);
          cands.push({ type: "row", payload: { row: r }, cells: rCells });
          cands.push({ type: "col", payload: { col: c }, cells: cCells });
        }

        // Elegimos una pista aleatoria que acote razonablemente (2..n+2 casillas preferiblemente)
        const good = cands.filter((x) => x.cells.length >= 1 && x.cells.length <= n + 2);
        const pick = good.length ? good[Math.floor(rnd() * good.length)] : cands[0];
        chosenClues.push(pick);
        allowedSets.push(pick.cells);
      }

      // Refinamos pistas si hay más de 1 solución hasta conseguir solución única (countSolutions === 1)
      let sols = countSolutions(n, allowedSets, 2);
      if (sols > 1) {
        for (let k = 0; k < n && sols > 1; k++) {
          const r = solR[k];
          const c = solC[k];
          const idx = r * n + c;
          const rm = roomsArr[idx];
          const isLit = litArr[idx] === "1";
          const tight = [];
          for (let j = 0; j < n * n; j++) if (roomsArr[j] === rm && (litArr[j] === "1") === isLit) tight.push(j);
          if (tight.length < allowedSets[k].length) {
            chosenClues[k] = { type: "room_lit", payload: { roomId: roomIds[rm], lit: isLit }, cells: tight };
            allowedSets[k] = tight;
            sols = countSolutions(n, allowedSets, 2);
          }
          if (sols > 1) {
            const rowCells = Array.from({ length: n }, (_, j) => r * n + j);
            chosenClues[k] = { type: "row", payload: { row: r }, cells: rowCells };
            allowedSets[k] = rowCells;
            sols = countSolutions(n, allowedSets, 2);
          }
        }
      }

      if (sols !== 1) continue;

      // Modo Hardcore: elegimos 1 sospechoso (no víctima) cuya pista se falsea deliberadamente
      let liarIdx = -1;
      if (hardcore) {
        const candidates = Array.from({ length: n }, (_, i) => i).filter((i) => i !== victimIdx);
        liarIdx = candidates[Math.floor(rnd() * candidates.length)];
        const fakeRoom = (roomsArr[solR[liarIdx] * n + solC[liarIdx]] + 1) % nRooms;
        chosenClues[liarIdx] = { type: "room", payload: { roomId: roomIds[fakeRoom] }, cells: [] };
      }

      const clues = { fr: [], es: [], en: [], eu: [] };
      chosenClues.forEach((cl) => {
        const txt = formatClue(cl.type, cl.payload, data);
        clues.fr.push(txt.fr);
        clues.es.push(txt.es);
        clues.en.push(txt.en);
        clues.eu.push(txt.eu);
      });

      return {
        id: -Math.abs(seed % 100000),
        chapter: Math.floor(rnd() * 7),
        n,
        nRooms,
        rooms: roomsArr.join(""),
        objs: objsArr.join(""),
        lit: litArr.join(""),
        win: "0".repeat(n * n),
        roomIds,
        suspects: suspectIds,
        victimIdx,
        culpritIdx,
        liarIdx,
        hardcore,
        solR,
        solC,
        clues
      };
    }

    // Fallback seguro a un caso real si todos los intentos colisionan
    return data.cases[Math.abs(seed) % data.cases.length];
  }

  return { generateCase };
})();
