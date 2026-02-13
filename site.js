(() => {
  const PAGE = document.body.dataset.page || "home";

  const data = {
    media: {
      heroImage: "images/external/pexels-2131903-hero-background.jpg",
      heroPoster: "images/external/pexels-213399-hero-poster.jpg",
      heroVideo: "https://cdn.coverr.co/videos/coverr-fish-tank-5070/1080p.mp4",
      processVideo: "https://cdn.coverr.co/videos/coverr-fish-pond-4415/1080p.mp4",
      showroomVideo: "https://cdn.coverr.co/videos/coverr-fish-in-a-pond-2688/1080p.mp4",
    },
    projects: [
      {
        id: 1,
        title: "Панорамный аквариум для пентхауса",
        category: "Частный интерьер",
        image: "images/external/pexels-325044-project-penthouse.jpg",
        description:
          "Встроенная система 900 литров с тихим переливом и автоматикой контроля температуры.",
      },
      {
        id: 2,
        title: "Акцентная витрина для ресторана",
        category: "HoReCa",
        image: "images/external/pexels-1125979-project-restaurant.jpg",
        description:
          "Композиционный морской аквариум в зоне ожидания с режимом вечерней подсветки.",
      },
      {
        id: 3,
        title: "Офисный модуль с живым рифом",
        category: "Коммерческий объект",
        image: "images/external/pexels-3012475-project-office.jpg",
        description:
          "Модуль 550 литров для open-space с скрытым техотсеком и недельным сервисом.",
      },
      {
        id: 4,
        title: "Семейный акваскейп в гостиной",
        category: "Частный интерьер",
        image: "images/external/pexels-1431469-project-livingroom.jpg",
        description:
          "Низкошумная система пресной воды с подбором рыб и растений под интерьер.",
      },
    ],
    products: [
      {
        id: 101,
        name: "Oceanica Frame 600",
        price: 1290000,
        category: "Аквариумы",
        img: "images/external/pexels-18420707-catalog-frame600.jpg",
        description:
          "Премиальный аквариум 600 л с оптивайтом, тумбой и бесшумной фильтрацией.",
      },
      {
        id: 102,
        name: "Oceanica Line 320",
        price: 790000,
        category: "Аквариумы",
        img: "images/external/pexels-18420812-catalog-line320.jpg",
        description:
          "Компактная система для квартиры: свет, фильтр, контроль подачи CO₂.",
      },
      {
        id: 103,
        name: "Фильтрационный блок ProFlow X",
        price: 168000,
        category: "Оборудование",
        img: "images/external/pexels-3905050-catalog-proflowx.jpg",
        description:
          "Внешний фильтр с низким энергопотреблением для аквариумов до 800 литров.",
      },
      {
        id: 104,
        name: "LED-светильник Reef Spectrum",
        price: 124000,
        category: "Оборудование",
        img: "images/external/pexels-4742439-catalog-reef-spectrum.jpg",
        description:
          "Регулируемый спектр света для пресноводных и морских систем.",
      },
      {
        id: 105,
        name: "Пакет сервиса Care 12",
        price: 245000,
        category: "Сервис",
        img: "images/external/pexels-33322508-catalog-care12.jpg",
        description:
          "12 выездов в год, диагностика оборудования, химия воды и подбор расходников.",
      },
      {
        id: 106,
        name: "Запуск и акваскейп под ключ",
        price: 195000,
        category: "Сервис",
        img: "images/external/pexels-31047031-catalog-aquascape.jpg",
        description:
          "Оформление, первичный запуск, подбор рыб, инструктаж и контроль в первые недели.",
      },
    ],
    about: {
      title: "Создаём спокойные аквариумы, которые работают годами",
      text: "Oceanica занимается индивидуальными аквариумными системами: от технического проекта и производства до сервиса после запуска. Мы делаем упор на тихую работу, простое обслуживание и визуально чистую интеграцию в интерьер.",
      gallery: [
        "images/external/pexels-35050316-about-gallery-01.jpg",
        "images/external/pexels-34670878-about-gallery-02.jpg",
        "images/external/pexels-34632409-about-gallery-03.jpg",
        "images/external/pexels-35665806-about-gallery-04.jpg",
        "images/external/pexels-34632394-about-gallery-05.jpg",
        "images/external/pexels-16734581-about-gallery-06.jpg",
      ],
      contacts: {
        phone: "+7 (700) 123-45-67",
        email: "info@oceanica.kz",
        address: "г. Алматы",
      },
    },
  };

  let revealObserver = null;
  let counterObserver = null;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  function init() {
    initNav();
    renderPage();
    initRevealObserver();
    initCounterObserver();
    initHeroMotion();
    initContactForm();
  }

  function initNav() {
    const nav = document.querySelector(".nav-links");
    const toggle = document.querySelector(".menu-toggle");
    if (!nav || !toggle) return;

    const setMenuState = (isOpen) => {
      nav.classList.toggle("nav-links-open", isOpen);
      toggle.classList.toggle("is-open", isOpen);
      toggle.setAttribute("aria-expanded", String(isOpen));
    };

    setMenuState(false);

    document.querySelectorAll(".nav-link[data-page]").forEach((link) => {
      if (link.dataset.page === PAGE) link.classList.add("active");
      link.addEventListener("click", () => setMenuState(false));
    });

    toggle.addEventListener("click", () => {
      setMenuState(!nav.classList.contains("nav-links-open"));
    });

    document.addEventListener("click", (event) => {
      if (!nav.contains(event.target) && !toggle.contains(event.target)) {
        setMenuState(false);
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 900) setMenuState(false);
    });
  }

  function renderPage() {
    switch (PAGE) {
      case "projects":
        renderProjects();
        break;
      case "shop":
        renderShop();
        break;
      case "contacts":
        renderContacts();
        break;
      default:
        renderHome();
        break;
    }
  }

  function renderHome() {
    setImage("#hero-bg", data.media.heroImage);
    setVideo("#hero-video", data.media.heroVideo, data.media.heroPoster);
    setVideo("#process-video", data.media.processVideo);
    setVideo("#showroom-video", data.media.showroomVideo);

    const featured = document.getElementById("featured-projects");
    if (featured) featured.innerHTML = data.projects.slice(0, 3).map(projectCardTemplate).join("");

    const aboutTitle = document.getElementById("about-title");
    if (aboutTitle) aboutTitle.textContent = data.about.title;

    const aboutText = document.getElementById("about-text");
    if (aboutText) aboutText.textContent = data.about.text;

    const gallery = document.getElementById("gallery-grid");
    if (gallery) {
      gallery.innerHTML = data.about.gallery
        .map(
          (src) => `<figure class="gallery-item reveal"><img src="${escapeAttr(src)}" alt="Галерея аквариумов Oceanica" loading="lazy" /></figure>`,
        )
        .join("");
    }
  }

  function renderProjects() {
    const container = document.getElementById("projects-grid");
    if (container) container.innerHTML = data.projects.map(projectCardTemplate).join("");
  }

  function renderShop() {
    const filters = document.getElementById("shop-filters");
    const products = document.getElementById("shop-products");
    if (!filters || !products) return;

    const allProducts = data.products;
    const categories = ["Все", ...new Set(allProducts.map((item) => item.category).filter(Boolean))];
    let currentFilter = "Все";

    function renderFilters() {
      filters.innerHTML = categories
        .map(
          (category) => `<button class="filter-chip ${category === currentFilter ? "active" : ""}" data-category="${escapeAttr(category)}">${escapeHtml(category)}</button>`,
        )
        .join("");
    }

    function renderProducts() {
      const list = currentFilter === "Все" ? allProducts : allProducts.filter((item) => item.category === currentFilter);
      products.innerHTML = list
        .map(
          (product) => `<article class="product-card reveal"><img class="product-image" src="${escapeAttr(product.img)}" alt="${escapeAttr(product.name)}" loading="lazy" /><div class="product-copy"><span>${escapeHtml(product.category || "")}</span><h3>${escapeHtml(product.name || "")}</h3><p>${escapeHtml(product.description || "")}</p><div class="product-footer"><strong>${formatPrice(product.price)} ₸</strong><a class="btn btn-secondary" href="contacts.html">Оставить заявку</a></div></div></article>`,
        )
        .join("");

      initRevealObserver();
    }

    filters.onclick = (event) => {
      const button = event.target.closest("[data-category]");
      if (!button) return;
      currentFilter = button.dataset.category || "Все";
      renderFilters();
      renderProducts();
    };

    renderFilters();
    renderProducts();
  }

  function renderContacts() {
    const contacts = data.about.contacts || {};
    const phone = contacts.phone || "+7 (700) 123-45-67";
    const email = contacts.email || "info@oceanica.kz";
    const address = contacts.address || "г. Алматы";

    const phoneLink = document.getElementById("contact-phone-link");
    if (phoneLink) {
      phoneLink.textContent = phone;
      phoneLink.href = `tel:${phone.replace(/[^+\d]/g, "")}`;
    }

    const emailLink = document.getElementById("contact-email-link");
    if (emailLink) {
      emailLink.textContent = email;
      emailLink.href = `mailto:${email}`;
    }

    const addressNode = document.getElementById("contact-address");
    if (addressNode) addressNode.textContent = address;
  }

  function initContactForm() {
    const form = document.getElementById("contact-form");
    if (!form) return;

    form.onsubmit = (event) => {
      event.preventDefault();
      alert("Спасибо! Мы свяжемся с вами в ближайшее время.");
      form.reset();
    };
  }

  function setImage(selector, src) {
    if (!src) return;
    const image = document.querySelector(selector);
    if (image) image.src = src;
  }

  function setVideo(selector, src, poster) {
    if (!src) return;

    const video = document.querySelector(selector);
    if (!video) return;

    if (poster) video.poster = poster;

    const source = video.querySelector("source");
    if (source) {
      source.src = src;
      video.load();
      return;
    }

    video.src = src;
  }

  function projectCardTemplate(project) {
    return `<article class="project-card reveal"><img src="${escapeAttr(project.image || "")}" alt="${escapeAttr(project.title || "")}" loading="lazy" /><div class="project-content"><span>${escapeHtml(project.category || "")}</span><h3>${escapeHtml(project.title || "")}</h3><p>${escapeHtml(project.description || "")}</p></div></article>`;
  }

  function initRevealObserver() {
    if (revealObserver) revealObserver.disconnect();

    const elements = Array.from(document.querySelectorAll(".reveal"));
    if (!elements.length) return;

    if (!("IntersectionObserver" in window)) {
      elements.forEach((node) => node.classList.add("is-visible"));
      return;
    }

    revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
    );

    elements.forEach((node) => revealObserver.observe(node));
  }

  function initCounterObserver() {
    if (counterObserver) counterObserver.disconnect();

    const counters = Array.from(document.querySelectorAll("[data-target]"));
    if (!counters.length) return;

    if (!("IntersectionObserver" in window)) {
      counters.forEach((counter) => animateCounter(counter));
      return;
    }

    counterObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.45 },
    );

    counters.forEach((counter) => {
      counter.textContent = "0";
      counterObserver.observe(counter);
    });
  }

  function animateCounter(element) {
    const target = Number(element.dataset.target || 0);
    if (!Number.isFinite(target) || target <= 0) {
      element.textContent = "0";
      return;
    }

    const duration = 1000;
    const start = performance.now();

    const draw = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      element.textContent = Math.round(target * eased).toLocaleString("ru-RU");
      if (progress < 1) requestAnimationFrame(draw);
    };

    requestAnimationFrame(draw);
  }

  function initHeroMotion() {
    if (PAGE !== "home" || typeof gsap === "undefined") return;

    const title = document.getElementById("hero-title");
    const subtitle = document.querySelector(".hero-copy p");
    const media = document.querySelector(".hero-media");
    if (!title) return;

    gsap.killTweensOf([title, subtitle, media]);
    gsap.fromTo(title, { opacity: 0, y: 42 }, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" });

    if (subtitle) {
      gsap.fromTo(subtitle, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, delay: 0.1, ease: "power2.out" });
    }

    if (media) {
      gsap.fromTo(media, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.95, delay: 0.14, ease: "power2.out" });
    }
  }

  function formatPrice(value) {
    return new Intl.NumberFormat("ru-RU").format(Number(value || 0));
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>'"]/g, (char) => {
      const map = { "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" };
      return map[char] || char;
    });
  }

  function escapeAttr(value) {
    return escapeHtml(value).replace(/`/g, "");
  }
})();
