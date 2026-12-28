const i = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
try {
  const t = document.getElementById("opener");
  if (t && document.documentElement.classList.contains("opener-on")) {
    const e = t.querySelector("[data-opener-bar]"),
      n = t.querySelector("[data-opener-skip]"),
      o = 2200;
    let r = !1;
    const s = () => {
        r ||
          ((r = !0),
          t.classList.add("opener--out"),
          setTimeout(() => {
            (document.documentElement.classList.remove("opener-on"), t.remove());
          }, 780));
      },
      c = performance.now(),
      y = (a) => {
        const g = Math.min(1, (a - c) / o);
        (e && (e.style.transform = `scaleX(${g.toFixed(3)})`), g < 1 ? requestAnimationFrame(y) : s());
      };
    (requestAnimationFrame(y), setTimeout(s, o + 1800), n?.addEventListener("click", s));
    const h = (a) => {
      (a.key === "Enter" || a.key === "Escape") && (s(), removeEventListener("keydown", h));
    };
    addEventListener("keydown", h);
  }
} catch {}
const d = () => [...document.querySelectorAll(".reveal")],
  l = () =>
    d().forEach((t) => {
      (t.classList.remove("armed"), t.classList.add("in"));
    }),
  x = () =>
    d().forEach((t) => {
      if (t.classList.contains("in")) return;
      const e = t.getBoundingClientRect();
      e.top < window.innerHeight * 0.98 && e.bottom > 0 && t.classList.add("in");
    }),
  L = "IntersectionObserver" in window,
  f = L
    ? new IntersectionObserver(
        (t) => {
          for (const e of t) e.isIntersecting && (e.target.classList.add("in"), f.unobserve(e.target));
        },
        { threshold: 0, rootMargin: "0px 0px -5% 0px" },
      )
    : null,
  E = () => {
    try {
      if (!f || i) {
        l();
        return;
      }
      (d().forEach((e, n) => {
        (e.style.getPropertyValue("--rd") || e.style.setProperty("--rd", `${(n % 6) * 0.12}s`),
          e.classList.add("armed"),
          f.observe(e));
      }),
        x(),
        [300, 900, 1700, 2800, 4500].forEach((e) => setTimeout(x, e)));
    } catch {
      l();
    }
  };
addEventListener("error", l);
setTimeout(() => {
  d().filter((e) => e.classList.contains("armed") && !e.classList.contains("in")).length && !L && l();
}, 3e3);
const w = document.getElementById("progress");
let u = !1;
const m = () => {
    u ||
      ((u = !0),
      requestAnimationFrame(() => {
        try {
          const t = document.documentElement.scrollHeight - window.innerHeight;
          (w && (w.style.transform = `scaleX(${t > 0 ? Math.min(window.scrollY / t, 1) : 0})`),
            F(),
            M(),
            b(),
            H());
        } catch {}
        u = !1;
      }));
  },
  q = [...document.querySelectorAll("[data-parallax]")];
function F() {
  if (!i)
    for (const t of q) {
      const e = parseFloat(t.dataset.parallax || "0.12"),
        n = t.getBoundingClientRect(),
        o = n.top + n.height / 2 - window.innerHeight / 2;
      t.style.setProperty("--py", `${(-o * e).toFixed(1)}px`);
    }
}
q.forEach((t) => (t.style.translate = "0 var(--py, 0px)"));
const k = [...document.querySelectorAll("[data-zoom]")];
function M() {
  if (!i)
    for (const t of k) {
      const e = parseFloat(t.dataset.zoom || "0.14"),
        n = t.getBoundingClientRect(),
        o = Math.max(0, Math.min(1, 1 - (n.top + n.height / 2) / window.innerHeight));
      t.style.setProperty("--z", (1 - e + e * 2 * o).toFixed(3));
    }
}
k.forEach((t) => (t.style.transform = "scale(var(--z, 1))"));
const P = [...document.querySelectorAll(".filltext")],
  A = [...document.querySelectorAll("[data-vm]")];
function b() {
  if (!i) {
    for (const t of P) {
      const e = t.getBoundingClientRect(),
        n = window.innerHeight * 0.92,
        o = window.innerHeight * 0.35,
        r = Math.max(0, Math.min(1, (n - e.top) / (n - o)));
      t.style.setProperty("--fill", (r * 100).toFixed(1));
    }
    for (const t of A) {
      const e = parseFloat(t.dataset.vm || "0.4");
      t.style.setProperty("--vmx", (window.scrollY * e).toFixed(1));
    }
  }
}
const S = [...document.querySelectorAll(".reel")];
function p() {
  const t = !i && window.matchMedia("(min-width: 861px)").matches;
  for (const e of S) {
    e.classList.toggle("reel--pin", t);
    const n = e.querySelector("[data-reel-track]");
    n && n.style.setProperty("--rx", "0px");
  }
}
function H() {
  for (const t of S) {
    if (!t.classList.contains("reel--pin")) continue;
    const e = t.querySelector(".reel__pin"),
      n = t.querySelector("[data-reel-track]"),
      o = t.querySelector("[data-reel-bar]");
    if (!e || !n) continue;
    const r = t.offsetHeight - window.innerHeight,
      s = r > 0 ? Math.max(0, Math.min(1, -t.getBoundingClientRect().top / r)) : 0,
      c = Math.max(0, n.offsetWidth - e.clientWidth);
    (n.style.setProperty("--rx", `${(-s * c).toFixed(1)}px`),
      o && (o.style.transform = `scaleX(${s.toFixed(4)})`));
  }
}
try {
  const t = document.querySelector(".cursor");
  if (t && window.matchMedia("(hover: hover) and (pointer: fine)").matches && !i) {
    let e = innerWidth / 2,
      n = innerHeight / 2,
      o = e,
      r = n;
    (addEventListener("pointermove", (s) => {
      ((o = s.clientX), (r = s.clientY), t.classList.add("is-on"));
      const c = s.target;
      t.classList.toggle("is-big", !!c.closest("a, button, .collage__item, summary"));
    }),
      (function s() {
        ((e += (o - e) * 0.18),
          (n += (r - n) * 0.18),
          (t.style.transform = `translate(${e}px, ${n}px)`),
          requestAnimationFrame(s));
      })());
  }
} catch {}
i ||
  document.querySelectorAll(".work-card, .tilt").forEach((t) => {
    (t.addEventListener("pointermove", (e) => {
      const n = t.getBoundingClientRect(),
        o = (e.clientX - n.left) / n.width - 0.5,
        r = (e.clientY - n.top) / n.height - 0.5;
      (t.style.setProperty("--ry", `${o * 7}deg`),
        t.style.setProperty("--rx", `${-r * 7}deg`),
        t.classList.add("tilt-on"));
    }),
      t.addEventListener("pointerleave", () => {
        (t.classList.remove("tilt-on"),
          t.style.setProperty("--ry", "0deg"),
          t.style.setProperty("--rx", "0deg"));
      }));
  });
addEventListener("scroll", m, { passive: !0 });
let v;
addEventListener("resize", () => {
  (clearTimeout(v),
    (v = window.setTimeout(() => {
      (p(), m());
    }, 150)));
});
E();
p();
m();
addEventListener("load", () => {
  (E(), p(), m());
});
// phone menu: the nav collapses behind a Menu button on narrow screens
try {
  (() => {
    const head = document.querySelector(".site-head"),
      btn = head?.querySelector(".nav-toggle"),
      nav = head?.querySelector(".nav");
    if (!btn || !nav) return;
    const set = (open) => {
      head.classList.toggle("is-open", open);
      btn.setAttribute("aria-expanded", String(open));
      btn.querySelector(".nav-toggle__txt").textContent = open ? "Close" : "Menu";
      if (open) nav.querySelector("a")?.focus({ preventScroll: !0 });
    };
    btn.addEventListener("click", () => set(!head.classList.contains("is-open")));
    nav.addEventListener("click", (e) => {
      if (e.target.closest("a")) set(!1);
    });
    addEventListener("keydown", (e) => {
      if (e.key === "Escape" && head.classList.contains("is-open")) {
        set(!1);
        btn.focus();
      }
    });
    document.addEventListener("pointerdown", (e) => {
      if (head.classList.contains("is-open") && !head.contains(e.target)) set(!1);
    });
    addEventListener(
      "scroll",
      () => {
        if (head.classList.contains("is-open")) set(!1);
      },
      { passive: !0 },
    );
    matchMedia("(min-width: 761px)").addEventListener?.("change", (e) => {
      if (e.matches) set(!1);
    });
  })();
} catch {}
// every page: publish the real header height so pinned/sticky bits sit right under it
try {
  (() => {
    const h = document.querySelector(".site-head");
    if (!h) return;
    const set = () => document.documentElement.style.setProperty("--head-h", h.offsetHeight + "px");
    "ResizeObserver" in window ? new ResizeObserver(set).observe(h) : addEventListener("resize", set);
    set();
  })();
} catch {}
// light / dark switch: dark is the default; the choice is remembered and shared with the embedded demos
try {
  (() => {
    const root = document.documentElement,
      btn = document.querySelector("[data-theme-toggle]");
    const apply = (t) => {
      if (t === "light") root.dataset.theme = "light";
      else delete root.dataset.theme;
      if (btn) {
        const light = t === "light";
        btn.querySelector(".theme-toggle__txt").textContent = light ? "Dark" : "Light";
        btn.setAttribute("aria-label", light ? "Switch to dark mode" : "Switch to light mode");
        btn.setAttribute("aria-pressed", String(light));
      }
      document.querySelectorAll("iframe").forEach((f) => {
        try {
          const d = f.contentDocument?.documentElement;
          if (d) {
            if (t === "light") d.dataset.theme = "light";
            else delete d.dataset.theme;
          }
        } catch {}
      });
      dispatchEvent(new CustomEvent("themechange", { detail: t }));
    };
    let cur = (() => {
      try {
        return localStorage.getItem("theme") === "light" ? "light" : "dark";
      } catch {
        return "dark";
      }
    })();
    apply(cur);
    btn?.addEventListener("click", () => {
      cur = cur === "light" ? "dark" : "light";
      try {
        localStorage.setItem("theme", cur);
      } catch {}
      apply(cur);
    });
    addEventListener("storage", (e) => {
      if (e.key === "theme") {
        cur = e.newValue === "light" ? "light" : "dark";
        apply(cur);
      }
    });
    document.querySelectorAll("iframe").forEach((f) => f.addEventListener("load", () => apply(cur)));
  })();
} catch {}
