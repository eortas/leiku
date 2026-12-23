(() => {
  "use strict";

  const UI = {
    fr: {
      chooseLang: "Choisis ta langue",
      subtitle: "Enquêtes de logique dans le Quartier Néon",
      continue: "Continuer",
      campaign: "Campagne (151 affaires)",
      daily: "Défi du jour",
      endless: "Mode infini",
      howto: "Comment jouer",
      settings: "Paramètres",
      howtoSteps: [
        {
          title: "1. L'objectif",
          body: "Chaque *ligne* et chaque *colonne* contient exactement une personne. La *victime* (bordure rouge) était dans la même pièce qu'une seule autre personne : *le coupable*."
        },
        {
          title: "2. Utilise les indices",
          body: "Combine les pièces, les meubles, la lumière (cases claires ou sombres) et les positions. Touche un indice pour le *barrer* une fois utilisé."
        },
        {
          title: "3. Commandes tactiles",
          body: "*Placer* : choisis un suspect puis touche sa case. *X* : marque les cases impossibles. *Note* : ajoute des candidats possibles sur une case."
        },
        {
          title: "4. Niveaux de difficulté",
          body: "*Recrue* signale immédiatement les erreurs, *Détective* te laisse réfléchir librement et *Inspecteur* ajoute 3 vies sans aide."
        }
      ],
      solvedCount: (a, b) => `${a}/${b} résolues`,
      chaptersTitle: "Choisir une affaire",
      chapters: [
        "1. Quartier Néon", "2. Le Manoir", "3. Express de Nuit", "4. Le Musée",
        "5. Jardin d'Hiver", "6. Paquebot Aurora", "7. Base Lunaire", "8. Spéciales", "9. Campagne +"
      ],
      caseLabel: (n) => `Affaire ${n}`,
      dailyLabel: "Défi du jour",
      endlessLabel: "Mode infini",
      suspects: "Suspects",
      victimTag: "Victime",
      victimRule: "Le coupable était seul avec la victime",
      clues: "Indices",
      tapCross: "Touche pour barrer",
      place: "Placer",
      markX: "X",
      note: "Note",
      undo: "Annuler",
      hint: "Indice",
      check: "Vérifier",
      culpritBadge: "COUPABLE",
      nextCase: "Affaire suivante",
      backMenu: "Menu",
      settingsTitle: "Paramètres",
      language: "Langue",
      difficulty: "Difficulté",
      diffs: ["Recrue", "Détective", "Inspecteur"],
      resetProgress: "Effacer toute la progression",
      resetConfirm: "Effacer toute la progression ?",
      close: "Fermer",
      wrongTile: "Erreur ! Ce n'est pas sa place.",
      noHintsInspector: "Pas d'aide en mode Inspecteur.",
      notComplete: "Place d'abord tous les suspects.",
      hasErrors: "Il y a des erreurs sur le plan.",
      outOfLives: "Plus de vies ! On recommence.",
      hintShown: (name) => `Indice : regarde la case dorée pour ${name}.`,
      solvedIn: (t) => `Résolue en ${t}`
    },
    es: {
      chooseLang: "Elige el idioma",
      subtitle: "Misterios de lógica en el Distrito Neón",
      continue: "Continuar",
      campaign: "Campaña (151 casos)",
      daily: "Desafío diario",
      endless: "Modo infinito",
      howto: "Cómo jugar",
      settings: "Ajustes",
      howtoSteps: [
        {
          title: "1. El objetivo",
          body: "En cada *fila* y en cada *columna* hay exactamente una persona. La *víctima* (borde rojo) estaba a solas en una sala con una única persona: *el culpable*."
        },
        {
          title: "2. Combina las pistas",
          body: "Usa las salas, los muebles, la iluminación (casillas claras u oscuras) y las posiciones relativas. Toca cualquier pista para *tacharla* cuando ya la hayas deducido."
        },
        {
          title: "3. Controles táctiles",
          body: "*Colocar*: elige un sospechoso y toca su casilla. *X*: marca casillas descartadas. *Nota*: apunta varios candidatos posibles en una misma casilla."
        },
        {
          title: "4. Dificultades",
          body: "*Recluta* avisa los errores al instante, *Detective* te deja colocar libremente hasta comprobar e *Inspector* da 3 vidas y sin pistas extra."
        }
      ],
      solvedCount: (a, b) => `${a}/${b} resueltos`,
      chaptersTitle: "Elegir caso",
      chapters: [
        "1. Distrito Neón", "2. La Mansión", "3. Expreso Nocturno", "4. El Museo",
        "5. Jardín de Invierno", "6. Crucero Aurora", "7. Base Lunar", "8. Especiales", "9. Campaña +"
      ],
      caseLabel: (n) => `Caso ${n}`,
      dailyLabel: "Desafío diario",
      endlessLabel: "Modo infinito",
      suspects: "Sospechosos",
      victimTag: "Víctima",
      victimRule: "El culpable estaba a solas con la víctima",
      clues: "Pistas",
      tapCross: "Toca para tachar",
      place: "Colocar",
      markX: "X",
      note: "Nota",
      undo: "Deshacer",
      hint: "Pista",
      check: "Comprobar",
      culpritBadge: "CULPABLE",
      nextCase: "Siguiente caso",
      backMenu: "Menú",
      settingsTitle: "Ajustes",
      language: "Idioma",
      difficulty: "Dificultad",
      diffs: ["Recluta", "Detective", "Inspector"],
      resetProgress: "Borrar todo el progreso",
      resetConfirm: "¿Borrar todo el progreso?",
      close: "Cerrar",
      wrongTile: "¡Error! Ese no es su sitio.",
      noHintsInspector: "En modo Inspector no hay pistas extra.",
      notComplete: "Coloca primero a todos los sospechosos.",
      hasErrors: "Hay errores en el tablero.",
      outOfLives: "¡Sin vidas! Empezamos de nuevo.",
      hintShown: (name) => `Pista: mira la casilla dorada para ${name}.`,
      solvedIn: (t) => `Resuelto en ${t}`
    },
    en: {
      chooseLang: "Choose your language",
      subtitle: "Logic mysteries in the Neon District",
      continue: "Continue",
      campaign: "Campaign (151 cases)",
      daily: "Daily Challenge",
      endless: "Endless Mode",
      howto: "How to play",
      settings: "Settings",
      howtoSteps: [
        {
          title: "1. The Goal",
          body: "Every *row* and every *column* holds exactly one person. The *victim* (red border) was alone in a room with one other person: *the killer*."
        },
        {
          title: "2. Combine the Clues",
          body: "Use rooms, furniture, lighting (lit vs dark tiles), and relative positions. Tap any clue to *cross it out* once solved."
        },
        {
          title: "3. Touch Controls",
          body: "*Place*: pick a suspect and tap a tile. *X*: mark eliminated squares. *Note*: jot down candidate suspects inside a tile."
        },
        {
          title: "4. Difficulty Modes",
          body: "*Rookie* flags mistakes right away, *Detective* lets you check freely, and *Inspector* gives 3 lives with no hints."
        }
      ],
      solvedCount: (a, b) => `${a}/${b} solved`,
      chaptersTitle: "Pick a Case",
      chapters: [
        "1. Neon District", "2. The Mansion", "3. Night Express", "4. City Museum",
        "5. Winter Garden", "6. Aurora Liner", "7. Moon Base", "8. Specials", "9. Campaign +"
      ],
      caseLabel: (n) => `Case ${n}`,
      dailyLabel: "Daily Challenge",
      endlessLabel: "Endless Mode",
      suspects: "Suspects",
      victimTag: "Victim",
      victimRule: "The killer was alone with the victim",
      clues: "Clues",
      tapCross: "Tap to cross out",
      place: "Place",
      markX: "X",
      note: "Note",
      undo: "Undo",
      hint: "Hint",
      check: "Check",
      culpritBadge: "CULPRIT",
      nextCase: "Next Case",
      backMenu: "Menu",
      settingsTitle: "Settings",
      language: "Language",
      difficulty: "Difficulty",
      diffs: ["Rookie", "Detective", "Inspector"],
      resetProgress: "Erase all progress",
      resetConfirm: "Erase all progress?",
      close: "Close",
      wrongTile: "Wrong! That spot belongs to someone else.",
      noHintsInspector: "No hints in Inspector mode.",
      notComplete: "Place all suspects first.",
      hasErrors: "There are mistakes on the board.",
      outOfLives: "Out of lives! Restarting case.",
      hintShown: (name) => `Hint: check the golden tile for ${name}.`,
      solvedIn: (t) => `Solved in ${t}`
    },
    eu: {
      chooseLang: "Aukeratu hizkuntza",
      subtitle: "Logika misterioak Neon Barrutian",
      continue: "Jarraitu",
      campaign: "Kanpaina (151 kasu)",
      daily: "Eguneko erronka",
      endless: "Modu infinitua",
      howto: "Nola jokatu",
      settings: "Ezarpenak",
      howtoSteps: [
        {
          title: "1. Helburua",
          body: "*Errenkada* eta *zutabe* bakoitzean pertsona bakarra dago. *Biktima* (ertz gorria) beste pertsona bakarrarekin zegoen gela berean: *erruduna*."
        },
        {
          title: "2. Konbinatu aztarnak",
          body: "Erabili gelak, altzariak, argiztapena (lauki argiak edo ilunak) eta posizioak. Ukitu edozein aztarna *marratzeko* behin erabilita."
        },
        {
          title: "3. Ukipen-kontrolak",
          body: "*Kokatu*: aukeratu susmagarria eta ukitu laukia. *X*: baztertutako laukiak markatu. *Oharra*: hautagai posibleak idatzi lauki batean."
        },
        {
          title: "4. Zailtasun mailak",
          body: "*Errekluta* moduak berehala abisatzen du akatsez, *Detektibea* librea da egiaztatu arte, eta *Inspektorea* 3 bizitzarekin eta laguntzarik gabe da."
        }
      ],
      solvedCount: (a, b) => `${a}/${b} ebatzita`,
      chaptersTitle: "Aukeratu kasua",
      chapters: [
        "1. Neon Barrutia", "2. Jauregia", "3. Gaueko Espresoa", "4. Museoa",
        "5. Neguko Lorategia", "6. Aurora Itsasontzia", "7. Ilargi Basea", "8. Bereziak", "9. Kanpaina +"
      ],
      caseLabel: (n) => `${n}. kasua`,
      dailyLabel: "Eguneko erronka",
      endlessLabel: "Modu infinitua",
      suspects: "Susmagarriak",
      victimTag: "Biktima",
      victimRule: "Erruduna biktimarekin bakarrik zegoen",
      clues: "Aztarnak",
      tapCross: "Ukitu marratzeko",
      place: "Kokatu",
      markX: "X",
      note: "Oharra",
      undo: "Desegin",
      hint: "Laguntza",
      check: "Egiaztatu",
      culpritBadge: "ERRUDUNA",
      nextCase: "Hurrengo kasua",
      backMenu: "Menua",
      settingsTitle: "Ezarpenak",
      language: "Hizkuntza",
      difficulty: "Zailtasuna",
      diffs: ["Errekluta", "Detektibea", "Inspektorea"],
      resetProgress: "Ezabatu aurrerapen guztia",
      resetConfirm: "Aurrerapen guztia ezabatu?",
      close: "Itxi",
      wrongTile: "Akatsa! Hori ez da bere lekua.",
      noHintsInspector: "Inspektore moduan ez dago laguntzarik.",
      notComplete: "Kokatu susmagarri guztiak lehenengo.",
      hasErrors: "Akatsak daude taulan.",
      outOfLives: "Bizitzarik gabe! Berriro hasiko da.",
      hintShown: (name) => `Laguntza: begiratu urrezko laukia (${name}).`,
      solvedIn: (t) => `${t}-tan ebatzita`
    }
  };

  // Mapeamos los códigos de muebles a sus sprites o_*.png exportados
  const OBJ_SPRITES = {
    A: "o_terminal.png", B: "o_servidor.png", C: "o_planta.png", D: "o_vending.png",
    E: "o_mesa.png", F: "o_caixas.png", G: "o_sofa.png", H: "o_capsula.png",
    I: "o_tapete.png", J: "o_banco.png", K: "o_tv.png", L: "o_candeeiro.png",
    M: "o_lareira.png", N: "o_piano.png", O: "o_estante.png", P: "o_globo.png",
    Q: "o_armadura.png", R: "o_bilhar.png", S: "o_poltrona.png", T: "o_malas.png",
    U: "o_carrinho.png", V: "o_lavatorio.png", W: "o_mesagrande.png", X: "o_vitrina.png",
    Y: "o_busto.png", Z: "o_cordao.png",
    a: "o_cama.png", b: "o_sofagrande.png", c: "o_sebe.png", d: "o_poco.png",
    e: "o_lampiao.png", f: "o_relogio.png", g: "o_cama.png", h: "o_sofagrande.png",
    i: "o_leme.png", j: "o_boia.png", k: "o_roleta.png", l: "o_telescopio.png",
    m: "o_tanque.png", n: "o_arvore.png", o: "o_prendas.png", p: "o_boneco.png",
    q: "o_treno.png", r: "o_bola.png", s: "o_dj.png", t: "o_tacas.png",
    u: "o_pufe.png", v: "o_confeti.png"
  };

  const ROOM_COLORS = [
    "#182648", "#231d44", "#15303c", "#2d2238",
    "#192f2b", "#2f2720", "#1f2547", "#2b1d30"
  ];

  const STORAGE_KEY = "leiku_pwa_save_v1";
  let DATA = null;

  let save = {
    lang: "fr",
    langChosen: false,
    diff: 1,
    solved: {},
    lastCaseId: 0
  };

  // Estado de la partida activa
  let currentCase = null;
  let currentMode = "campaign";
  let selectedChapter = 0;
  let selectedSuspect = 0;
  let tool = "place"; // place | x | note
  let gridState = []; // por celda: { suspect: idx|null, x: bool, notes: Set }
  let crossedClues = new Set();
  let history = [];
  let lives = 3;
  let startTime = 0;
  let timerId = null;

  const $ = (id) => document.getElementById(id);

  function loadSave() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        save = { ...save, ...parsed };
      }
    } catch (_) {}
    if (!UI[save.lang]) save.lang = "fr";
  }

  function persistSave() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(save));
    } catch (_) {}
  }

  function t() {
    return UI[save.lang] || UI.fr;
  }

  function showScreen(id) {
    document.querySelectorAll(".screen").forEach((s) => s.classList.remove("active"));
    $(id).classList.add("active");
    if (id !== "screen-game" && timerId) {
      clearInterval(timerId);
      timerId = null;
    }
  }

  function toast(msg) {
    const el = $("toast");
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(el._tid);
    el._tid = setTimeout(() => el.classList.add("hidden"), 2400);
  }

  function formatClueHtml(text) {
    const safe = text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    return safe.replace(/\*([^*]+)\*/g, "<strong>$1</strong>");
  }

  function formatTime(ms) {
    const totalSec = Math.max(0, Math.floor(ms / 1000));
    const m = String(Math.floor(totalSec / 60)).padStart(2, "0");
    const s = String(totalSec % 60).padStart(2, "0");
    return `${m}:${s}`;
  }

  function applyTranslations() {
    const L = t();
    document.documentElement.lang = save.lang;
    $("lang-picker-title").textContent = L.chooseLang;
    $("menu-subtitle").textContent = L.subtitle;
    $("btn-continue").textContent = `${L.continue} · ${L.caseLabel((save.lastCaseId || 0) + 1)}`;
    $("btn-campaign").textContent = L.campaign;
    $("btn-daily").textContent = L.daily;
    $("btn-endless").textContent = L.endless;
    $("btn-howto").textContent = L.howto;
    $("btn-settings").textContent = L.settings;
    $("howto-title").textContent = L.howto;
    $("btn-close-howto").textContent = L.close;
    const howtoBody = $("howto-body");
    howtoBody.innerHTML = "";
    L.howtoSteps.forEach((step) => {
      const box = document.createElement("div");
      box.className = "howto-step";
      box.innerHTML = `<h3>${step.title}</h3><p>${formatClueHtml(step.body)}</p>`;
      howtoBody.appendChild(box);
    });
    const solvedN = Object.keys(save.solved).length;
    $("menu-stats").textContent = DATA ? L.solvedCount(solvedN, DATA.cases.length) : "";
    $("chapters-title").textContent = L.chaptersTitle;
    $("lbl-suspects").textContent = L.suspects;
    $("lbl-victim-rule").textContent = L.victimRule;
    $("lbl-clues").textContent = L.clues;
    $("lbl-tap-cross").textContent = L.tapCross;
    $("tool-place").textContent = L.place;
    $("tool-x").textContent = L.markX;
    $("tool-note").textContent = L.note;
    $("btn-undo").textContent = L.undo;
    $("btn-hint").textContent = L.hint;
    $("btn-check").textContent = L.check;
    $("victory-badge").textContent = L.culpritBadge;
    $("btn-next-case").textContent = L.nextCase;
    $("btn-victory-menu").textContent = L.backMenu;
    $("settings-title").textContent = L.settingsTitle;
    $("lbl-set-lang").textContent = L.language;
    $("lbl-set-diff").textContent = L.difficulty;
    $("diff-0").textContent = L.diffs[0];
    $("diff-1").textContent = L.diffs[1];
    $("diff-2").textContent = L.diffs[2];
    $("btn-reset-progress").textContent = L.resetProgress;
    $("btn-close-settings").textContent = L.close;

    document.querySelectorAll("#set-lang-group .seg-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.lang === save.lang);
    });
    document.querySelectorAll("#set-diff-group .seg-btn").forEach((b) => {
      b.classList.toggle("active", Number(b.dataset.diff) === save.diff);
    });
  }

  function renderChapters() {
    const L = t();
    const solvedN = Object.keys(save.solved).length;
    $("chapters-progress").textContent = L.solvedCount(solvedN, DATA.cases.length);
    const tabs = $("chapter-tabs");
    tabs.innerHTML = "";
    L.chapters.forEach((name, idx) => {
      const btn = document.createElement("button");
      btn.className = "chapter-tab" + (idx === selectedChapter ? " active" : "");
      btn.textContent = name;
      btn.onclick = () => {
        selectedChapter = idx;
        renderChapters();
      };
      tabs.appendChild(btn);
    });

    const grid = $("cases-grid");
    grid.innerHTML = "";
    const list = DATA.cases.filter((c) => c.chapter === selectedChapter);
    list.forEach((c) => {
      const card = document.createElement("button");
      const isSolved = Boolean(save.solved[c.id]);
      card.className = "case-card" + (isSolved ? " solved" : "");
      card.innerHTML = `<span class="case-num">${L.caseLabel(c.id + 1)}</span><span class="case-sub">${c.n}×${c.n}${isSolved ? " · ✓" : ""}</span>`;
      card.onclick = () => startCase(c.id, "campaign");
      grid.appendChild(card);
    });
  }

  function startCase(caseId, mode = "campaign") {
    currentCase = DATA.cases[caseId] || DATA.cases[0];
    currentMode = mode;
    if (mode === "campaign") {
      save.lastCaseId = currentCase.id;
      persistSave();
    }
    const n = currentCase.n;
    gridState = Array.from({ length: n * n }, () => ({ suspect: null, x: false, notes: new Set() }));
    crossedClues = new Set();
    history = [];
    selectedSuspect = 0;
    tool = "place";
    lives = save.diff === 2 ? 3 : 0;
    startTime = Date.now();
    if (timerId) clearInterval(timerId);
    timerId = setInterval(() => {
      $("game-timer").textContent = formatTime(Date.now() - startTime);
    }, 500);

    updateToolButtons();
    renderGameHeader();
    renderBoard();
    renderSuspects();
    renderClues();
    showScreen("screen-game");
  }

  function renderGameHeader() {
    const L = t();
    const title =
      currentMode === "daily"
        ? L.dailyLabel
        : currentMode === "endless"
        ? `${L.endlessLabel} · ${L.caseLabel(currentCase.id + 1)}`
        : L.caseLabel(currentCase.id + 1);
    $("game-case-title").textContent = title;
    $("game-meta").textContent = `${currentCase.n}×${currentCase.n} · ${L.diffs[save.diff]}`;
    $("game-lives").textContent = save.diff === 2 ? "♥".repeat(lives) : "";
    $("game-timer").textContent = formatTime(Date.now() - startTime);
  }

  function updateToolButtons() {
    $("tool-place").classList.toggle("active", tool === "place");
    $("tool-x").classList.toggle("active", tool === "x");
    $("tool-note").classList.toggle("active", tool === "note");
  }

  function renderBoard() {
    const c = currentCase;
    const n = c.n;
    const board = $("board");
    board.style.gridTemplateColumns = `repeat(${n}, 1fr)`;
    board.style.gridTemplateRows = `repeat(${n}, 1fr)`;
    board.innerHTML = "";

    const labeledRooms = new Set();
    for (let r = 0; r < n; r++) {
      for (let col = 0; col < n; col++) {
        const idx = r * n + col;
        const roomIdx = Number(c.rooms[idx]);
        const cell = document.createElement("div");
        const isLit = c.lit[idx] === "1";
        cell.className = `cell ${isLit ? "lit" : "dark"}`;
        cell.style.backgroundColor = ROOM_COLORS[roomIdx % ROOM_COLORS.length];

        // Paredes entre salas distintas
        if (r > 0 && c.rooms[(r - 1) * n + col] !== c.rooms[idx]) cell.classList.add("wall-t");
        if (r < n - 1 && c.rooms[(r + 1) * n + col] !== c.rooms[idx]) cell.classList.add("wall-b");
        if (col > 0 && c.rooms[r * n + (col - 1)] !== c.rooms[idx]) cell.classList.add("wall-l");
        if (col < n - 1 && c.rooms[r * n + (col + 1)] !== c.rooms[idx]) cell.classList.add("wall-r");

        // Nombre de sala en su primera casilla superior izquierda
        if (!labeledRooms.has(roomIdx)) {
          labeledRooms.add(roomIdx);
          const gRoomId = c.roomIds[roomIdx];
          const rObj = DATA.rooms[gRoomId];
          if (rObj) {
            const lbl = document.createElement("span");
            lbl.className = "cell-room-label";
            lbl.textContent = rObj.names[save.lang] || rObj.names.en;
            cell.appendChild(lbl);
          }
        }

        // Sprite de mueble/objeto si existe
        const objCh = c.objs[idx];
        if (objCh && objCh !== "." && OBJ_SPRITES[objCh]) {
          const oImg = document.createElement("img");
          oImg.className = "cell-obj";
          oImg.src = `./assets/img/objects/${OBJ_SPRITES[objCh]}`;
          oImg.alt = "";
          cell.appendChild(oImg);
        }

        // Estado del jugador (sospechoso colocado, X o notas)
        const st = gridState[idx];
        if (st.suspect !== null) {
          const sId = c.suspects[st.suspect];
          const sObj = DATA.suspects[sId];
          const sImg = document.createElement("img");
          sImg.className = "cell-suspect" + (st.suspect === c.victimIdx ? " victim" : "");
          sImg.src = `./assets/img/portraits/p_${sObj.key}.png`;
          sImg.alt = sObj.names[save.lang];
          cell.appendChild(sImg);
        } else if (st.x) {
          const xEl = document.createElement("span");
          xEl.className = "cell-x";
          xEl.textContent = "✕";
          cell.appendChild(xEl);
        } else if (st.notes.size > 0) {
          const wrap = document.createElement("div");
          wrap.className = "cell-notes";
          st.notes.forEach((si) => {
            const sObj = DATA.suspects[c.suspects[si]];
            const dot = document.createElement("img");
            dot.className = "cell-note-dot";
            dot.src = `./assets/img/portraits/p_${sObj.key}.png`;
            wrap.appendChild(dot);
          });
          cell.appendChild(wrap);
        }

        cell.dataset.idx = idx;
        cell.onclick = () => onCellTap(idx, cell);
        board.appendChild(cell);
      }
    }
  }

  function renderSuspects() {
    const c = currentCase;
    const L = t();
    const bar = $("suspects-bar");
    bar.innerHTML = "";
    const placedSet = new Set(gridState.filter((g) => g.suspect !== null).map((g) => g.suspect));

    c.suspects.forEach((sId, idx) => {
      const sObj = DATA.suspects[sId];
      const chip = document.createElement("button");
      const isVictim = idx === c.victimIdx;
      chip.className =
        "suspect-chip" +
        (idx === selectedSuspect ? " selected" : "") +
        (isVictim ? " victim" : "") +
        (placedSet.has(idx) ? " placed" : "");
      const label = sObj.names[save.lang] + (isVictim ? ` (${L.victimTag})` : "");
      chip.innerHTML = `<img src="./assets/img/portraits/p_${sObj.key}.png" alt="" /><span>${label}</span>`;
      chip.onclick = () => {
        selectedSuspect = idx;
        tool = "place";
        updateToolButtons();
        renderSuspects();
      };
      bar.appendChild(chip);
    });
  }

  function renderClues() {
    const c = currentCase;
    const list = $("clues-list");
    list.innerHTML = "";
    const arr = c.clues[save.lang] || c.clues.fr;
    arr.forEach((txt, idx) => {
      const sObj = DATA.suspects[c.suspects[idx]];
      const item = document.createElement("div");
      item.className = "clue-item" + (crossedClues.has(idx) ? " crossed" : "");
      item.innerHTML = `<img src="./assets/img/portraits/p_${sObj.key}.png" alt="" /><div><strong>${sObj.names[save.lang]}:</strong> ${formatClueHtml(txt)}</div>`;
      item.onclick = () => {
        if (crossedClues.has(idx)) crossedClues.delete(idx);
        else crossedClues.add(idx);
        renderClues();
      };
      list.appendChild(item);
    });
  }

  function pushHistory() {
    history.push(gridState.map((g) => ({ suspect: g.suspect, x: g.x, notes: new Set(g.notes) })));
    if (history.length > 40) history.shift();
  }

  function onCellTap(idx, cellEl) {
    const c = currentCase;
    const n = c.n;
    const r = Math.floor(idx / n);
    const col = idx % n;
    const st = gridState[idx];

    pushHistory();

    if (tool === "x") {
      if (st.suspect !== null) st.suspect = null;
      else st.x = !st.x;
      st.notes.clear();
    } else if (tool === "note") {
      if (st.suspect === null) {
        st.x = false;
        if (st.notes.has(selectedSuspect)) st.notes.delete(selectedSuspect);
        else st.notes.add(selectedSuspect);
      }
    } else {
      // Modo colocar sospechoso
      if (st.suspect === selectedSuspect) {
        st.suspect = null;
      } else {
        // En Recluta (0) o Inspector (2), comprobamos inmediatamente si el movimiento es erróneo
        const isCorrect = c.solR[selectedSuspect] === r && c.solC[selectedSuspect] === col;
        if (!isCorrect && (save.diff === 0 || save.diff === 2)) {
          history.pop();
          cellEl.classList.add("wrong-flash");
          setTimeout(() => cellEl.classList.remove("wrong-flash"), 500);
          toast(t().wrongTile);
          if (save.diff === 2) {
            lives -= 1;
            renderGameHeader();
            if (lives <= 0) {
              toast(t().outOfLives);
              setTimeout(() => startCase(c.id, currentMode), 700);
            }
          }
          return;
        }
        // Quitamos a ese sospechoso de cualquier otra casilla anterior
        gridState.forEach((g) => {
          if (g.suspect === selectedSuspect) g.suspect = null;
        });
        st.suspect = selectedSuspect;
        st.x = false;
        st.notes.clear();
        // Seleccionamos automáticamente el siguiente sospechoso aún sin colocar
        const placed = new Set(gridState.filter((g) => g.suspect !== null).map((g) => g.suspect));
        for (let k = 0; k < n; k++) {
          const cand = (selectedSuspect + 1 + k) % n;
          if (!placed.has(cand)) {
            selectedSuspect = cand;
            break;
          }
        }
      }
    }

    renderBoard();
    renderSuspects();
    checkAutoWin();
  }

  function checkAutoWin(manual = false) {
    const c = currentCase;
    const n = c.n;
    const placedCount = gridState.filter((g) => g.suspect !== null).length;
    if (placedCount < n) {
      if (manual) toast(t().notComplete);
      return;
    }
    for (let k = 0; k < n; k++) {
      const targetIdx = c.solR[k] * n + c.solC[k];
      if (gridState[targetIdx].suspect !== k) {
        if (manual) toast(t().hasErrors);
        return;
      }
    }
    onVictory();
  }

  function onVictory() {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
    const elapsed = formatTime(Date.now() - startTime);
    save.solved[currentCase.id] = true;
    persistSave();

    const culpritSuspect = DATA.suspects[currentCase.suspects[currentCase.culpritIdx]];
    $("victory-portrait").src = `./assets/img/portraits/p_${culpritSuspect.key}.png`;
    $("victory-name").textContent = culpritSuspect.names[save.lang];
    $("victory-quote").textContent = culpritSuspect.quotes[save.lang] || "";
    $("victory-summary").textContent = t().solvedIn(elapsed);
    $("modal-victory").classList.remove("hidden");
  }

  function giveHint() {
    if (save.diff === 2) {
      toast(t().noHintsInspector);
      return;
    }
    const c = currentCase;
    const n = c.n;
    // Buscamos el primer sospechoso no colocado correctamente
    let targetK = null;
    for (let k = 0; k < n; k++) {
      const idx = c.solR[k] * n + c.solC[k];
      if (gridState[idx].suspect !== k) {
        targetK = k;
        break;
      }
    }
    if (targetK === null) return;
    selectedSuspect = targetK;
    renderSuspects();
    const targetIdx = c.solR[targetK] * n + c.solC[targetK];
    const cellEl = $("board").querySelector(`[data-idx="${targetIdx}"]`);
    if (cellEl) {
      cellEl.classList.add("hint-flash");
      setTimeout(() => cellEl.classList.remove("hint-flash"), 1600);
    }
    const name = DATA.suspects[c.suspects[targetK]].names[save.lang];
    toast(t().hintShown(name));
  }

  function getDailyCaseId() {
    const now = new Date();
    const seed = now.getFullYear() * 10000 + (now.getMonth() + 1) * 100 + now.getDate();
    return seed % DATA.cases.length;
  }

  function bindEvents() {
    // Selector inicial de idioma 2x2 (empieza en Francés por defecto)
    document.querySelectorAll("#lang-grid .lang-btn").forEach((btn) => {
      btn.onclick = () => {
        save.lang = btn.dataset.lang;
        document.querySelectorAll("#lang-grid .lang-btn").forEach((b) => b.classList.toggle("selected", b === btn));
        applyTranslations();
      };
    });
    $("btn-lang-confirm").onclick = () => {
      save.langChosen = true;
      persistSave();
      applyTranslations();
      showScreen("screen-menu");
    };

    // Menú principal
    $("btn-continue").onclick = () => startCase(save.lastCaseId || 0, "campaign");
    $("btn-campaign").onclick = () => {
      renderChapters();
      showScreen("screen-chapters");
    };
    $("btn-daily").onclick = () => startCase(getDailyCaseId(), "daily");
    $("btn-endless").onclick = () => {
      const rnd = Math.floor(Math.random() * DATA.cases.length);
      startCase(rnd, "endless");
    };
    $("btn-howto").onclick = () => {
      applyTranslations();
      $("modal-howto").classList.remove("hidden");
    };
    $("btn-game-howto").onclick = () => {
      applyTranslations();
      $("modal-howto").classList.remove("hidden");
    };
    $("btn-close-howto").onclick = () => $("modal-howto").classList.add("hidden");
    $("btn-settings").onclick = () => {
      applyTranslations();
      $("modal-settings").classList.remove("hidden");
    };

    // Navegación
    $("btn-back-menu").onclick = () => {
      applyTranslations();
      showScreen("screen-menu");
    };
    $("btn-back-cases").onclick = () => {
      if (currentMode === "campaign") {
        renderChapters();
        showScreen("screen-chapters");
      } else {
        applyTranslations();
        showScreen("screen-menu");
      }
    };

    // Herramientas de partida
    $("tool-place").onclick = () => { tool = "place"; updateToolButtons(); };
    $("tool-x").onclick = () => { tool = "x"; updateToolButtons(); };
    $("tool-note").onclick = () => { tool = "note"; updateToolButtons(); };
    $("btn-undo").onclick = () => {
      if (history.length > 0) {
        gridState = history.pop();
        renderBoard();
        renderSuspects();
      }
    };
    $("btn-hint").onclick = giveHint;
    $("btn-check").onclick = () => checkAutoWin(true);

    // Modal victoria
    $("btn-next-case").onclick = () => {
      $("modal-victory").classList.add("hidden");
      const nextId = (currentCase.id + 1) % DATA.cases.length;
      startCase(nextId, currentMode === "daily" ? "campaign" : currentMode);
    };
    $("btn-victory-menu").onclick = () => {
      $("modal-victory").classList.add("hidden");
      applyTranslations();
      showScreen("screen-menu");
    };

    // Modal ajustes
    document.querySelectorAll("#set-lang-group .seg-btn").forEach((btn) => {
      btn.onclick = () => {
        save.lang = btn.dataset.lang;
        persistSave();
        applyTranslations();
      };
    });
    document.querySelectorAll("#set-diff-group .seg-btn").forEach((btn) => {
      btn.onclick = () => {
        save.diff = Number(btn.dataset.diff);
        persistSave();
        applyTranslations();
      };
    });
    $("btn-reset-progress").onclick = () => {
      if (window.confirm(t().resetConfirm)) {
        save.solved = {};
        save.lastCaseId = 0;
        persistSave();
        applyTranslations();
        toast("OK");
      }
    };
    $("btn-close-settings").onclick = () => $("modal-settings").classList.add("hidden");
  }

  async function init() {
    loadSave();
    bindEvents();
    applyTranslations();

    const resp = await fetch("./data/leiku_data.json");
    DATA = await resp.json();
    applyTranslations();

    if (save.langChosen) {
      showScreen("screen-menu");
    } else {
      document.querySelectorAll("#lang-grid .lang-btn").forEach((b) => {
        b.classList.toggle("selected", b.dataset.lang === save.lang);
      });
      showScreen("screen-lang");
    }

    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    }
  }

  init();
})();
