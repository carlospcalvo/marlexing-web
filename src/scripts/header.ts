export function initHeader(): void {
  const header = document.querySelector<HTMLElement>("[data-header]");
  const dialog =
    document.querySelector<HTMLDialogElement>("[data-mobile-menu]");
  const openButton =
    document.querySelector<HTMLButtonElement>("[data-menu-open]");
  const closeButton =
    document.querySelector<HTMLButtonElement>("[data-menu-close]");
  const navLinks = Array.from(
    document.querySelectorAll<HTMLAnchorElement>("[data-nav-link]"),
  );
  const languageLinks = Array.from(
    document.querySelectorAll<HTMLAnchorElement>("[data-lang-link]"),
  );

  const setScrolled = () => {
    header?.classList.toggle("is-scrolled", window.scrollY > 24);
  };

  setScrolled();
  window.addEventListener("scroll", setScrolled, { passive: true });

  const setDialogOpen = (open: boolean) => {
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
      requestAnimationFrame(() => {
        dialog.querySelector<HTMLElement>("[data-menu-close]")?.focus();
      });
    } else if (!open && dialog.open) {
      dialog.close();
    }

    document.body.classList.toggle("overflow-hidden", open);
    openButton?.setAttribute("aria-expanded", String(open));
  };

  openButton?.addEventListener("click", () => setDialogOpen(true));
  closeButton?.addEventListener("click", () => setDialogOpen(false));

  dialog?.addEventListener("close", () => {
    document.body.classList.remove("overflow-hidden");
    openButton?.setAttribute("aria-expanded", "false");
  });

  dialog?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setDialogOpen(false));
  });

  dialog?.addEventListener("click", (event) => {
    if (event.target === dialog) setDialogOpen(false);
  });

  dialog?.addEventListener("keydown", (event) => {
    if (event.key !== "Tab") return;

    const focusable = Array.from(
      dialog.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"),
    ).filter((element) => element.offsetParent !== null);

    if (focusable.length === 0) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  const desktop = window.matchMedia("(min-width: 1024px)");
  const onDesktopChange = (event: MediaQueryListEvent) => {
    if (event.matches) setDialogOpen(false);
  };

  desktop.addEventListener("change", onDesktopChange);

  const syncLanguageHash = () => {
    const hash = window.location.hash;

    languageLinks.forEach((link) => {
      const url = new URL(link.href, window.location.origin);
      url.hash = hash;
      link.href = url.toString();
    });
  };

  syncLanguageHash();
  window.addEventListener("hashchange", syncLanguageHash);

  const sections = Array.from(
    document.querySelectorAll<HTMLElement>("main section[id]"),
  );
  const linksById = new Map<string, HTMLAnchorElement[]>();

  navLinks.forEach((link) => {
    const id = link.getAttribute("href")?.replace("#", "");
    if (!id) return;

    const links = linksById.get(id) ?? [];
    links.push(link);
    linksById.set(id, links);
  });

  if ("IntersectionObserver" in window && sections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          navLinks.forEach((link) => link.removeAttribute("aria-current"));
          linksById
            .get(entry.target.id)
            ?.forEach((link) => link.setAttribute("aria-current", "location"));
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
  }
}
