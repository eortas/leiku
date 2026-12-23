// Renderizador Canvas 2D Retina con suelos texturizados, luces, muros, puertas/ventanas, pinch-to-zoom y long-press
window.LeikuBoardCanvas = (() => {
  const imgCache = new Map();
  let onAssetLoaded = null;

  // Salas exteriores (para distinguir visualmente exterior vs interior en las etiquetas)
  const OUTDOOR_ROOM_IDS = new Set([
    2, 6, 16, 19, 25, 29, 35, 39, 41, 42, 43, 44, 46, 48, 49, 50, 57, 69, 75, 78, 83, 88
  ]);

  // Objetos emisores de luz (iluminan un radio 3x3 dentro de la misma sala)
  const LIGHT_OBJS = new Set(["L", "M", "_"]);

  const ROOM_TINTS = [
    "rgba(54, 130, 255, 0.16)",
    "rgba(168, 85, 247, 0.18)",
    "rgba(20, 210, 190, 0.16)",
    "rgba(255, 95, 162, 0.15)",
    "rgba(250, 195, 70, 0.14)",
    "rgba(96, 165, 250, 0.17)",
    "rgba(52, 211, 153, 0.15)",
    "rgba(244, 114, 182, 0.16)"
  ];

  function getImg(src) {
    if (imgCache.has(src)) return imgCache.get(src);
    const img = new Image();
    img.src = src;
    img.onload = () => {
      if (onAssetLoaded) onAssetLoaded();
    };
    imgCache.set(src, img);
    return img;
  }

  class BoardCanvas {
    constructor(canvas, opts) {
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
      this.opts = opts;
      this.scale = 1;
      this.tx = 0;
      this.ty = 0;
      this.hintIdx = -1;
      this.hintUntil = 0;
      this.wrongIdx = -1;
      this.wrongUntil = 0;
      this.rafId = null;

      // Estado táctil (tap, long-press, pan y pinch-to-zoom)
      this.pointers = new Map();
      this.pinchStartDist = 0;
      this.pinchStartScale = 1;
      this.dragStart = null;
      this.dragMoved = false;
      this.longPressTimer = null;
      this.longPressFired = false;

      onAssetLoaded = () => this.scheduleRender();
      this.bindPointerEvents();
      this.resize();
      window.addEventListener("resize", () => this.resize());
    }

    resize() {
      const rect = this.canvas.parentElement.getBoundingClientRect();
      const size = Math.max(240, Math.floor(Math.min(rect.width, rect.height)));
      const dpr = Math.min(window.devicePixelRatio || 1, 3);
      this.cssSize = size;
      this.dpr = dpr;
      this.canvas.style.width = `${size}px`;
      this.canvas.style.height = `${size}px`;
      this.canvas.width = Math.floor(size * dpr);
      this.canvas.height = Math.floor(size * dpr);
      this.clampTransform();
      this.scheduleRender();
    }

    resetView() {
      this.scale = 1;
      this.tx = 0;
      this.ty = 0;
      this.scheduleRender();
    }

    clampTransform() {
      this.scale = Math.max(1, Math.min(2.6, this.scale));
      const maxPan = Math.max(0, (this.cssSize * this.scale - this.cssSize) / 2);
      this.tx = Math.max(-maxPan, Math.min(maxPan, this.tx));
      this.ty = Math.max(-maxPan, Math.min(maxPan, this.ty));
    }

    flashHint(idx) {
      this.hintIdx = idx;
      this.hintUntil = performance.now() + 1800;
      this.scheduleRender();
    }

    flashWrong(idx) {
      this.wrongIdx = idx;
      this.wrongUntil = performance.now() + 550;
      this.scheduleRender();
    }

    screenToCell(clientX, clientY) {
      const state = this.opts.getState();
      if (!state || !state.currentCase) return -1;
      const n = state.currentCase.n;
      const rect = this.canvas.getBoundingClientRect();
      const sx = clientX - rect.left;
      const sy = clientY - rect.top;
      const cx = this.cssSize / 2;
      const cy = this.cssSize / 2;
      const bx = (sx - cx - this.tx) / this.scale + cx;
      const by = (sy - cy - this.ty) / this.scale + cy;
      const pad = 10;
      const inner = this.cssSize - pad * 2;
      const col = Math.floor(((bx - pad) / inner) * n);
      const row = Math.floor(((by - pad) / inner) * n);
      if (row < 0 || row >= n || col < 0 || col >= n) return -1;
      return row * n + col;
    }

    bindPointerEvents() {
      const c = this.canvas;
      c.style.touchAction = "none";

      c.addEventListener("pointerdown", (e) => {
        c.setPointerCapture(e.pointerId);
        this.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
        clearTimeout(this.longPressTimer);
        this.longPressFired = false;

        if (this.pointers.size === 1) {
          this.dragStart = { x: e.clientX, y: e.clientY, tx: this.tx, ty: this.ty };
          this.dragMoved = false;
          const idx = this.screenToCell(e.clientX, e.clientY);
          if (idx >= 0) {
            this.longPressTimer = setTimeout(() => {
              if (!this.dragMoved && this.pointers.size === 1) {
                this.longPressFired = true;
                this.opts.onTileLongPress(idx);
              }
            }, 420);
          }
        } else if (this.pointers.size === 2) {
          this.dragMoved = true;
          const pts = Array.from(this.pointers.values());
          this.pinchStartDist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y) || 1;
          this.pinchStartScale = this.scale;
        }
      });

      c.addEventListener("pointermove", (e) => {
        if (!this.pointers.has(e.pointerId)) return;
        this.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

        if (this.pointers.size === 2) {
          clearTimeout(this.longPressTimer);
          const pts = Array.from(this.pointers.values());
          const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
          this.scale = this.pinchStartScale * (dist / this.pinchStartDist);
          this.clampTransform();
          this.scheduleRender();
        } else if (this.pointers.size === 1 && this.dragStart) {
          const dx = e.clientX - this.dragStart.x;
          const dy = e.clientY - this.dragStart.y;
          if (Math.hypot(dx, dy) > 8) {
            this.dragMoved = true;
            clearTimeout(this.longPressTimer);
            if (this.scale > 1.02) {
              this.tx = this.dragStart.tx + dx;
              this.ty = this.dragStart.ty + dy;
              this.clampTransform();
              this.scheduleRender();
            }
          }
        }
      });

      const endPtr = (e) => {
        clearTimeout(this.longPressTimer);
        const wasSingle = this.pointers.size === 1;
        this.pointers.delete(e.pointerId);
        if (wasSingle && !this.dragMoved && !this.longPressFired && e.type === "pointerup") {
          const idx = this.screenToCell(e.clientX, e.clientY);
          if (idx >= 0) this.opts.onTileTap(idx);
        }
        if (this.pointers.size === 0) {
          this.dragStart = null;
        }
      };

      c.addEventListener("pointerup", endPtr);
      c.addEventListener("pointercancel", endPtr);

      // Zoom con rueda de ratón en escritorio
      c.addEventListener("wheel", (e) => {
        e.preventDefault();
        const factor = e.deltaY < 0 ? 1.12 : 0.89;
        this.scale *= factor;
        this.clampTransform();
        this.scheduleRender();
      }, { passive: false });
    }

    scheduleRender() {
      if (this.rafId !== null) return;
      this.rafId = requestAnimationFrame((now) => {
        this.rafId = null;
        this.render(now);
      });
    }

    render(now = performance.now()) {
      const state = this.opts.getState();
      if (!state || !state.currentCase) return;
      const { currentCase: c, gridState, data, lang, objSprites, themeIdx = 0 } = state;
      const n = c.n;
      const ctx = this.ctx;
      const size = this.cssSize;

      ctx.save();
      ctx.scale(this.dpr, this.dpr);
      ctx.clearRect(0, 0, size, size);

      // Fondo exterior oscuro del tablero
      ctx.fillStyle = "#080d1b";
      ctx.fillRect(0, 0, size, size);

      // Aplicamos zoom y paneo centrado
      ctx.translate(size / 2 + this.tx, size / 2 + this.ty);
      ctx.scale(this.scale, this.scale);
      ctx.translate(-size / 2, -size / 2);

      const pad = 10;
      const inner = size - pad * 2;
      const cellSz = inner / n;

      // 1. Calculamos la iluminación real a partir de Lámparas (L), Chimeneas (M) y Farolas (_)
      const litMask = new Uint8Array(n * n);
      let hasLightSource = false;
      for (let r = 0; r < n; r++) {
        for (let col = 0; col < n; col++) {
          const idx = r * n + col;
          if (!LIGHT_OBJS.has(c.objs[idx])) continue;
          hasLightSource = true;
          const rm = c.rooms[idx];
          for (let dr = -1; dr <= 1; dr++) {
            for (let dc = -1; dc <= 1; dc++) {
              const nr = r + dr;
              const nc = col + dc;
              if (nr >= 0 && nr < n && nc >= 0 && nc < n) {
                const nIdx = nr * n + nc;
                if (c.rooms[nIdx] === rm) litMask[nIdx] = 1;
              }
            }
          }
        }
      }

      // 1b. Capa de suelos texturizados + tinte por sala + iluminación real
      const labeledRooms = new Set();
      for (let r = 0; r < n; r++) {
        for (let col = 0; col < n; col++) {
          const idx = r * n + col;
          const x = pad + col * cellSz;
          const y = pad + r * cellSz;
          const roomIdx = Number(c.rooms[idx]);
          const gRoomId = c.roomIds[roomIdx] || 0;
          const tileVar = c.lit && c.lit[idx] === "1" ? 1 : 0;
          const floorSrc =
            themeIdx >= 5
              ? `./assets/img/themes/tf${themeIdx - 5}_${roomIdx % 7}_${tileVar}.webp`
              : `./assets/img/floors/f_${(gRoomId + c.chapter) % 10}.webp`;
          const fImg = getImg(floorSrc);

          if (fImg.complete && fImg.naturalWidth > 0) {
            ctx.drawImage(fImg, x, y, cellSz + 0.5, cellSz + 0.5);
          } else {
            ctx.fillStyle = "#16213e";
            ctx.fillRect(x, y, cellSz + 0.5, cellSz + 0.5);
          }

          // Tinte sutil identificador de sala
          ctx.fillStyle = ROOM_TINTS[roomIdx % ROOM_TINTS.length];
          ctx.fillRect(x, y, cellSz + 0.5, cellSz + 0.5);

          // Iluminación real: luz cálida alrededor de lámparas/farolas/chimeneas vs oscuridad
          if (hasLightSource) {
            if (litMask[idx]) {
              const grad = ctx.createRadialGradient(
                x + cellSz * 0.5, y + cellSz * 0.5, cellSz * 0.08,
                x + cellSz * 0.5, y + cellSz * 0.5, cellSz * 0.78
              );
              grad.addColorStop(0, "rgba(255, 236, 150, 0.34)");
              grad.addColorStop(1, "rgba(255, 215, 110, 0.14)");
              ctx.fillStyle = grad;
              ctx.fillRect(x, y, cellSz + 0.5, cellSz + 0.5);
            } else {
              ctx.fillStyle = "rgba(4, 7, 20, 0.54)";
              ctx.fillRect(x, y, cellSz + 0.5, cellSz + 0.5);
            }
          }

          // Rejilla interna sutil
          ctx.strokeStyle = "rgba(180, 210, 255, 0.14)";
          ctx.lineWidth = 1;
          ctx.strokeRect(x, y, cellSz, cellSz);
        }
      }

      // 2. Capa de muebles (con soporte automático para muebles dobles de 2 casillas)
      const drawnMulti = new Set();
      for (let r = 0; r < n; r++) {
        for (let col = 0; col < n; col++) {
          const idx = r * n + col;
          if (drawnMulti.has(idx)) continue;
          const ch = c.objs[idx];
          if (!ch || ch === "." || !objSprites[ch]) continue;
          const oImg = getImg(`./assets/img/objects/${objSprites[ch]}`);
          if (!oImg.complete || oImg.naturalWidth === 0) continue;

          let spanW = 1;
          let spanH = 1;
          if (ch >= "a" && ch <= "z") {
            if (col + 1 < n && c.objs[idx + 1] === ch && c.rooms[idx + 1] === c.rooms[idx]) {
              spanW = 2;
              drawnMulti.add(idx + 1);
            } else if (r + 1 < n && c.objs[idx + n] === ch && c.rooms[idx + n] === c.rooms[idx]) {
              spanH = 2;
              drawnMulti.add(idx + n);
            }
          }

          const x = pad + col * cellSz;
          const y = pad + r * cellSz;
          const w = cellSz * spanW;
          const h = cellSz * spanH;
          const inset = cellSz * 0.1;
          ctx.save();
          ctx.globalAlpha = 0.88;
          ctx.shadowColor = "rgba(0, 0, 0, 0.6)";
          ctx.shadowBlur = 6;
          ctx.shadowOffsetY = 3;
          ctx.drawImage(oImg, x + inset, y + inset, w - inset * 2, h - inset * 2);
          ctx.restore();
        }
      }

      // 3. Capa de paredes arquitectónicas, puertas, cordones de terciopelo y ventanas exteriores
      ctx.save();
      ctx.lineCap = "round";
      for (let r = 0; r < n; r++) {
        for (let col = 0; col < n; col++) {
          const idx = r * n + col;
          const x = pad + col * cellSz;
          const y = pad + r * cellSz;
          const rm = c.rooms[idx];

          ctx.strokeStyle = "rgba(226, 240, 255, 0.88)";
          ctx.lineWidth = 3;
          if (r > 0 && c.rooms[idx - n] !== rm) {
            ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + cellSz, y); ctx.stroke();
          }
          if (col > 0 && c.rooms[idx - 1] !== rm) {
            ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + cellSz); ctx.stroke();
          }
        }
      }

      // Puertas (bits 1=derecha, 2=abajo) y cordones de terciopelo (bits 4=derecha, 8=abajo)
      if (c.win && c.win.length === n * n) {
        const drawDoor = (x1, y1, x2, y2) => {
          // Abertura de puerta + marco cálido ámbar
          ctx.strokeStyle = "#0b1224";
          ctx.lineWidth = 6;
          ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
          ctx.strokeStyle = "#ffb703";
          ctx.lineWidth = 3.5;
          ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
          ctx.fillStyle = "#ffe08a";
          ctx.beginPath(); ctx.arc(x1, y1, 2.5, 0, Math.PI * 2); ctx.arc(x2, y2, 2.5, 0, Math.PI * 2); ctx.fill();
        };
        const drawRope = (x1, y1, x2, y2) => {
          // Cordón de terciopelo carmesí con postes dorados
          ctx.strokeStyle = "#ff3b5c";
          ctx.lineWidth = 4;
          ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
          ctx.fillStyle = "#ffd166";
          ctx.beginPath(); ctx.arc(x1, y1, 3.2, 0, Math.PI * 2); ctx.arc(x2, y2, 3.2, 0, Math.PI * 2); ctx.fill();
        };
        const m0 = cellSz * 0.22;
        const m1 = cellSz * 0.78;
        for (let r = 0; r < n; r++) {
          for (let col = 0; col < n; col++) {
            const idx = r * n + col;
            const mask = parseInt(c.win[idx] || "0", 16);
            if (!mask) continue;
            const x = pad + col * cellSz;
            const y = pad + r * cellSz;
            if ((mask & 1) && col + 1 < n) drawDoor(x + cellSz, y + m0, x + cellSz, y + m1);
            if ((mask & 2) && r + 1 < n) drawDoor(x + m0, y + cellSz, x + m1, y + cellSz);
            if ((mask & 4) && col + 1 < n) drawRope(x + cellSz, y + m0, x + cellSz, y + m1);
            if ((mask & 8) && r + 1 < n) drawRope(x + m0, y + cellSz, x + m1, y + cellSz);
          }
        }
      }

      // Borde exterior del tablero
      ctx.strokeStyle = "rgba(180, 220, 255, 0.75)";
      ctx.lineWidth = 2.5;
      ctx.strokeRect(pad, pad, inner, inner);

      // Ventanas exteriores (c.windows: [row, col, side], donde 0=arriba, 1=abajo, 2=izquierda, 3=derecha)
      if (Array.isArray(c.windows)) {
        const wPad = cellSz * 0.14;
        const wLen = cellSz * 0.72;
        for (const [wr, wc, side] of c.windows) {
          const x = pad + wc * cellSz;
          const y = pad + wr * cellSz;
          let x1, y1, x2, y2, gx, gy, gw, gh;
          if (side === 0) {
            x1 = x + wPad; y1 = y; x2 = x + wPad + wLen; y2 = y;
            gx = x + wPad; gy = y; gw = wLen; gh = cellSz * 0.22;
          } else if (side === 1) {
            x1 = x + wPad; y1 = y + cellSz; x2 = x + wPad + wLen; y2 = y + cellSz;
            gx = x + wPad; gy = y + cellSz * 0.78; gw = wLen; gh = cellSz * 0.22;
          } else if (side === 2) {
            x1 = x; y1 = y + wPad; x2 = x; y2 = y + wPad + wLen;
            gx = x; gy = y + wPad; gw = cellSz * 0.22; gh = wLen;
          } else {
            x1 = x + cellSz; y1 = y + wPad; x2 = x + cellSz; y2 = y + wPad + wLen;
            gx = x + cellSz * 0.78; gy = y + wPad; gw = cellSz * 0.22; gh = wLen;
          }
          // Halo suave de luz entrando por la ventana
          ctx.fillStyle = "rgba(110, 240, 255, 0.22)";
          ctx.fillRect(gx, gy, gw, gh);
          // Marco exterior oscuro + cristal azul celeste brillante + reflejo interior
          ctx.strokeStyle = "#081226";
          ctx.lineWidth = 8;
          ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
          ctx.strokeStyle = "#5ceeff";
          ctx.lineWidth = 5;
          ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
          ctx.strokeStyle = "#e6ffff";
          ctx.lineWidth = 1.6;
          ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
        }
      }
      ctx.restore();

      // 4. Etiquetas de sala legibles con píldora oscura
      const fontSize = Math.max(8, Math.min(11, Math.floor(cellSz * 0.145)));
      ctx.font = `700 ${fontSize}px InterSemiBold, sans-serif`;
      for (let r = 0; r < n; r++) {
        for (let col = 0; col < n; col++) {
          const idx = r * n + col;
          const roomIdx = Number(c.rooms[idx]);
          if (labeledRooms.has(roomIdx)) continue;
          labeledRooms.add(roomIdx);
          const rId = c.roomIds[roomIdx];
          const rObj = data.rooms[rId];
          if (!rObj) continue;
          const isOutdoor = OUTDOOR_ROOM_IDS.has(rId);
          const baseLabel = rObj.names[lang] || rObj.names.en;
          const label = isOutdoor ? `${baseLabel} · EXT` : baseLabel;
          const x = pad + col * cellSz + 3;
          const y = pad + r * cellSz + 3;
          const maxW = cellSz * 1.65;
          const tw = Math.min(maxW, ctx.measureText(label).width + 8);
          ctx.fillStyle = isOutdoor ? "rgba(10, 46, 36, 0.86)" : "rgba(8, 12, 26, 0.78)";
          ctx.fillRect(x, y, tw, fontSize + 5);
          ctx.fillStyle = isOutdoor ? "#80ffd4" : "#e6f2ff";
          ctx.fillText(label, x + 4, y + fontSize + 1, tw - 6);
        }
      }

      // 5. Capa de fichas colocadas, X y Notas 2x2
      for (let r = 0; r < n; r++) {
        for (let col = 0; col < n; col++) {
          const idx = r * n + col;
          const st = gridState[idx];
          const x = pad + col * cellSz;
          const y = pad + r * cellSz;

          if (st.suspect !== null) {
            const sObj = data.suspects[c.suspects[st.suspect]];
            const pImg = getImg(`./assets/img/portraits/p_${sObj.key}.png`);
            const cx = x + cellSz / 2;
            const cy = y + cellSz / 2;
            const rad = cellSz * 0.37;
            const isVictim = st.suspect === c.victimIdx;

            ctx.save();
            ctx.shadowColor = isVictim ? "rgba(255, 70, 100, 0.85)" : "rgba(72, 229, 255, 0.65)";
            ctx.shadowBlur = 10;
            ctx.beginPath();
            ctx.arc(cx, cy, rad, 0, Math.PI * 2);
            ctx.fillStyle = "#0e152b";
            ctx.fill();
            ctx.clip();
            if (pImg.complete && pImg.naturalWidth > 0) {
              ctx.drawImage(pImg, cx - rad, cy - rad, rad * 2, rad * 2);
            }
            ctx.restore();

            ctx.beginPath();
            ctx.arc(cx, cy, rad, 0, Math.PI * 2);
            ctx.strokeStyle = isVictim ? "#ff5d73" : "#48e5ff";
            ctx.lineWidth = 2.6;
            ctx.stroke();
          } else if (st.x) {
            ctx.save();
            ctx.strokeStyle = "rgba(255, 93, 115, 0.82)";
            ctx.lineWidth = Math.max(2.5, cellSz * 0.055);
            ctx.lineCap = "round";
            const m = cellSz * 0.28;
            ctx.beginPath();
            ctx.moveTo(x + m, y + m);
            ctx.lineTo(x + cellSz - m, y + cellSz - m);
            ctx.moveTo(x + cellSz - m, y + m);
            ctx.lineTo(x + m, y + cellSz - m);
            ctx.stroke();
            ctx.restore();
          } else if (st.notes.size > 0) {
            const arr = Array.from(st.notes).slice(0, 4);
            const subR = cellSz * 0.16;
            const offsets = [
              [0.3, 0.34], [0.7, 0.34], [0.3, 0.72], [0.7, 0.72]
            ];
            arr.forEach((si, k) => {
              const sObj = data.suspects[c.suspects[si]];
              const pImg = getImg(`./assets/img/portraits/p_${sObj.key}.png`);
              const nx = x + cellSz * offsets[k][0];
              const ny = y + cellSz * offsets[k][1];
              ctx.save();
              ctx.beginPath();
              ctx.arc(nx, ny, subR, 0, Math.PI * 2);
              ctx.fillStyle = "#10172d";
              ctx.fill();
              ctx.clip();
              if (pImg.complete && pImg.naturalWidth > 0) {
                ctx.drawImage(pImg, nx - subR, ny - subR, subR * 2, subR * 2);
              }
              ctx.restore();
              ctx.beginPath();
              ctx.arc(nx, ny, subR, 0, Math.PI * 2);
              ctx.strokeStyle = "#ffd166";
              ctx.lineWidth = 1.4;
              ctx.stroke();
            });
          }
        }
      }

      // 6. Destellos animados de Pista (dorado) o Error (rojo)
      let keepAnimating = false;
      if (this.hintIdx >= 0 && now < this.hintUntil) {
        const hr = Math.floor(this.hintIdx / n);
        const hc = this.hintIdx % n;
        const pulse = 0.55 + 0.45 * Math.sin(now * 0.015);
        ctx.strokeStyle = `rgba(255, 209, 102, ${pulse})`;
        ctx.lineWidth = 4;
        ctx.strokeRect(pad + hc * cellSz + 2, pad + hr * cellSz + 2, cellSz - 4, cellSz - 4);
        keepAnimating = true;
      }
      if (this.wrongIdx >= 0 && now < this.wrongUntil) {
        const wr = Math.floor(this.wrongIdx / n);
        const wc = this.wrongIdx % n;
        ctx.fillStyle = "rgba(255, 70, 100, 0.35)";
        ctx.fillRect(pad + wc * cellSz, pad + wr * cellSz, cellSz, cellSz);
        ctx.strokeStyle = "#ff5d73";
        ctx.lineWidth = 4;
        ctx.strokeRect(pad + wc * cellSz + 2, pad + wr * cellSz + 2, cellSz - 4, cellSz - 4);
        keepAnimating = true;
      }

      ctx.restore();
      if (keepAnimating) this.scheduleRender();
    }
  }

  return { BoardCanvas };
})();
