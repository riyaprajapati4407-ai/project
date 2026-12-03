/**
 * Roséa Beauty — Login & Sign Up Page Logic
 */

(function () {
  function getUsers() {
    try {
      return JSON.parse(localStorage.getItem(window.RoseaStore.USERS_KEY)) || [];
    } catch {
      return [];
    }
  }

  function saveUsers(users) {
    localStorage.setItem(window.RoseaStore.USERS_KEY, JSON.stringify(users));
  }

  function showFormMessage(el, type, text) {
    if (!el) return;
    el.className = `form-feedback ${type}`;
    el.textContent = text;
  }

  function bindPasswordToggles() {
    document.querySelectorAll("[data-toggle-pass]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const input = document.getElementById(btn.dataset.togglePass);
        if (!input) return;
        const isPassword = input.type === "password";
        input.type = isPassword ? "text" : "password";
        btn.textContent = isPassword ? "Hide" : "Show";
      });
    });
  }

  function initLoginPage() {
    const form = document.getElementById("loginForm");
    if (!form) return;

    const feedback = document.getElementById("loginFeedback");
    const demoBtn = document.getElementById("fillDemoAccountBtn");

    demoBtn?.addEventListener("click", () => {
      document.getElementById("loginEmail").value = "aria@roseabeauty.com";
      document.getElementById("loginPassword").value = "RoseGold123";
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("loginEmail").value.trim().toLowerCase();
      const password = document.getElementById("loginPassword").value;

      if (!email || !password) {
        showFormMessage(feedback, "error", "Please enter both your email and password.");
        return;
      }

      const users = getUsers();
      const matched = users.find(
        (u) => u.email.toLowerCase() === email && u.password === password
      );

      if (!matched) {
        showFormMessage(feedback, "error", "Invalid email or password. Try the demo credentials or sign up.");
        return;
      }

      window.RoseaStore.setCurrentUser({
        name: matched.name,
        email: matched.email,
        interest: matched.interest || "Beauty"
      });

      showFormMessage(feedback, "success", `Welcome back, ${matched.name}! Redirecting to boutique...`);
      setTimeout(() => {
        window.location.href = typeof window.roseaPath === "function" ? window.roseaPath("index.html") : "../index.html";
      }, 900);
    });
  }

  function initSignupPage() {
    const form = document.getElementById("signupForm");
    if (!form) return;

    const feedback = document.getElementById("signupFeedback");

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("signupName").value.trim();
      const email = document.getElementById("signupEmail").value.trim().toLowerCase();
      const interest = document.getElementById("signupInterest").value;
      const password = document.getElementById("signupPassword").value;
      const confirm = document.getElementById("signupConfirm").value;
      const terms = document.getElementById("signupTerms").checked;

      if (name.length < 2) {
        showFormMessage(feedback, "error", "Please enter your full name.");
        return;
      }
      if (!email.includes("@") || !email.includes(".")) {
        showFormMessage(feedback, "error", "Please enter a valid email address.");
        return;
      }
      if (password.length < 6) {
        showFormMessage(feedback, "error", "Password must be at least 6 characters.");
        return;
      }
      if (password !== confirm) {
        showFormMessage(feedback, "error", "Passwords do not match.");
        return;
      }
      if (!terms) {
        showFormMessage(feedback, "error", "Please accept the Roséa Beauty terms & privacy policy.");
        return;
      }

      const users = getUsers();
      if (users.some((u) => u.email.toLowerCase() === email)) {
        showFormMessage(feedback, "error", "An account with this email already exists. Please log in.");
        return;
      }

      const newUser = { name, email, password, interest };
      users.push(newUser);
      saveUsers(users);

      window.RoseaStore.setCurrentUser({ name, email, interest });
      showFormMessage(feedback, "success", `Welcome to Roséa Beauty, ${name}! Redirecting to shop...`);
      setTimeout(() => {
        window.location.href = typeof window.roseaPath === "function" ? window.roseaPath("index.html") : "../index.html";
      }, 950);
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    bindPasswordToggles();
    initLoginPage();
    initSignupPage();
  });
})();
