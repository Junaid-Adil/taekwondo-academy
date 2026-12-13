(() => {
  "use strict";
  const config = window.ACADEMY_CONFIG || {};
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  // Populate editable academy details from config.js.
  $$("[data-academy-name]").forEach(el => el.textContent = config.academyName || "YOUR ACADEMY NAME");
  const textMap = {
    "[data-about-description]": config.aboutDescription,
    "[data-address]": config.address,
    "[data-phone]": config.contactNumber,
    "[data-morning-age]": config.morningAgeGroup,
    "[data-morning-level]": config.morningLevel,
    "[data-evening-age]": config.eveningAgeGroup,
    "[data-evening-level]": config.eveningLevel
  };
  Object.entries(textMap).forEach(([selector, value]) => {
    if (value) { const el = $(selector); if (el) el.textContent = value; }
  });
  document.title = `${config.academyName || "YOUR ACADEMY NAME"} | Taekwondo Academy`;

  // WhatsApp uses a normal click-to-chat URL; no API, backend or database.
  const defaultMessage = "Hello, I am interested in joining your Taekwondo Academy. Please share the class timings, fees and admission details.";
  const digits = String(config.whatsappNumber || "").replace(/\D/g, "");
  const whatsappUrl = digits && !digits.includes("X")
    ? `https://wa.me/${digits}?text=${encodeURIComponent(defaultMessage)}`
    : `https://wa.me/?text=${encodeURIComponent(defaultMessage)}`;
  $$("[data-whatsapp-link]").forEach(link => link.href = whatsappUrl);

  const mapLink = $("[data-map-link]");
  if (mapLink) mapLink.href = config.googleMapsUrl || "https://www.google.com/maps";
  const phoneLink = $("[data-phone-link]");
  if (phoneLink) {
    const phoneDigits = String(config.contactNumber || "").replace(/[^\d+]/g, "");
    phoneLink.href = phoneDigits && !phoneDigits.includes("X") ? `tel:${phoneDigits}` : "#contact";
  }
  const insta = $("[data-instagram-link]");
  if (insta) insta.href = config.instagramUrl || "#contact";
  const fb = $("[data-facebook-link]");
  if (fb) fb.href = config.facebookUrl || "#contact";

  $("#year").textContent = new Date().getFullYear();

  // Mobile navigation: close after choosing a section and support Escape.
  const menuButton = $(".menu-toggle");
  const nav = $("#primary-nav");
  const closeMenu = () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
  };
  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });
  $$("#primary-nav a").forEach(link => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", event => { if (event.key === "Escape") closeMenu(); });

  // Active section navigation and scroll progress.
  const sections = $$("main section[id]");
  const navLinks = $$("#primary-nav a");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`));
        }
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    sections.forEach(section => observer.observe(section));

    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add("visible"); revealObserver.unobserve(entry.target); }
      });
    }, { threshold: 0.12 });
    $$(".about-copy, .program-card, .batch-panel, .instructor-card, .gallery-item, .achievement-copy, .contact-details").forEach(el => {
      el.classList.add("reveal");
      revealObserver.observe(el);
    });
  }

  const progress = $(".scroll-progress");
  const updateProgress = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
  };
  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();

  // =========================================
  // HWARANG ACADEMY - INTERACTIVE PHOTO GALLERY
  // =========================================

  const lightbox = $("#gallery-lightbox");

  if (lightbox) {
    const lightboxImage = $(".lightbox-image", lightbox);
    const lightboxCaption = $(".lightbox-caption", lightbox);
    const lightboxCounter = $(".lightbox-counter", lightbox);
    const closeButton = $(".lightbox-close", lightbox);
    const prevButton = $(".lightbox-prev", lightbox);
    const nextButton = $(".lightbox-next", lightbox);

    const galleryImages = $$(".gallery-category .gallery-item img");

    let currentImageIndex = 0;
    let previousFocus = null;

    const showImage = (index) => {
      currentImageIndex =
        (index + galleryImages.length) % galleryImages.length;

      const image = galleryImages[currentImageIndex];
      const caption = image.closest("figure")?.querySelector("figcaption");

      lightboxImage.src = image.currentSrc || image.src;
      lightboxImage.alt = image.alt;
      lightboxCaption.textContent = caption?.textContent || image.alt;
      lightboxCounter.textContent =
        `${currentImageIndex + 1} / ${galleryImages.length}`;
    };

    const openLightbox = (index) => {
      previousFocus = document.activeElement;

      showImage(index);

      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.classList.add("lightbox-open");

      closeButton.focus();
    };

    const closeLightbox = () => {
      lightbox.classList.remove("open");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.classList.remove("lightbox-open");

      lightboxImage.removeAttribute("src");

      if (previousFocus && previousFocus.isConnected) {
        previousFocus.focus();
      }
    };

    const showNext = () => {
      showImage(currentImageIndex + 1);
    };

    const showPrevious = () => {
      showImage(currentImageIndex - 1);
    };

    galleryImages.forEach((image, index) => {
      image.addEventListener("click", () => openLightbox(index));
    });

    closeButton.addEventListener("click", closeLightbox);
    nextButton.addEventListener("click", showNext);
    prevButton.addEventListener("click", showPrevious);

    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) {
        closeLightbox();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (!lightbox.classList.contains("open")) return;

      if (event.key === "Escape") {
        closeLightbox();
      }

      if (event.key === "ArrowRight") {
        showNext();
      }

      if (event.key === "ArrowLeft") {
        showPrevious();
      }
    });
  }
})();
