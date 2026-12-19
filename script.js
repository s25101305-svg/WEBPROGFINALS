(function () {
  const root = document.documentElement;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- Dark mode: remember the choice, else follow the device ---- */
  let saved = null;
  try { saved = localStorage.getItem("theme"); } catch (e) {}
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  root.dataset.theme = saved || (prefersDark ? "dark" : "light");

  const toggle = document.getElementById("theme-toggle");
  if (toggle) {
    toggle.addEventListener("click", () => {
      const next = root.dataset.theme === "dark" ? "light" : "dark";
      root.dataset.theme = next;
      try { localStorage.setItem("theme", next); } catch (e) {}
    });
  }

  /* ---- Back to top button (all pages) ---- */
  const toTop = document.getElementById("to-top");
  if (toTop) {
    window.addEventListener("scroll", () => {
      toTop.classList.toggle("show", window.scrollY > 400);
    });
    toTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });
  }

  /* ---- Home page: stars, moving sun/moon, bouncing headline ---- */
  const starBox = document.getElementById("stars");
  if (starBox) {
    for (let i = 0; i < 70; i++) {
      const s = document.createElement("span");
      s.className = "star";
      s.style.left = Math.random() * 100 + "%";
      s.style.top = Math.random() * 75 + "%";
      s.style.animationDelay = (Math.random() * 3) + "s";
      s.style.transform = "scale(" + (0.6 + Math.random()) + ")";
      starBox.appendChild(s);
    }
  }

  const orb = document.getElementById("orb");
  const hero = document.getElementById("home");
  if (orb && hero && !reduceMotion) {
    hero.addEventListener("mousemove", (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * -40;
      const y = (e.clientY / window.innerHeight - 0.5) * -40;
      orb.style.transform = "translate(" + x + "px," + y + "px)";
    });
  }

  const h1 = document.getElementById("headline");
  if (h1) {
    h1.innerHTML = h1.textContent.split(" ").map(w => "<span>" + w + "</span>").join(" ");
  }

  /* ---- Projects page: filter buttons ---- */
  const filters = document.querySelectorAll(".filter");
  const cards = document.querySelectorAll(".card[data-category]");
  filters.forEach((btn) => {
    btn.addEventListener("click", () => {
      filters.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const wanted = btn.dataset.filter;
      cards.forEach((card) => {
        card.hidden = !(wanted === "all" || card.dataset.category === wanted);
      });
    });
  });

  /* ---- Projects page: click a picture to see it bigger ---- */
  const lightbox = document.getElementById("lightbox");
  if (lightbox) {
    const bigImg = document.getElementById("lightbox-img");
    const caption = document.getElementById("lightbox-caption");
    const close = () => { lightbox.hidden = true; };

    document.querySelectorAll(".card .thumb img").forEach((img) => {
      img.addEventListener("click", () => {
        bigImg.src = img.src;
        bigImg.alt = img.alt;
        caption.textContent = img.alt;
        lightbox.hidden = false;
      });
    });
    document.getElementById("lightbox-close").addEventListener("click", close);
    lightbox.addEventListener("click", (e) => { if (e.target === lightbox) close(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
  }

  /* ---- Profile picture: click to choose a photo (this visit only) ---- */
  const avatar = document.getElementById("avatar");
  if (avatar) {
    const picker = document.createElement("input");
    picker.type = "file";
    picker.accept = "image/*";
    picker.addEventListener("change", () => {
      const file = picker.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => { avatar.innerHTML = '<img alt="" src="' + reader.result + '">'; };
      reader.readAsDataURL(file);
    });
    const openPicker = (e) => { e.preventDefault(); picker.click(); };
    avatar.addEventListener("click", openPicker);
    avatar.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") openPicker(e);
    });
  }

  /* ---- Contact page: form opens the visitor's email app ---- */
  const form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const to = form.dataset.email;   // set in contact.html
      const f = new FormData(form);
      const body = f.get("message") + "\n\n- " + f.get("name") + " (" + f.get("email") + ")";
      window.location.href = "mailto:" + to + "?subject=" +
        encodeURIComponent("Hello from " + f.get("name")) + "&body=" + encodeURIComponent(body);
      document.getElementById("form-status").textContent = "Opening your email app...";
    });
  }
})();
