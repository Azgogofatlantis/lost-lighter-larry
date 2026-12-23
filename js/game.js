import { ROOMS } from "./rooms.js";
import { renderLighterSVG, renderGagSVG, renderPropSVG, renderRoomBackdropSVG } from "./art.js";
import { sound } from "./audio.js";

// ==================== DAILY SEED (America/Halifax) ====================
function getAtlanticDateKey() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Halifax",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).formatToParts(new Date());
  const y = parts.find((p) => p.type === "year").value;
  const m = parts.find((p) => p.type === "month").value;
  const d = parts.find((p) => p.type === "day").value;
  return y + "-" + m + "-" + d;
}

function getDailyNumber(dateKey) {
  const launch = new Date("2026-12-22T00:00:00Z").getTime();
  const cur = new Date(dateKey + "T00:00:00Z").getTime();
  const diff = Math.floor((cur - launch) / 86400000);
  return Math.max(1, diff + 1);
}

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hashString(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function shuffleWithRng(arr, rng) {
  const copy = arr.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}

// ==================== STORAGE ====================
function loadProgress() {
  const defaults = {
    streak: 0,
    lastDailyDate: null,
    dailyDoneDate: null,
    bestByRoom: {},
    lifetimeLighters: 0,
    endlessBestLighters: 0,
    endlessBestScore: 0
  };
  try {
    const raw = localStorage.getItem("lll_progress_v1");
    if (raw) return Object.assign(defaults, JSON.parse(raw));
  } catch (_) {}
  return defaults;
}

function saveProgress(data) {
  try {
    localStorage.setItem("lll_progress_v1", JSON.stringify(data));
  } catch (_) {}
}

function addLifetimeLighter() {
  progress = loadProgress();
  progress.lifetimeLighters = (progress.lifetimeLighters || 0) + 1;
  saveProgress(progress);
}

// ==================== DOM REFS ====================
const titleScreen = document.getElementById("title-screen");
const gameScreen = document.getElementById("game-screen");
const resultModal = document.getElementById("result-modal");

const lifetimeTextEl = document.getElementById("lifetime-text");
const lifetimeFillEl = document.getElementById("lifetime-fill");
const dailyBadgeEl = document.getElementById("daily-badge");
const streakPillEl = document.getElementById("streak-pill");
const dailyRoomNameEl = document.getElementById("daily-room-name");
const dailyStatusNoteEl = document.getElementById("daily-status-note");
const btnPlayDaily = document.getElementById("btn-play-daily");
const endlessBestPillEl = document.getElementById("endless-best-pill");
const btnPlayEndless = document.getElementById("btn-play-endless");
const roomGridEl = document.getElementById("room-grid");
const btnTitleMute = document.getElementById("btn-title-mute");

const btnBack = document.getElementById("btn-back");
const btnMute = document.getElementById("btn-mute");
const iconSoundOn = document.getElementById("icon-sound-on");
const iconSoundOff = document.getElementById("icon-sound-off");
const hudModeTag = document.getElementById("hud-mode-tag");
const hudRoomName = document.getElementById("hud-room-name");
const hudTimer = document.getElementById("hud-timer");
const hudScore = document.getElementById("hud-score");
const hudEndlessRun = document.getElementById("hud-endless-run");
const hudGulps = document.getElementById("hud-gulps");
const hudLarryImg = document.getElementById("hud-larry-img");
const lighterSlotsEl = document.getElementById("lighter-slots");
const gagSlotsEl = document.getElementById("gag-slots");
const btnHint = document.getElementById("btn-hint");
const hintCountEl = document.getElementById("hint-count");

const stageViewport = document.getElementById("stage-viewport");
const stageWorld = document.getElementById("stage-world");
const roomBackdropEl = document.getElementById("room-backdrop");
const roomCameosEl = document.getElementById("room-cameos");
const roomPropsEl = document.getElementById("room-props");
const roomItemsEl = document.getElementById("room-items");
const roomFxEl = document.getElementById("room-fx");
const hotboxFogEl = document.getElementById("hotbox-fog");
const roomClearFlashEl = document.getElementById("room-clear-flash");
const roomClearFlashSubEl = document.getElementById("room-clear-flash-sub");
const toastBannerEl = document.getElementById("toast-banner");
const panHintEl = document.getElementById("pan-hint");
const finishBarEl = document.getElementById("finish-bar");
const finishBarSubEl = document.getElementById("finish-bar-sub");
const btnFinishNow = document.getElementById("btn-finish-now");

const btnZoomIn = document.getElementById("btn-zoom-in");
const btnZoomOut = document.getElementById("btn-zoom-out");
const btnZoomReset = document.getElementById("btn-zoom-reset");

const resultRoomTag = document.getElementById("result-room-tag");
const resultTitle = document.getElementById("result-title");
const resultQuip = document.getElementById("result-quip");
const resultFoundCounter = document.getElementById("result-found-counter");
const resultTimeText = document.getElementById("result-time-text");
const resultScoreText = document.getElementById("result-score-text");
const sharePreviewEl = document.getElementById("share-preview");
const scoreBreakdownEl = document.getElementById("score-breakdown");
const btnShareX = document.getElementById("btn-share-x");
const btnCopyResult = document.getElementById("btn-copy-result");
const btnReplay = document.getElementById("btn-replay");
const btnNextRoom = document.getElementById("btn-next-room");
const btnResultHome = document.getElementById("btn-result-home");

// ==================== STATE ====================
const WORLD_W = 760;
const WORLD_H = 540;
let progress = loadProgress();
let state = null;
let tickInterval = null;
let toastTimeout = null;
let fogHideTimeout = null;
let sweepTimeout = null;
let lastShareText = "";

const cam = {
  x: 0,
  y: 0,
  scale: 1,
  minScale: 0.6,
  maxScale: 2.0,
  pointers: new Map(),
  dragging: false,
  dragMoved: false,
  startX: 0,
  startY: 0,
  startCamX: 0,
  startCamY: 0,
  pinchStartDist: 0,
  pinchStartScale: 1
};

// ==================== INIT TITLE ====================
function getTodayDailyInfo() {
  const dateKey = getAtlanticDateKey();
  const dailyNum = getDailyNumber(dateKey);
  const roomIdx = (dailyNum - 1) % ROOMS.length;
  return { dateKey, dailyNum, room: ROOMS[roomIdx] };
}

function syncMuteUI() {
  btnTitleMute.textContent = sound.muted ? "Sound: OFF" : "Sound: ON";
  iconSoundOn.classList.toggle("hidden", sound.muted);
  iconSoundOff.classList.toggle("hidden", !sound.muted);
}

function renderTitleScreen() {
  progress = loadProgress();
  const daily = getTodayDailyInfo();

  const life = progress.lifetimeLighters || 0;
  lifetimeTextEl.textContent = "Lifetime: " + life.toLocaleString() + " / 4,000 lighters found";
  const pct = Math.min(100, (life / 4000) * 100);
  lifetimeFillEl.style.width = (life > 0 ? Math.max(2, pct) : 0) + "%";

  dailyBadgeEl.textContent = "DAILY #" + daily.dailyNum;
  streakPillEl.textContent = "Streak: " + progress.streak;
  dailyRoomNameEl.textContent = daily.room.name;
  if (progress.dailyDoneDate === daily.dateKey) {
    dailyStatusNoteEl.textContent = "Completed today! Replay anytime or jump into Endless Hunt.";
  } else {
    dailyStatusNoteEl.textContent = "Same room for everyone today · Resets at midnight AT";
  }

  const bestL = progress.endlessBestLighters || 0;
  const bestS = progress.endlessBestScore || 0;
  endlessBestPillEl.textContent = bestL > 0
    ? ("Best: " + bestL + " lighters · " + bestS.toLocaleString() + " pts")
    : "Best: 0 lighters";

  roomGridEl.innerHTML = "";
  ROOMS.forEach((room) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "room-card";
    btn.setAttribute("role", "listitem");
    const best = progress.bestByRoom[room.id];
    btn.innerHTML = [
      '<span class="room-card__accent" style="background:' + room.accent + '"></span>',
      '<div class="room-card__top">',
      '  <span class="room-card__diff">' + room.difficulty + '</span>',
      best ? '  <span class="room-card__best">' + best.toLocaleString() + ' pts</span>' : '',
      '</div>',
      '<div class="room-card__name">' + room.name + '</div>',
      '<div class="room-card__crew">' + room.crew + '</div>',
      '<span class="room-card__play" aria-hidden="true"><svg viewBox="0 0 24 24" width="10" height="10"><path d="M7 4.5v15l12.5-7.5z" fill="currentColor"/></svg>Play</span>'
    ].join("");
    btn.addEventListener("click", () => {
      sound.unlock();
      startStandardRoom(room.id, false);
    });
    roomGridEl.appendChild(btn);
  });

  syncMuteUI();
}

// ==================== CAMERA / PAN & ZOOM ====================
function fitCameraToViewport() {
  const rect = stageViewport.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  const fitW = rect.width / WORLD_W;
  const fitH = rect.height / WORLD_H;
  cam.minScale = Math.min(fitW, fitH);
  const targetScale = rect.width < 560 ? Math.min(fitH * 0.94, fitW * 1.22) : Math.min(fitW, fitH);
  cam.scale = Math.min(cam.maxScale, Math.max(cam.minScale, targetScale));
  cam.x = (rect.width - WORLD_W * cam.scale) / 2;
  cam.y = (rect.height - WORLD_H * cam.scale) / 2;
  clampCamera();
  applyCamera();
}

function clampCamera() {
  const rect = stageViewport.getBoundingClientRect();
  const scaledW = WORLD_W * cam.scale;
  const scaledH = WORLD_H * cam.scale;
  if (scaledW <= rect.width) {
    cam.x = (rect.width - scaledW) / 2;
  } else {
    cam.x = Math.min(12, Math.max(rect.width - scaledW - 12, cam.x));
  }
  if (scaledH <= rect.height) {
    cam.y = (rect.height - scaledH) / 2;
  } else {
    cam.y = Math.min(12, Math.max(rect.height - scaledH - 12, cam.y));
  }
}

function applyCamera() {
  stageWorld.style.transform = "translate3d(" + cam.x.toFixed(1) + "px," + cam.y.toFixed(1) + "px,0) scale(" + cam.scale.toFixed(4) + ")";
}

function zoomBy(factor) {
  const rect = stageViewport.getBoundingClientRect();
  const cx = rect.width / 2;
  const cy = rect.height / 2;
  const nextScale = Math.min(cam.maxScale, Math.max(cam.minScale, cam.scale * factor));
  const ratio = nextScale / cam.scale;
  cam.x = cx - (cx - cam.x) * ratio;
  cam.y = cy - (cy - cam.y) * ratio;
  cam.scale = nextScale;
  clampCamera();
  applyCamera();
}

function setupStageGestures() {
  stageViewport.addEventListener("pointerdown", (e) => {
    sound.unlock();
    cam.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (cam.pointers.size === 1) {
      cam.dragging = true;
      cam.dragMoved = false;
      cam.startX = e.clientX;
      cam.startY = e.clientY;
      cam.startCamX = cam.x;
      cam.startCamY = cam.y;
    } else if (cam.pointers.size === 2) {
      const pts = Array.from(cam.pointers.values());
      cam.pinchStartDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      cam.pinchStartScale = cam.scale;
    }
  });

  stageViewport.addEventListener("pointermove", (e) => {
    if (!cam.pointers.has(e.pointerId)) return;
    cam.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (cam.pointers.size === 2) {
      const pts = Array.from(cam.pointers.values());
      const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      if (cam.pinchStartDist > 0) {
        const nextScale = Math.min(cam.maxScale, Math.max(cam.minScale, cam.pinchStartScale * (dist / cam.pinchStartDist)));
        const rect = stageViewport.getBoundingClientRect();
        const mx = (pts[0].x + pts[1].x) / 2 - rect.left;
        const my = (pts[0].y + pts[1].y) / 2 - rect.top;
        const ratio = nextScale / cam.scale;
        cam.x = mx - (mx - cam.x) * ratio;
        cam.y = my - (my - cam.y) * ratio;
        cam.scale = nextScale;
        cam.dragMoved = true;
        clampCamera();
        applyCamera();
      }
      return;
    }

    if (cam.dragging) {
      const dx = e.clientX - cam.startX;
      const dy = e.clientY - cam.startY;
      if (Math.hypot(dx, dy) > 8) {
        cam.dragMoved = true;
        panHintEl.style.opacity = "0";
      }
      cam.x = cam.startCamX + dx;
      cam.y = cam.startCamY + dy;
      clampCamera();
      applyCamera();
    }
  });

  const endPointer = (e) => {
    cam.pointers.delete(e.pointerId);
    if (cam.pointers.size < 2) cam.pinchStartDist = 0;
    if (cam.pointers.size === 0) cam.dragging = false;
  };
  stageViewport.addEventListener("pointerup", endPointer);
  stageViewport.addEventListener("pointercancel", endPointer);

  stageViewport.addEventListener("wheel", (e) => {
    e.preventDefault();
    zoomBy(e.deltaY < 0 ? 1.12 : 0.9);
  }, { passive: false });
}

// ==================== ROOM SETUP HELPERS ====================
function buildRoomPropsState(room, rng) {
  const shuffledProps = shuffleWithRng(room.props, rng);
  const lighterPropIds = shuffledProps.slice(0, 3).map((p) => p.id);
  const gagPropIds = shuffledProps.slice(3, 6).map((p) => p.id);

  const propState = {};
  room.props.forEach((p) => {
    propState[p.id] = { prop: p, opened: false, item: null };
  });
  lighterPropIds.forEach((pid, idx) => {
    propState[pid].item = { kind: "lighter", variant: idx, revealed: false, collected: false };
  });
  gagPropIds.forEach((pid, idx) => {
    const gagObj = room.gags[idx % room.gags.length];
    propState[pid].item = { kind: "gag", gag: gagObj, revealed: false, collected: false };
  });
  return propState;
}

function startStandardRoom(roomId, isDaily) {
  stopTimers();
  const room = ROOMS.find((r) => r.id === roomId) || ROOMS[0];
  const daily = getTodayDailyInfo();
  const seedStr = isDaily ? ("daily-" + daily.dateKey + "-" + room.id) : ("free-" + room.id + "-" + Date.now());
  const rng = mulberry32(hashString(seedStr));

  state = {
    mode: isDaily ? "daily" : "free",
    room,
    isDaily,
    dailyDateKey: daily.dateKey,
    dailyNum: daily.dailyNum,
    propState: buildRoomPropsState(room, rng),
    startedAt: Date.now(),
    lastTickAt: Date.now(),
    elapsedSec: 0,
    lightersFound: 0,
    gagsFound: 0,
    hintsUsed: 0,
    gulps: 0,
    wrongTaps: 0,
    lastWrongAt: 0,
    spotDiamond: false,
    nextGulpAt: room.gulpTimerSec,
    nextFogAt: Math.max(8, room.fogIntervalSec - 5),
    finished: false,
    rng
  };

  titleScreen.classList.remove("screen--active");
  resultModal.classList.add("hidden");
  finishBarEl.classList.add("hidden");
  roomClearFlashEl.classList.add("hidden");
  gameScreen.classList.add("screen--active");
  panHintEl.style.opacity = "1";

  hudModeTag.className = "mode-tag";
  hudModeTag.textContent = isDaily ? ("DAILY #" + daily.dailyNum) : "FREE PLAY";
  hudEndlessRun.classList.add("hidden");
  hudTimer.classList.remove("stat-chip--urgent");
  hudRoomName.textContent = room.name;

  renderRoomScene();
  updateHud();
  requestAnimationFrame(() => fitCameraToViewport());
  showToast(room.introLine, "info", 3600);

  tickInterval = setInterval(gameTick, 100);
}

function startEndlessHunt() {
  stopTimers();
  const rng = mulberry32(hashString("endless-" + Date.now() + "-" + Math.random()));
  const roomOrder = shuffleWithRng(ROOMS, rng);
  const firstRoom = roomOrder[0];

  state = {
    mode: "endless",
    isDaily: false,
    roomOrder,
    roomOrderIdx: 0,
    room: firstRoom,
    propState: buildRoomPropsState(firstRoom, rng),
    startedAt: Date.now(),
    lastTickAt: Date.now(),
    roomStartedAt: Date.now(),
    timeLeftMs: 60000,
    elapsedSec: 0,
    lightersFound: 0,
    gagsFound: 0,
    endlessLighters: 0,
    endlessGags: 0,
    endlessRoomsCleared: 0,
    endlessScore: 0,
    hintsUsed: 0,
    totalHintsUsed: 0,
    gulps: 0,
    totalGulps: 0,
    wrongTaps: 0,
    lastWrongAt: 0,
    spotDiamond: false,
    spotDiamondCount: 0,
    nextGulpAt: firstRoom.gulpTimerSec,
    nextFogAt: Math.max(7, firstRoom.fogIntervalSec - 5),
    sweeping: false,
    finished: false,
    rng
  };

  titleScreen.classList.remove("screen--active");
  resultModal.classList.add("hidden");
  finishBarEl.classList.add("hidden");
  roomClearFlashEl.classList.add("hidden");
  gameScreen.classList.add("screen--active");
  panHintEl.style.opacity = "1";

  hudModeTag.className = "mode-tag mode-tag--endless";
  hudModeTag.textContent = "ENDLESS · R1";
  hudEndlessRun.classList.remove("hidden");
  hudTimer.classList.remove("stat-chip--urgent");
  hudRoomName.textContent = firstRoom.name;

  renderRoomScene();
  updateHud();
  requestAnimationFrame(() => fitCameraToViewport());
  showToast("60s Blitz! +5s per lighter, +3s per Sight Gag, +12s per room clear!", "info", 3800);

  tickInterval = setInterval(gameTick, 100);
}

function advanceEndlessRoom() {
  if (!state || state.finished || state.mode !== "endless") return;
  state.sweeping = true;
  state.endlessRoomsCleared += 1;
  state.timeLeftMs += 12000;
  state.endlessScore += 500;
  sound.roomClear();
  updateHud();

  const nextIdx = (state.roomOrderIdx + 1) % state.roomOrder.length;
  const nextRoom = state.roomOrder[nextIdx];
  roomClearFlashSubEl.textContent = "+12s · +500 pts · Next up: " + nextRoom.name;
  roomClearFlashEl.classList.remove("hidden");

  sweepTimeout = setTimeout(() => {
    if (!state || state.finished) return;
    roomClearFlashEl.classList.add("hidden");
    state.roomOrderIdx = nextIdx;
    state.room = nextRoom;
    state.propState = buildRoomPropsState(nextRoom, state.rng);
    state.lightersFound = 0;
    state.gagsFound = 0;
    state.hintsUsed = 0;
    state.gulps = 0;
    state.spotDiamond = false;
    state.roomStartedAt = Date.now();
    // Slightly faster Couch Lock gulps each room cleared!
    const fasterGulp = Math.max(9, nextRoom.gulpTimerSec - state.endlessRoomsCleared);
    state.nextGulpAt = fasterGulp;
    state.nextFogAt = Math.max(7, nextRoom.fogIntervalSec - 5);
    state.sweeping = false;
    hotboxFogEl.classList.add("hidden");

    hudModeTag.textContent = "ENDLESS · R" + (state.endlessRoomsCleared + 1);
    hudRoomName.textContent = nextRoom.name;
    renderRoomScene();
    updateHud();
    requestAnimationFrame(() => fitCameraToViewport());
    showToast("Room #" + (state.endlessRoomsCleared + 1) + ": " + nextRoom.name + "!", "info", 2200);
  }, 900);
}

function stopTimers() {
  if (tickInterval) { clearInterval(tickInterval); tickInterval = null; }
  if (toastTimeout) { clearTimeout(toastTimeout); toastTimeout = null; }
  if (fogHideTimeout) { clearTimeout(fogHideTimeout); fogHideTimeout = null; }
  if (sweepTimeout) { clearTimeout(sweepTimeout); sweepTimeout = null; }
  hotboxFogEl.classList.add("hidden");
  roomClearFlashEl.classList.add("hidden");
}

function renderRoomScene() {
  const { room } = state;
  roomBackdropEl.innerHTML = renderRoomBackdropSVG(room.id);
  roomCameosEl.innerHTML = "";
  roomPropsEl.innerHTML = "";
  roomItemsEl.innerHTML = "";
  roomFxEl.innerHTML = "";

  room.cameos.forEach((c) => {
    const wrap = document.createElement("div");
    wrap.className = "cameo-wrap" + (c.isDiamond ? " diamond-sparkle" : "");
    wrap.dataset.cameoId = c.id;
    wrap.style.left = c.x + "px";
    wrap.style.top = c.y + "px";
    wrap.style.width = c.w + "px";
    wrap.style.height = c.h + "px";
    wrap.innerHTML = '<img src="' + c.img + '" alt="' + c.id + '" />';
    wrap.addEventListener("click", (e) => {
      e.stopPropagation();
      if (cam.dragMoved || state.finished || state.sweeping) return;
      if (c.isDiamond && !state.spotDiamond) {
        state.spotDiamond = true;
        if (state.mode === "endless") {
          state.spotDiamondCount += 1;
          state.endlessScore += 500;
          state.timeLeftMs += 4000;
        }
        sound.sightGagFound();
        spawnSparkles(c.x + c.w / 2, c.y + c.h / 2, "#4cd7ff");
        spawnFloatPop(c.x + c.w / 2, c.y + 12, state.mode === "endless" ? "+500 & +4s!" : "+500 Spot the Chiclet!", "mint");
        showToast(c.quip, "info", 3200);
        updateHud();
      } else {
        sound.lidFlip();
        showToast(c.quip, "info", 2600);
      }
    });
    roomCameosEl.appendChild(wrap);
  });

  room.props.forEach((p) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "prop-btn";
    btn.dataset.propId = p.id;
    btn.dataset.action = p.action;
    btn.setAttribute("aria-label", p.label);
    btn.style.left = p.x + "px";
    btn.style.top = p.y + "px";
    btn.style.width = p.w + "px";
    btn.style.height = p.h + "px";
    btn.innerHTML = renderPropSVG(p.type, room.accent);
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (cam.dragMoved || state.finished || state.sweeping) return;
      handlePropTap(p.id, btn);
    });
    roomPropsEl.appendChild(btn);
  });
}

function handlePropTap(propId, btnEl) {
  const entry = state.propState[propId];
  if (!entry) return;
  const p = entry.prop;
  const cx = p.x + p.w / 2;
  const cy = p.y + p.h / 2;

  if (entry.opened && entry.item && entry.item.revealed && !entry.item.collected) {
    collectItem(propId);
    return;
  }

  if (entry.opened) {
    sound.lidFlip();
    btnEl.classList.remove("prop--wrong");
    void btnEl.offsetWidth;
    btnEl.classList.add("prop--wrong");
    return;
  }

  entry.opened = true;
  btnEl.classList.remove("prop--hint-pulse");
  btnEl.classList.add("prop--open");

  if (p.action === "squash") sound.cushionThump();
  else if (p.action === "slide") sound.drawerSlide();
  else sound.lidFlip();

  if (entry.item && !entry.item.collected) {
    entry.item.revealed = true;
    renderRevealedItem(propId);
    if (entry.item.kind === "lighter") {
      showToast("Gleaming lighter under " + p.label + "! Tap to grab!", "info", 2000);
    } else {
      showToast("Stuck in gum! Tap to grab " + entry.item.gag.name, "info", 2200);
    }
  } else {
    btnEl.classList.add("prop--empty-checked", "prop--wrong");
    const now = Date.now();
    if (now - state.lastWrongAt > 650) {
      state.wrongTaps += 1;
      if (state.mode === "endless") state.endlessScore = Math.max(0, state.endlessScore - 25);
      state.lastWrongAt = now;
      sound.wrongTap();
      larryReact("sigh");
      spawnFloatPop(cx, cy - 10, "-25 pts", "bad");
      updateHud();
    }
  }
}

function renderRevealedItem(propId) {
  const entry = state.propState[propId];
  const p = entry.prop;
  const item = entry.item;
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "item-collect" + (item.kind === "gag" ? " item-collect--gag" : "");
  btn.dataset.itemPropId = propId;
  btn.style.left = (p.x + p.w / 2) + "px";
  btn.style.top = (p.y + p.h / 2 + 4) + "px";
  btn.setAttribute("aria-label", item.kind === "lighter" ? "Collect hidden lighter" : ("Collect " + item.gag.name));
  btn.innerHTML = item.kind === "lighter" ? renderLighterSVG(item.variant) : renderGagSVG(item.gag.id);
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (cam.dragMoved || state.finished || state.sweeping) return;
    collectItem(propId);
  });
  roomItemsEl.appendChild(btn);
}

function collectItem(propId) {
  const entry = state.propState[propId];
  if (!entry || !entry.item || entry.item.collected) return;
  const p = entry.prop;
  const cx = p.x + p.w / 2;
  const cy = p.y + p.h / 2;

  entry.item.collected = true;
  const itemBtn = roomItemsEl.querySelector('[data-item-prop-id="' + propId + '"]');
  if (itemBtn) {
    itemBtn.classList.add("item--collected");
    setTimeout(() => itemBtn.remove(), 440);
  }

  if (entry.item.kind === "lighter") {
    state.lightersFound += 1;
    addLifetimeLighter();
    if (state.mode === "endless") {
      state.endlessLighters += 1;
      state.endlessScore += 1000;
      state.timeLeftMs += 5000;
      sound.lighterFound(state.endlessLighters);
      larryReact("pop");
      spawnSparkles(cx, cy, "#ffbe3b");
      spawnFloatPop(cx, cy - 16, "+1,000 · +5s!", "good");
      showToast("Lighter #" + state.endlessLighters + " grabbed! (+5s)", "info", 1800);
    } else {
      sound.lighterFound(state.lightersFound);
      larryReact("pop");
      spawnSparkles(cx, cy, "#ffbe3b");
      spawnFloatPop(cx, cy - 16, "+1,000 Lighter!", "good");
      const reactions = [
        "Larry: 'One down. 3,999 still missing.'",
        "Larry: 'Two found. The couch is definitely sweating.'",
        "Larry: 'All three! Found 3 of 4,000.'"
      ];
      showToast(reactions[Math.min(2, state.lightersFound - 1)], "info", 2600);
    }
  } else {
    state.gagsFound += 1;
    sound.sightGagFound();
    spawnSparkles(cx, cy, "#ff6bd6");
    if (state.mode === "endless") {
      state.endlessGags += 1;
      state.endlessScore += 300;
      state.timeLeftMs += 3000;
      spawnFloatPop(cx, cy - 16, "+300 · +3s!", "gag");
      showToast("Sight Gag: " + entry.item.gag.name + " (+3s)!", "info", 2200);
    } else {
      spawnFloatPop(cx, cy - 16, "+300 Stuck in Gum!", "gag");
      showToast("Bonus Sight Gag: " + entry.item.gag.name + "!", "info", 2600);
    }
  }

  updateHud();

  // Completion check
  if (state.lightersFound >= 3) {
    if (state.mode === "endless") {
      advanceEndlessRoom();
    } else if (state.gagsFound >= 3) {
      setTimeout(() => finishRun(), 600);
    } else {
      finishBarSubEl.textContent = (3 - state.gagsFound) + " bonus Sight Gag" + (3 - state.gagsFound === 1 ? "" : "s") + " still stuck in gum — or wrap up now!";
      finishBarEl.classList.remove("hidden");
    }
  }
}

// ==================== TIMERS & TWISTS ====================
function gameTick() {
  if (!state || state.finished) return;
  const now = Date.now();
  const dt = now - state.lastTickAt;
  state.lastTickAt = now;

  if (state.mode === "endless") {
    if (!state.sweeping) {
      state.timeLeftMs = Math.max(0, state.timeLeftMs - dt);
      const roomElapsed = Math.floor((now - state.roomStartedAt) / 1000);
      if (state.gulps < 2 && state.lightersFound < 3 && roomElapsed >= state.nextGulpAt) {
        triggerCouchGulp();
        const fasterGulp = Math.max(9, state.room.gulpTimerSec - state.endlessRoomsCleared);
        state.nextGulpAt = roomElapsed + fasterGulp;
      }
      if (roomElapsed >= state.nextFogAt) {
        triggerHotboxFog();
        state.nextFogAt = roomElapsed + state.room.fogIntervalSec;
      }
    }
    const secLeft = state.timeLeftMs / 1000;
    hudTimer.textContent = secLeft.toFixed(1) + "s";
    hudTimer.classList.toggle("stat-chip--urgent", secLeft <= 12 && secLeft > 0);
    if (state.timeLeftMs <= 0) {
      finishRun();
    }
    return;
  }

  // Standard Daily / Free Play
  state.elapsedSec = Math.floor((now - state.startedAt) / 1000);
  hudTimer.textContent = formatTime(state.elapsedSec + state.hintsUsed * 5);

  if (state.gulps < 2 && state.lightersFound < 3 && state.elapsedSec >= state.nextGulpAt) {
    triggerCouchGulp();
    state.nextGulpAt = state.elapsedSec + state.room.gulpTimerSec;
  }
  if (state.elapsedSec >= state.nextFogAt) {
    triggerHotboxFog();
    state.nextFogAt = state.elapsedSec + state.room.fogIntervalSec;
  }
}

function triggerCouchGulp() {
  const entries = Object.values(state.propState);
  const hiddenLighters = entries.filter((e) => e.item && e.item.kind === "lighter" && !e.item.collected && !e.item.revealed);
  const emptyUnopened = entries.filter((e) => !e.opened && !e.item);
  if (hiddenLighters.length === 0 || emptyUnopened.length === 0) return;

  const fromEntry = hiddenLighters[Math.floor(state.rng() * hiddenLighters.length)];
  const toEntry = emptyUnopened[Math.floor(state.rng() * emptyUnopened.length)];

  toEntry.item = fromEntry.item;
  fromEntry.item = null;
  state.gulps += 1;
  if (state.mode === "endless") {
    state.totalGulps += 1;
    state.endlessScore = Math.max(0, state.endlessScore - 100);
  }
  sound.couchGulp();
  updateHud();

  const couchEl = roomCameosEl.querySelector('[data-cameo-id="couch_lock"]');
  if (couchEl) {
    couchEl.classList.remove("couch-gulping");
    void couchEl.offsetWidth;
    couchEl.classList.add("couch-gulping");
  }

  const x1 = fromEntry.prop.x + fromEntry.prop.w / 2;
  const y1 = fromEntry.prop.y + fromEntry.prop.h / 2;
  const x2 = toEntry.prop.x + toEntry.prop.w / 2;
  const y2 = toEntry.prop.y + toEntry.prop.h / 2;
  const mx = (x1 + x2) / 2;
  const my = Math.min(y1, y2) - 55;

  const svgWrap = document.createElement("div");
  svgWrap.className = "gulp-trail-svg";
  svgWrap.innerHTML = '<svg viewBox="0 0 760 540" xmlns="http://www.w3.org/2000/svg"><path class="gulp-trail-path" d="M ' + x1 + ' ' + y1 + ' Q ' + mx + ' ' + my + ' ' + x2 + ' ' + y2 + '"/></svg>';
  roomFxEl.appendChild(svgWrap);
  setTimeout(() => svgWrap.remove(), 2200);

  showToast("Couch Lock gulped a lighter (-100 pts) and moved it! Follow the amber trail!", "gulp", 3600);
}

function triggerHotboxFog() {
  const corners = [
    { x: 24, y: 210 },
    { x: 490, y: 210 },
    { x: 60, y: 330 },
    { x: 470, y: 330 }
  ];
  const spot = corners[Math.floor(Math.random() * corners.length)];
  hotboxFogEl.style.left = spot.x + "px";
  hotboxFogEl.style.top = spot.y + "px";
  hotboxFogEl.classList.remove("hidden");

  if (fogHideTimeout) clearTimeout(fogHideTimeout);
  fogHideTimeout = setTimeout(() => {
    hotboxFogEl.classList.add("hidden");
  }, 5200);
}

// ==================== TINFOIL HAT NAPKIN HINTS ====================
function useNapkinHint() {
  if (!state || state.finished || state.sweeping || state.hintsUsed >= 3) return;
  const entries = Object.values(state.propState);
  const target = entries.find((e) => e.item && e.item.kind === "lighter" && !e.item.collected);
  if (!target) {
    showToast("All 3 lighters in this room are already found!", "info", 2200);
    return;
  }

  state.hintsUsed += 1;
  if (state.mode === "endless") {
    state.totalHintsUsed += 1;
    state.endlessScore = Math.max(0, state.endlessScore - 150);
    state.timeLeftMs = Math.max(1000, state.timeLeftMs - 5000);
  }
  sound.hintRustle();
  updateHud();

  const btnEl = roomPropsEl.querySelector('[data-prop-id="' + target.prop.id + '"]');
  if (btnEl) {
    btnEl.classList.remove("prop--hint-pulse");
    void btnEl.offsetWidth;
    btnEl.classList.add("prop--hint-pulse");
    setTimeout(() => btnEl.classList.remove("prop--hint-pulse"), 3800);
  }

  const penText = state.mode === "endless" ? " (-150 pts, -5s)" : " (-150 pts, +5s)";
  showToast(target.prop.hint + penText, "napkin", 4400);
}

// ==================== SCORE & END SCREEN ====================
function calculateStandardScore() {
  const recordedTime = state.elapsedSec + state.hintsUsed * 5;
  const lighterPts = state.lightersFound * 1000;
  const gagPts = state.gagsFound * 300;
  const timeBonus = state.lightersFound >= 3 ? Math.max(0, 90 - recordedTime) * 15 : 0;
  const spotBonus = state.spotDiamond ? 500 : 0;
  const hintPen = state.hintsUsed * 150;
  const gulpPen = state.gulps * 100;
  const wrongPen = state.wrongTaps * 25;
  const total = Math.max(0, lighterPts + gagPts + timeBonus + spotBonus - hintPen - gulpPen - wrongPen);
  return { recordedTime, lighterPts, gagPts, timeBonus, spotBonus, hintPen, gulpPen, wrongPen, total };
}

function getStandardVerdict(recordedTime) {
  if (state.lightersFound < 3) return { title: "The couch won this round", quip: 'Mtn Dank: "Better luck next cushion."' };
  if (state.hintsUsed === 0 && recordedTime <= 35) return { title: "Barely toasted, saw everything", quip: 'Mtn Dank: "Suspiciously sharp eyes for Block 420."' };
  if (state.hintsUsed <= 1 && recordedTime <= 55) return { title: "Sharp eyes", quip: 'Mtn Dank: "Three down. 3,997 still unaccounted for."' };
  if (recordedTime <= 75) return { title: "Pleasantly distracted", quip: 'Mtn Dank: "Got them all, eventually. Respect."' };
  return { title: "Couch-adjacent", quip: 'Mtn Dank: "Took your time, but the couch did not keep them."' };
}

function getEndlessVerdict(lighters) {
  if (lighters >= 18) return { title: "Block 420 Lighter Legend", quip: 'Mtn Dank: "The couch is filing a formal complaint."' };
  if (lighters >= 12) return { title: "Cushion Conqueror", quip: 'Mtn Dank: "Larry might actually get all 4,000 back at this rate."' };
  if (lighters >= 6) return { title: "Solid Midnight Sweep", quip: 'Mtn Dank: "Respectable haul before the timer ran dry."' };
  return { title: "Couch-Adjacent Blitz", quip: 'Mtn Dank: "Warm-up round. The cushions are still winning."' };
}

function finishRun() {
  if (!state || state.finished) return;
  state.finished = true;
  stopTimers();
  finishBarEl.classList.add("hidden");
  sound.victoryFanfare();

  progress = loadProgress();

  if (state.mode === "endless") {
    const isNewBest = state.endlessLighters > (progress.endlessBestLighters || 0);
    if (isNewBest) progress.endlessBestLighters = state.endlessLighters;
    if (state.endlessScore > (progress.endlessBestScore || 0)) progress.endlessBestScore = state.endlessScore;
    saveProgress(progress);

    const roomsVisited = state.endlessRoomsCleared + 1;
    const verdict = getEndlessVerdict(state.endlessLighters);
    lastShareText = [
      "Lost Lighter Larry · Endless Hunt",
      "Found " + state.endlessLighters + " lighters across " + roomsVisited + " Block 420 rooms! 🔥",
      "Rooms cleared: " + state.endlessRoomsCleared + " | Sight Gags: " + state.endlessGags + " 🍬",
      "Score: " + state.endlessScore.toLocaleString() + " | Lifetime: " + progress.lifetimeLighters.toLocaleString() + " / 4,000",
      "How many can you grab before the couch eats them?",
      "stonedchiclets.xyz"
    ].join("\n");

    resultRoomTag.textContent = "ENDLESS LIGHTER HUNT" + (isNewBest ? " · NEW BEST!" : "");
    resultTitle.textContent = verdict.title;
    resultQuip.textContent = verdict.quip;
    resultFoundCounter.textContent = state.endlessLighters + " Lighters Found";
    resultTimeText.textContent = state.endlessRoomsCleared + " Rooms Cleared";
    resultScoreText.textContent = state.endlessScore.toLocaleString() + " pts";
    sharePreviewEl.textContent = lastShareText;

    const rows = [
      '<div class="score-row"><span>Run Lighters Found (' + state.endlessLighters + ')</span><strong>+' + (state.endlessLighters * 1000).toLocaleString() + '</strong></div>',
      '<div class="score-row score-row--bonus"><span>Rooms Cleared Bonus (' + state.endlessRoomsCleared + ')</span><strong>+' + (state.endlessRoomsCleared * 500).toLocaleString() + '</strong></div>',
      '<div class="score-row"><span>Sight Gags Stuck in Gum (' + state.endlessGags + ')</span><strong>+' + (state.endlessGags * 300).toLocaleString() + '</strong></div>',
      '<div class="score-row score-row--bonus"><span>Endless Best Lighters</span><strong>' + progress.endlessBestLighters + '</strong></div>',
      '<div class="score-row"><span>Lifetime 4,000 Progress</span><strong>' + progress.lifetimeLighters.toLocaleString() + ' / 4,000</strong></div>'
    ];
    scoreBreakdownEl.innerHTML = rows.join("");
    btnNextRoom.textContent = "Today's Daily →";
    resultModal.classList.remove("hidden");
    return;
  }

  // Standard Daily / Free Play end screen
  const sc = calculateStandardScore();
  const verdict = getStandardVerdict(sc.recordedTime);

  if (!progress.bestByRoom[state.room.id] || sc.total > progress.bestByRoom[state.room.id]) {
    progress.bestByRoom[state.room.id] = sc.total;
  }
  if (state.isDaily && state.lightersFound >= 3 && progress.dailyDoneDate !== state.dailyDateKey) {
    const yesterday = new Date(state.dailyDateKey + "T00:00:00Z");
    yesterday.setUTCDate(yesterday.getUTCDate() - 1);
    const yKey = yesterday.toISOString().slice(0, 10);
    progress.streak = progress.lastDailyDate === yKey ? progress.streak + 1 : 1;
    progress.lastDailyDate = state.dailyDateKey;
    progress.dailyDoneDate = state.dailyDateKey;
  }
  saveProgress(progress);

  const fireRow = "🔥".repeat(state.lightersFound) + "⬜".repeat(3 - state.lightersFound);
  const gumRow = "🍬".repeat(state.gagsFound) + "⬜".repeat(3 - state.gagsFound);
  const headerLine = state.isDaily
    ? ("Lost Lighter Larry #" + state.dailyNum + " · " + state.room.name)
    : ("Lost Lighter Larry · " + state.room.name);
  lastShareText = [
    headerLine,
    fireRow + "  lighters",
    gumRow + "  stuck in gum",
    "Found " + state.lightersFound + " of 4,000 | Couch ate " + state.gulps + " | " + sc.recordedTime + "s | Streak " + progress.streak,
    "How cooked was your search?",
    "stonedchiclets.xyz"
  ].join("\n");

  resultRoomTag.textContent = (state.isDaily ? ("DAILY #" + state.dailyNum) : "FREE PLAY") + " · " + state.room.name.toUpperCase();
  resultTitle.textContent = verdict.title;
  resultQuip.textContent = verdict.quip;
  resultFoundCounter.textContent = "Found " + state.lightersFound + " of 4,000";
  resultTimeText.textContent = sc.recordedTime + "s";
  resultScoreText.textContent = sc.total.toLocaleString() + " pts";
  sharePreviewEl.textContent = lastShareText;

  const rows = [
    '<div class="score-row"><span>Lighters (' + state.lightersFound + '/3)</span><strong>+' + sc.lighterPts.toLocaleString() + '</strong></div>',
    '<div class="score-row"><span>Sight Gags Stuck in Gum (' + state.gagsFound + '/3)</span><strong>+' + sc.gagPts.toLocaleString() + '</strong></div>',
    '<div class="score-row score-row--bonus"><span>Time Bonus (under 90s par)</span><strong>+' + sc.timeBonus.toLocaleString() + '</strong></div>'
  ];
  if (sc.spotBonus > 0) rows.push('<div class="score-row score-row--bonus"><span>Spot the Chiclet (Diamond #50)</span><strong>+' + sc.spotBonus + '</strong></div>');
  if (sc.hintPen > 0) rows.push('<div class="score-row score-row--neg"><span>Tinfoil Hat Hints (' + state.hintsUsed + ')</span><strong>−' + sc.hintPen + '</strong></div>');
  if (sc.gulpPen > 0) rows.push('<div class="score-row score-row--neg"><span>Couch Lock Gulps (' + state.gulps + ')</span><strong>−' + sc.gulpPen + '</strong></div>');
  if (sc.wrongPen > 0) rows.push('<div class="score-row score-row--neg"><span>Empty Prop Taps (' + state.wrongTaps + ')</span><strong>−' + sc.wrongPen + '</strong></div>');
  rows.push('<div class="score-row"><span>Lifetime 4,000 Progress</span><strong>' + progress.lifetimeLighters.toLocaleString() + ' / 4,000</strong></div>');
  scoreBreakdownEl.innerHTML = rows.join("");

  btnNextRoom.textContent = "Next Room →";
  resultModal.classList.remove("hidden");
}

// ==================== HUD & VISUAL FX HELPERS ====================
function updateHud() {
  if (!state) return;
  if (state.mode === "endless") {
    hudScore.textContent = state.endlessScore.toLocaleString() + " pts";
    hudEndlessRun.textContent = "Run: " + state.endlessLighters + " 🔥";
    hudGulps.textContent = "Gulps: " + state.gulps + "/2";
    hudTimer.textContent = (state.timeLeftMs / 1000).toFixed(1) + "s";
  } else {
    const sc = calculateStandardScore();
    hudScore.textContent = sc.total.toLocaleString() + " pts";
    hudGulps.textContent = "Gulps: " + state.gulps + "/2";
    hudTimer.textContent = formatTime(sc.recordedTime);
  }

  const left = 3 - state.hintsUsed;
  hintCountEl.textContent = left + (state.mode === "endless" ? " left · -5s" : " left · -150");
  btnHint.disabled = left <= 0 || state.lightersFound >= 3;

  lighterSlotsEl.innerHTML = "";
  for (let i = 0; i < 3; i++) {
    const pill = document.createElement("span");
    pill.className = "slot-pill" + (i < state.lightersFound ? " slot-pill--filled" : "");
    if (i < state.lightersFound) pill.innerHTML = renderLighterSVG(i, true);
    lighterSlotsEl.appendChild(pill);
  }

  gagSlotsEl.innerHTML = "";
  for (let i = 0; i < 3; i++) {
    const pill = document.createElement("span");
    pill.className = "slot-pill" + (i < state.gagsFound ? " slot-pill--gag-filled" : "");
    if (i < state.gagsFound) {
      const gagObj = state.room.gags[i % state.room.gags.length];
      pill.innerHTML = renderGagSVG(gagObj.id, true);
    }
    gagSlotsEl.appendChild(pill);
  }
}

function larryReact(kind) {
  hudLarryImg.classList.remove("larry-pop", "larry-sigh");
  void hudLarryImg.offsetWidth;
  hudLarryImg.classList.add(kind === "pop" ? "larry-pop" : "larry-sigh");
  setTimeout(() => hudLarryImg.classList.remove("larry-pop", "larry-sigh"), 450);
}

function spawnFloatPop(x, y, text, variant) {
  const el = document.createElement("div");
  el.className = "float-pop float-pop--" + variant;
  el.style.left = x + "px";
  el.style.top = y + "px";
  el.textContent = text;
  roomFxEl.appendChild(el);
  setTimeout(() => el.remove(), 1150);
}

function spawnSparkles(x, y, color) {
  for (let i = 0; i < 12; i++) {
    const dot = document.createElement("span");
    dot.className = "sparkle-dot";
    const angle = (Math.PI * 2 * i) / 12 + Math.random() * 0.35;
    const dist = 28 + Math.random() * 38;
    dot.style.left = x + "px";
    dot.style.top = y + "px";
    dot.style.background = color;
    dot.style.color = color;
    dot.style.setProperty("--dx", (Math.cos(angle) * dist).toFixed(1) + "px");
    dot.style.setProperty("--dy", (Math.sin(angle) * dist).toFixed(1) + "px");
    roomFxEl.appendChild(dot);
    setTimeout(() => dot.remove(), 650);
  }
}

function showToast(msg, variant = "info", ms = 3000) {
  toastBannerEl.textContent = msg;
  toastBannerEl.className = "toast-banner toast-banner--" + variant;
  if (toastTimeout) clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toastBannerEl.classList.add("hidden");
  }, ms);
}

function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
}

function goHome() {
  stopTimers();
  resultModal.classList.add("hidden");
  gameScreen.classList.remove("screen--active");
  titleScreen.classList.add("screen--active");
  renderTitleScreen();
}

// ==================== WIRE EVENTS ====================
btnPlayDaily.addEventListener("click", () => {
  sound.unlock();
  const daily = getTodayDailyInfo();
  startStandardRoom(daily.room.id, true);
});

btnPlayEndless.addEventListener("click", () => {
  sound.unlock();
  startEndlessHunt();
});

btnTitleMute.addEventListener("click", () => {
  sound.toggleMute();
  syncMuteUI();
});

btnMute.addEventListener("click", () => {
  sound.toggleMute();
  syncMuteUI();
});

btnBack.addEventListener("click", goHome);
btnHint.addEventListener("click", useNapkinHint);
btnFinishNow.addEventListener("click", finishRun);

btnZoomIn.addEventListener("click", () => zoomBy(1.22));
btnZoomOut.addEventListener("click", () => zoomBy(0.82));
btnZoomReset.addEventListener("click", fitCameraToViewport);

hotboxFogEl.addEventListener("click", (e) => {
  e.stopPropagation();
  if (cam.dragMoved) return;
  sound.fogFan();
  hotboxFogEl.classList.add("hidden");
  showToast("Fanned away Hotbox Ghost's fog!", "info", 1800);
});

btnShareX.addEventListener("click", () => {
  const url = "https://x.com/intent/tweet?text=" + encodeURIComponent(lastShareText);
  window.open(url, "_blank", "noopener,noreferrer");
});

btnCopyResult.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(lastShareText);
    btnCopyResult.textContent = "Copied!";
    setTimeout(() => { btnCopyResult.textContent = "Copy Result"; }, 1800);
  } catch (_) {
    showToast("Copy unavailable — use Share on X!", "info", 2200);
  }
});

btnReplay.addEventListener("click", () => {
  if (!state) return;
  if (state.mode === "endless") startEndlessHunt();
  else startStandardRoom(state.room.id, state.isDaily);
});

btnNextRoom.addEventListener("click", () => {
  if (!state) return;
  if (state.mode === "endless") {
    const daily = getTodayDailyInfo();
    startStandardRoom(daily.room.id, true);
  } else {
    const idx = ROOMS.findIndex((r) => r.id === state.room.id);
    const next = ROOMS[(idx + 1) % ROOMS.length];
    startStandardRoom(next.id, false);
  }
});

btnResultHome.addEventListener("click", goHome);

window.addEventListener("resize", () => {
  if (gameScreen.classList.contains("screen--active")) {
    fitCameraToViewport();
  }
});

setupStageGestures();
renderTitleScreen();

// ==================== DOUBLE-TAP / PINCH ZOOM GUARD (iPhone Safari) ====================
// Blocks browser page zoom from pinch gestures and double-taps WITHOUT delaying or
// swallowing normal taps, so rapid prop tapping stays crisp.
(function setupZoomGuards() {
  const blockGesture = (e) => { e.preventDefault(); };
  document.addEventListener("gesturestart", blockGesture, { passive: false });
  document.addEventListener("gesturechange", blockGesture, { passive: false });
  document.addEventListener("gestureend", blockGesture, { passive: false });
  document.addEventListener("dblclick", blockGesture, { passive: false });

})();

// ==================== FLIP SIDEWAYS INTRO (mobile portrait) ====================
const rotateIntroEl = document.getElementById("rotate-intro");
const btnRotatePortrait = document.getElementById("btn-rotate-portrait");
let portraitAllowed = false;
try { portraitAllowed = sessionStorage.getItem("lll_portrait_ok") === "1"; } catch (_) {}

function isMobilePortrait() {
  return window.innerHeight > window.innerWidth && window.innerWidth <= 900;
}

function syncRotateIntro() {
  const show = isMobilePortrait() && !portraitAllowed;
  rotateIntroEl.classList.toggle("hidden", !show);
}

btnRotatePortrait.addEventListener("click", () => {
  portraitAllowed = true;
  try { sessionStorage.setItem("lll_portrait_ok", "1"); } catch (_) {}
  syncRotateIntro();
});

const landscapeMq = window.matchMedia("(orientation: landscape)");
if (landscapeMq.addEventListener) landscapeMq.addEventListener("change", syncRotateIntro);
else if (landscapeMq.addListener) landscapeMq.addListener(syncRotateIntro);
window.addEventListener("orientationchange", () => setTimeout(syncRotateIntro, 60));
window.addEventListener("resize", () => {
  syncRotateIntro();
  if (gameScreen.classList.contains("screen--active")) {
    requestAnimationFrame(() => fitCameraToViewport());
  }
});
syncRotateIntro();

// ==================== FAQ / HOW TO PLAY ====================
const faqModalEl = document.getElementById("faq-modal");
function openFaq() { faqModalEl.classList.remove("hidden"); }
function closeFaq() { faqModalEl.classList.add("hidden"); }
document.getElementById("btn-faq").addEventListener("click", openFaq);
document.getElementById("btn-faq-close").addEventListener("click", closeFaq);
document.getElementById("btn-faq-close-x").addEventListener("click", closeFaq);
document.getElementById("faq-backdrop").addEventListener("click", closeFaq);
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeFaq(); });
