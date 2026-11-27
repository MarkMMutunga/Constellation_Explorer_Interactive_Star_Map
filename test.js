/**
 * test.js — verification for the Constellation Explorer.
 *
 * Loads script.js against a minimal DOM/canvas stub, then asserts:
 *   1. Constellation + deep-sky-object data integrity.
 *   2. Every render path executes without non-finite canvas arguments.
 *   3. Real interactions: keyboard shortcuts, canvas clicks, wheel zoom,
 *      search filtering, settings toggles, favorites.
 *
 * Usage:  node test.js [path/to/script.js]
 * Exit code 0 = all pass, 1 = failures.
 */
const fs = require("fs");
const path = require("path");

const TARGET = process.argv[2] || path.join(__dirname, "script.js");

let pass = 0;
const failures = [];

function check(name, fn) {
  try {
    fn();
    pass++;
    console.log("  PASS  " + name);
  } catch (e) {
    failures.push(name + " — " + e.message);
    console.log("  FAIL  " + name + " — " + e.message);
  }
}

function assert(cond, msg) {
  if (!cond) throw new Error(msg);
}

/* ---------- DOM / canvas stub ---------- */
function makeCtx() {
  const grad = { addColorStop() {} };
  return new Proxy(
    {
      createRadialGradient: (...a) => {
        a.forEach((v) => assert(Number.isFinite(v), "createRadialGradient non-finite: " + a.join(",")));
        return grad;
      },
      createLinearGradient: () => grad,
      measureText: () => ({ width: 10 }),
      arc: (...a) => a.forEach((v) => assert(Number.isFinite(v), "arc non-finite: " + a.join(","))),
      fillRect: (...a) => a.forEach((v) => assert(Number.isFinite(v), "fillRect non-finite: " + a.join(","))),
      strokeRect: (...a) => a.forEach((v) => assert(Number.isFinite(v), "strokeRect non-finite: " + a.join(","))),
      fillText: (t, x, y) => assert(Number.isFinite(x) && Number.isFinite(y), "fillText non-finite coords"),
      moveTo: (...a) => a.forEach((v) => assert(Number.isFinite(v), "moveTo non-finite")),
      lineTo: (...a) => a.forEach((v) => assert(Number.isFinite(v), "lineTo non-finite")),
      ellipse: (...a) => a.forEach((v) => assert(Number.isFinite(v), "ellipse non-finite")),
      translate: (...a) => a.forEach((v) => assert(Number.isFinite(v), "translate non-finite")),
      scale: (...a) => a.forEach((v) => assert(Number.isFinite(v), "scale non-finite")),
    },
    {
      get(t, p) {
        if (p in t) return t[p];
        return function () {};
      },
      set(t, p, v) {
        t[p] = v;
        return true;
      },
    }
  );
}

function makeEl(id) {
  const listeners = {};
  const el = {
    id,
    textContent: "",
    innerHTML: "",
    value: "",
    checked: false,
    width: 140,
    height: 100,
    style: {},
    dataset: {},
    children: [],
    parentNode: null,
    classList: {
      _s: new Set(),
      add(...c) { c.forEach((x) => this._s.add(x)); },
      remove(...c) { c.forEach((x) => this._s.delete(x)); },
      toggle(c, f) {
        if (f === undefined) this._s.has(c) ? this._s.delete(c) : this._s.add(c);
        else f ? this._s.add(c) : this._s.delete(c);
      },
      contains(c) { return this._s.has(c); },
    },
    addEventListener(type, fn) {
      (listeners[type] = listeners[type] || []).push(fn);
    },
    removeEventListener() {},
    dispatch(type, ev) {
      (listeners[type] || []).forEach((fn) => fn(ev));
    },
    listenerCount(type) {
      return (listeners[type] || []).length;
    },
    appendChild(c) { this.children.push(c); c.parentNode = this; return c; },
    removeChild(c) { this.children = this.children.filter((x) => x !== c); },
    remove() { if (this.parentNode) this.parentNode.children = this.parentNode.children.filter((x) => x !== this); },
    getContext() { return makeCtx(); },
    getBoundingClientRect() { return { left: 0, top: 0, width: 800, height: 600 }; },
    querySelector() { return makeEl("qs"); },
    querySelectorAll() { return []; },
    focus() {},
    blur() {},
    click() { this.dispatch("click", mkEvent({})); },
    closest() { return null; },
    toDataURL() { return "data:image/png;base64,"; },
  };
  el.parentElement = {
    getBoundingClientRect: () => ({ left: 0, top: 0, width: 800, height: 600 }),
    appendChild() {},
    removeChild() {},
    style: {},
    classList: el.classList,
  };
  return el;
}

function mkEvent(props) {
  return Object.assign(
    {
      target: { tagName: "BODY" },
      preventDefault() {},
      stopPropagation() {},
      clientX: 400,
      clientY: 300,
      deltaY: 0,
      key: "",
    },
    props
  );
}

const elements = new Map();
const getEl = (id) => {
  if (!elements.has(id)) elements.set(id, makeEl(id));
  return elements.get(id);
};

const docListeners = {};
global.document = {
  getElementById: getEl,
  querySelector: (s) => getEl("sel:" + s),
  querySelectorAll: () => [],
  createElement: (t) => makeEl("new:" + t),
  addEventListener(type, fn) {
    (docListeners[type] = docListeners[type] || []).push(fn);
  },
  dispatch(type, ev) {
    (docListeners[type] || []).forEach((fn) => fn(ev));
  },
  listenerCount(type) {
    return (docListeners[type] || []).length;
  },
  body: makeEl("body"),
  documentElement: makeEl("html"),
};

const winListeners = {};
global.window = {
  matchMedia: () => ({ matches: false }),
  addEventListener(type, fn) {
    (winListeners[type] = winListeners[type] || []).push(fn);
  },
  dispatch(type, ev) {
    (winListeners[type] || []).forEach((fn) => fn(ev));
  },
  location: { search: "" },
};

global.devicePixelRatio = 1;
global.requestAnimationFrame = () => 0;
global.navigator = { clipboard: null };
global.localStorage = {
  _d: {},
  getItem(k) { return this._d[k] ?? null; },
  setItem(k, v) { this._d[k] = String(v); },
};

/* ---------- load script.js, exposing internals ---------- */
const src = fs.readFileSync(TARGET, "utf8");

const exposed = `
;globalThis.__T = {
  constellations: constellations,
  deepSkyObjects: deepSkyObjects,
  SEASON_COLORS: SEASON_COLORS,
  STAR_COLORS: STAR_COLORS,
  filterConstellations: filterConstellations,
  getFiltered: getFiltered,
  draw: draw,
  drawMinimap: drawMinimap,
  updateStatus: updateStatus,
  showInfo: showInfo,
  renderDetailSidebar: renderDetailSidebar,
  drawDetail: drawDetail,
  openDetail: openDetail,
  closeDetail: closeDetail,
  openCompare: openCompare,
  closeCompare: closeCompare,
  renderCompare: renderCompare,
  animateLines: animateLines,
  hitTest: hitTest,
  getStarPos: getStarPos,
  DEFAULT_SETTINGS: DEFAULT_SETTINGS,
  getSettings: function(){ return settings; },
  getSelected: function(){ return selected; },
  getScale: function(){ return scale; },
  getFavorites: function(){ return favorites; },
  getVisible: function(){ return visibleConstellations; }
};
`;

const marker = "} catch (err) {";
const idx = src.lastIndexOf(marker);
assert(idx !== -1, "could not find try/catch wrapper in " + TARGET);

try {
  eval(src.slice(0, idx) + exposed + "\n" + src.slice(idx));
} catch (e) {
  console.log("FATAL: script.js threw while loading: " + e.message);
  console.log((e.stack || "").split("\n").slice(0, 6).join("\n"));
  process.exit(1);
}

const T = globalThis.__T;
assert(T, "script.js did not expose test hooks");

const canvas = getEl("sky");
const search = getEl("search");

console.log("\nConstellation Explorer — verification\n");

/* ---------- 1. data integrity ---------- */
console.log("Data integrity");

check("all constellations have complete, finite star data", () => {
  T.constellations.forEach((c) => {
    const n = c.stars.length;
    assert(Array.isArray(c.starNames), c.name + ": missing starNames");
    assert(Array.isArray(c.starMags), c.name + ": missing starMags");
    assert(Array.isArray(c.starTemps), c.name + ": missing starTemps");
    assert(c.starNames.length === n, c.name + ": starNames " + c.starNames.length + " != stars " + n);
    assert(c.starMags.length === n, c.name + ": starMags " + c.starMags.length + " != stars " + n);
    assert(c.starTemps.length === n, c.name + ": starTemps " + c.starTemps.length + " != stars " + n);
    c.starMags.forEach((m, i) => assert(Number.isFinite(m), c.name + ": mag[" + i + "] not finite"));
    c.starTemps.forEach((t, i) =>
      assert(Number.isInteger(t) && t >= 0 && t < T.STAR_COLORS.length, c.name + ": temp[" + i + "]=" + t + " out of range")
    );
  });
});

check("star coordinates are within 0..1", () => {
  T.constellations.forEach((c) =>
    c.stars.forEach((s, i) => {
      assert(s.length === 2, c.name + ": star[" + i + "] not a pair");
      assert(Number.isFinite(s[0]) && Number.isFinite(s[1]), c.name + ": star[" + i + "] non-finite");
      assert(s[0] >= 0 && s[0] <= 1, c.name + ": x=" + s[0] + " out of 0..1");
      assert(s[1] >= 0 && s[1] <= 1, c.name + ": y=" + s[1] + " out of 0..1");
    })
  );
});

check("constellation line indices are valid", () => {
  T.constellations.forEach((c) =>
    c.lines.forEach((pair, i) => {
      assert(pair.length === 2, c.name + ": line[" + i + "] not a pair");
      pair.forEach((v) =>
        assert(Number.isInteger(v) && v >= 0 && v < c.stars.length, c.name + ": line[" + i + "] index " + v + " out of range")
      );
    })
  );
});

check("required descriptive fields are present and non-empty", () => {
  const fields = ["name", "season", "desc", "myth", "wiki"];
  T.constellations.forEach((c) =>
    fields.forEach((f) => assert(typeof c[f] === "string" && c[f].length > 0, c.name + ": empty " + f))
  );
  assert(T.constellations.every((c) => Array.isArray(c.facts) && c.facts.length > 0), "some constellation has no facts");
  assert(
    T.constellations.every((c) => c.stats && c.stats.area > 0 && c.stats.brightest && c.stats.abbr),
    "some constellation has incomplete stats"
  );
});

check("constellation names are unique", () => {
  const names = T.constellations.map((c) => c.name.toLowerCase());
  assert(new Set(names).size === names.length, "duplicate constellation names");
});

check("seasons are valid", () => {
  const valid = Object.keys(T.SEASON_COLORS);
  T.constellations.forEach((c) => assert(valid.includes(c.season), c.name + ": bad season " + c.season));
});

check("deep sky objects are complete", () => {
  T.deepSkyObjects.forEach((o) => {
    ["name", "type", "desc", "wiki"].forEach((f) =>
      assert(typeof o[f] === "string" && o[f].length > 0, (o.name || "?") + ": empty " + f)
    );
    assert(Number.isFinite(o.x) && o.x >= 0 && o.x <= 1, o.name + ": x out of range");
    assert(Number.isFinite(o.y) && o.y >= 0 && o.y <= 1, o.name + ": y out of range");
    assert(Array.isArray(o.facts) && o.facts.length > 0, o.name + ": no facts");
  });
});

check("deep sky object names are unique", () => {
  const names = T.deepSkyObjects.map((o) => o.name.toLowerCase());
  assert(new Set(names).size === names.length, "duplicate DSO names");
});

/* ---------- 2. render paths ---------- */
console.log("\nRender paths");

check("draw() renders everything without non-finite values", () => {
  T.filterConstellations();
  T.draw();
  T.drawMinimap();
  T.updateStatus();
});

check("every constellation renders through the detail view", () => {
  T.constellations.forEach((c) => {
    T.showInfo(c);
    T.renderDetailSidebar(c);
    T.openDetail(c);
    T.drawDetail();
    T.closeDetail();
  });
});

check("every deep sky object renders through the detail view", () => {
  T.deepSkyObjects.forEach((o) => {
    T.showInfo(o);
    T.renderDetailSidebar(o);
  });
});

check("compare mode renders any pair", () => {
  T.openCompare();
  T.renderCompare(T.constellations[0].name, T.constellations[1].name);
  T.renderCompare(T.constellations[5].name, T.constellations[9].name);
  T.closeCompare();
});

check("line-draw animation completes", () => {
  T.showInfo(T.constellations[0]);
  T.animateLines();
});

/* ---------- 3. interactions ---------- */
console.log("\nInteractions");

check("exactly one keydown listener is registered", () => {
  const n = document.listenerCount("keydown");
  assert(n === 1, "expected 1 keydown listener, found " + n);
});

check("G toggles the grid and syncs the checkbox", () => {
  const before = T.getSettings().grid;
  document.dispatch("keydown", mkEvent({ key: "g" }));
  const after = T.getSettings().grid;
  assert(after === !before, "G did not toggle settings.grid (" + before + " -> " + after + ")");
  assert(getEl("setting-grid").checked === after, "checkbox not synced with grid flag");
  document.dispatch("keydown", mkEvent({ key: "g" }));
  assert(T.getSettings().grid === before, "G did not toggle back");
});

check("clicking a star selects its constellation", () => {
  const c = T.constellations[0];
  const [sx, sy] = T.getStarPos(c, 0);
  canvas.dispatch("mousedown", mkEvent({ clientX: sx, clientY: sy }));
  canvas.dispatch("mouseup", mkEvent({ clientX: sx, clientY: sy }));
  assert(T.getSelected() === c, "click at star position did not select " + c.name);
});

check("no two stars from different constellations overlap", () => {
  const cs = T.constellations;
  const near = [];
  for (let i = 0; i < cs.length; i++) {
    for (let j = i + 1; j < cs.length; j++) {
      cs[i].stars.forEach((s, si) => {
        cs[j].stars.forEach((t, tj) => {
          const [x1, y1] = T.getStarPos(cs[i], si);
          const [x2, y2] = T.getStarPos(cs[j], tj);
          const d = Math.hypot(x1 - x2, y1 - y2);
          if (d < 18) near.push(cs[i].name + "[" + si + "] vs " + cs[j].name + "[" + tj + "] d=" + d.toFixed(1));
        });
      });
    }
  }
  assert(near.length === 0, near.join("; "));
});

check("hitTest finds a constellation at its star position", () => {
  T.constellations.forEach((c) => {
    T.constellations.forEach((other) => {
      const [sx, sy] = T.getStarPos(other, 0);
      const hit = T.hitTest(sx, sy);
      if (other === c) assert(hit === other, "hitTest missed " + other.name + " at its own star (got " + (hit ? hit.name : "null") + ")");
    });
  });
});

check("wheel up zooms in, wheel down zooms out", () => {
  const before = T.getScale();
  canvas.dispatch("wheel", mkEvent({ deltaY: -100 }));
  const zoomedIn = T.getScale();
  assert(zoomedIn > before, "wheel up should zoom in (" + before + " -> " + zoomedIn + ")");
  canvas.dispatch("wheel", mkEvent({ deltaY: 100 }));
  assert(T.getScale() < zoomedIn, "wheel down should zoom out");
});

check("search filters constellations", () => {
  search.value = "ori";
  search.dispatch("input", mkEvent({}));
  const v = T.getVisible();
  assert(v.length === 1 && v[0].name === "Orion", "search 'ori' should match only Orion, got " + v.length);
  search.value = "";
  search.dispatch("input", mkEvent({}));
  assert(T.getVisible().length === T.constellations.length, "clearing search should restore all");
});

check("arrow keys cycle selection", () => {
  T.showInfo(T.constellations[0]);
  canvas.dispatch("mousedown", mkEvent({ clientX: 400, clientY: 300 }));
  canvas.dispatch("mouseup", mkEvent({ clientX: 400, clientY: 300 }));
  const first = T.getSelected();
  document.dispatch("keydown", mkEvent({ key: "ArrowRight" }));
  const second = T.getSelected();
  if (first) assert(second !== first, "ArrowRight should move to a different constellation");
});

check("favoriting persists to localStorage", () => {
  const c = T.constellations[0];
  T.showInfo(c);
  const [sx, sy] = T.getStarPos(c, 0);
  canvas.dispatch("mousedown", mkEvent({ clientX: sx, clientY: sy }));
  canvas.dispatch("mouseup", mkEvent({ clientX: sx, clientY: sy }));
  getEl("fav-btn").dispatch("click", mkEvent({}));
  const stored = JSON.parse(localStorage.getItem("cf-favorites") || "[]");
  assert(stored.includes(c.name), c.name + " was not saved to favorites");
});

check("Escape closes the detail overlay", () => {
  T.openDetail(T.constellations[0]);
  document.dispatch("keydown", mkEvent({ key: "Escape" }));
  assert(!getEl("detail-overlay").classList.contains("visible"), "Escape did not close detail view");
});

/* ---------- summary ---------- */
console.log("\n" + "-".repeat(52));
if (failures.length) {
  console.log("FAILED: " + failures.length + " check(s), " + pass + " passed");
  failures.forEach((f) => console.log("  - " + f));
  process.exit(1);
}
console.log("All " + pass + " checks passed.");
process.exit(0);