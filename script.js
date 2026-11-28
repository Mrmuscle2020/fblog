(() => {
  // =========================================================================
  // 1. 顶部三个标签切换（背景完全固定不变）
  // =========================================================================
  const tabs = Array.from(document.querySelectorAll(".nav-tab"));
  const panels = {
    home: document.getElementById("panel-home"),
    project: document.getElementById("panel-project"),
    blog: document.getElementById("panel-blog"),
  };
  const indicator = document.querySelector(".nav-indicator");

  function updateIndicator(activeTab) {
    if (!indicator || !activeTab) return;
    indicator.style.width = `${activeTab.offsetWidth}px`;
    indicator.style.transform = `translateX(${activeTab.offsetLeft}px)`;
  }

  function switchTab(tabName, updateHash = true) {
    const targetTab = tabs.find((t) => t.dataset.tab === tabName) || tabs[0];
    const resolvedName = targetTab.dataset.tab;

    tabs.forEach((tab) => {
      const isActive = tab === targetTab;
      tab.classList.toggle("is-active", isActive);
      tab.setAttribute("aria-selected", String(isActive));
    });

    Object.entries(panels).forEach(([name, panel]) => {
      if (!panel) return;
      if (name === resolvedName) {
        panel.hidden = false;
        panel.classList.remove("is-active");
        // 重新触发轻柔淡入过渡
        void panel.offsetWidth;
        panel.classList.add("is-active");
      } else {
        panel.hidden = true;
        panel.classList.remove("is-active");
      }
    });

    updateIndicator(targetTab);

    if (updateHash) {
      const newHash = resolvedName === "home" ? "#home" : `#${resolvedName}`;
      history.replaceState(null, "", newHash);
    }
  }

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      switchTab(tab.dataset.tab);
    });
  });

  window.addEventListener("resize", () => {
    const activeTab = document.querySelector(".nav-tab.is-active");
    updateIndicator(activeTab);
  });

  // 初始化标签状态（支持地址栏 #project / #blog）
  const initialHash = window.location.hash.replace("#", "").toLowerCase();
  if (initialHash && panels[initialHash]) {
    switchTab(initialHash, false);
  } else {
    switchTab("home", false);
  }

  // 字体加载完成后校准一次滑块宽度
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      const activeTab = document.querySelector(".nav-tab.is-active");
      updateIndicator(activeTab);
    });
  }

  // =========================================================================
  // 2. 顶部栏最右侧：白天（原画直出） / 黑夜（静谧暮雪）切换
  // =========================================================================
  const themeSwitch = document.getElementById("theme-switch");

  function applyTheme(theme) {
    document.body.setAttribute("data-theme", theme);
    if (themeSwitch) {
      const nextLabel = theme === "day" ? "切换到黑夜模式" : "切换到白天模式";
      themeSwitch.setAttribute("title", nextLabel);
      themeSwitch.setAttribute("aria-label", nextLabel);
    }
  }

  if (themeSwitch) {
    themeSwitch.addEventListener("click", () => {
      const current = document.body.getAttribute("data-theme") === "night" ? "night" : "day";
      const next = current === "day" ? "night" : "day";
      applyTheme(next);
    });
    applyTheme("day");
  }
})();
