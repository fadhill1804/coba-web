(() => {
  const menuButton = document.getElementById("hamb");
  const nav = document.getElementById("nav");
  const aboutButton = document.getElementById("about-toggle");
  const dropdown = document.getElementById("dropdown");
  const scrollControl = document.querySelector(".scrollhint");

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

  menuButton?.addEventListener("click", () => nav?.classList.toggle("show"));
  aboutButton?.addEventListener("click", () => dropdown?.classList.toggle("open"));

  document.addEventListener("click", (event) => {
    if (dropdown?.classList.contains("open") && !event.target.closest(".navdrop")) {
      dropdown.classList.remove("open");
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
    nav?.classList.remove("show");
    dropdown?.classList.remove("open");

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
