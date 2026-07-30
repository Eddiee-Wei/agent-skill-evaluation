(() => {
  const storageKey = "skill-eval-language";
  const root = document.documentElement;
  const options = [...document.querySelectorAll("[data-language-option]")];
  const translations = [...document.querySelectorAll("[data-i18n]")];
  const placeholderTranslations = [
    ...document.querySelectorAll("[data-placeholder-en][data-placeholder-zh]"),
  ];
  const searchForm = document.querySelector("[data-library-search]");
  const searchInput = searchForm?.querySelector('input[type="search"]');
  const filterItems = [...document.querySelectorAll("[data-filter-item]")];
  const filterSections = [...document.querySelectorAll("[data-filter-section]")];
  const emptyState = document.querySelector("[data-filter-empty]");
  const resultStatus = document.querySelector("#search-result-status");

  const readSavedLanguage = () => {
    try {
      return localStorage.getItem(storageKey) === "en" ? "en" : "zh";
    } catch (error) {
      return "en";
    }
  };

  const applyLanguage = (language, remember = true) => {
    const current = language === "zh" ? "zh" : "en";

    root.dataset.language = current;
    root.lang = current === "zh" ? "zh-CN" : "en";

    translations.forEach((element) => {
      const value = element.dataset[current];
      if (value) element.textContent = value;
    });

    placeholderTranslations.forEach((element) => {
      const value = element.dataset[`placeholder${current === "zh" ? "Zh" : "En"}`];
      if (value) element.setAttribute("placeholder", value);
    });

    options.forEach((option) => {
      option.setAttribute(
        "aria-pressed",
        String(option.dataset.languageOption === current)
      );
    });

    if (remember) {
      try {
        localStorage.setItem(storageKey, current);
      } catch (error) {}
    }

    if (searchInput?.value) applyFilter(searchInput.value);
  };

  const normalize = (value) =>
    value
      .trim()
      .toLocaleLowerCase()
      .normalize("NFKC");

  const applyFilter = (value) => {
    if (!filterItems.length) return;

    const query = normalize(value);
    let visibleCount = 0;

    filterItems.forEach((item) => {
      const searchable = normalize(
        `${item.dataset.search || ""} ${item.textContent || ""}`
      );
      const matches = !query || searchable.includes(query);
      item.hidden = !matches;
      if (matches) visibleCount += 1;
    });

    filterSections.forEach((section) => {
      section.hidden = !section.querySelector("[data-filter-item]:not([hidden])");
    });

    if (emptyState) emptyState.hidden = visibleCount > 0;

    if (resultStatus) {
      if (!query) {
        resultStatus.textContent = "";
      } else if (root.dataset.language === "zh") {
        resultStatus.textContent = `找到 ${visibleCount} 个结果`;
      } else {
        resultStatus.textContent = `${visibleCount} result${visibleCount === 1 ? "" : "s"} found`;
      }
    }
  };

  options.forEach((option) => {
    option.addEventListener("click", () => {
      applyLanguage(option.dataset.languageOption);
    });
  });

  if (searchForm && searchInput) {
    searchForm.addEventListener("submit", (event) => event.preventDefault());
    searchInput.addEventListener("input", () => applyFilter(searchInput.value));
    searchInput.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && searchInput.value) {
        searchInput.value = "";
        applyFilter("");
      }
    });
  }

  applyLanguage(readSavedLanguage(), false);
})();
