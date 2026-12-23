(() => {
  "use strict";

  const THEMES = [
    { id: 0, bg: "#0b1020", cyan: "#48e5ff", mag: "#ff55c3", names: { fr: "Néon", es: "Neón", en: "Neon", eu: "Neon" } },
    { id: 1, bg: "#000000", cyan: "#38f9d7", mag: "#f857a6", names: { fr: "OLED", es: "OLED", en: "OLED", eu: "OLED" } },
    { id: 2, bg: "#121215", cyan: "#d4d4d8", mag: "#f43f5e", names: { fr: "Noir", es: "Noir", en: "Noir", eu: "Noir" } },
    { id: 3, bg: "#171126", cyan: "#facc15", mag: "#fb7185", names: { fr: "Archives 80", es: "Archivo 80s", en: "80s Archive", eu: "80ko Artxiboa" } },
    { id: 4, bg: "#1b140f", cyan: "#f59e0b", mag: "#ef4444", names: { fr: "Bureau", es: "Escritorio", en: "Detective Desk", eu: "Bulegoa" } },
    { id: 5, bg: "#111814", cyan: "#4ade80", mag: "#f97316", names: { fr: "Abri", es: "Refugio", en: "Shelter", eu: "Bunker" } },
    { id: 6, bg: "#140b24", cyan: "#22d3ee", mag: "#f472b6", names: { fr: "Cyberpunk", es: "Cyberpunk", en: "Cyberpunk", eu: "Cyberpunk" } },
    { id: 7, bg: "#0d1a24", cyan: "#38bdf8", mag: "#fbbf24", names: { fr: "Pirates", es: "Piratas", en: "Pirates", eu: "Piratak" } },
    { id: 8, bg: "#111b14", cyan: "#86efac", mag: "#fde047", names: { fr: "Monde Blocs", es: "Mundo Bloques", en: "Block World", eu: "Bloke Mundua" } },
    { id: 9, bg: "#21140d", cyan: "#fb923c", mag: "#facc15", names: { fr: "Far West", es: "Salvaje Oeste", en: "Wild West", eu: "Mendebalde Basatia" } },
    { id: 10, bg: "#140f1d", cyan: "#c084fc", mag: "#fb7185", names: { fr: "Manoir Hanté", es: "Mansión Embrujada", en: "Haunted Mansion", eu: "Jauregi Sorgindua" } }
  ];

  const UI = {
    fr: {
      chooseLang: "Choisis ta langue",
      subtitle: "Enquêtes de logique dans le Quartier Néon",
      continue: "Continuer",
      campaign: "Campagne (151 affaires)",
      rush: "Rush (10 affaires)",
      daily: "Défi du jour",
      endless: "Mode infini",
      interrogation: "Interrogatoire",
      twoPlayers: "Deux joueurs",
      customize: "Passe & Thèmes",
      howto: "Comment jouer",
      settings: "Paramètres",
      howtoSteps: [
        { title: "1. L'objectif", body: "Chaque *ligne* et chaque *colonne* contient exactement une personne. La *victime* (bordure rouge) était seule dans une pièce avec *le coupable*." },
        { title: "2. Utilise les indices", body: "Combine pièces, meubles, lumière et positions. Touche un indice pour le *barrer*." },
        { title: "3. Commandes tactiles", body: "*Placer* : choisis un suspect puis touche sa case. *Appui long* : note rapide. *Pince* : zoom sur les grands plans." },
        { title: "4. Modes & Passe", body: "Joue en *Campagne*, *Rush*, *Calendrier*, *Interrogatoire* ou *2 Joueurs* pour gagner de l'XP et changer parmi *11 thèmes*." }
      ],
      solvedCount: (a, b) => `${a}/${b} résolues`,
      chaptersTitle: "Choisir une affaire",
      chapters: ["1. Quartier Néon", "2. Le Manoir", "3. Express de Nuit", "4. Le Musée", "5. Jardin d'Hiver", "6. Paquebot Aurora", "7. Base Lunaire", "8. Spéciales", "9. Campagne +"],
      caseLabel: (n) => `Affaire ${n}`,
      dailyLabel: "Défi du jour",
      endlessLabel: "Mode infini",
      rushLabel: (i) => `Rush ${i}/10`,
      interrogationLabel: "Interrogatoire",
      twoPlayersLabel: "Deux joueurs",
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
      music: "Musique",
      sound: "Effets sonores",
      diffs: ["Recrue", "Détective", "Inspecteur"],
      ranks: ["Recrue", "Agent", "Enquêteur", "Détective", "Détective Senior", "Inspecteur", "Commissaire", "Légende Néon"],
      resetProgress: "Effacer toute la progression",
      resetConfirm: "Effacer toute la progression ?",
      close: "Fermer",
      wrongTile: "Erreur ! Ce n'est pas sa place.",
      noHintsInspector: "Pas d'aide en mode Inspecteur.",
      notComplete: "Place d'abord tous les suspects.",
      hasErrors: "Il y a des erreurs sur le plan.",
      outOfLives: "Plus de vies ! On recommence.",
      hintShown: (name) => `Indice : case dorée pour ${name}.`,
      solvedIn: (t, xp) => `Résolue en ${t} · +${xp} XP`,
      calTitle: "Calendrier quotidien",
      streak: (n) => `Série : ${n} j`,
      weekdays: ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"],
      months: ["Janvier", "Février", "Mars", "Avril", "Mai", "Juin", "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"],
      custTitle: "Passe de niveaux & Thèmes",
      musicTitle: "Style de musique",
      themesTitle: "11 Thèmes visuels",
      lvlLabel: (l) => `Niveau ${l}/30`,
      endlessTitle: "Nouvelle affaire infinie",
      endlessSize: "Taille du plan",
      hardcoreLabel: "Hardcore : un suspect ment !",
      startBtn: "Commencer",
      p1: "Joueur 1 (indices impairs)",
      p2: "Joueur 2 (indices pairs)",
      askRoom: "Dans la pièce ?",
      askLit: "Éclairé ?",
      askRow: (r) => `Ligne ${r} ?`,
      askCol: (c) => `Colonne ${c} ?`,
      yes: "OUI",
      no: "NON",
      paperWin: "ÉDITION RUSH TERMINÉE !",
      paperStats: (ok, pts, t) => `${ok}/10 résolues · ${pts} pts · ${t}`,
      hardcoreWarn: "Mode Hardcore : 1 suspect ment !"
    },
    es: {
      chooseLang: "Elige el idioma",
      subtitle: "Misterios de lógica en el Distrito Neón",
      continue: "Continuar",
      campaign: "Campaña (151 casos)",
      rush: "Rush (10 casos)",
      daily: "Desafío diario",
      endless: "Modo infinito",
      interrogation: "Interrogatorio",
      twoPlayers: "Dos jugadores",
      customize: "Pase y Temas",
      howto: "Cómo jugar",
      settings: "Ajustes",
      howtoSteps: [
        { title: "1. El objetivo", body: "En cada *fila* y en cada *columna* hay exactamente una persona. La *víctima* (borde rojo) estaba a solas en una sala con *el culpable*." },
        { title: "2. Combina las pistas", body: "Usa salas, muebles, luz y posiciones. Toca cualquier pista para *tacharla*." },
        { title: "3. Controles táctiles", body: "*Colocar*: elige un sospechoso y toca su casilla. *Pulsación larga*: nota rápida. *Pellizca*: zoom en mapas grandes." },
        { title: "4. Modos y Pase", body: "Juega en *Campaña*, *Rush*, *Calendario*, *Interrogatorio* o *2 Jugadores* para subir de nivel y elegir entre *11 temas*." }
      ],
      solvedCount: (a, b) => `${a}/${b} resueltos`,
      chaptersTitle: "Elegir caso",
      chapters: ["1. Distrito Neón", "2. La Mansión", "3. Expreso Nocturno", "4. El Museo", "5. Jardín de Invierno", "6. Crucero Aurora", "7. Base Lunar", "8. Especiales", "9. Campaña +"],
      caseLabel: (n) => `Caso ${n}`,
      dailyLabel: "Desafío diario",
      endlessLabel: "Modo infinito",
      rushLabel: (i) => `Rush ${i}/10`,
      interrogationLabel: "Interrogatorio",
      twoPlayersLabel: "Dos jugadores",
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
      music: "Música",
      sound: "Efectos",
      diffs: ["Recluta", "Detective", "Inspector"],
      ranks: ["Recluta", "Agente", "Investigador", "Detective", "Detective Sénior", "Inspector", "Comisario", "Leyenda Neón"],
      resetProgress: "Borrar todo el progreso",
      resetConfirm: "¿Borrar todo el progreso?",
      close: "Cerrar",
      wrongTile: "¡Error! Ese no es su sitio.",
      noHintsInspector: "En modo Inspector no hay pistas extra.",
      notComplete: "Coloca primero a todos los sospechosos.",
      hasErrors: "Hay errores en el tablero.",
      outOfLives: "¡Sin vidas! Empezamos de nuevo.",
      hintShown: (name) => `Pista: casilla dorada para ${name}.`,
      solvedIn: (t, xp) => `Resuelto en ${t} · +${xp} XP`,
      calTitle: "Calendario diario",
      streak: (n) => `Racha: ${n} d`,
      weekdays: ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"],
      months: ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"],
      custTitle: "Pase de niveles y Temas",
      musicTitle: "Estilo de música",
      themesTitle: "11 Temas visuales",
      lvlLabel: (l) => `Nivel ${l}/30`,
      endlessTitle: "Nuevo caso infinito",
      endlessSize: "Tamaño del mapa",
      hardcoreLabel: "Hardcore: ¡un sospechoso miente!",
      startBtn: "Empezar",
      p1: "Jugador 1 (pistas impares)",
      p2: "Jugador 2 (pistas pares)",
      askRoom: "¿En qué sala?",
      askLit: "¿Con luz?",
      askRow: (r) => "¿Fila " + r + "?",
      askCol: (c) => "¿Columna " + c + "?",
      yes: "SÍ",
      no: "NO",
      paperWin: "¡EDICIÓN RUSH COMPLETADA!",
      paperStats: (ok, pts, t) => `${ok}/10 resueltos · ${pts} pts · ${t}`,
      hardcoreWarn: "Modo Hardcore: ¡1 sospechoso miente!"
    },
    en: {
      chooseLang: "Choose your language",
      subtitle: "Logic mysteries in the Neon District",
      continue: "Continue",
      campaign: "Campaign (151 cases)",
      rush: "Rush (10 cases)",
      daily: "Daily Challenge",
      endless: "Endless Mode",
      interrogation: "Interrogation",
      twoPlayers: "Two Players",
      customize: "Pass & Themes",
      howto: "How to play",
      settings: "Settings",
      howtoSteps: [
        { title: "1. The Goal", body: "Every *row* and *column* holds one person. The *victim* (red border) was alone in a room with *the killer*." },
        { title: "2. Combine Clues", body: "Use rooms, furniture, lighting, and positions. Tap any clue to *cross it out*." },
        { title: "3. Touch Controls", body: "*Place*: pick a suspect and tap a tile. *Long-press*: quick note. *Pinch*: zoom on larger grids." },
        { title: "4. Modes & Pass", body: "Play *Campaign*, *Rush*, *Calendar*, *Interrogation*, or *2 Players* to earn XP and switch between *11 themes*." }
      ],
      solvedCount: (a, b) => `${a}/${b} solved`,
      chaptersTitle: "Pick a Case",
      chapters: ["1. Neon District", "2. The Mansion", "3. Night Express", "4. City Museum", "5. Winter Garden", "6. Aurora Liner", "7. Moon Base", "8. Specials", "9. Campaign +"],
      caseLabel: (n) => `Case ${n}`,
      dailyLabel: "Daily Challenge",
      endlessLabel: "Endless Mode",
      rushLabel: (i) => `Rush ${i}/10`,
      interrogationLabel: "Interrogation",
      twoPlayersLabel: "Two Players",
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
      music: "Music",
      sound: "Sound SFX",
      diffs: ["Rookie", "Detective", "Inspector"],
      ranks: ["Rookie", "Agent", "Investigator", "Detective", "Senior Detective", "Inspector", "Commissioner", "Neon Legend"],
      resetProgress: "Erase all progress",
      resetConfirm: "Erase all progress?",
      close: "Close",
      wrongTile: "Wrong! That spot belongs to someone else.",
      noHintsInspector: "No hints in Inspector mode.",
      notComplete: "Place all suspects first.",
      hasErrors: "There are mistakes on the board.",
      outOfLives: "Out of lives! Restarting case.",
      hintShown: (name) => `Hint: golden tile for ${name}.`,
      solvedIn: (t, xp) => `Solved in ${t} · +${xp} XP`,
      calTitle: "Daily Calendar",
      streak: (n) => `Streak: ${n}d`,
      weekdays: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
      custTitle: "Level Pass & Themes",
      musicTitle: "Music Style",
      themesTitle: "11 Visual Themes",
      lvlLabel: (l) => `Level ${l}/30`,
      endlessTitle: "New Endless Case",
      endlessSize: "Grid Size",
      hardcoreLabel: "Hardcore: one suspect lies!",
      startBtn: "Start",
      p1: "Player 1 (odd clues)",
      p2: "Player 2 (even clues)",
      askRoom: "In which room?",
      askLit: "Lit square?",
      askRow: (r) => `Row ${r}?`,
      askCol: (c) => `Col ${c}?`,
      yes: "YES",
      no: "NO",
      paperWin: "RUSH EDITION COMPLETE!",
      paperStats: (ok, pts, t) => `${ok}/10 solved · ${pts} pts · ${t}`,
      hardcoreWarn: "Hardcore Mode: 1 suspect lies!"
    },
    eu: {
      chooseLang: "Aukeratu hizkuntza",
      subtitle: "Logika misterioak Neon Barrutian",
      continue: "Jarraitu",
      campaign: "Kanpaina (151 kasu)",
      rush: "Rush (10 kasu)",
      daily: "Eguneko erronka",
      endless: "Modu infinitua",
      interrogation: "Galdeketa",
      twoPlayers: "Bi jokalari",
      customize: "Pasea eta Gaiak",
      howto: "Nola jokatu",
      settings: "Ezarpenak",
      howtoSteps: [
        { title: "1. Helburua", body: "*Errenkada* eta *zutabe* bakoitzean pertsona bakarra dago. *Biktima* (ertz gorria) *errudunarekin* bakarrik zegoen gelan." },
        { title: "2. Konbinatu aztarnak", body: "Erabili gelak, altzariak, argia eta posizioak. Ukitu aztarna bat *marratzeko*." },
        { title: "3. Ukipen-kontrolak", body: "*Kokatu*: aukeratu susmagarria eta ukitu laukia. *Sakatuta mantendu*: ohar azkarra. *Atzimurkatu*: zooma." },
        { title: "4. Moduak eta Pasea", body: "Jokatu *Kanpaina*, *Rush*, *Egutegia*, *Galdeketa* edo *2 Jokalari* XP irabazteko eta *11 gai* aldatzeko." }
      ],
      solvedCount: (a, b) => `${a}/${b} ebatzita`,
      chaptersTitle: "Aukeratu kasua",
      chapters: ["1. Neon Barrutia", "2. Jauregia", "3. Gaueko Espresoa", "4. Museoa", "5. Neguko Lorategia", "6. Aurora Itsasontzia", "7. Ilargi Basea", "8. Bereziak", "9. Kanpaina +"],
      caseLabel: (n) => `${n}. kasua`,
      dailyLabel: "Eguneko erronka",
      endlessLabel: "Modu infinitua",
      rushLabel: (i) => `Rush ${i}/10`,
      interrogationLabel: "Galdeketa",
      twoPlayersLabel: "Bi jokalari",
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
      music: "Musika",
      sound: "Soinu efektuak",
      diffs: ["Errekluta", "Detektibea", "Inspektorea"],
      ranks: ["Errekluta", "Agentea", "Ikertzailea", "Detektibea", "Detektibe Nagusia", "Inspektorea", "Komisarioa", "Neon Kondaira"],
      resetProgress: "Ezabatu aurrerapen guztia",
      resetConfirm: "Aurrerapen guztia ezabatu?",
      close: "Itxi",
      wrongTile: "Akatsa! Hori ez da bere lekua.",
      noHintsInspector: "Inspektore moduan ez dago laguntzarik.",
      notComplete: "Kokatu susmagarri guztiak lehenengo.",
      hasErrors: "Akatsak daude taulan.",
      outOfLives: "Bizitzarik gabe! Berriro hasiko da.",
      hintShown: (name) => `Laguntza: urrezko laukia (${name}).`,
      solvedIn: (t, xp) => `${t}-tan ebatzita · +${xp} XP`,
      calTitle: "Eguneko egutegia",
      streak: (n) => `Segida: ${n} e`,
      weekdays: ["Al", "Ar", "Az", "Og", "Or", "Lr", "Ig"],
      months: ["Urtarrila", "Otsaila", "Martxoa", "Apirila", "Maiatza", "Ekaina", "Uztaila", "Abuztua", "Iraila", "Urria", "Azaroa", "Abendua"],
      custTitle: "Maila pasea eta Gaiak",
      musicTitle: "Musika estiloa",
      themesTitle: "11 Gai bisualak",
      lvlLabel: (l) => `${l}/30 maila`,
      endlessTitle: "Kasu infinitu berria",
      endlessSize: "Maparen tamaina",
      hardcoreLabel: "Hardcore: susmagarri batek gezurra dio!",
      startBtn: "Hasi",
      p1: "1. jokalaria (bakoitiak)",
      p2: "2. jokalaria (bikoitiak)",
      askRoom: "Zein gelatan?",
      askLit: "Argiztatuta?",
      askRow: (r) => `${r}. errenkada?`,
      askCol: (c) => `${c}. zutabea?`,
      yes: "BAI",
      no: "EZ",
      paperWin: "RUSH EDIZIOA OSATUTA!",
      paperStats: (ok, pts, t) => `${ok}/10 ebatzita · ${pts} puntu · ${t}`,
      hardcoreWarn: "Hardcore modua: susmagarri batek gezurra dio!"
    }
  };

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

  const STORAGE_KEY = "leiku_pwa_save_v2";
  let DATA = null;
  let boardCanvas = null;

  let save = {
    lang: "fr",
    langChosen: false,
    diff: 1,
    sound: true,
    musicOn: false,
    musicStyle: 0,
    theme: 0,
    xp: 0,
    solved: {},
    dailySolved: {},
    lastCaseId: 0
  };

  // Estado de la partida activa
  let currentCase = null;
  let currentMode = "campaign"; // campaign | daily | endless | rush | interrogation | twoplayers
  let currentDailyKey = null;
  let selectedChapter = 0;
  let selectedSuspect = 0;
  let activePlayer = 1; // para modo 2 jugadores
  let interrogationLogs = []; // respuestas acumuladas en modo Interrogatorio
  let endlessSize = 4;
  let rushState = null; // { idx, results:[], score, startMs, mistakes }
  let tool = "place";
  let gridState = [];
  let crossedClues = new Set();
  let history = [];
  let lives = 3;
  let startTime = 0;
  let timerId = null;

  const $ = (id) => document.getElementById(id);

  function loadSave() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem("leiku_pwa_save_v1");
      if (raw) save = { ...save, ...JSON.parse(raw) };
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

  function getLevelInfo() {
    const level = Math.min(30, 1 + Math.floor((save.xp || 0) / 200));
    const inLevelXp = (save.xp || 0) % 200;
    const rankIdx = Math.min(7, Math.floor((level - 1) / 4));
    return { level, inLevelXp, pct: level >= 30 ? 100 : Math.round((inLevelXp / 200) * 100), rankIdx };
  }

  function applyTheme(themeIdx) {
    const th = THEMES[themeIdx] || THEMES[0];
    document.documentElement.style.setProperty("--bg", th.bg);
    document.documentElement.style.setProperty("--cyan", th.cyan);
    document.documentElement.style.setProperty("--magenta", th.mag);
    const menuBg = document.querySelector("#screen-menu .bg-cover");
    if (menuBg) {
      if (th.id >= 5) {
        menuBg.style.backgroundImage = `url("./assets/img/themes/tb${th.id - 5}.webp")`;
      } else {
        menuBg.style.backgroundImage = `url("./assets/img/ui/bg_menu.webp"), url("./assets/img/bg_title.jpg")`;
      }
    }
    if (boardCanvas) boardCanvas.scheduleRender();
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
    el._tid = setTimeout(() => el.classList.add("hidden"), 2500);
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
    $("btn-rush").textContent = L.rush;
    $("btn-daily").textContent = L.daily;
    $("btn-endless").textContent = L.endless;
    $("btn-interrogation").textContent = L.interrogation;
    $("btn-twoplayers").textContent = L.twoPlayers;
    $("btn-customize").textContent = L.customize;
    $("btn-settings").textContent = L.settings;
    $("howto-title").textContent = L.howto;
    $("menu-howto-title").textContent = L.howto;
    $("btn-close-howto").textContent = L.close;

    const renderHowto = (container) => {
      container.innerHTML = "";
      L.howtoSteps.forEach((step) => {
        const box = document.createElement("div");
        box.className = "howto-step";
        box.innerHTML = `<h3>${step.title}</h3><p>${formatClueHtml(step.body)}</p>`;
        container.appendChild(box);
      });
    };
    renderHowto($("howto-body"));
    renderHowto($("menu-howto-body"));

    const solvedN = Object.keys(save.solved).length;
    const lv = getLevelInfo();
    $("menu-stats").textContent = DATA ? `${L.solvedCount(solvedN, DATA.cases.length)} · ${L.lvlLabel(lv.level)}` : "";
    $("chapters-title").textContent = L.chaptersTitle;
    $("cal-title").textContent = L.calTitle;
    $("cust-title").textContent = L.custTitle;
    $("cust-music-title").textContent = L.musicTitle;
    $("cust-themes-title").textContent = L.themesTitle;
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
    $("lbl-set-music").textContent = L.music;
    $("lbl-set-sound").textContent = L.sound;
    $("diff-0").textContent = L.diffs[0];
    $("diff-1").textContent = L.diffs[1];
    $("diff-2").textContent = L.diffs[2];
    $("btn-reset-progress").textContent = L.resetProgress;
    $("btn-close-settings").textContent = L.close;
    $("endless-modal-title").textContent = L.endlessTitle;
    $("lbl-endless-size").textContent = L.endlessSize;
    $("lbl-hardcore").textContent = L.hardcoreLabel;
    $("btn-start-endless").textContent = L.startBtn;
    $("btn-close-endless").textContent = L.close;
    $("btn-p1").textContent = L.p1;
    $("btn-p2").textContent = L.p2;
    $("btn-close-paper").textContent = L.backMenu;

    document.querySelectorAll("#set-lang-group .seg-btn").forEach((b) => b.classList.toggle("active", b.dataset.lang === save.lang));
    document.querySelectorAll("#set-diff-group .seg-btn").forEach((b) => b.classList.toggle("active", Number(b.dataset.diff) === save.diff));
    document.querySelectorAll("#set-sound-group .seg-btn").forEach((b) => b.classList.toggle("active", (b.dataset.sound === "1") === Boolean(save.sound)));
    document.querySelectorAll("#set-music-group .seg-btn").forEach((b) => b.classList.toggle("active", (b.dataset.musicOn === "1") === Boolean(save.musicOn)));
    document.querySelectorAll("#cust-music-group .seg-btn").forEach((b) => b.classList.toggle("active", Number(b.dataset.music) === save.musicStyle));

    if (window.LeikuAudio) {
      window.LeikuAudio.setEnabled(save.sound);
      window.LeikuAudio.setMusicStyle(save.musicStyle);
      window.LeikuAudio.setMusicEnabled(save.musicOn);
    }
    applyTheme(save.theme);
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
      btn.onclick = () => { selectedChapter = idx; renderChapters(); };
      tabs.appendChild(btn);
    });

    const banner = $("chapter-banner");
    banner.style.backgroundImage = `url("./assets/img/chapters/ch_${selectedChapter}.webp")`;
    banner.innerHTML = `<span>${L.chapters[selectedChapter] || ""}</span>`;

    const grid = $("cases-grid");
    grid.innerHTML = "";
    DATA.cases.filter((c) => c.chapter === selectedChapter).forEach((c) => {
      const card = document.createElement("button");
      const isSolved = Boolean(save.solved[c.id]);
      card.className = "case-card" + (isSolved ? " solved" : "");
      card.innerHTML = `<span class="case-num">${L.caseLabel(c.id + 1)}</span><span class="case-sub">${c.n}×${c.n}${isSolved ? " · ✓" : ""}</span>`;
      card.onclick = () => startCaseObj(c, "campaign");
      grid.appendChild(card);
    });
  }

  function renderCalendar() {
    const L = t();
    const now = new Date();
    const y = now.getFullYear();
    const m = now.getMonth();
    const todayD = now.getDate();

    $("cal-month-label").textContent = `${L.months[m]} ${y}`;
    const streakN = Object.keys(save.dailySolved || {}).length;
    $("cal-streak").textContent = L.streak(streakN);

    const wd = $("cal-weekdays");
    wd.innerHTML = "";
    L.weekdays.forEach((w) => {
      const sp = document.createElement("span");
      sp.textContent = w;
      wd.appendChild(sp);
    });

    const daysEl = $("cal-days");
    daysEl.innerHTML = "";
    const firstDay = new Date(y, m, 1).getDay(); // 0=Dom..6=Sab
    const startOffset = save.lang === "en" ? firstDay : (firstDay + 6) % 7;
    const daysInMonth = new Date(y, m + 1, 0).getDate();

    for (let i = 0; i < startOffset; i++) {
      daysEl.appendChild(document.createElement("div"));
    }
    for (let d = 1; d <= daysInMonth; d++) {
      const key = `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
      const btn = document.createElement("button");
      const isFuture = d > todayD;
      const isSolved = Boolean(save.dailySolved && save.dailySolved[key]);
      btn.className = "cal-day" + (d === todayD ? " today" : "") + (isSolved ? " solved" : "") + (isFuture ? " future" : "");
      btn.innerHTML = `<span>${d}</span>${isSolved ? "<small>✓</small>" : ""}`;
      btn.onclick = () => {
        const seed = y * 10000 + (m + 1) * 100 + d;
        currentDailyKey = key;
        const c = window.LeikuGenerator.generateCase(DATA, { n: 5, seed });
        startCaseObj(c, "daily");
      };
      daysEl.appendChild(btn);
    }
  }

  function renderCustomize() {
    const L = t();
    const lv = getLevelInfo();
    $("cust-level-badge").textContent = L.lvlLabel(lv.level);
    $("cust-rank").textContent = L.ranks[lv.rankIdx];
    $("cust-xp-text").textContent = `${save.xp || 0} XP`;
    $("cust-xp-fill").style.width = `${lv.pct}%`;

    const grid = $("themes-grid");
    grid.innerHTML = "";
    THEMES.forEach((th) => {
      const card = document.createElement("button");
      card.className = "theme-card" + (save.theme === th.id ? " active" : "");
      card.innerHTML = `<img src="./assets/img/themes/tc${th.id}.webp" alt="" /><span>${th.names[save.lang]}</span>`;
      card.onclick = () => {
        save.theme = th.id;
        persistSave();
        applyTheme(th.id);
        renderCustomize();
        if (window.LeikuAudio) window.LeikuAudio.playSelect();
      };
      grid.appendChild(card);
    });
  }

  function startRush() {
    rushState = { idx: 0, results: [], score: 0, startMs: Date.now(), mistakes: 0 };
    launchNextRushCase();
  }

  function launchNextRushCase() {
    const seed = Math.floor(Date.now() / 1000) + rushState.idx * 7919;
    const n = rushState.idx < 5 ? 4 : 5;
    rushState.mistakes = 0;
    const c = window.LeikuGenerator.generateCase(DATA, { n, seed });
    startCaseObj(c, "rush");
  }

  function finishRush() {
    if (timerId) { clearInterval(timerId); timerId = null; }
    const L = t();
    const elapsed = formatTime(Date.now() - rushState.startMs);
    const okCount = rushState.results.filter(Boolean).length;
    const gainedXp = okCount * 40;
    save.xp = (save.xp || 0) + gainedXp;
    persistSave();

    $("paper-headline").textContent = L.paperWin;
    $("paper-stats").textContent = L.paperStats(okCount, rushState.score, elapsed);
    const grid = $("paper-grid");
    grid.innerHTML = "";
    for (let i = 0; i < 10; i++) {
      const slot = document.createElement("div");
      const ok = rushState.results[i];
      slot.className = "paper-slot " + (ok ? "ok" : "fail");
      slot.textContent = `#${i + 1} ${ok ? "✓" : "✕"}`;
      grid.appendChild(slot);
    }
    if (window.LeikuAudio) window.LeikuAudio.playVictory();
    $("modal-rush-paper").classList.remove("hidden");
  }

  function startCaseObj(caseObj, mode = "campaign") {
    currentCase = caseObj;
    currentMode = mode;
    if (mode === "campaign" && caseObj.id >= 0) {
      save.lastCaseId = caseObj.id;
      persistSave();
    }
    const n = currentCase.n;
    gridState = Array.from({ length: n * n }, () => ({ suspect: null, x: false, notes: new Set() }));
    crossedClues = new Set();
    interrogationLogs = [];
    history = [];
    selectedSuspect = 0;
    activePlayer = 1;
    tool = "place";
    lives = mode === "rush" ? 3 : save.diff === 2 ? 3 : 0;
    startTime = mode === "rush" && rushState ? rushState.startMs : Date.now();

    if (timerId) clearInterval(timerId);
    timerId = setInterval(() => {
      $("game-timer").textContent = formatTime(Date.now() - startTime);
    }, 500);

    $("two-player-bar").classList.toggle("hidden", mode !== "twoplayers");
    $("interrogation-bar").classList.toggle("hidden", mode !== "interrogation");
    $("btn-p1").classList.add("active");
    $("btn-p2").classList.remove("active");

    updateToolButtons();
    renderGameHeader();
    showScreen("screen-game");
    if (boardCanvas) {
      boardCanvas.resetView();
      boardCanvas.resize();
    }
    renderBoard();
    renderSuspects();
    renderInterrogationBar();
    renderClues();
    if (currentCase.hardcore) toast(t().hardcoreWarn);
  }

  function renderGameHeader() {
    const L = t();
    let title = L.caseLabel(Math.max(1, currentCase.id + 1));
    if (currentMode === "daily") title = L.dailyLabel;
    else if (currentMode === "endless") title = L.endlessLabel + (currentCase.hardcore ? " · Hardcore" : "");
    else if (currentMode === "rush" && rushState) title = L.rushLabel(rushState.idx + 1);
    else if (currentMode === "interrogation") title = L.interrogationLabel;
    else if (currentMode === "twoplayers") title = L.twoPlayersLabel;

    $("game-case-title").textContent = title;
    $("game-meta").textContent = `${currentCase.n}×${currentCase.n} · ${L.diffs[save.diff]}`;
    $("game-lives").textContent = lives > 0 ? "♥".repeat(lives) : "";
    $("game-timer").textContent = formatTime(Date.now() - startTime);
  }

  function updateToolButtons() {
    $("tool-place").classList.toggle("active", tool === "place");
    $("tool-x").classList.toggle("active", tool === "x");
    $("tool-note").classList.toggle("active", tool === "note");
  }

  function renderBoard() {
    if (boardCanvas) boardCanvas.scheduleRender();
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
      chip.className = "suspect-chip" + (idx === selectedSuspect ? " selected" : "") + (isVictim ? " victim" : "") + (placedSet.has(idx) ? " placed" : "");
      const label = sObj.names[save.lang] + (isVictim ? ` (${L.victimTag})` : "");
      chip.innerHTML = `<img src="./assets/img/portraits/p_${sObj.key}.png" alt="" /><span>${label}</span>`;
      chip.onclick = () => {
        selectedSuspect = idx;
        tool = "place";
        if (window.LeikuAudio) window.LeikuAudio.playSelect();
        updateToolButtons();
        renderSuspects();
        if (currentMode === "interrogation") renderInterrogationBar();
      };
      bar.appendChild(chip);
    });
  }

  function renderInterrogationBar() {
    const bar = $("interrogation-bar");
    if (currentMode !== "interrogation" || !currentCase) {
      bar.innerHTML = "";
      return;
    }
    const c = currentCase;
    const L = t();
    const k = selectedSuspect;
    const sObj = DATA.suspects[c.suspects[k]];
    const trueR = c.solR[k];
    const trueC = c.solC[k];
    const trueRoomIdx = Number(c.rooms[trueR * c.n + trueC]);
    const trueRoomName = DATA.rooms[c.roomIds[trueRoomIdx]].names[save.lang];
    const trueLit = c.lit[trueR * c.n + trueC] === "1";

    bar.innerHTML = "";
    const addQ = (label, answerText) => {
      const b = document.createElement("button");
      b.className = "ask-btn";
      b.textContent = label;
      b.onclick = () => {
        interrogationLogs.unshift({ key: sObj.key, name: sObj.names[save.lang], text: `${label} → *${answerText}*` });
        if (window.LeikuAudio) window.LeikuAudio.playSelect();
        renderClues();
      };
      bar.appendChild(b);
    };

    addQ(L.askRoom, trueRoomName);
    addQ(L.askLit, trueLit ? L.yes : L.no);
    for (let r = 0; r < c.n; r++) {
      addQ(L.askRow(r + 1), trueR === r ? L.yes : L.no);
    }
    for (let col = 0; col < c.n; col++) {
      addQ(L.askCol(col + 1), trueC === col ? L.yes : L.no);
    }
  }

  function renderClues() {
    const c = currentCase;
    const list = $("clues-list");
    list.innerHTML = "";

    if (currentMode === "interrogation") {
      interrogationLogs.forEach((log) => {
        const item = document.createElement("div");
        item.className = "clue-item";
        item.innerHTML = `<img src="./assets/img/portraits/p_${log.key}.png" alt="" /><div><strong>${log.name}:</strong> ${formatClueHtml(log.text)}</div>`;
        list.appendChild(item);
      });
      return;
    }

    const arr = c.clues[save.lang] || c.clues.fr;
    arr.forEach((txt, idx) => {
      // En modo Dos Jugadores, P1 ve pistas impares (idx par) y P2 ve pistas pares (idx impar)
      if (currentMode === "twoplayers") {
        if (activePlayer === 1 && idx % 2 !== 0) return;
        if (activePlayer === 2 && idx % 2 !== 1) return;
      }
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

  function onCellLongPress(idx) {
    const st = gridState[idx];
    if (st.suspect !== null) return;
    pushHistory();
    st.x = false;
    if (st.notes.has(selectedSuspect)) st.notes.delete(selectedSuspect);
    else st.notes.add(selectedSuspect);
    if (window.LeikuAudio) window.LeikuAudio.playNote();
    renderBoard();
  }

  function onCellTap(idx) {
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
      if (window.LeikuAudio) window.LeikuAudio.playMarkX();
    } else if (tool === "note") {
      if (st.suspect === null) {
        st.x = false;
        if (st.notes.has(selectedSuspect)) st.notes.delete(selectedSuspect);
        else st.notes.add(selectedSuspect);
        if (window.LeikuAudio) window.LeikuAudio.playNote();
      }
    } else {
      if (st.suspect === selectedSuspect) {
        st.suspect = null;
        if (window.LeikuAudio) window.LeikuAudio.playMarkX();
      } else {
        const isCorrect = c.solR[selectedSuspect] === r && c.solC[selectedSuspect] === col;
        const strictCheck = currentMode === "rush" || save.diff === 0 || save.diff === 2;
        if (!isCorrect && strictCheck) {
          history.pop();
          if (boardCanvas) boardCanvas.flashWrong(idx);
          if (window.LeikuAudio) window.LeikuAudio.playError();
          toast(t().wrongTile);
          if (lives > 0) {
            lives -= 1;
            renderGameHeader();
            if (lives <= 0) {
              if (currentMode === "rush" && rushState) {
                rushState.results.push(false);
                rushState.idx += 1;
                if (rushState.idx >= 10) finishRush();
                else setTimeout(launchNextRushCase, 600);
              } else {
                toast(t().outOfLives);
                setTimeout(() => startCaseObj(c, currentMode), 700);
              }
            }
          }
          return;
        }
        gridState.forEach((g) => { if (g.suspect === selectedSuspect) g.suspect = null; });
        st.suspect = selectedSuspect;
        st.x = false;
        st.notes.clear();
        if (window.LeikuAudio) window.LeikuAudio.playPlace();
        const placed = new Set(gridState.filter((g) => g.suspect !== null).map((g) => g.suspect));
        for (let k = 0; k < n; k++) {
          const cand = (selectedSuspect + 1 + k) % n;
          if (!placed.has(cand)) { selectedSuspect = cand; break; }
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
    if (gridState.filter((g) => g.suspect !== null).length < n) {
      if (manual) toast(t().notComplete);
      return;
    }
    for (let k = 0; k < n; k++) {
      if (gridState[c.solR[k] * n + c.solC[k]].suspect !== k) {
        if (manual) toast(t().hasErrors);
        return;
      }
    }
    onVictory();
  }

  function onVictory() {
    if (currentMode === "rush" && rushState) {
      rushState.results.push(true);
      rushState.score += 100 + lives * 30;
      rushState.idx += 1;
      if (window.LeikuAudio) window.LeikuAudio.playPlace();
      if (rushState.idx >= 10) finishRush();
      else launchNextRushCase();
      return;
    }

    if (timerId) { clearInterval(timerId); timerId = null; }
    const elapsed = formatTime(Date.now() - startTime);
    const gainedXp = currentCase.n * 25 + (currentCase.hardcore ? 60 : 0);
    save.xp = (save.xp || 0) + gainedXp;
    if (currentMode === "campaign" && currentCase.id >= 0) save.solved[currentCase.id] = true;
    if (currentMode === "daily" && currentDailyKey) {
      save.dailySolved = save.dailySolved || {};
      save.dailySolved[currentDailyKey] = true;
    }
    persistSave();

    const culpritSuspect = DATA.suspects[currentCase.suspects[currentCase.culpritIdx]];
    $("victory-portrait").src = `./assets/img/noir/pn_${culpritSuspect.key}.webp`;
    $("victory-name").textContent = culpritSuspect.names[save.lang];
    $("victory-quote").textContent = culpritSuspect.quotes[save.lang] || "";
    $("victory-summary").textContent = t().solvedIn(elapsed, gainedXp);
    if (window.LeikuAudio) window.LeikuAudio.playVictory();
    $("modal-victory").classList.remove("hidden");
  }

  function giveHint() {
    if (save.diff === 2 || currentMode === "rush") {
      toast(t().noHintsInspector);
      return;
    }
    const c = currentCase;
    const n = c.n;
    let targetK = null;
    for (let k = 0; k < n; k++) {
      if (gridState[c.solR[k] * n + c.solC[k]].suspect !== k) { targetK = k; break; }
    }
    if (targetK === null) return;
    selectedSuspect = targetK;
    renderSuspects();
    const targetIdx = c.solR[targetK] * n + c.solC[targetK];
    if (boardCanvas) boardCanvas.flashHint(targetIdx);
    if (window.LeikuAudio) window.LeikuAudio.playHint();
    toast(t().hintShown(DATA.suspects[c.suspects[targetK]].names[save.lang]));
  }

  function bindEvents() {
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

    $("btn-continue").onclick = () => startCaseObj(DATA.cases[save.lastCaseId || 0], "campaign");
    $("btn-campaign").onclick = () => { renderChapters(); showScreen("screen-chapters"); };
    $("btn-rush").onclick = startRush;
    $("btn-daily").onclick = () => { renderCalendar(); showScreen("screen-calendar"); };
    $("btn-endless").onclick = () => { applyTranslations(); $("modal-endless").classList.remove("hidden"); };
    $("btn-interrogation").onclick = () => {
      const c = window.LeikuGenerator.generateCase(DATA, { n: 4 });
      startCaseObj(c, "interrogation");
    };
    $("btn-twoplayers").onclick = () => {
      const c = window.LeikuGenerator.generateCase(DATA, { n: 5 });
      startCaseObj(c, "twoplayers");
    };
    $("btn-customize").onclick = () => { applyTranslations(); renderCustomize(); showScreen("screen-customize"); };
    $("btn-settings").onclick = () => { applyTranslations(); $("modal-settings").classList.remove("hidden"); };

    $("btn-game-howto").onclick = () => { applyTranslations(); $("modal-howto").classList.remove("hidden"); };
    $("btn-close-howto").onclick = () => $("modal-howto").classList.add("hidden");

    $("btn-back-menu").onclick = () => { applyTranslations(); showScreen("screen-menu"); };
    $("btn-back-cal").onclick = () => { applyTranslations(); showScreen("screen-menu"); };
    $("btn-back-cust").onclick = () => { applyTranslations(); showScreen("screen-menu"); };
    $("btn-back-cases").onclick = () => {
      if (currentMode === "campaign") { renderChapters(); showScreen("screen-chapters"); }
      else if (currentMode === "daily") { renderCalendar(); showScreen("screen-calendar"); }
      else { applyTranslations(); showScreen("screen-menu"); }
    };

    $("btn-p1").onclick = () => { activePlayer = 1; $("btn-p1").classList.add("active"); $("btn-p2").classList.remove("active"); renderClues(); };
    $("btn-p2").onclick = () => { activePlayer = 2; $("btn-p2").classList.add("active"); $("btn-p1").classList.remove("active"); renderClues(); };

    document.querySelectorAll("#endless-size-group .seg-btn").forEach((btn) => {
      btn.onclick = () => {
        endlessSize = Number(btn.dataset.size);
        document.querySelectorAll("#endless-size-group .seg-btn").forEach((b) => b.classList.toggle("active", b === btn));
      };
    });
    $("btn-start-endless").onclick = () => {
      $("modal-endless").classList.add("hidden");
      const hardcore = $("chk-hardcore").checked;
      const c = window.LeikuGenerator.generateCase(DATA, { n: endlessSize, hardcore });
      startCaseObj(c, "endless");
    };
    $("btn-close-endless").onclick = () => $("modal-endless").classList.add("hidden");

    $("btn-close-paper").onclick = () => {
      $("modal-rush-paper").classList.add("hidden");
      applyTranslations();
      showScreen("screen-menu");
    };

    $("tool-place").onclick = () => { tool = "place"; updateToolButtons(); };
    $("tool-x").onclick = () => { tool = "x"; updateToolButtons(); };
    $("tool-note").onclick = () => { tool = "note"; updateToolButtons(); };
    $("btn-undo").onclick = () => { if (history.length > 0) { gridState = history.pop(); renderBoard(); renderSuspects(); } };
    $("btn-hint").onclick = giveHint;
    $("btn-check").onclick = () => checkAutoWin(true);
    $("btn-zoom-reset").onclick = () => { if (boardCanvas) boardCanvas.resetView(); };

    $("btn-next-case").onclick = () => {
      $("modal-victory").classList.add("hidden");
      if (currentMode === "campaign" && currentCase.id >= 0) {
        startCaseObj(DATA.cases[(currentCase.id + 1) % DATA.cases.length], "campaign");
      } else if (currentMode === "endless") {
        startCaseObj(window.LeikuGenerator.generateCase(DATA, { n: currentCase.n, hardcore: currentCase.hardcore }), "endless");
      } else if (currentMode === "interrogation") {
        startCaseObj(window.LeikuGenerator.generateCase(DATA, { n: 4 }), "interrogation");
      } else if (currentMode === "twoplayers") {
        startCaseObj(window.LeikuGenerator.generateCase(DATA, { n: 5 }), "twoplayers");
      } else {
        applyTranslations();
        showScreen("screen-menu");
      }
    };
    $("btn-victory-menu").onclick = () => { $("modal-victory").classList.add("hidden"); applyTranslations(); showScreen("screen-menu"); };

    document.querySelectorAll("#set-lang-group .seg-btn").forEach((btn) => {
      btn.onclick = () => { save.lang = btn.dataset.lang; persistSave(); applyTranslations(); };
    });
    document.querySelectorAll("#set-diff-group .seg-btn").forEach((btn) => {
      btn.onclick = () => { save.diff = Number(btn.dataset.diff); persistSave(); applyTranslations(); };
    });
    document.querySelectorAll("#set-sound-group .seg-btn").forEach((btn) => {
      btn.onclick = () => { save.sound = btn.dataset.sound === "1"; persistSave(); applyTranslations(); };
    });
    document.querySelectorAll("#set-music-group .seg-btn").forEach((btn) => {
      btn.onclick = () => { save.musicOn = btn.dataset.musicOn === "1"; persistSave(); applyTranslations(); };
    });
    document.querySelectorAll("#cust-music-group .seg-btn").forEach((btn) => {
      btn.onclick = () => { save.musicStyle = Number(btn.dataset.music); save.musicOn = true; persistSave(); applyTranslations(); };
    });
    $("btn-reset-progress").onclick = () => {
      if (window.confirm(t().resetConfirm)) {
        save.solved = {};
        save.dailySolved = {};
        save.xp = 0;
        save.lastCaseId = 0;
        persistSave();
        applyTranslations();
        toast("OK");
      }
    };
    $("btn-close-settings").onclick = () => $("modal-settings").classList.add("hidden");

    document.addEventListener("pointerdown", () => { if (window.LeikuAudio) window.LeikuAudio.unlock(); }, { once: true });
  }

  async function init() {
    loadSave();
    bindEvents();
    applyTranslations();

    boardCanvas = new window.LeikuBoardCanvas.BoardCanvas($("board-canvas"), {
      getState: () => ({
        currentCase,
        gridState,
        data: DATA,
        lang: save.lang,
        objSprites: OBJ_SPRITES,
        themeIdx: save.theme
      }),
      onTileTap: (idx) => onCellTap(idx),
      onTileLongPress: (idx) => onCellLongPress(idx)
    });

    const resp = await fetch("./data/leiku_data.json");
    DATA = await resp.json();
    applyTranslations();

    if (save.langChosen) {
      showScreen("screen-menu");
    } else {
      document.querySelectorAll("#lang-grid .lang-btn").forEach((b) => b.classList.toggle("selected", b.dataset.lang === save.lang));
      showScreen("screen-lang");
    }

    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    }
  }

  init();
})();
