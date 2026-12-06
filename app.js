(() => {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 1. Live macOS Menu Bar Clock
  const clockEl = document.getElementById("menubar-clock");
  function updateClock() {
    if (!clockEl) return;
    const now = new Date();
    clockEl.textContent = now.toLocaleTimeString([], {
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
  const savedTheme = localStorage.getItem("macos-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    root.setAttribute("data-theme", savedTheme);
    themeLabel.textContent = savedTheme === "light" ? "Light" : "Dark";
  }

  themeBtn.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("macos-theme", next);
    themeLabel.textContent = next === "light" ? "Light" : "Dark";
  });

  // 3. Scroll Reveal Animations for macOS Windows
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
      { threshold: 0.08 }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  // 4. Subtle Ambient Particle Network (macOS Blue/Green)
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
        vx: (Math.random() - 0.5) * 0.38,
        vy: (Math.random() - 0.5) * 0.38,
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
            const alpha = (1 - d / 140) * (isLight ? 0.2 : 0.26);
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
          ctx.strokeStyle = `rgba(48, 209, 88, ${(1 - dm / 160) * 0.5})`;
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

  // 5. Finder Segmented Control Filter
  const segBtns = document.querySelectorAll(".seg-btn");
  const items = document.querySelectorAll(".finder-item");
  segBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      segBtns.forEach((b) => {
        b.classList.toggle("active", b === btn);
        b.setAttribute("aria-selected", String(b === btn));
      });
      items.forEach((item) => {
        item.classList.toggle("hidden", filter !== "all" && item.dataset.lang !== filter);
      });
    });
  });

  // 6. Interactive macOS Terminal
  const output = document.getElementById("term-output");
  const form = document.getElementById("term-form");
  const input = document.getElementById("term-input");

  const responses = {
    help: "Commands: neofetch, whoami, cargo test, bench, skills, projects, clear",
    whoami: "Carl Darion Agbada — CS Student | Rust & AI/ML Developer | Lipa City, Batangas, PH",
    neofetch:
      "carldarion@macbook-pro\n" +
      "----------------------\n" +
      "Role:       CS Student & Aspiring SWE\n" +
      "Favorite:   Rust (Systems & RAG)\n" +
      "AI/ML:      Python, PyTorch, TensorFlow, scikit-learn\n" +
      "Web:        TypeScript, React 19, Vite, Google GenAI\n" +
      "CI Status:  4/4 GitHub Actions Passing",
    projects:
      "rust-rag (Rust)   — Zero-dependency TF-IDF RAG retrieval engine\n" +
      "ml-bench (Python) — Classification & 5-fold CV benchmark\n" +
      "arch (Python)     — Neural network architectures & MLP\n" +
      "termal (Python)   — Local ML experiment tracker CLI\n" +
      "CARL (TS)         — CARL NEXUS AI assistant app\n" +
      "carlsda (TS)      — Smart Data & AI Analytics UI",
    skills: "Rust | Python | TypeScript | PyTorch | TensorFlow | scikit-learn | NumPy | Pandas | React 19 | Docker | Git",
    "cargo test": "running 1 test\ntest retriever::tests::ranks_relevant_document_first ... ok\ntest result: ok. 1 passed; 0 failed; finished in 0.00s",
    bench:
      "MODEL               ACC      PREC     REC      F1\n" +
      "KNN (k=5)           0.9800   0.9898   0.9700   0.9798\n" +
      "GaussianNB          0.9800   0.9898   0.9700   0.9798\n" +
      "LogisticRegression  0.9800   0.9898   0.9700   0.9798",
  };

  function runCommand(raw) {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    if (cmd === "clear") {
      output.innerHTML = "";
      return;
    }
    const line = document.createElement("div");
    line.className = "term-line";
    const reply = responses[cmd] || `zsh: command not found: ${cmd}. Try 'help'.`;
    line.innerHTML = `<span class="prompt">carldarion@mac ~ %</span> ${cmd}\n${reply}`;
    output.appendChild(line);
    output.scrollTop = output.scrollHeight;
  }

  runCommand("neofetch");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    runCommand(input.value);
    input.value = "";
  });

  document.querySelectorAll(".chip").forEach((chip) => {
    chip.addEventListener("click", () => runCommand(chip.dataset.cmd));
  });
})();
