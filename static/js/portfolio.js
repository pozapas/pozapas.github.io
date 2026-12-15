(() => {
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".main-navigation");

  const closeMenu = () => {
    if (!menuButton || !navigation) return;
    navigation.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open");
  };

  if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
      const isOpen = navigation.classList.toggle("is-open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      document.body.classList.toggle("menu-open", isOpen);
    });

    navigation.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });
  }

  const setupArtifactLoader = ({
    itemSelector,
    controlsSelector,
    moreSelector,
    allSelector,
    batchSize,
    noun,
    moreLabel,
    afterReveal,
  }) => {
    const items = Array.from(document.querySelectorAll(itemSelector));
    const controls = document.querySelector(controlsSelector);
    const moreButton = document.querySelector(moreSelector);
    const allButton = allSelector ? document.querySelector(allSelector) : null;

    if (!items.length || !controls || !moreButton) return;

    const visibleCount = () => items.filter((item) => !item.hidden).length;

    const refresh = () => {
      const visible = visibleCount();
      const remaining = items.length - visible;
      if (remaining === 0) {
        controls.hidden = true;
        return;
      }

      controls.hidden = false;
      moreButton.textContent = moreLabel || `Load ${Math.min(batchSize, remaining)} more ${noun}`;
      if (allButton) allButton.textContent = `Load all ${items.length} ${noun}`;
      afterReveal?.();
    };

    moreButton.addEventListener("click", () => {
      items.filter((item) => item.hidden).slice(0, batchSize).forEach((item) => {
        item.hidden = false;
      });
      afterReveal?.();
      refresh();
    });

    if (allButton) {
      allButton.addEventListener("click", () => {
        items.forEach((item) => {
          item.hidden = false;
        });
        afterReveal?.();
        refresh();
      });
    }

    refresh();
  };

  const softwareSection = document.querySelector("[data-software-section]");
  const updateSoftwareSection = () => {
    if (!softwareSection) return;
    const visibleSoftware = Array.from(softwareSection.querySelectorAll("[data-software]")).some(
      (item) => !item.hidden
    );
    softwareSection.hidden = !visibleSoftware;
  };

  // Tools: the first 12 cards show; one button reveals the rest, another the software list
  const toolControls = document.querySelector("[data-tool-controls]");
  const allToolsButton = document.querySelector("[data-load-all-tools]");
  const softwareButton = document.querySelector("[data-show-software]");
  const refreshToolControls = () => {
    if (!toolControls) return;
    toolControls.hidden = !toolControls.querySelector("button");   // both buttons used: drop the empty bar
  };
  allToolsButton?.addEventListener("click", () => {
    document.querySelectorAll("[data-tool]").forEach((item) => { item.hidden = false; });
    allToolsButton.remove();
    refreshToolControls();
  });
  softwareButton?.addEventListener("click", () => {
    if (softwareSection) softwareSection.hidden = false;
    softwareButton.remove();
    refreshToolControls();
  });

  setupArtifactLoader({
    itemSelector: "[data-publication]",
    controlsSelector: "[data-paper-controls]",
    moreSelector: "[data-load-more-papers]",
    allSelector: "[data-load-all-papers]",
    batchSize: 6,
    noun: "papers",
    moreLabel: "Load more papers",
  });

  const copyText = async (text) => {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }

    const input = document.createElement("textarea");
    input.value = text;
    input.setAttribute("readonly", "");
    input.style.position = "fixed";
    input.style.opacity = "0";
    document.body.appendChild(input);
    input.select();
    document.execCommand("copy");
    input.remove();
  };

  document.querySelectorAll("[data-citation]").forEach((button) => {
    button.addEventListener("click", async () => {
      const label = button.querySelector("span");
      if (!label) return;
      const oldLabel = label.textContent;

      try {
        await copyText(button.dataset.citation || "");
        label.textContent = "Copied";
      } catch {
        label.textContent = "Copy failed";
      }

      window.setTimeout(() => {
        label.textContent = oldLabel;
      }, 1600);
    });
  });

  const sectionLinks = Array.from(document.querySelectorAll(".section-navigation a[href^='#']"));
  if ("IntersectionObserver" in window && sectionLinks.length) {
    const sections = sectionLinks
      .map((link) => document.querySelector(link.getAttribute("href")))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;

        sectionLinks.forEach((link) => {
          const active = link.getAttribute("href") === `#${visible.target.id}`;
          if (active) link.setAttribute("aria-current", "true");
          else link.removeAttribute("aria-current");
        });
      },
      { rootMargin: "-125px 0px -65% 0px", threshold: [0, 0.1, 0.4] }
    );

    sections.forEach((section) => observer.observe(section));
  }
})();
