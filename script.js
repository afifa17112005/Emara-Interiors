const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-navigation");

if (menuToggle && navigation) {
  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    navigation.classList.toggle("is-open", !isExpanded);
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.setAttribute("aria-expanded", "false");
      navigation.classList.remove("is-open");
    });
  });
}

const currentYear = document.querySelector("#current-year");
if (currentYear) {
  currentYear.textContent = String(new Date().getFullYear());
}

const slideshow = document.querySelector("#featured-slideshow");
if (slideshow) {
  const slides = Array.from(slideshow.querySelectorAll(".hero-slide"));
  const dots = Array.from(slideshow.querySelectorAll(".slide-dot"));
  const counter = slideshow.querySelector(".slide-count");
  const caption = slideshow.querySelector(".slide-caption");
  let activeIndex = 0;
  let autoplayTimer;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const showSlide = (index) => {
    activeIndex = (index + slides.length) % slides.length;

    slides.forEach((slide, slideIndex) => {
      const isActive = slideIndex === activeIndex;
      slide.classList.toggle("is-active", isActive);
      slide.setAttribute("aria-hidden", String(!isActive));
      dots[slideIndex].classList.toggle("is-active", isActive);
      dots[slideIndex].setAttribute("aria-pressed", String(isActive));
    });

    if (counter) {
      counter.textContent = `${String(activeIndex + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;
    }
    if (caption) {
      caption.textContent = slides[activeIndex].dataset.caption || "";
    }
  };

  const stopAutoplay = () => {
    window.clearInterval(autoplayTimer);
    autoplayTimer = undefined;
  };

  const startAutoplay = () => {
    if (!reducedMotion && !document.hidden && autoplayTimer === undefined) {
      autoplayTimer = window.setInterval(() => showSlide(activeIndex + 1), 5500);
    }
  };

  slideshow.querySelectorAll("[data-slide-direction]").forEach((button) => {
    button.addEventListener("click", () => {
      showSlide(activeIndex + Number(button.dataset.slideDirection));
    });
  });

  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => showSlide(index));
  });

  slideshow.addEventListener("pointerenter", stopAutoplay);
  slideshow.addEventListener("pointerleave", () => {
    if (!slideshow.contains(document.activeElement)) {
      startAutoplay();
    }
  });
  slideshow.addEventListener("focusin", stopAutoplay);
  slideshow.addEventListener("focusout", (event) => {
    if (!slideshow.contains(event.relatedTarget)) {
      startAutoplay();
    }
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      stopAutoplay();
    } else {
      startAutoplay();
    }
  });

  startAutoplay();
}

