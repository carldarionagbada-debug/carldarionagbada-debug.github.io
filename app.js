(() => {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 1. Mouse-reactive Neural Network Canvas
  const canvas = document.getElementById("neural-canvas");
  if (canvas && !prefersReduced) {
    const ctx = canvas.getContext("2d");
    const mouse = { x: -9999, y: -9999 };
    let nodes = [];

    function resize() {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      const count = Math.min(58, Math.max(24, Math.floor((canvas.width * canvas.height) / 18000)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.55,
        vy: (Math.random() - 0.5) * 0.55,
        r: 1.8 + Math.random() * 1.6,
      }));
    }

    canvas.parentElement.addEventListener("mousemove", (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    });

    canvas.parentElement.addEventListener("mouseleave", () => {
      mouse.x = -9999;
      mouse.y = -9999;
    });

    function draw() {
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
          if (d < 135) {
            ctx.strokeStyle = `rgba(34, 197, 94, ${(1 - d / 135) * 0.35})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        const dm = Math.hypot(a.x - mouse.x, a.y - mouse.y);
        if (dm < 170) {
          ctx.strokeStyle = `rgba(74, 222, 128, ${(1 - dm / 170) * 0.7})`;
          ctx.lineWidth = 1.25;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }

        ctx.fillStyle = dm < 170 ? "#4ade80" : "#22c55e";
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

  // 2. Project Filter Controls
  const buttons = document.querySelectorAll(".filter-btn");
  const rows = document.querySelectorAll(".project-row");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.dataset.filter;
      buttons.forEach((b) => {
        b.classList.toggle("active", b === btn);
        b.setAttribute("aria-selected", String(b === btn));
      });
      rows.forEach((row) => {
        row.classList.toggle("hidden", lang !== "all" && row.dataset.lang !== lang);
      });
    });
  });

  // 3. Interactive Rust & AI Terminal
  const output = document.getElementById("term-output");
  const form = document.getElementById("term-form");
  const input = document.getElementById("term-input");

  const responses = {
    help: "Available commands: whoami, projects, skills, cargo test, bench, clear",
    whoami: "Carl Darion Agbada — CS Student | Rust & AI/ML Enthusiast | Lipa City, Batangas, PH",
    projects: "rust-rag (Rust) | ml-bench (Python) | arch (Python) | termal (Python) | CARL (TS) | carlsda (TS)",
    skills: "Favorite: Rust | AI/ML: Python, PyTorch, TensorFlow, scikit-learn, NumPy, Pandas | Web: TypeScript, React 19, Vite",
    "cargo test": "running 1 test\ntest retriever::tests::ranks_relevant_document_first ... ok\ntest result: ok. 1 passed; 0 failed",
    bench: "MODEL              ACC     PREC    REC     F1\nKNN (k=5)          0.9800  0.9898  0.9700  0.9798\nGaussianNB         0.9800  0.9898  0.9700  0.9798\nLogisticRegression 0.9800  0.9898  0.9700  0.9798",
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
    const reply = responses[cmd] || `command not found: ${cmd}. Try 'help'.`;
    line.innerHTML = `<span class="prompt">$</span> ${cmd}\n${reply}`;
    output.appendChild(line);
    output.scrollTop = output.scrollHeight;
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    runCommand(input.value);
    input.value = "";
  });

  document.querySelectorAll(".chip").forEach((chip) => {
    chip.addEventListener("click", () => runCommand(chip.dataset.cmd));
  });
})();
