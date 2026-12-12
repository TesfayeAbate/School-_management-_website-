(function () {
  const root = document.documentElement;
  const savedTheme = localStorage.getItem("nbss-theme");
  if (savedTheme === "dark") root.dataset.theme = "dark";

  const savedLanguage = localStorage.getItem("nbss-language") || "en";
  root.dataset.language = savedLanguage;

  document.addEventListener("DOMContentLoaded", function () {
    const menuToggle = document.querySelector(".menu-toggle");
    const nav = document.querySelector(".main-nav");
    if (menuToggle && nav) {
      menuToggle.addEventListener("click", function () {
        const open = nav.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", String(open));
      });
    }

    const themeButton = document.querySelector("[data-theme-toggle]");
    if (themeButton) {
      themeButton.textContent = root.dataset.theme === "dark" ? "☀" : "☾";
      themeButton.setAttribute("aria-label", "Toggle light and dark mode");
      themeButton.addEventListener("click", function () {
        const dark = root.dataset.theme !== "dark";
        if (dark) root.dataset.theme = "dark";
        else delete root.dataset.theme;
        localStorage.setItem("nbss-theme", dark ? "dark" : "light");
        themeButton.textContent = dark ? "☀" : "☾";
      });
    }

    const languageButton = document.querySelector("[data-language-toggle]");
    if (languageButton) {
      languageButton.textContent = savedLanguage === "am" ? "EN" : "አማ";
      languageButton.addEventListener("click", function () {
        const next = root.dataset.language === "am" ? "en" : "am";
        root.dataset.language = next;
        localStorage.setItem("nbss-language", next);
        languageButton.textContent = next === "am" ? "EN" : "አማ";
        applyLanguage(next);
      });
    }
    applyLanguage(savedLanguage);

    const searchButton = document.querySelector("[data-search-toggle]");
    const searchPanel = document.querySelector(".search-panel");
    const searchInput = document.querySelector("#site-search");
    if (searchButton && searchPanel && searchInput) {
      searchButton.addEventListener("click", function () {
        const open = searchPanel.classList.toggle("open");
        searchButton.setAttribute("aria-expanded", String(open));
        if (open) searchInput.focus();
      });

      const links = Array.from(document.querySelectorAll(".search-source"));
      searchInput.addEventListener("input", function () {
        const query = searchInput.value.toLowerCase().trim();
        const results = document.querySelector(".search-results");
        results.innerHTML = "";
        if (!query) return;
        links.filter(function (link) {
          return link.textContent.toLowerCase().includes(query);
        }).slice(0, 7).forEach(function (link) {
          const item = document.createElement("a");
          item.href = link.getAttribute("href");
          item.textContent = link.textContent;
          results.appendChild(item);
        });
        if (!results.children.length) {
          const item = document.createElement("span");
          item.textContent = "No matching page";
          results.appendChild(item);
        }
      });
    }

    const year = document.querySelector("[data-year]");
    if (year) year.textContent = new Date().getFullYear();
  });

  function applyLanguage(language) {
    const translations = {
      am: {
        "Home": "መነሻ", "About": "ስለ እኛ", "Academics": "ትምህርት",
        "Teachers": "መምህራን", "Students": "ተማሪዎች", "News": "ዜና",
        "Gallery": "ማዕከለ ስዕላት", "Admission": "መመዝገቢያ", "Contact": "አድራሻ",
        "Login": "ግባ", "Register": "ይመዝገቡ", "Welcome": "እንኳን ደህና መጡ",
        "Learn More": "ተጨማሪ ይረዱ"
      }
    };
    document.querySelectorAll("[data-i18n]").forEach(function (element) {
      const key = element.dataset.i18n;
      if (language === "am" && translations.am[key]) {
        element.textContent = translations.am[key];
      } else if (language === "en") {
        element.textContent = key;
      }
    });
  }
})();
