// Generated from src/app.jsx by tools/build/build-app.mjs. Edit src/app.jsx, not this file.
const {
  useState,
  useEffect,
  useRef,
  useCallback,
  useMemo
} = React;
const TWEAKS_CSS = `
  .twk-panel{position:fixed;right:16px;bottom:16px;z-index:9999;width:280px;max-height:calc(100vh - 32px);display:flex;flex-direction:column;background:rgba(250,249,247,.9);color:#29261b;-webkit-backdrop-filter:blur(24px);backdrop-filter:blur(24px);border:.5px solid rgba(255,255,255,.6);border-radius:14px;box-shadow:0 12px 40px rgba(0,0,0,.18);font:11.5px/1.4 'IBM Plex Sans',sans-serif;overflow:hidden}
  .twk-hd{display:flex;align-items:center;justify-content:space-between;padding:10px 8px 10px 14px;cursor:move;user-select:none;border-bottom:1px solid rgba(0,0,0,.08)}
  .twk-hd b{font-size:12px;font-weight:600}
  .twk-x{appearance:none;border:0;background:transparent;color:rgba(41,38,27,.5);width:22px;height:22px;border-radius:6px;cursor:pointer;font-size:13px;line-height:22px;text-align:center}
  .twk-x:hover{background:rgba(0,0,0,.08)}
  .twk-body{padding:8px 14px 14px;display:flex;flex-direction:column;gap:10px;overflow-y:auto}
  .twk-sect{font-size:10px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:rgba(41,38,27,.45);padding:6px 0 0}
  .twk-row{display:flex;flex-direction:column;gap:5px}
  .twk-row-h{flex-direction:row;align-items:center;justify-content:space-between;gap:10px}
  .twk-lbl{display:flex;justify-content:space-between;color:rgba(41,38,27,.72)}
  .twk-lbl>span:first-child{font-weight:500}
  .twk-val{color:rgba(41,38,27,.5);font-variant-numeric:tabular-nums}
  .twk-slider{appearance:none;-webkit-appearance:none;width:100%;height:4px;border-radius:999px;background:rgba(0,0,0,.12);outline:none;margin:4px 0}
  .twk-slider::-webkit-slider-thumb{-webkit-appearance:none;width:14px;height:14px;border-radius:50%;background:#fff;border:.5px solid rgba(0,0,0,.15);box-shadow:0 1px 3px rgba(0,0,0,.2);cursor:pointer}
  .twk-seg{position:relative;display:flex;padding:2px;border-radius:8px;background:rgba(0,0,0,.06);user-select:none}
  .twk-seg-thumb{position:absolute;top:2px;bottom:2px;border-radius:6px;background:rgba(255,255,255,.9);box-shadow:0 1px 2px rgba(0,0,0,.12);transition:left .15s,width .15s}
  .twk-seg button{appearance:none;position:relative;z-index:1;flex:1;border:0;background:transparent;color:inherit;font:inherit;font-weight:500;min-height:22px;border-radius:6px;cursor:pointer;padding:4px 6px;line-height:1.2}
  .twk-toggle{position:relative;width:32px;height:18px;border:0;border-radius:999px;background:rgba(0,0,0,.15);transition:background .15s;cursor:pointer;padding:0}
  .twk-toggle[data-on="1"]{background:#34c759}
  .twk-toggle i{position:absolute;top:2px;left:2px;width:14px;height:14px;border-radius:50%;background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.25);transition:transform .15s}
  .twk-toggle[data-on="1"] i{transform:translateX(14px)}
`;
function useTweaks(defaults) {
  const [values, setValues] = useState(defaults);
  const setTweak = useCallback((keyOrEdits, val) => {
    const edits = typeof keyOrEdits === 'object' && keyOrEdits !== null ? keyOrEdits : {
      [keyOrEdits]: val
    };
    setValues(prev => ({
      ...prev,
      ...edits
    }));
    window.parent.postMessage({
      type: '__edit_mode_set_keys',
      edits
    }, '*');
  }, []);
  return {
    tweaks: values,
    setTweak
  };
}
function TweaksPanel({
  children
}) {
  const [open, setOpen] = useState(false);
  const panelRef = useRef(null);
  useEffect(() => {
    const handler = e => {
      if (e?.data?.type === '__activate_edit_mode') setOpen(true);
      if (e?.data?.type === '__deactivate_edit_mode') setOpen(false);
    };
    window.addEventListener('message', handler);
    window.parent.postMessage({
      type: '__edit_mode_available'
    }, '*');
    return () => window.removeEventListener('message', handler);
  }, []);
  const dismiss = () => {
    setOpen(false);
    window.parent.postMessage({
      type: '__edit_mode_dismissed'
    }, '*');
  };
  if (!open) return null;
  return React.createElement(React.Fragment, null, React.createElement("style", null, TWEAKS_CSS), React.createElement("div", {
    ref: panelRef,
    className: "twk-panel"
  }, React.createElement("div", {
    className: "twk-hd"
  }, React.createElement("b", null, "Tweaks"), React.createElement("button", {
    className: "twk-x",
    onClick: dismiss
  }, "\u2715")), React.createElement("div", {
    className: "twk-body"
  }, children)));
}
function TweakSection({
  title
}) {
  return React.createElement("div", {
    className: "twk-sect"
  }, title);
}
function TweakSlider({
  id,
  label,
  value,
  min,
  max,
  step,
  onChange
}) {
  return React.createElement("div", {
    className: "twk-row"
  }, React.createElement("div", {
    className: "twk-lbl"
  }, React.createElement("span", null, label), React.createElement("span", {
    className: "twk-val"
  }, value)), React.createElement("input", {
    type: "range",
    className: "twk-slider",
    min: min,
    max: max,
    step: step,
    value: value,
    onChange: e => onChange(Number(e.target.value))
  }));
}
function TweakToggle({
  id,
  label,
  value,
  onChange
}) {
  return React.createElement("div", {
    className: "twk-row twk-row-h"
  }, React.createElement("span", {
    style: {
      fontWeight: 500,
      color: 'rgba(41,38,27,.72)'
    }
  }, label), React.createElement("button", {
    type: "button",
    className: "twk-toggle",
    "data-on": value ? '1' : '0',
    onClick: () => onChange(!value)
  }, React.createElement("i", null)));
}
function TweakRadio({
  id,
  label,
  value,
  options,
  onChange
}) {
  const opts = options.map(o => typeof o === 'object' ? o : {
    value: o,
    label: o
  });
  const idx = Math.max(0, opts.findIndex(o => o.value === value));
  const n = opts.length;
  return React.createElement("div", {
    className: "twk-row"
  }, React.createElement("div", {
    className: "twk-lbl"
  }, React.createElement("span", {
    style: {
      fontWeight: 500,
      color: 'rgba(41,38,27,.72)'
    }
  }, label)), React.createElement("div", {
    className: "twk-seg"
  }, React.createElement("div", {
    className: "twk-seg-thumb",
    style: {
      left: `calc(2px + ${idx}*(100% - 4px)/${n})`,
      width: `calc((100% - 4px)/${n})`
    }
  }), opts.map(o => React.createElement("button", {
    key: o.value,
    type: "button",
    onClick: () => onChange(o.value)
  }, o.label))));
}
const GS = {
  1: {
    bg: "#FCF0F0",
    color: "#791F1F",
    border: "#E8C4C4",
    label: "BM-1",
    title: "Avoid",
    pips: 1
  },
  2: {
    bg: "#FDF3EE",
    color: "#712B13",
    border: "#E8CFC0",
    label: "BM-2",
    title: "Use, Seek Safer",
    pips: 2
  },
  3: {
    bg: "#FDF6E3",
    color: "#633806",
    border: "#E8D9A8",
    label: "BM-3",
    title: "Use, Identify Safer",
    pips: 3
  },
  4: {
    bg: "#EEF5E6",
    color: "#27500A",
    border: "#C0DDA0",
    label: "BM-4",
    title: "Prefer",
    pips: 4
  },
  "U": {
    bg: "#F3F2ED",
    color: "#4A4A46",
    border: "#D8D7D0",
    label: "BM-U",
    title: "Unscreened",
    pips: 0
  }
};
function Molecule3DView({
  data
}) {
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current || !window.Molecule3D) return;
    const view = window.Molecule3D.mount(ref.current, data, {
      interactive: true
    });
    return () => view.destroy();
  }, [data]);
  return React.createElement("canvas", {
    ref: ref,
    className: "mol3d",
    "aria-label": "3D model of the molecule. Drag or use arrow keys to rotate."
  });
}
function AnimatedMolecule({
  structure,
  width = 250,
  height = 180
}) {
  const canvasRef = useRef(null);
  const rafRef = useRef(null);
  const angleRef = useRef(0);
  useEffect(() => {
    if (!canvasRef.current || !structure) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const dpr = window.devicePixelRatio || 1;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);
    const EL_COLORS = {
      C: "#2C2C2C",
      O: "#C94040",
      N: "#2060A8",
      Cl: "#18805A",
      F: "#B05A20",
      H: "#AAAAAA",
      Si: "#6A5ABB",
      S: "#AA7010",
      "◯": "#888"
    };
    const getColor = el => EL_COLORS[el.replace(/[^A-Za-z◯]/g, "")] || "#666";
    const isDark = () => getComputedStyle(document.documentElement).getPropertyValue('--bg').trim().startsWith('#1') || getComputedStyle(document.documentElement).getPropertyValue('--bg').trim().startsWith('#0');
    function draw(angle) {
      const dark = isDark();
      const bondColor = dark ? "rgba(220,218,210,0.35)" : "rgba(60,60,56,0.2)";
      const atomBg = dark ? "#2A2C34" : "#FAFAF8";
      const labelColor = dark ? "#9A9A94" : "#9A9A94";
      ctx.clearRect(0, 0, width, height);
      const pad = 30,
        W = width - pad * 2,
        H = height - pad * 2;
      const tx = r => pad + r * W,
        ty = r => pad + r * H;
      const wobble = Math.sin(angle) * 0.035;
      const py = y => y + wobble * (y - 0.5) * 0.4;
      const {
        atoms = [],
        bonds = [],
        fAtoms,
        extras,
        polymer,
        label: sLabel
      } = structure;
      ctx.lineWidth = 1.8;
      bonds.forEach(b => {
        const a1 = atoms[b.a],
          a2 = atoms[b.b];
        if (!a1 || !a2) return;
        const x1 = tx(a1.x),
          y1 = ty(py(a1.y)),
          x2 = tx(a2.x),
          y2 = ty(py(a2.y));
        ctx.strokeStyle = bondColor;
        if (b.o === 2) {
          const dx = x2 - x1,
            dy = y2 - y1,
            len = Math.sqrt(dx * dx + dy * dy) || 1;
          const nx = -dy / len * 3,
            ny = dx / len * 3;
          ctx.beginPath();
          ctx.moveTo(x1 + nx, y1 + ny);
          ctx.lineTo(x2 + nx, y2 + ny);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(x1 - nx, y1 - ny);
          ctx.lineTo(x2 - nx, y2 - ny);
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.stroke();
        }
      });
      if (fAtoms) {
        fAtoms.forEach((f, i) => {
          const p = atoms[Math.floor(i / 2)];
          if (!p) return;
          ctx.strokeStyle = bondColor;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(tx(p.x), ty(py(p.y)));
          ctx.lineTo(tx(f.x), ty(py(f.y)));
          ctx.stroke();
        });
        fAtoms.forEach(f => {
          ctx.fillStyle = atomBg;
          ctx.beginPath();
          ctx.arc(tx(f.x), ty(py(f.y)), 11, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = getColor(f.el);
          ctx.font = "500 10px 'IBM Plex Mono',monospace";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(f.el, tx(f.x), ty(py(f.y)));
        });
      }
      if (extras) {
        extras.forEach(e => {
          const p = atoms[e.from];
          if (!p) return;
          ctx.strokeStyle = bondColor;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(tx(p.x), ty(py(p.y)));
          ctx.lineTo(tx(e.x), ty(py(e.y)));
          ctx.stroke();
          const r = e.el.length > 2 ? 18 : 12;
          ctx.fillStyle = atomBg;
          ctx.beginPath();
          ctx.arc(tx(e.x), ty(py(e.y)), r, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = getColor(e.el);
          ctx.font = `500 ${r > 12 ? 9 : 10}px 'IBM Plex Mono',monospace`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(e.el, tx(e.x), ty(py(e.y)));
        });
      }
      if (polymer) {
        ctx.strokeStyle = bondColor;
        ctx.lineWidth = 1.5;
        ctx.setLineDash([4, 3]);
        ctx.strokeRect(tx(0.08), ty(0.06), tx(0.75) - tx(0.08), ty(0.82) - ty(0.06));
        ctx.setLineDash([]);
        ctx.fillStyle = dark ? "#888" : "#999";
        ctx.font = "italic 12px 'IBM Plex Mono',monospace";
        ctx.textAlign = "left";
        ctx.fillText("n", tx(0.78), ty(0.80));
      }
      atoms.forEach(a => {
        const px2 = tx(a.x),
          py2 = ty(py(a.y)),
          el = a.el;
        const r = el.length > 2 ? 18 : el === "◯" ? 14 : 13;
        ctx.save();
        ctx.shadowColor = dark ? "rgba(0,0,0,0.4)" : "rgba(0,0,0,0.09)";
        ctx.shadowBlur = 5;
        ctx.shadowOffsetY = 2;
        ctx.fillStyle = atomBg;
        ctx.beginPath();
        ctx.arc(px2, py2, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        ctx.strokeStyle = getColor(el) + (dark ? "60" : "40");
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(px2, py2, r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = getColor(el);
        ctx.font = `600 ${el.length > 2 ? 8 : 10}px 'IBM Plex Mono',monospace`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(el, px2, py2);
      });
      if (sLabel) {
        ctx.fillStyle = labelColor;
        ctx.font = "10px 'IBM Plex Sans',sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(sLabel, width / 2, height - 8);
      }
    }
    function animate() {
      angleRef.current += 0.007;
      draw(angleRef.current);
      rafRef.current = requestAnimationFrame(animate);
    }
    animate();
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [structure, width, height]);
  if (!structure) return React.createElement("div", {
    style: {
      color: "var(--text-muted)",
      fontSize: 13,
      textAlign: "center",
      padding: "2rem"
    }
  }, "Structure not available");
  return React.createElement("canvas", {
    ref: canvasRef,
    style: {
      width,
      height,
      display: "block",
      margin: "0 auto"
    }
  });
}
function HazardRow({
  label,
  val,
  sev: sv
}) {
  const isHuman = !/ecolog|aquatic|wildlife|environ/i.test(label);
  const color = isHuman ? "var(--danger)" : "var(--teal)";
  const sev = typeof sv === "number" ? sv : /cancer|carcinogen|known human carcinogen/i.test(val) ? 5 : /iarc group 1|parkinson|reproductive toxicit/i.test(val) ? 4 : /endocrine|organ damage|immune/i.test(val) ? 3 : /bioaccumul|persist|aquatic/i.test(val) ? 3 : 2;
  return React.createElement("div", {
    className: "hazard-row",
    style: {
      borderLeft: `3px solid ${color}`
    }
  }, React.createElement("div", {
    className: "hz-header"
  }, React.createElement("div", {
    className: "hz-label",
    style: {
      color
    }
  }, label), React.createElement("div", {
    className: "hz-pips",
    title: `Severity ${sev}/5`
  }, [1, 2, 3, 4, 5].map(i => React.createElement("div", {
    key: i,
    className: "hz-pip",
    style: {
      background: i <= sev ? color : "var(--border)",
      opacity: i <= sev ? 0.3 + i * 0.14 : 0.35
    }
  })))), React.createElement("div", {
    className: "hz-text"
  }, val));
}
function USLegMap({
  legislation
}) {
  const [hovered, setHovered] = useState(null);
  const [view, setView] = useState("us");
  const coverage = useMemo(() => {
    const m = {};
    (legislation || []).forEach(l => {
      if (!l.st) return;
      if (!m[l.st]) m[l.st] = {
        passed: 0,
        proposed: 0
      };
      if (l.status === "passed") m[l.st].passed++;else m[l.st].proposed++;
    });
    return m;
  }, [legislation]);
  const fedBills = (legislation || []).filter(l => l.st === "US");
  const euBills = (legislation || []).filter(l => l.st === "EU");
  const getFill = st => {
    const d = coverage[st];
    if (!d) return "var(--surface2)";
    return d.passed > 0 ? "#B8DDA0" : "#FDE8CC";
  };
  const getStroke = st => {
    const d = coverage[st];
    if (!d) return "var(--border)";
    return d.passed > 0 ? "#5A9A30" : "#C8A840";
  };
  const fedColor = fedBills.some(b => b.status === "passed") ? "#5A9A30" : fedBills.length > 0 ? "#C8A840" : null;
  const fedDash = fedBills.length > 0 && !fedBills.some(b => b.status === "passed") ? "6,3" : null;
  const SN = {
    US: "Federal",
    EU: "European Union",
    AL: "Alabama",
    AK: "Alaska",
    AZ: "Arizona",
    AR: "Arkansas",
    CA: "California",
    CO: "Colorado",
    CT: "Connecticut",
    DE: "Delaware",
    FL: "Florida",
    GA: "Georgia",
    HI: "Hawaii",
    ID: "Idaho",
    IL: "Illinois",
    IN: "Indiana",
    IA: "Iowa",
    KS: "Kansas",
    KY: "Kentucky",
    LA: "Louisiana",
    ME: "Maine",
    MD: "Maryland",
    MA: "Massachusetts",
    MI: "Michigan",
    MN: "Minnesota",
    MS: "Mississippi",
    MO: "Missouri",
    MT: "Montana",
    NE: "Nebraska",
    NV: "Nevada",
    NH: "New Hampshire",
    NJ: "New Jersey",
    NM: "New Mexico",
    NY: "New York",
    NC: "North Carolina",
    ND: "North Dakota",
    OH: "Ohio",
    OK: "Oklahoma",
    OR: "Oregon",
    PA: "Pennsylvania",
    RI: "Rhode Island",
    SC: "South Carolina",
    SD: "South Dakota",
    TN: "Tennessee",
    TX: "Texas",
    UT: "Utah",
    VT: "Vermont",
    VA: "Virginia",
    WA: "Washington",
    WV: "West Virginia",
    WI: "Wisconsin",
    WY: "Wyoming",
    DC: "Washington DC"
  };
  return React.createElement("div", {
    className: "map-wrap"
  }, React.createElement("div", {
    className: "map-header"
  }, React.createElement("span", {
    className: "map-title"
  }, "Legislative coverage"), React.createElement("div", {
    style: {
      display: "flex",
      gap: 6,
      alignItems: "center",
      flexWrap: "wrap"
    }
  }, React.createElement("div", {
    style: {
      display: "flex",
      background: "var(--surface2)",
      borderRadius: 6,
      padding: 2,
      border: "1px solid var(--border)"
    }
  }, ["us", "eu"].map(v => React.createElement("button", {
    key: v,
    onClick: () => setView(v),
    style: {
      fontFamily: "var(--mono)",
      fontSize: 10,
      fontWeight: 600,
      padding: "3px 10px",
      borderRadius: 4,
      border: "none",
      cursor: "pointer",
      background: view === v ? "var(--surface)" : "transparent",
      color: view === v ? "var(--accent)" : "var(--text-muted)",
      boxShadow: view === v ? "0 1px 3px rgba(0,0,0,0.1)" : "none"
    }
  }, v === "us" ? "US" : "EU"))), fedBills.filter(b => b.status === "passed").length > 0 && React.createElement("span", {
    style: {
      fontFamily: "var(--mono)",
      fontSize: 10,
      background: "#EAF3DE",
      color: "#27500A",
      padding: "2px 8px",
      borderRadius: 4,
      border: "1px solid #C0DDA0"
    }
  }, fedBills.filter(b => b.status === "passed").length, " federal passed"), fedBills.filter(b => b.status === "proposed").length > 0 && React.createElement("span", {
    style: {
      fontFamily: "var(--mono)",
      fontSize: 10,
      background: "var(--warn-light)",
      color: "var(--warn)",
      padding: "2px 8px",
      borderRadius: 4,
      border: "1px solid var(--warn-border)"
    }
  }, fedBills.filter(b => b.status === "proposed").length, " federal proposed"))), React.createElement("div", {
    style: {
      padding: "8px",
      position: "relative"
    }
  }, view === "us" ? React.createElement("svg", {
    viewBox: "0 0 975 610",
    className: "map-svg"
  }, fedColor && React.createElement("rect", {
    x: "0",
    y: "0",
    width: "975",
    height: "610",
    rx: "8",
    fill: "none",
    stroke: fedColor,
    strokeWidth: "3",
    strokeDasharray: fedDash || "none",
    opacity: "0.35"
  }), Object.entries(US_STATES).map(([st, {
    d,
    cx,
    cy
  }]) => {
    const isHov = hovered === st,
      hasCov = !!coverage[st];
    return React.createElement("g", {
      key: st,
      onMouseEnter: () => setHovered(st),
      onMouseLeave: () => setHovered(null)
    }, React.createElement("path", {
      d: d,
      fill: isHov ? "#B8D4F0" : getFill(st),
      stroke: isHov ? "var(--accent)" : getStroke(st),
      strokeWidth: isHov ? 1 : 0.5,
      style: {
        cursor: hasCov ? "pointer" : "default",
        transition: "fill 0.15s"
      }
    }), hasCov && React.createElement("text", {
      x: cx,
      y: cy + 3,
      textAnchor: "middle",
      fontSize: "8",
      fontFamily: "'IBM Plex Mono',monospace",
      fontWeight: "700",
      fill: coverage[st].passed > 0 ? "#27500A" : "#7A4A0B",
      pointerEvents: "none"
    }, st), React.createElement("title", null, SN[st] || st, coverage[st] ? " — " + coverage[st].passed + " passed, " + coverage[st].proposed + " proposed" : ""));
  })) : React.createElement("svg", {
    viewBox: "380 60 260 270",
    className: "map-svg"
  }, euBills.length > 0 && React.createElement("text", {
    x: "510",
    y: "80",
    textAnchor: "middle",
    fontSize: "9",
    fontFamily: "'IBM Plex Mono',monospace",
    fill: euBills.some(b => b.status === "passed") ? "#27500A" : "#7A4A0B",
    fontWeight: "600"
  }, "EU: ", euBills.filter(b => b.status === "passed").length, " passed \xB7 ", euBills.filter(b => b.status === "proposed").length, " proposed"), Object.entries(EU_COUNTRIES).map(([cc, {
    d,
    cx,
    cy,
    name
  }]) => {
    const isHov = hovered === cc;
    const euFill = euBills.some(b => b.status === "passed") ? "#B8DDA0" : euBills.some(b => b.status === "proposed") ? "#FDE8CC" : "var(--surface2)";
    const euStroke = euBills.some(b => b.status === "passed") ? "#5A9A30" : euBills.some(b => b.status === "proposed") ? "#C8A840" : "var(--border)";
    return React.createElement("g", {
      key: cc,
      onMouseEnter: () => setHovered(cc),
      onMouseLeave: () => setHovered(null)
    }, React.createElement("path", {
      d: d,
      fill: isHov ? "#B8D4F0" : euFill,
      stroke: isHov ? "var(--accent)" : euStroke,
      strokeWidth: isHov ? 1.5 : 0.7,
      style: {
        transition: "fill 0.15s",
        cursor: "default"
      }
    }), React.createElement("text", {
      x: cx,
      y: cy + 3,
      textAnchor: "middle",
      fontSize: "7",
      fontFamily: "'IBM Plex Mono',monospace",
      fontWeight: "600",
      fill: euBills.some(b => b.status === "passed") ? "#27500A" : "#7A4A0B",
      pointerEvents: "none"
    }, cc), React.createElement("title", null, name, euBills.length > 0 ? " — EU regulation applies" : ""));
  })), hovered && (coverage[hovered] || EU_COUNTRIES[hovered]) && React.createElement("div", {
    style: {
      position: "absolute",
      bottom: 12,
      left: 12,
      background: "var(--surface)",
      border: "1px solid var(--border)",
      borderRadius: 8,
      padding: "7px 12px",
      fontFamily: "var(--mono)",
      fontSize: 11,
      boxShadow: "0 2px 12px rgba(0,0,0,.1)",
      pointerEvents: "none",
      zIndex: 10
    }
  }, view === "us" && coverage[hovered] && React.createElement(React.Fragment, null, React.createElement("b", null, SN[hovered] || hovered), " — ", coverage[hovered].passed > 0 && React.createElement("span", {
    style: {
      color: "#27500A"
    }
  }, coverage[hovered].passed, " passed"), coverage[hovered].passed > 0 && coverage[hovered].proposed > 0 && " · ", coverage[hovered].proposed > 0 && React.createElement("span", {
    style: {
      color: "#7A4A0B"
    }
  }, coverage[hovered].proposed, " proposed")), view === "eu" && EU_COUNTRIES[hovered] && React.createElement(React.Fragment, null, React.createElement("b", null, EU_COUNTRIES[hovered].name), euBills.length > 0 ? " — EU-wide regulation" : ""))), React.createElement("div", {
    className: "map-legend"
  }, React.createElement("div", {
    className: "map-legend-item"
  }, React.createElement("div", {
    className: "map-swatch",
    style: {
      background: "#B8DDA0",
      border: "1px solid #5A9A30"
    }
  }), " Passed"), React.createElement("div", {
    className: "map-legend-item"
  }, React.createElement("div", {
    className: "map-swatch",
    style: {
      background: "#FDE8CC",
      border: "1px solid #C8A840"
    }
  }), " Proposed"), React.createElement("div", {
    className: "map-legend-item"
  }, React.createElement("div", {
    className: "map-swatch",
    style: {
      background: "var(--surface2)",
      border: "1px solid var(--border)"
    }
  }), " No bills"), fedColor && React.createElement("div", {
    className: "map-legend-item"
  }, React.createElement("div", {
    className: "map-swatch",
    style: {
      background: "none",
      border: "2px " + (fedDash ? "dashed" : "solid") + " " + fedColor
    }
  }), " Federal")));
}
function PlastChem({
  p
}) {
  const E = [["C", "Carcinogenicity", p.hazards.c], ["M", "Germ cell mutagenicity", p.hazards.m], ["R", "Reproductive toxicity", p.hazards.r], ["STOT", "Specific target organ toxicity", p.hazards.stot], ["EDC", "Endocrine disruption", p.hazards.edc]];
  const col = v => v === null ? "var(--text-muted)" : v >= 90 ? "#B3261E" : v >= 60 ? "#C2610E" : v > 0 ? "#8A6A0B" : "#3F7A2E";
  return React.createElement("div", {
    className: "pc-wrap"
  }, React.createElement("div", {
    className: "pc-head"
  }, "PlastChem group ", React.createElement("strong", null, p.group), " \u2014 share of assessed chemicals rated hazardous"), React.createElement("div", {
    className: "pc-grid"
  }, E.map(([k, t, v]) => React.createElement("div", {
    className: "pc-cell",
    key: k,
    title: t + (v === null ? " — no conclusive assessment available" : "")
  }, React.createElement("div", {
    className: "pc-lbl"
  }, k), React.createElement("div", {
    className: "pc-val",
    style: {
      color: col(v)
    }
  }, v === null ? "–" : v + "%"), React.createElement("div", {
    className: "pc-bar"
  }, React.createElement("div", {
    className: "pc-fill",
    style: {
      width: (v || 0) + "%",
      background: col(v)
    }
  }))))), p.useCats && React.createElement("div", {
    className: "pc-cats"
  }, "Found in: ", p.useCats.join(" · ")), p.note && React.createElement("div", {
    className: "pc-note"
  }, p.note), React.createElement("div", {
    className: "pc-src"
  }, p.source));
}
function EJFAnalysis({
  d
}) {
  return React.createElement("div", {
    className: "ejf-wrap"
  }, React.createElement("div", {
    className: "ejf-sum"
  }, d.summary), d.categories.map(c => React.createElement("div", {
    className: "ejf-row",
    key: c.name
  }, React.createElement("div", {
    className: "ejf-name"
  }, c.name, React.createElement("span", {
    className: "ejf-ct"
  }, c.chemicals.toLocaleString(), " chemicals")), React.createElement("div", {
    className: "ejf-stats"
  }, React.createElement("span", {
    className: "ejf-stat"
  }, React.createElement("b", null, c.highRisk, "%"), " high risk"), React.createElement("span", {
    className: "ejf-stat"
  }, React.createElement("b", null, c.dataGap, "%"), " lack data"), React.createElement("span", {
    className: "ejf-stat"
  }, React.createElement("b", null, c.unregIntl, "%"), " unregulated internationally"), React.createElement("span", {
    className: "ejf-stat"
  }, React.createElement("b", null, c.unregAnywhere, "%"), " unregulated anywhere")), React.createElement("div", {
    className: "ejf-note"
  }, c.note))), React.createElement("div", {
    className: "ejf-cav"
  }, d.caveat), React.createElement("a", {
    className: "ejf-src",
    href: d.url,
    target: "_blank",
    rel: "noopener noreferrer"
  }, d.source, " \u2197"));
}
function Sec({
  id,
  label,
  children
}) {
  return React.createElement("div", {
    className: "section",
    id: id
  }, React.createElement("div", {
    className: "section-hd"
  }, React.createElement("span", {
    className: "section-lbl"
  }, label), React.createElement("div", {
    className: "section-line"
  })), children);
}
const STATE_NAMES = {
  US: "Federal",
  EU: "European Union",
  AL: "Alabama",
  AK: "Alaska",
  AZ: "Arizona",
  AR: "Arkansas",
  CA: "California",
  CO: "Colorado",
  CT: "Connecticut",
  DE: "Delaware",
  FL: "Florida",
  GA: "Georgia",
  HI: "Hawaii",
  ID: "Idaho",
  IL: "Illinois",
  IN: "Indiana",
  IA: "Iowa",
  KS: "Kansas",
  KY: "Kentucky",
  LA: "Louisiana",
  ME: "Maine",
  MD: "Maryland",
  MA: "Massachusetts",
  MI: "Michigan",
  MN: "Minnesota",
  MS: "Mississippi",
  MO: "Missouri",
  MT: "Montana",
  NE: "Nebraska",
  NV: "Nevada",
  NH: "New Hampshire",
  NJ: "New Jersey",
  NM: "New Mexico",
  NY: "New York",
  NC: "North Carolina",
  ND: "North Dakota",
  OH: "Ohio",
  OK: "Oklahoma",
  OR: "Oregon",
  PA: "Pennsylvania",
  RI: "Rhode Island",
  SC: "South Carolina",
  SD: "South Dakota",
  TN: "Tennessee",
  TX: "Texas",
  UT: "Utah",
  VT: "Vermont",
  VA: "Virginia",
  WA: "Washington",
  WV: "West Virginia",
  WI: "Wisconsin",
  WY: "Wyoming",
  DC: "Washington DC"
};
function LegislationSec({
  chem,
  showMap
}) {
  const [filter, setFilter] = useState("all");
  const bills = (chem.legislation || []).map((l, i) => typeof l === "string" ? {
    st: "—",
    bill: "",
    status: "proposed",
    title: l,
    id: i
  } : {
    ...l,
    id: i
  });
  const filtered = filter === "all" ? bills : bills.filter(b => b.status === filter);
  const passed = bills.filter(b => b.status === "passed").length;
  const proposed = bills.filter(b => b.status === "proposed").length;
  const searchName = chem.name.split("(")[0].trim();
  return React.createElement(Sec, {
    id: "legislation",
    label: "Legislation & Regulatory Action"
  }, showMap && React.createElement(USLegMap, {
    legislation: bills
  }), React.createElement("div", {
    className: "leg-filters"
  }, [["all", bills.length], ["passed", passed], ["proposed", proposed]].map(([f, ct]) => React.createElement("button", {
    key: f,
    className: `leg-filter${filter === f ? " on" : ""}`,
    onClick: () => setFilter(f)
  }, f, " (", ct, ")"))), React.createElement("div", {
    className: "leg-list"
  }, filtered.map((b, i) => {
    const isPassed = b.status === "passed";
    const isUS = b.st === "US",
      isEU = b.st === "EU";
    return React.createElement("div", {
      key: b.id,
      className: "leg-item"
    }, React.createElement("div", {
      className: "leg-state",
      style: {
        background: isUS ? "var(--accent-light)" : isEU ? "#EEEDFE" : "var(--surface2)",
        color: isUS ? "var(--accent)" : isEU ? "#534AB7" : "var(--text-muted)",
        border: `1px solid ${isUS ? "var(--accent-mid)" : isEU ? "#CECBF6" : "var(--border)"}`
      },
      title: STATE_NAMES[b.st] || b.st
    }, b.st), React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 0
      }
    }, React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 6,
        flexWrap: "wrap"
      }
    }, b.bill && React.createElement("span", {
      className: "leg-bill"
    }, b.bill), React.createElement("span", {
      className: "leg-status",
      style: {
        background: isPassed ? "#EAF3DE" : "var(--warn-light)",
        color: isPassed ? "#27500A" : "var(--warn)",
        border: `1px solid ${isPassed ? "#C0DDA0" : "var(--warn-border)"}`
      }
    }, b.status)), React.createElement("div", {
      className: "leg-title"
    }, b.title)));
  }), filtered.length === 0 && React.createElement("div", {
    style: {
      padding: "20px",
      textAlign: "center",
      color: "var(--text-muted)",
      fontSize: 13,
      fontFamily: "var(--mono)"
    }
  }, "No ", filter, " legislation tracked.")), React.createElement("div", {
    className: "leg-ext"
  }, React.createElement("a", {
    className: "ext-link primary",
    href: `https://www.saferstates.org/bill-tracker/?search=${encodeURIComponent(searchName)}`,
    target: "_blank",
    rel: "noopener noreferrer"
  }, "Safer States tracker \u2197"), React.createElement("a", {
    className: "ext-link",
    href: "https://www.saferstates.org/bill-tracker/",
    target: "_blank",
    rel: "noopener noreferrer"
  }, "All bills \u2197"), React.createElement("a", {
    className: "ext-link",
    href: `https://www.congress.gov/search?q=%7B%22source%22%3A%22legislation%22%2C%22search%22%3A%22${encodeURIComponent(searchName)}%22%7D`,
    target: "_blank",
    rel: "noopener noreferrer"
  }, "Congress.gov \u2197")));
}
const TWEAK_DEFAULTS = {
  "theme": "light",
  "accentHue": "forest",
  "showMap": true
};
const SCHEMES = {
  navy: {
    accent: "#1A3A5C",
    accentLight: "#E8EEF5",
    accentMid: "#A8BDD4"
  },
  forest: {
    accent: "#0A5E47",
    accentLight: "#E3F0EB",
    accentMid: "#C0DDD2"
  },
  slate: {
    accent: "#3D3D56",
    accentLight: "#EDEDF5",
    accentMid: "#C0C0D8"
  }
};
function App() {
  const tweaks = TWEAK_DEFAULTS;
  const setTweak = () => {};
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [showSug, setShowSug] = useState(false);
  const [activeChem, setActiveChem] = useState(null);
  const [aiData, setAiData] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const inputRef = useRef(null);
  const sugRef = useRef(null);
  const [systemTheme, setSystemTheme] = useState(() => {
    if (typeof window === "undefined" || !window.matchMedia) return "light";
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  });
  useEffect(() => {
    if (!window.matchMedia) return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const handler = e => setSystemTheme(e.matches ? "dark" : "light");
    if (mq.addEventListener) mq.addEventListener("change", handler);else mq.addListener(handler);
    return () => {
      if (mq.removeEventListener) mq.removeEventListener("change", handler);else mq.removeListener(handler);
    };
  }, []);
  useEffect(() => {
    const r = document.documentElement.style;
    const s = SCHEMES[tweaks.accentHue] || SCHEMES.navy;
    r.setProperty("--accent", s.accent);
    r.setProperty("--accent-light", s.accentLight);
    r.setProperty("--accent-mid", s.accentMid);
    if (systemTheme === "dark") {
      r.setProperty("--bg", "#111215");
      r.setProperty("--surface", "#1A1B1E");
      r.setProperty("--surface2", "#22242A");
      r.setProperty("--text", "#E8E8EC");
      r.setProperty("--text-mid", "#A8A8B2");
      r.setProperty("--text-muted", "#5A5A66");
      r.setProperty("--border", "#2E3040");
      r.setProperty("--alt-bg", "#1C2A1E");
      r.setProperty("--alt-border", "#2F4A33");
      r.setProperty("--alt-text", "#A8D89A");
      r.setProperty("--alt-source-bg", "#172116");
    } else {
      r.setProperty("--bg", "#F4F3EE");
      r.setProperty("--surface", "#FFFFFF");
      r.setProperty("--surface2", "#ECEAE3");
      r.setProperty("--text", "#17171A");
      r.setProperty("--text-mid", "#3D3D42");
      r.setProperty("--text-muted", "#7A7A82");
      r.setProperty("--border", "#D8D6CE");
      r.setProperty("--alt-bg", "#EEF7E8");
      r.setProperty("--alt-border", "#C8E4B0");
      r.setProperty("--alt-text", "#1F5010");
      r.setProperty("--alt-source-bg", "#F5FBF0");
    }
  }, [systemTheme, tweaks.accentHue]);
  const DB = window.CURATED_DB || {};
  const ALIASES = window.ALIASES || {};
  const allEntries = useMemo(() => Object.values(DB), []);
  useEffect(() => {
    if (!query.trim()) {
      setSuggestions([]);
      return;
    }
    const q = query.toLowerCase();
    setSuggestions(allEntries.filter(c => c.name.toLowerCase().includes(q) || (c.aka || []).some(a => a.toLowerCase().includes(q)) || c.cas && c.cas.toLowerCase().includes(q)).slice(0, 8));
  }, [query]);
  useEffect(() => {
    const h = e => {
      if (sugRef.current && !sugRef.current.contains(e.target) && !inputRef.current?.contains(e.target)) setShowSug(false);
    };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);
  const lookupCurated = useCallback(name => {
    const key = ALIASES[name.toLowerCase()];
    return key ? DB[key] : null;
  }, []);
  const loadChemical = useCallback(async term => {
    setShowSug(false);
    setError(null);
    const curated = lookupCurated(term);
    if (curated) {
      setActiveChem(curated);
      setAiData(false);
      setQuery(curated.name);
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
      return;
    }
    setLoading(true);
    setActiveChem(null);
    setAiData(false);
    setQuery(term);
    try {
      const resp = await window.claude.complete(`Toxicology expert. Return ONLY valid JSON (no markdown, no preamble) for chemical "${term}": {"name":"","aka":[],"cas":"","chemClass":{"name":"","def":""},"desc":"","formula":"","molWeight":"","toxicity":[{"label":"","val":""}],"gs":{"bm":1,"label":"Benchmark 1 — Avoid","detail":""},"parents":[],"children":[],"products":[],"func":"","legislation":[{"st":"","bill":"","status":"passed","title":""}],"links":[{"t":"","u":""}]}`);
      const parsed = JSON.parse(resp.replace(/```json|```/g, "").trim());
      setActiveChem({
        ...parsed,
        structure: null
      });
      setAiData(true);
    } catch (e) {
      setError(`Could not find data for "${term}". Try a different name or CAS number.`);
    }
    setLoading(false);
  }, [lookupCurated]);
  const reset = () => {
    setActiveChem(null);
    setAiData(false);
    setQuery("");
    setError(null);
    setTimeout(() => inputRef.current?.focus(), 100);
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };
  const c = activeChem;
  const mol3d = useMemo(() => {
    if (!c) return null;
    const key = Object.keys(DB).find(k => DB[k] === c);
    return key && window.MOLECULES_3D ? window.MOLECULES_3D[key] || null : null;
  }, [c]);
  const featured = ["PFAS", "PFOA", "Formaldehyde", "6PPD", "BPA", "Glyphosate", "Vinyl chloride", "Phthalates", "DEHP", "Flame retardants", "Lead", "Atrazine", "TCE", "Dioxins"];
  return React.createElement("div", {
    id: "app-shell"
  }, React.createElement("header", {
    className: "app-header"
  }, React.createElement("button", {
    className: "logo",
    onClick: reset
  }, React.createElement("div", {
    className: "logo-mark"
  }, React.createElement("svg", {
    width: "18",
    height: "18",
    viewBox: "0 0 18 18",
    fill: "none"
  }, React.createElement("circle", {
    cx: "7",
    cy: "7",
    r: "4.5",
    stroke: "#fff",
    strokeWidth: "1.8"
  }), React.createElement("circle", {
    cx: "12.5",
    cy: "11.5",
    r: "3",
    stroke: "#fff",
    strokeWidth: "1.4",
    opacity: ".65"
  }), React.createElement("line", {
    x1: "11",
    y1: "4.5",
    x2: "8.5",
    y2: "8.5",
    stroke: "#fff",
    strokeWidth: "1.4",
    opacity: ".45"
  }))), React.createElement("div", null, React.createElement("div", {
    className: "logo-name"
  }, "Toxic Chemical Explorer"), React.createElement("div", {
    className: "logo-sub"
  }, "Hazards \xB7 Benchmarks \xB7 Legislation \xB7 Manufacturers"))), c && React.createElement("button", {
    className: "back-btn",
    onClick: reset
  }, "\u2190 New search")), !c && !loading && React.createElement("div", {
    className: "search-hero fade-up"
  }, React.createElement("h2", {
    className: "hero-title"
  }, "Know what's in your products."), React.createElement("p", {
    className: "hero-sub"
  }, "Search 217 toxic chemicals by name, CAS number, or class \u2014 health hazards, manufacturer data, and legislation in one place."), React.createElement("div", {
    className: "search-wrap"
  }, React.createElement("svg", {
    className: "search-icon",
    width: "16",
    height: "16",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2"
  }, React.createElement("circle", {
    cx: "11",
    cy: "11",
    r: "8"
  }), React.createElement("line", {
    x1: "21",
    y1: "21",
    x2: "16.65",
    y2: "16.65"
  })), React.createElement("input", {
    ref: inputRef,
    className: "search-input",
    type: "text",
    placeholder: "Chemical name, CAS number, or class\u2026",
    value: query,
    autoFocus: true,
    onChange: e => {
      setQuery(e.target.value);
      setShowSug(true);
    },
    onFocus: () => setShowSug(true),
    onKeyDown: e => {
      if (e.key === "Enter" && query.trim()) loadChemical(query.trim());
    }
  }), React.createElement("button", {
    className: "search-btn",
    onClick: () => query.trim() && loadChemical(query.trim())
  }, "Search"), showSug && suggestions.length > 0 && React.createElement("div", {
    className: "autocomplete",
    ref: sugRef
  }, suggestions.map((s, i) => React.createElement("div", {
    key: i,
    className: "autocomplete-item",
    onClick: () => loadChemical(s.name)
  }, React.createElement("div", null, React.createElement("div", {
    className: "ac-name"
  }, s.name), s.aka && s.aka[0] && React.createElement("div", {
    className: "ac-aka"
  }, s.aka[0])))))), React.createElement("div", {
    className: "quick-wrap"
  }, React.createElement("div", {
    className: "quick-label"
  }, "Quick access"), React.createElement("div", {
    className: "chips"
  }, featured.map(n => React.createElement("button", {
    key: n,
    className: "chip",
    onClick: () => loadChemical(n)
  }, n)))), React.createElement("div", {
    className: "stats-bar"
  }, React.createElement("div", {
    style: {
      textAlign: "center"
    }
  }, React.createElement("span", {
    className: "stat-num"
  }, "217"), React.createElement("div", {
    className: "stat-lbl"
  }, "chemicals & elements")), React.createElement("div", {
    style: {
      textAlign: "center"
    }
  }, React.createElement("span", {
    className: "stat-num"
  }, "80"), React.createElement("div", {
    className: "stat-lbl"
  }, "with manufacturer data")), React.createElement("div", {
    style: {
      textAlign: "center"
    }
  }, React.createElement("span", {
    className: "stat-num"
  }, "AI"), React.createElement("div", {
    className: "stat-lbl"
  }, "lookup for unlisted")))), loading && React.createElement("div", {
    className: "loading"
  }, React.createElement("div", {
    style: {
      fontSize: 15,
      color: "var(--text-mid)"
    }
  }, "Researching ", React.createElement("em", null, query), "\u2026"), React.createElement("div", {
    style: {
      fontSize: 13,
      color: "var(--text-muted)",
      marginTop: 6
    }
  }, "Pulling toxicity data, benchmarks, and legislative context"), React.createElement("div", {
    className: "loading-bar"
  })), error && React.createElement("div", {
    className: "error-box"
  }, React.createElement("div", {
    style: {
      fontSize: 14,
      color: "var(--danger)"
    }
  }, error), React.createElement("button", {
    onClick: reset,
    style: {
      marginTop: 12,
      fontSize: 13,
      color: "var(--accent)",
      background: "none",
      border: "1px solid var(--accent)",
      borderRadius: 6,
      padding: "6px 16px",
      cursor: "pointer"
    }
  }, "Start over")), c && !loading && React.createElement("div", {
    className: "detail-layout fade-up"
  }, React.createElement("aside", {
    className: "sidebar"
  }, React.createElement("div", null, React.createElement("div", {
    className: "sb-name"
  }, c.name), c.aka && c.aka.length > 0 && React.createElement("div", {
    className: "sb-aka"
  }, c.aka.join(" · ")), React.createElement("div", {
    className: "sb-cas"
  }, "CAS ", c.cas)), (() => {
    const s = GS[c.gs?.bm] || GS["U"];
    return React.createElement("div", {
      className: "gs-big",
      style: {
        background: s.bg,
        border: `1px solid ${s.border}`
      }
    }, React.createElement("div", {
      className: "gs-lbl",
      style: {
        color: s.color
      }
    }, s.label, " \xB7 GreenScreen\u2122"), React.createElement("div", {
      className: "gs-title",
      style: {
        color: s.color
      }
    }, s.title), React.createElement("div", {
      className: "gs-pips"
    }, [1, 2, 3, 4].map(i => React.createElement("div", {
      key: i,
      className: "gs-pip",
      style: {
        background: s.pips === 0 ? "var(--border)" : i <= s.pips ? s.color : s.color + "28"
      }
    }))), c.chemforward && React.createElement("div", {
      className: "gs-cf",
      style: {
        color: s.color
      }
    }, "ChemFORWARD Band ", c.chemforward.band, c.chemforward.previousBand ? ` · was ${c.chemforward.previousBand}` : ""));
  })(), (c.spwa || c.tfca || c.waPBT || c.cscpData?.count > 0) && React.createElement("div", null, React.createElement("div", {
    className: "sb-section-lbl"
  }, "Regulatory coverage"), c.spwa && React.createElement("a", {
    href: "https://ecology.wa.gov/waste-toxics/reducing-toxic-chemicals/washingtons-toxics-in-products-laws/safer-products",
    target: "_blank",
    rel: "noopener noreferrer",
    className: "reg-badge",
    style: {
      background: "#EBF3FA",
      border: "1px solid #B5D4F4",
      color: "#185FA5"
    }
  }, React.createElement("div", {
    className: "reg-dot",
    style: {
      background: "#185FA5"
    }
  }), " WA Safer Products: ", c.spwa), c.tfca && React.createElement("a", {
    href: "https://ecology.wa.gov/waste-toxics/reducing-toxic-chemicals/washingtons-toxics-in-products-laws/toxic-free-cosmetics-act",
    target: "_blank",
    rel: "noopener noreferrer",
    className: "reg-badge",
    style: {
      background: "#EEEDFE",
      border: "1px solid #CECBF6",
      color: "#534AB7"
    }
  }, React.createElement("div", {
    className: "reg-dot",
    style: {
      background: "#534AB7"
    }
  }), " Toxic-Free Cosmetics Act"), c.waPBT && React.createElement("a", {
    href: "https://ecology.wa.gov/waste-toxics/reducing-toxic-chemicals/addressing-priority-toxic-chemicals",
    target: "_blank",
    rel: "noopener noreferrer",
    className: "reg-badge",
    style: {
      background: "var(--danger-light)",
      border: "1px solid var(--danger-border)",
      color: "var(--danger)"
    }
  }, React.createElement("div", {
    className: "reg-dot",
    style: {
      background: "var(--danger)"
    }
  }), " WA PBT / Action Plan"), c.cscpData?.count > 0 && React.createElement("a", {
    href: c.cscpData.searchUrl,
    target: "_blank",
    rel: "noopener noreferrer",
    className: "reg-badge",
    style: {
      background: "#FEF3E8",
      border: "1px solid #F0C896",
      color: "#8A4A0A"
    }
  }, React.createElement("div", {
    className: "reg-dot",
    style: {
      background: "#C87820"
    }
  }), " CA Cosmetics: ", c.cscpData.count.toLocaleString(), " products")), React.createElement("div", {
    className: "sb-divider"
  }), React.createElement("div", null, React.createElement("div", {
    className: "sb-section-lbl"
  }, "On this page"), [["overview", "Overview"], ["structure", "Structure"], ["hazards", "Hazards"], ["greenscreen", "GreenScreen"], ["products", "Products"], ...(c.manufacturers?.length > 0 ? [["manufacturers", "Manufacturers"]] : []), ...(c.saferAlternatives?.length > 0 ? [["alternatives", "Safer alternatives"]] : []), ["legislation", "Legislation"], ["learn-more", "Learn more"]].map(([id, lbl]) => React.createElement("button", {
    key: id,
    className: "nav-btn",
    onClick: () => document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start"
    })
  }, lbl))), (c.parents?.length > 0 || c.children?.length > 0) && React.createElement("div", null, React.createElement("div", {
    className: "sb-divider"
  }), React.createElement("div", {
    className: "sb-section-lbl"
  }, "Related"), React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: 5
    }
  }, (c.parents || []).map((p, i) => {
    const name = typeof p === "string" ? p : p.label || p;
    const cl = lookupCurated(name);
    return React.createElement("button", {
      key: i,
      className: `related-chip${cl ? " link" : ""}`,
      onClick: () => cl && loadChemical(name)
    }, "\u2190 ", name);
  }), (c.children || []).map((ch, i) => {
    const name = typeof ch === "string" ? ch : ch.label || ch;
    return React.createElement("button", {
      key: i,
      className: "related-chip link",
      onClick: () => loadChemical(name)
    }, name, " \u2192");
  })))), React.createElement("main", {
    className: "main"
  }, aiData && React.createElement("div", {
    className: "ai-warn"
  }, React.createElement("svg", {
    width: "14",
    height: "14",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2"
  }, React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "10"
  }), React.createElement("line", {
    x1: "12",
    y1: "8",
    x2: "12",
    y2: "12"
  }), React.createElement("circle", {
    cx: "12",
    cy: "16",
    r: "0.5",
    fill: "currentColor"
  })), "AI-generated data \u2014 verify with authoritative sources linked below."), React.createElement(Sec, {
    id: "overview",
    label: "Chemical Class & Description"
  }, c.chemClass && React.createElement("div", {
    className: "class-pill"
  }, c.chemClass.name), c.chemClass && React.createElement("p", {
    className: "body-text",
    style: {
      marginBottom: 10
    }
  }, c.chemClass.def), React.createElement("p", {
    className: "body-text"
  }, c.desc)), React.createElement("div", {
    className: "two-col"
  }, React.createElement(Sec, {
    id: "structure",
    label: "Molecular Structure"
  }, React.createElement("div", {
    className: "mol-wrap"
  }, mol3d ? React.createElement("div", {
    className: "mol3d-wrap"
  }, React.createElement(Molecule3DView, {
    data: mol3d
  }), React.createElement("div", {
    className: "mol3d-note"
  }, mol3d.rep ? mol3d.rep + " " : "", "Drag to rotate.")) : React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "16px",
      minHeight: 200
    }
  }, React.createElement(AnimatedMolecule, {
    structure: c.structure,
    width: 240,
    height: 170
  })), React.createElement("div", {
    className: "mol-formula"
  }, c.formula, c.molWeight && c.molWeight !== "Varies" && c.molWeight !== "Polymer" ? ` — MW ${c.molWeight} g/mol` : c.molWeight ? ` — ${c.molWeight}` : ""))), React.createElement(Sec, {
    id: "hazards",
    label: "Health & Ecological Hazards"
  }, React.createElement("div", {
    className: "hazard-list"
  }, (c.toxicity || []).map((t, i) => React.createElement(HazardRow, {
    key: i,
    label: t.label,
    val: t.val,
    sev: t.sev
  }))))), c.plastchem && React.createElement(PlastChem, {
    p: c.plastchem
  }), React.createElement(Sec, {
    id: "greenscreen",
    label: "GreenScreen Benchmark"
  }, React.createElement("div", {
    className: "gs-detail",
    style: {
      background: (GS[c.gs?.bm] || GS["U"]).bg,
      border: `1px solid ${(GS[c.gs?.bm] || GS["U"]).border}`
    }
  }, React.createElement("p", null, c.gs?.detail), React.createElement("a", {
    href: "https://www.greenscreenchemicals.org/learn/full-greenscreen-method",
    target: "_blank",
    rel: "noopener noreferrer"
  }, "Learn about GreenScreen benchmarks \u2197"))), c.ejfAnalysis && React.createElement(Sec, {
    id: "ejf",
    label: c.ejfAnalysis.title
  }, React.createElement(EJFAnalysis, {
    d: c.ejfAnalysis
  })), React.createElement(Sec, {
    id: "products",
    label: "Products & Function"
  }, (c.products || []).some(p => typeof p === "object" && p.status) && React.createElement("div", {
    className: "prod-legend"
  }, React.createElement("span", {
    style: {
      fontWeight: 600,
      color: "var(--text)",
      fontFamily: "var(--mono)",
      fontSize: 11
    }
  }, "Status: "), [["#F5DEDE", "#D4A0A0", "#791F1F", "Banned"], ["#FDE8CC", "#D4B882", "#7A4A0B", "Partially restricted"], ["#FFF3D6", "#D4C882", "#6B5A10", "Abandoned by industry"], ["var(--surface2)", "var(--border)", "var(--text-muted)", "Active use"]].map(([bg, bd, tc, lbl]) => React.createElement("span", {
    key: lbl,
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 4,
      fontSize: 11,
      fontFamily: "var(--mono)"
    }
  }, React.createElement("span", {
    style: {
      width: 10,
      height: 10,
      borderRadius: 3,
      background: bg,
      border: `1px solid ${bd}`
    }
  }), React.createElement("span", {
    style: {
      color: tc
    }
  }, lbl)))), React.createElement("div", {
    className: "prod-chips"
  }, (c.products || []).map((p, i) => {
    const isObj = typeof p === "object" && p.name;
    const name = isObj ? p.name : p;
    const st = isObj ? p.status : null;
    const sty = st === "banned" ? {
      background: "#F5DEDE",
      color: "#791F1F",
      border: "1px solid #D4A0A0"
    } : st === "partial" ? {
      background: "#FDE8CC",
      color: "#7A4A0B",
      border: "1px solid #D4B882"
    } : st === "abandoned" ? {
      background: "#FFF3D6",
      color: "#6B5A10",
      border: "1px solid #D4C882"
    } : {
      background: "var(--surface2)",
      color: "var(--text-mid)",
      border: "1px solid var(--border)"
    };
    return React.createElement("span", {
      key: i,
      className: "prod-chip",
      title: isObj && p.note ? p.note : "",
      style: {
        ...sty,
        cursor: isObj && p.note ? "help" : "default"
      }
    }, name);
  })), c.func && React.createElement("p", {
    className: "body-text",
    style: {
      fontSize: 14
    }
  }, c.func), c.cscpData?.count > 0 && React.createElement("div", {
    style: {
      marginTop: 14,
      padding: "10px 14px",
      borderRadius: 8,
      background: "#FEF3E8",
      border: "1px solid #F0C896",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      flexWrap: "wrap",
      gap: 8
    }
  }, React.createElement("div", null, React.createElement("span", {
    style: {
      fontFamily: "var(--mono)",
      fontSize: 11,
      fontWeight: 600,
      color: "#8A4A0A",
      textTransform: "uppercase",
      letterSpacing: "0.5px"
    }
  }, "CA Safe Cosmetics Program"), React.createElement("div", {
    style: {
      fontSize: 13,
      color: "var(--text-mid)",
      marginTop: 2
    }
  }, "Reported in ", React.createElement("strong", {
    style: {
      color: "#6A3008"
    }
  }, c.cscpData.count.toLocaleString()), " cosmetic products", c.cscpData.categories?.length > 0 && React.createElement("span", {
    style: {
      color: "var(--text-muted)"
    }
  }, " \xB7 primarily ", c.cscpData.categories.slice(0, 3).join(", "))), React.createElement("div", {
    style: {
      fontSize: 11,
      color: "var(--text-muted)",
      marginTop: 3,
      fontFamily: "var(--mono)"
    }
  }, c.cscpData.note)), React.createElement("a", {
    href: c.cscpData.searchUrl,
    target: "_blank",
    rel: "noopener noreferrer",
    style: {
      fontFamily: "var(--mono)",
      fontSize: 11,
      fontWeight: 600,
      color: "#8A4A0A",
      textDecoration: "none",
      padding: "5px 12px",
      borderRadius: 6,
      border: "1px solid #F0C896",
      background: "#FDF0E0",
      whiteSpace: "nowrap",
      flexShrink: 0
    }
  }, "Search CSCP \u2197"))), c.manufacturers?.length > 0 && React.createElement(Sec, {
    id: "manufacturers",
    label: "Key Manufacturers & Polluters"
  }, React.createElement("div", {
    className: "mfr-table"
  }, c.manufacturers.map((m, i) => React.createElement("div", {
    key: i,
    className: "mfr-row"
  }, React.createElement("div", {
    className: "mfr-name"
  }, m.name), React.createElement("div", {
    className: "mfr-note"
  }, m.note))), c.triSearch && React.createElement("div", {
    className: "mfr-links"
  }, React.createElement("a", {
    href: c.triSearch,
    target: "_blank",
    rel: "noopener noreferrer",
    className: "ext-link primary"
  }, "EPA TRI Toxics Tracker \u2197"), React.createElement("a", {
    href: "https://pedp-ejscreen.azurewebsites.net/",
    target: "_blank",
    rel: "noopener noreferrer",
    className: "ext-link"
  }, "EJScreen mapping \u2197")))), c.saferAlternatives?.length > 0 && React.createElement(Sec, {
    id: "alternatives",
    label: "Safer Alternatives"
  }, React.createElement("div", {
    className: "alt-table"
  }, c.saferAlternatives.map((a, i) => React.createElement("div", {
    key: i,
    className: "alt-row"
  }, React.createElement("div", {
    className: "alt-ctx"
  }, React.createElement("span", {
    style: {
      color: "#2D7D2A"
    }
  }, "\u2713"), a.context), React.createElement("div", null, React.createElement("div", {
    className: "alt-name"
  }, a.alt), React.createElement("div", {
    className: "alt-note"
  }, a.note)))), c.altSource && React.createElement("div", {
    className: "alt-source"
  }, "Source: ", c.altSource))), React.createElement(LegislationSec, {
    chem: c,
    showMap: tweaks.showMap
  }), React.createElement(Sec, {
    id: "learn-more",
    label: "Learn More"
  }, React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: 6
    }
  }, (c.links || []).map((l, i) => React.createElement("a", {
    key: i,
    href: l.u || l.url,
    target: "_blank",
    rel: "noopener noreferrer",
    className: "ext-link"
  }, l.t || l.label, " \u2197")))))), React.createElement("footer", {
    className: "footer"
  }, "Chemical data from curated database and AI-assisted research. Always verify with authoritative sources.", React.createElement("br", null), "GreenScreen benchmarks via ", React.createElement("a", {
    href: "https://www.greenscreenchemicals.org/",
    target: "_blank",
    rel: "noopener noreferrer"
  }, "Clean Production Action"), ". Legislation via ", React.createElement("a", {
    href: "https://www.saferstates.org/bill-tracker/",
    target: "_blank",
    rel: "noopener noreferrer"
  }, "Safer States"), "."));
}
ReactDOM.createRoot(document.getElementById("root")).render(React.createElement(App, null));
