(() => {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 1. Live macOS Menu Bar Clock
  const clockEl = document.getElementById("menubar-clock");
  function updateClock() {
    if (!clockEl) return;
    clockEl.textContent = new Date().toLocaleTimeString([], {
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit",
    });
  }
  updateClock();
  setInterval(updateClock, 15000);

  // 2. macOS Light / Dark Appearance Toggle
  const root = document.documentElement;
  const themeBtn = document.getElementById("theme-toggle");
  const themeLabel = document.getElementById("theme-label");
  function setTheme(mode) {
    root.setAttribute("data-theme", mode);
    localStorage.setItem("macos-theme", mode);
    themeLabel.textContent = mode === "light" ? "Light" : "Dark";
  }
  const saved = localStorage.getItem("macos-theme");
  if (saved === "light" || saved === "dark") setTheme(saved);
  themeBtn.addEventListener("click", () => {
    setTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark");
  });

  // 3. Scroll Reveal Animations
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !prefersReduced) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06 }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  // 4. Launchpad: All 20 Programming Language & AI Tool Icons
  const stackItems = [
    { name: "Rust", cat: "lang", label: "Favorite", featured: true, svg: '<circle cx="12" cy="12" r="7" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="2.5" fill="currentColor"/><path d="M12 1v3M12 20v3M1 12h3M20 12h3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M19.8 4.2l-2.1 2.1M6.3 17.7l-2.1 2.1" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>' },
    { name: "Python", cat: "lang", label: "Language", svg: '<path d="M12 3C8.5 3 8 4.6 8 6.5V9h5.5v1H6.5C4.5 10 3 11.4 3 14s1.5 4 3.5 4H8v-2.2C8 14 9.5 12.5 11.5 12.5h4c1.4 0 2.5-1.1 2.5-2.5V6.5C18 4.5 16.2 3 12 3z" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M12 21c3.5 0 4-1.6 4-3.5V15h-5.5v-1h7c2 0 3.5-1.4 3.5-4s-1.5-4-3.5-4H16v2.2c0 1.8-1.5 3.3-3.5 3.3h-4C7.1 11.5 6 12.6 6 14v3.5C6 19.5 7.8 21 12 21z" fill="none" stroke="currentColor" stroke-width="1.7"/>' },
    { name: "TypeScript", cat: "lang", label: "Language", svg: '<rect x="2.5" y="2.5" width="19" height="19" rx="3.5" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="12" y="16" text-anchor="middle" font-family="monospace" font-size="10" font-weight="700" fill="currentColor">TS</text>' },
    { name: "JavaScript", cat: "lang", label: "Language", svg: '<rect x="2.5" y="2.5" width="19" height="19" rx="3.5" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="12" y="16" text-anchor="middle" font-family="monospace" font-size="10" font-weight="700" fill="currentColor">JS</text>' },
    { name: "C++", cat: "lang", label: "Systems", svg: '<polygon points="12,2.5 20.5,7.2 20.5,16.8 12,21.5 3.5,16.8 3.5,7.2" fill="none" stroke="currentColor" stroke-width="1.7"/><text x="12" y="15.5" text-anchor="middle" font-family="monospace" font-size="8.5" font-weight="700" fill="currentColor">C++</text>' },
    { name: "C", cat: "lang", label: "Systems", svg: '<polygon points="12,2.5 20.5,7.2 20.5,16.8 12,21.5 3.5,16.8 3.5,7.2" fill="none" stroke="currentColor" stroke-width="1.7"/><text x="12" y="16" text-anchor="middle" font-family="monospace" font-size="11" font-weight="700" fill="currentColor">C</text>' },
    { name: "Go", cat: "lang", label: "Systems", svg: '<rect x="2.5" y="5" width="19" height="14" rx="7" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="12" y="15.5" text-anchor="middle" font-family="monospace" font-size="9.5" font-weight="700" fill="currentColor">GO</text>' },
    { name: "SQL", cat: "lang", label: "Data", svg: '<ellipse cx="12" cy="6" rx="7.5" ry="2.8" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M4.5 6v12c0 1.6 3.4 2.8 7.5 2.8s7.5-1.2 7.5-2.8V6M4.5 12c0 1.6 3.4 2.8 7.5 2.8s7.5-1.2 7.5-2.8" fill="none" stroke="currentColor" stroke-width="1.7"/>' },
    { name: "Bash", cat: "lang", label: "Shell", svg: '<rect x="2.5" y="4" width="19" height="16" rx="3" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M6.5 9.5l3.2 2.5-3.2 2.5M12 15h5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>' },
    { name: "HTML / CSS", cat: "lang", label: "Web Core", svg: '<path d="M8.5 7L4 12l4.5 5M15.5 7L20 12l-4.5 5M13.5 5.5l-3 13" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>' },
    { name: "PyTorch", cat: "ai", label: "Deep Learning", svg: '<path d="M15.8 5.2a7 7 0 1 1-7.6 0M12 3v5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="15.5" cy="5.5" r="1.7" fill="currentColor"/>' },
    { name: "TensorFlow", cat: "ai", label: "Deep Learning", svg: '<path d="M12 3l8 4.5v3.5l-3-1.7V19l-3 1.7V9.3L9 12.1V17l-3-1.7V11L4 9.8V7.5L12 3z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>' },
    { name: "scikit-learn", cat: "ai", label: "Classical ML", svg: '<circle cx="6" cy="15" r="2.2" fill="currentColor"/><circle cx="12" cy="7" r="2.2" fill="currentColor"/><circle cx="18" cy="14" r="2.2" fill="currentColor"/><path d="M7.6 13.4L10.6 8.8M13.4 8.8L16.4 12.4M8.2 15H15.8" stroke="currentColor" stroke-width="1.5"/>' },
    { name: "NumPy", cat: "ai", label: "Tensors", svg: '<polygon points="12,2.5 20,7 20,17 12,21.5 4,17 4,7" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M12 2.5v19M4 7l8 4.5L20 7" stroke="currentColor" stroke-width="1.5"/>' },
    { name: "Pandas", cat: "ai", label: "DataFrames", svg: '<rect x="5" y="3" width="3" height="11" rx="1" fill="currentColor"/><rect x="5" y="16" width="3" height="5" rx="1" fill="currentColor"/><rect x="11" y="7" width="3" height="14" rx="1" fill="currentColor"/><rect x="17" y="3" width="3" height="7" rx="1" fill="currentColor"/><rect x="17" y="12" width="3" height="9" rx="1" fill="currentColor"/>' },
    { name: "Jupyter", cat: "ai", label: "Notebooks", svg: '<ellipse cx="12" cy="12" rx="8.5" ry="4.2" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="18" cy="6" r="1.8" fill="currentColor"/><circle cx="6" cy="18" r="1.5" fill="currentColor"/>' },
    { name: "React 19", cat: "web", label: "Frontend", svg: '<circle cx="12" cy="12" r="2" fill="currentColor"/><ellipse cx="12" cy="12" rx="9" ry="3.8" fill="none" stroke="currentColor" stroke-width="1.4"/><ellipse cx="12" cy="12" rx="9" ry="3.8" fill="none" stroke="currentColor" stroke-width="1.4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="3.8" fill="none" stroke="currentColor" stroke-width="1.4" transform="rotate(120 12 12)"/>' },
    { name: "Vite", cat: "web", label: "Build Tool", svg: '<polygon points="13.5,2.5 5.5,13 11.5,13 10.5,21.5 18.5,11 12.5,11" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>' },
    { name: "Docker", cat: "web", label: "Containers", svg: '<rect x="4" y="11" width="16" height="6.5" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.7"/><rect x="6" y="7" width="3" height="3" fill="currentColor"/><rect x="10.5" y="7" width="3" height="3" fill="currentColor"/><rect x="15" y="7" width="3" height="3" fill="currentColor"/>' },
    { name: "Git", cat: "web", label: "Version Ctrl", svg: '<circle cx="7" cy="6" r="2.2" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="7" cy="18" r="2.2" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="17" cy="12" r="2.2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M7 8.2v7.6M9 6.8c4 0 6 1.6 6.8 3.6" fill="none" stroke="currentColor" stroke-width="1.8"/>' },
  ];

  const iconGrid = document.getElementById("icon-grid");
  stackItems.forEach((item) => {
    const tile = document.createElement("div");
    tile.className = `lang-tile${item.featured ? " tile-featured" : ""}`;
    tile.dataset.cat = item.cat;
    tile.innerHTML =
      `<div class="lang-icon-box"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">${item.svg}</svg></div>` +
      `<div class="lang-name">${item.name}</div>` +
      `<div class="lang-cat">${item.label}</div>`;
    iconGrid.appendChild(tile);
  });

  document.querySelectorAll(".stack-filter").forEach((btn) => {
    btn.addEventListener("click", () => {
      const cat = btn.dataset.cat;
      document.querySelectorAll(".stack-filter").forEach((b) => {
        b.classList.toggle("active", b === btn);
        b.setAttribute("aria-selected", String(b === btn));
      });
      iconGrid.querySelectorAll(".lang-tile").forEach((tile) => {
        tile.classList.toggle("hidden", cat !== "all" && tile.dataset.cat !== cat);
      });
    });
  });

  // 5. Finder Project Filter
  document.querySelectorAll(".proj-filter").forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      document.querySelectorAll(".proj-filter").forEach((b) => {
        b.classList.toggle("active", b === btn);
        b.setAttribute("aria-selected", String(b === btn));
      });
      document.querySelectorAll(".finder-item").forEach((item) => {
        item.classList.toggle("hidden", filter !== "all" && item.dataset.lang !== filter);
      });
    });
  });

  // 6. Enhanced macOS Terminal (Tabs, Autocomplete, History, Traffic Lights)
  const output = document.getElementById("term-output");
  const form = document.getElementById("term-form");
  const input = document.getElementById("term-input");
  const promptLabel = document.getElementById("term-prompt-label");
  const shellEl = document.getElementById("terminal-shell");

  const prompts = {
    workspace: "carldarion@mac ~/workspace %",
    rust: "carldarion@mac ~/rust-rag %",
    ml: "carldarion@mac ~/ml-bench %",
  };
  let activeTab = "workspace";
  const history = [];
  let histIndex = -1;

  const commands = {
    help:
      "Available commands:\n" +
      "  neofetch          System & developer summary\n" +
      "  cat profile.toml  Inspect Rust-style developer profile\n" +
      "  cargo test        Run rust-rag unit tests\n" +
      "  cargo run         Run rust-rag TF-IDF cosine retrieval query\n" +
      "  bench             Run ml-bench 5-fold CV classification table\n" +
      "  ls / tree         Browse workspace repositories\n" +
      "  theme light|dark  Switch macOS Appearance\n" +
      "  clear             Clear terminal output",
    whoami: "Carl Darion Agbada — CS Student | Rust & AI/ML Developer | Lipa City, Batangas, PH",
    neofetch:
      "carldarion@macbook-pro\n" +
      "----------------------\n" +
      "Role:       CS Student & Aspiring Software Engineer\n" +
      "Favorite:   Rust (Systems, Vector Search & RAG)\n" +
      "AI / ML:    Python, PyTorch, TensorFlow, scikit-learn, NumPy, Pandas\n" +
      "Web Stack:  TypeScript, React 19, Vite, Tailwind CSS, Google GenAI\n" +
      "CI Status:  4/4 GitHub Actions Passing (rust-rag, ml-bench, arch, termal)",
    "cat profile.toml":
      "[developer]\n" +
      'name = "Carl Darion Agbada"\n' +
      'location = "Lipa City, Batangas, Philippines"\n' +
      'favorite_language = "Rust"\n' +
      'focus = ["Artificial Intelligence", "Machine Learning", "RAG", "Systems"]\n' +
      'email = "carldarionagbada@gmail.com"',
    ls: "rust-rag/   ml-bench/   arch/   termal/   CARL/   carlsda/   profile.toml",
    tree:
      "workspace/\n" +
      "├── rust-rag/   (Rust — TF-IDF vector retriever)\n" +
      "├── ml-bench/   (Python — 5-fold CV classification)\n" +
      "├── arch/       (Python — Neural network MLP)\n" +
      "├── termal/     (Python — ML experiment tracker CLI)\n" +
      "├── CARL/       (TypeScript — CARL NEXUS GenAI app)\n" +
      "└── carlsda/    (TypeScript — Smart Data & AI Analytics)",
    "cargo test":
      "   Compiling rust-rag v0.1.0\n" +
      "    Finished `test` profile [unoptimized + debuginfo] in 0.42s\n" +
      "     Running unittests src/main.rs\n" +
      "test retriever::tests::ranks_relevant_document_first ... ok\n" +
      "test result: ok. 1 passed; 0 failed; finished in 0.00s",
    "cargo run":
      'Query: how does RAG retrieval work\n\n' +
      "#1 [rag_architecture.txt] score=0.1867\n" +
      "   RAG combines an information retriever with a language model using TF-IDF / dense embeddings.\n" +
      "#2 [ml_basics.txt]        score=0.0000\n" +
      "#3 [rust_systems.txt]     score=0.0000",
    bench:
      "MODEL               ACC      PREC     REC      F1\n" +
      "KNN (k=5)           0.9800   0.9898   0.9700   0.9798\n" +
      "GaussianNB          0.9800   0.9898   0.9700   0.9798\n" +
      "LogisticRegression  0.9800   0.9898   0.9700   0.9798",
  };

  function runCommand(raw) {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    history.unshift(cmd);
    histIndex = -1;

    if (cmd === "clear") {
      output.innerHTML = "";
      return;
    }
    if (cmd === "theme light" || cmd === "theme dark") {
      const mode = cmd.split(" ")[1];
      setTheme(mode);
      appendOutput(cmd, `Switched macOS appearance to ${mode} mode.`);
      return;
    }
    const reply = commands[cmd] || `zsh: command not found: ${cmd}. Type 'help' for commands.`;
    appendOutput(cmd, reply);
  }

  function appendOutput(cmd, reply) {
    const line = document.createElement("div");
    line.className = "term-line";
    line.innerHTML = `<span class="prompt">${prompts[activeTab]}</span> ${cmd}\n${reply}`;
    output.appendChild(line);
    output.scrollTop = output.scrollHeight;
  }

  document.querySelectorAll(".term-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      activeTab = tab.dataset.tab;
      document.querySelectorAll(".term-tab").forEach((t) => {
        t.classList.toggle("active", t === tab);
        t.setAttribute("aria-selected", String(t === tab));
      });
      promptLabel.textContent = prompts[activeTab];
      output.innerHTML = "";
      if (activeTab === "rust") runCommand("cargo test");
      else if (activeTab === "ml") runCommand("bench");
      else runCommand("neofetch");
    });
  });

  document.getElementById("term-clear-dot").addEventListener("click", () => {
    output.innerHTML = "";
  });
  document.getElementById("term-min-dot").addEventListener("click", () => {
    shellEl.classList.add("hidden");
  });
  document.getElementById("term-max-dot").addEventListener("click", () => {
    shellEl.classList.remove("hidden");
  });

  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowUp" && history.length) {
      e.preventDefault();
      histIndex = Math.min(history.length - 1, histIndex + 1);
      input.value = history[histIndex];
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      histIndex = Math.max(-1, histIndex - 1);
      input.value = histIndex === -1 ? "" : history[histIndex];
    } else if (e.key === "Tab") {
      e.preventDefault();
      const val = input.value.trim().toLowerCase();
      if (!val) return;
      const match = Object.keys(commands).find((k) => k.startsWith(val));
      if (match) input.value = match;
    }
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    runCommand(input.value);
    input.value = "";
  });

  document.querySelectorAll(".chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      shellEl.classList.remove("hidden");
      runCommand(chip.dataset.cmd);
    });
  });

  runCommand("neofetch");

  // 7. macOS Spotlight Search (Ctrl+K / Cmd+K)
  const backdrop = document.getElementById("spotlight-backdrop");
  const spotInput = document.getElementById("spotlight-input");
  const spotResults = document.getElementById("spotlight-results");
  const spotItems = [
    { label: "rust-rag — Rust TF-IDF RAG Engine", kind: "GitHub", action: () => window.open("https://github.com/carldarionagbada-debug/rust-rag", "_blank") },
    { label: "ml-bench — Python 5-Fold CV Benchmark", kind: "GitHub", action: () => window.open("https://github.com/carldarionagbada-debug/ml-bench", "_blank") },
    { label: "arch — Neural Network MLP Experiments", kind: "GitHub", action: () => window.open("https://github.com/carldarionagbada-debug/arch", "_blank") },
    { label: "termal — ML Experiment Tracker CLI", kind: "GitHub", action: () => window.open("https://github.com/carldarionagbada-debug/termal", "_blank") },
    { label: "CARL NEXUS — GenAI Assistant App", kind: "GitHub", action: () => window.open("https://github.com/carldarionagbada-debug/CARL", "_blank") },
    { label: "carlsda — Smart Data & AI Analytics", kind: "GitHub", action: () => window.open("https://github.com/carldarionagbada-debug/carlsda", "_blank") },
    { label: "Run `cargo test` in Terminal", kind: "Terminal", action: () => { location.hash = "#terminal"; shellEl.classList.remove("hidden"); runCommand("cargo test"); } },
    { label: "Run `bench` in Terminal", kind: "Terminal", action: () => { location.hash = "#terminal"; shellEl.classList.remove("hidden"); runCommand("bench"); } },
    { label: "Toggle macOS Light / Dark Appearance", kind: "System", action: () => themeBtn.click() },
  ];

  function renderSpotlight(q) {
    const query = q.trim().toLowerCase();
    spotResults.innerHTML = "";
    spotItems
      .filter((item) => !query || item.label.toLowerCase().includes(query) || item.kind.toLowerCase().includes(query))
      .forEach((item) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "spot-row";
        btn.innerHTML = `<span>${item.label}</span><span>${item.kind}</span>`;
        btn.addEventListener("click", () => {
          closeSpotlight();
          item.action();
        });
        spotResults.appendChild(btn);
      });
  }

  function openSpotlight() {
    backdrop.classList.remove("hidden");
    spotInput.value = "";
    renderSpotlight("");
    spotInput.focus();
  }

  function closeSpotlight() {
    backdrop.classList.add("hidden");
  }

  document.getElementById("spotlight-open").addEventListener("click", openSpotlight);
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) closeSpotlight();
  });
  spotInput.addEventListener("input", () => renderSpotlight(spotInput.value));
  window.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      backdrop.classList.contains("hidden") ? openSpotlight() : closeSpotlight();
    } else if (e.key === "Escape") {
      closeSpotlight();
    }
  });

  // 8. Ambient macOS Particle Canvas
  const canvas = document.getElementById("ambient-canvas");
  if (canvas && !prefersReduced) {
    const ctx = canvas.getContext("2d");
    const mouse = { x: -9999, y: -9999 };
    let nodes = [];

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      const count = Math.min(44, Math.max(18, Math.floor((canvas.width * canvas.height) / 30000)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.36,
        vy: (Math.random() - 0.5) * 0.36,
        r: 1.5 + Math.random() * 1.4,
      }));
    }

    window.addEventListener("mousemove", (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });

    function draw() {
      const isLight = root.getAttribute("data-theme") === "light";
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < 0 || a.x > canvas.width) a.vx *= -1;
        if (a.y < 0 || a.y > canvas.height) a.vy *= -1;

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 140) {
            const alpha = (1 - d / 140) * (isLight ? 0.18 : 0.25);
            ctx.strokeStyle = `rgba(10, 132, 255, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        const dm = Math.hypot(a.x - mouse.x, a.y - mouse.y);
        if (dm < 160) {
          ctx.strokeStyle = `rgba(48, 209, 88, ${(1 - dm / 160) * 0.48})`;
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }

        ctx.fillStyle = dm < 160 ? "#30d158" : "#0a84ff";
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame(draw);
    }

    window.addEventListener("resize", resize);
    resize();
    draw();
  }
})();
