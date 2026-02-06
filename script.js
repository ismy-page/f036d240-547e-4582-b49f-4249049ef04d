(() => {
  // Year in footer
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  // Sticky nav transform on scroll
  const header = document.querySelector(".nav");
  const onScroll = () => {
    if (!header) return;
    if (window.scrollY > 8) header.classList.add("is-scrolled");
    else header.classList.remove("is-scrolled");
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Smooth scrolling for in-page nav links
  const links = document.querySelectorAll('a[href^="#"]');
  for (const a of links) {
    a.addEventListener("click", (e) => {
      const href = (a.getAttribute("href") || "").trim();
      if (href.length <= 1) return; // "#" only
      const id = href.slice(1);
      const el = document.getElementById(id);
      if (!el) return;
      e.preventDefault();
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      // move focus for accessibility when it's a section
      if (el.getAttribute && el.getAttribute("tabindex") === "-1") {
        el.focus({ preventScroll: true });
      }
    });
  }

  // Reveal-on-scroll animations
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      }
    }, { threshold: 0.12 });
    reveals.forEach((el) => io.observe(el));
  } else {
    // Fallback
    reveals.forEach((el) => el.classList.add("in"));
  }

  // Basic form validation
  const form = document.getElementById("signupForm");
  const note = document.getElementById("formNote");

  function setError(id, message) {
    const field = document.getElementById(id);
    const err = document.getElementById(`err-${id}`);
    if (field) field.classList.add("invalid");
    if (err) err.textContent = message || "";
  }
  function clearError(id) {
    const field = document.getElementById(id);
    const err = document.getElementById(`err-${id}`);
    if (field) field.classList.remove("invalid");
    if (err) err.textContent = "";
  }

  function validateEmail(v) { return /.+@.+\..+/.test(v); }
  function validatePhone(v) { return /[0-9]{7,}/.test(v.replace(/\D/g, "")); }

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = new FormData(form);
      let ok = true;

      const childName = String(data.get("childName") || "").trim();
      const ageRaw = String(data.get("age") || "").trim();
      const age = Number(ageRaw);
      const day = String(data.get("day") || "");
      const email = String(data.get("email") || "").trim();
      const phone = String(data.get("phone") || "").trim();

      if (!childName) { setError("childName", "Please enter your child's name."); ok = false; } else clearError("childName");
      if (!age || isNaN(age)) { setError("age", "Please enter a valid age."); ok = false; } else clearError("age");
      if (!day) { setError("day", "Please select a preferred day."); ok = false; } else clearError("day");
      if (!email || !validateEmail(email)) { setError("email", "Please enter a valid email."); ok = false; } else clearError("email");
      if (!phone || !validatePhone(phone)) { setError("phone", "Please enter a valid phone number."); ok = false; } else clearError("phone");

      if (!ok) {
        if (note) note.textContent = "Please fix the highlighted fields.";
        return;
      }

      if (note) note.textContent = "Thanks! We'll reach out with next steps soon.";
      form.reset();
      const invalids = form.querySelectorAll(".invalid");
      invalids.forEach((el) => el.classList.remove("invalid"));
    });

    form.addEventListener("input", (ev) => {
      const t = ev.target;
      if (!t || !t.getAttribute) return;
      const id = t.getAttribute("id");
      if (id) clearError(id);
    });
  }
})();

