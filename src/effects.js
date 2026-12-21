(() => {
  const menuButton = document.getElementById("hamb");
  const nav = document.getElementById("nav");
  const aboutButton = document.getElementById("about-toggle");
  const dropdown = document.getElementById("dropdown");
  const scrollControl = document.querySelector(".scrollhint");
  const header = document.querySelector(".header");
  const heroVideo = document.querySelector(".hero-video");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const connection = navigator.connection;

  function updateHeroVideo() {
    if (!heroVideo) return;
    const home = document.querySelector('[data-page="home"].active');
    const limitedConnection = connection?.saveData || /(^|-)2g$/.test(connection?.effectiveType || "");
    if (!home || reducedMotion.matches || limitedConnection || document.hidden) {
      heroVideo.pause();
      return;
    }
    const source = window.matchMedia("(max-width: 800px)").matches
      ? heroVideo.dataset.mobileSrc
      : heroVideo.dataset.src;
    if (!heroVideo.getAttribute("src")) {
      heroVideo.muted = true;
      heroVideo.src = source;
    }
    heroVideo.play().catch(() => {});
  }

  function startHeroVideo() {
    if ("requestIdleCallback" in window) {
      window.requestIdleCallback(updateHeroVideo, { timeout: 1000 });
    } else {
      window.setTimeout(updateHeroVideo, 0);
    }
  }

  if (heroVideo) {
    if (document.readyState === "complete") startHeroVideo();
    else window.addEventListener("load", startHeroVideo, { once: true });
    document.addEventListener("visibilitychange", updateHeroVideo);
    reducedMotion.addEventListener("change", updateHeroVideo);
    connection?.addEventListener("change", updateHeroVideo);
  }

  function updateHeader() {
    const home = document.querySelector('[data-page="home"].active');
    header?.classList.toggle("is-scrolled", window.scrollY > 40 || !home);
  }

  window.addEventListener("scroll", updateHeader, { passive: true });

  function updateScrollControl() {
    if (!scrollControl) return;
    const isScrolled = window.scrollY > 240;
    scrollControl.href = isScrolled ? "#top" : "#bagian1";
    scrollControl.setAttribute("aria-label", isScrolled ? "Kembali ke atas" : "Gulir ke bawah");
    scrollControl.classList.toggle("is-up", isScrolled);
  }

  scrollControl?.addEventListener("click", (event) => {
    event.preventDefault();
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";
    if (window.scrollY > 240) {
      window.scrollTo({ top: 0, behavior });
    } else {
      const section = document.querySelector('[data-page="home"].active #bagian1');
      if (section) section.scrollIntoView({ behavior });
      else window.scrollBy({ top: window.innerHeight * 0.8, behavior });
    }
  });
  window.addEventListener("scroll", updateScrollControl, { passive: true });
  updateScrollControl();

  menuButton?.addEventListener("click", () => {
    const open = nav?.classList.toggle("show");
    menuButton.setAttribute("aria-expanded", String(Boolean(open)));
  });
  aboutButton?.addEventListener("click", () => {
    const open = dropdown?.classList.toggle("open");
    aboutButton.setAttribute("aria-expanded", String(Boolean(open)));
  });

  document.addEventListener("click", (event) => {
    if (dropdown?.classList.contains("open") && !event.target.closest(".navdrop")) {
      dropdown.classList.remove("open");
      aboutButton?.setAttribute("aria-expanded", "false");
    }
  });

  const pages = [...document.querySelectorAll("[data-page]")];
  function showPage() {
    if (!pages.length) return;

    const routeHash = location.hash.startsWith("#/")
      ? location.hash.slice(2)
      : "home";
    const [route, target] = routeHash.split("#");
    const pageName = (route || "home").split("?")[0];
    const activePage = pages.find((page) => page.dataset.page === pageName)
      || pages.find((page) => page.dataset.page === "home");

    pages.forEach((page) => page.classList.toggle("active", page === activePage));
    if (!activePage?.matches('[data-page="home"]')) heroVideo?.pause();
    else if (document.readyState === "complete") startHeroVideo();
    nav?.classList.remove("show");
    dropdown?.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
    aboutButton?.setAttribute("aria-expanded", "false");
    updateHeader();

    nav?.querySelectorAll("a").forEach((link) => {
      const active = pageName === "home"
        ? link.getAttribute("href") === "index.html"
        : link.getAttribute("href") === `#/${pageName}`;
      if (active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });

    const anchor = target || (!location.hash.startsWith("#/") ? location.hash.slice(1) : "");
    const destination = anchor && document.getElementById(anchor);
    if (destination) {
      requestAnimationFrame(() => destination.scrollIntoView());
    } else {
      window.scrollTo(0, 0);
    }
  }
  window.addEventListener("hashchange", showPage);
  showPage();
  updateHeader();

  const slides = [...document.querySelectorAll("[data-carousel-slide]")];
  const slideNumber = document.querySelector("[data-carousel-number]");
  let activeSlide = 0;
  function moveSlide(direction) {
    if (!slides.length) return;
    activeSlide = (activeSlide + direction + slides.length) % slides.length;
    slides.forEach((slide, index) => {
      slide.hidden = index !== activeSlide;
    });
    if (slideNumber) slideNumber.textContent = String(activeSlide + 1).padStart(2, "0");
  }
  document.querySelector("[data-carousel-prev]")?.addEventListener("click", () => moveSlide(-1));
  document.querySelector("[data-carousel-next]")?.addEventListener("click", () => moveSlide(1));
})();


/* ANIMASI COUNT UP STATISTIK */
const statsSection = document.querySelector("#profildesa");

if (statsSection) {
  const counters = statsSection.querySelectorAll(".stat strong");

  const animateCounter = (element) => {
    const target = Number(
      element.textContent.replace(/\./g, "").replace(/,/g, "")
    );

    const duration = 1800;
    const startTime = performance.now();

    const update = (currentTime) => {
      const progress = Math.min(
        (currentTime - startTime) / duration,
        1
      );

      // Efek perlambatan di akhir animasi
      const easeOut = 1 - Math.pow(1 - progress, 3);

      const currentNumber = Math.floor(target * easeOut);

      element.textContent = currentNumber.toLocaleString("id-ID");

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        element.textContent = target.toLocaleString("id-ID");
      }
    };

    requestAnimationFrame(update);
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        counters.forEach((counter) => {
          animateCounter(counter);
        });

        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.4
  });

  observer.observe(statsSection);
}


const tourismSlider = document.getElementById("tourism-slider");
if (tourismSlider) {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let visible = false;
  let hovered = false;
  let focused = false;
  let paused = reducedMotion.matches;
  reducedMotion.addEventListener("change", event => { paused = event.matches; });
  const moveSlider = (direction) => {
    const max = tourismSlider.scrollWidth - tourismSlider.clientWidth;
    if (max <= 1) return;
    const start = tourismSlider.getBoundingClientRect().left;
    const positions = [...tourismSlider.querySelectorAll(".article-card")]
      .map(card => Math.min(max, Math.max(0, card.getBoundingClientRect().left - start + tourismSlider.scrollLeft)))
      .filter((position, index, all) => index === 0 || position - all[index - 1] > 1);
    const current = tourismSlider.scrollLeft;
    const destination = direction > 0
      ? positions.find(position => position > current + 2) ?? 0
      : positions.slice().reverse().find(position => position < current - 2) ?? max;
    tourismSlider.scrollTo({ left: destination, behavior: reducedMotion.matches ? "instant" : "smooth" });
  };
  const region = tourismSlider.parentElement;
  region.addEventListener("mouseenter", () => { hovered = true; });
  region.addEventListener("mouseleave", () => { hovered = false; });
  region.addEventListener("focusin", () => { focused = true; });
  region.addEventListener("focusout", event => {
    if (!region.contains(event.relatedTarget)) focused = false;
  });
  const visibility = new IntersectionObserver(entries => {
    visible = entries[0].isIntersecting;
  }, { threshold: 0.15 });
  visibility.observe(tourismSlider);
  window.setInterval(() => {
    if (visible && !paused && !hovered && !focused && !document.hidden) moveSlider(1);
  }, 5000);
}


if (statsSection && "IntersectionObserver" in window) {
  const mobileBackground = window.matchMedia("(max-width: 900px), (pointer: coarse)");
  let backgroundVisible = false;
  let backgroundFrame = 0;

  const positionStatsBackground = () => {
    backgroundFrame = 0;
    if (!mobileBackground.matches) return;
    const bounds = statsSection.getBoundingClientRect();
    statsSection.style.setProperty("--stats-viewport-height", window.innerHeight + "px");
    statsSection.style.setProperty("--stats-background-offset", -bounds.top + "px");
  };
  const scheduleStatsBackground = () => {
    if (mobileBackground.matches && backgroundVisible && !backgroundFrame) {
      backgroundFrame = requestAnimationFrame(positionStatsBackground);
    }
  };
  const updateBackgroundMode = () => {
    statsSection.classList.toggle("stats-parallax-ready", mobileBackground.matches);
    if (mobileBackground.matches) positionStatsBackground();
  };
  const backgroundObserver = new IntersectionObserver(entries => {
    backgroundVisible = entries[0].isIntersecting;
    if (backgroundVisible) scheduleStatsBackground();
  }, { rootMargin: "100px" });
  backgroundObserver.observe(statsSection);
  window.addEventListener("scroll", scheduleStatsBackground, { passive: true });
  window.addEventListener("resize", () => {
    if (mobileBackground.matches) positionStatsBackground();
  }, { passive: true });
  mobileBackground.addEventListener("change", updateBackgroundMode);
  updateBackgroundMode();
}
