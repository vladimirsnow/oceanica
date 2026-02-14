(() => {
  const PAGE = document.body.dataset.page || "home";
  const CURRENT_CUSTOM_SLUG = PAGE === "custom" ? getCurrentSlug() : "";

  const FALLBACK_DATA = {
    site: {
      brand: "Oceanica",
      footer: "© 2026 Oceanica. Аквариумы на заказ и сервисное обслуживание.",
      nav: {
        home: "Главная",
        projects: "Проекты",
        shop: "Каталог",
        contacts: "Контакты",
      },
    },
    media: {
      heroImage: "images/external/pexels-2131903-hero-background.jpg",
      heroPoster: "images/external/pexels-213399-hero-poster.jpg",
      heroVideo: "https://cdn.coverr.co/videos/coverr-fish-tank-5070/1080p.mp4",
      processVideo: "https://cdn.coverr.co/videos/coverr-fish-pond-4415/1080p.mp4",
      showroomVideo: "https://cdn.coverr.co/videos/coverr-fish-in-a-pond-2688/1080p.mp4",
    },
    home: {
      hero: {
        eyebrow: "Магазин аквариумов на заказ",
        title: "Аквариум, который становится частью интерьера",
        text: "Проектируем, изготавливаем и обслуживаем аквариумы для квартир, офисов и коммерческих пространств.",
        primaryButtonText: "Смотреть проекты",
        secondaryButtonText: "Обсудить заказ",
        mediaNote: "Живое видео с материалами и фактурой воды в реальном проекте.",
      },
      stats: [
        { value: 180, label: "реализованных систем" },
        { value: 11, label: "лет в аквариумистике" },
        { value: 24, label: "часа поддержка сервиса" },
      ],
      services: {
        title: "Что мы делаем",
        text: "Полный цикл работ: от концепции до регулярного ухода.",
        items: [
          {
            title: "Проект и визуализация",
            text: "Подбираем форму, объём и систему фильтрации под ваш интерьер.",
          },
          {
            title: "Сборка и монтаж",
            text: "Изготавливаем аквариум и аккуратно интегрируем в интерьер.",
          },
          {
            title: "Сервис и поддержка",
            text: "Профилактика, диагностика оборудования и обновление акваскейпа.",
          },
        ],
      },
      featured: {
        title: "Последние проекты",
        text: "Примеры реализованных решений для частных и коммерческих пространств.",
        linkText: "Все кейсы",
      },
      videos: {
        title: "Видео и атмосфера",
        text: "Ненавязчивые ролики помогают понять настроение будущего аквариума.",
        firstTitle: "Тихий водный ритм",
        secondTitle: "Акцентный интерьерный блок",
      },
      aboutHeading: "О студии",
      aboutButtonText: "Заказать консультацию",
    },
    projectsPage: {
      eyebrow: "Портфолио",
      title: "Проекты Oceanica",
      text: "Реальные объекты с разными задачами.",
    },
    shopPage: {
      eyebrow: "Каталог",
      title: "Аквариумы и оборудование",
      text: "Выбирайте готовые конфигурации или базу под персональный комплект.",
    },
    contactsPage: {
      eyebrow: "Контакты",
      title: "Обсудим ваш аквариум",
      text: "Напишите удобным способом и мы подготовим концепт и смету.",
      cardTitle: "Связаться с нами",
      form: {
        nameLabel: "Имя",
        namePlaceholder: "Как к вам обращаться",
        contactLabel: "Телефон или email",
        contactPlaceholder: "+7 (...) или name@mail.com",
        commentLabel: "Комментарий",
        commentPlaceholder: "Кратко опишите задачу",
        submitText: "Отправить",
      },
    },
    projects: [],
    products: [],
    about: {
      title: "Создаём спокойные аквариумы, которые работают годами",
      text: "Oceanica занимается индивидуальными аквариумными системами.",
      gallery: [],
      contacts: {
        phone: "+7 (700) 123-45-67",
        email: "info@oceanica.kz",
        address: "г. Алматы",
      },
      mapEmbedUrl: "",
    },
    customPages: [],
  };

  let data = clone(FALLBACK_DATA);
  let revealObserver = null;
  let counterObserver = null;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      void init();
    });
  } else {
    void init();
  }

  async function init() {
    data = await loadSiteData();
    applyGlobalContent();
    initNav();
    renderPage();
    initRevealObserver();
    initCounterObserver();
    initHeroMotion();
    initContactForm();
  }

  async function loadSiteData() {
    const sources = ["/api/public/site", "default-content.json"];

    for (const source of sources) {
      try {
        const response = await fetch(source, { cache: "no-store" });
        if (!response.ok) continue;
        const payload = await response.json();
        return normalizeData(payload);
      } catch (_error) {
        // ignore and try next source
      }
    }

    return normalizeData(FALLBACK_DATA);
  }

  function normalizeData(raw) {
    if (!isObject(raw)) return clone(FALLBACK_DATA);
    return deepMerge(FALLBACK_DATA, raw);
  }

  function applyGlobalContent() {
    const site = data.site || {};
    const nav = site.nav || {};

    document.querySelectorAll(".brand").forEach((brand) => {
      brand.textContent = site.brand || "Oceanica";
    });

    setNavLabel("home", nav.home || "Главная");
    setNavLabel("projects", nav.projects || "Проекты");
    setNavLabel("shop", nav.shop || "Каталог");
    setNavLabel("contacts", nav.contacts || "Контакты");

    const footerText = site.footer || FALLBACK_DATA.site.footer;
    document.querySelectorAll(".site-footer p").forEach((node) => {
      node.textContent = footerText;
    });

    appendCustomNavLinks();
  }

  function setNavLabel(page, label) {
    document.querySelectorAll(`.nav-link[data-page="${page}"]`).forEach((link) => {
      link.textContent = label;
    });
  }

  function appendCustomNavLinks() {
    const pages = getPublishedCustomPages();
    document.querySelectorAll(".nav-links").forEach((nav) => {
      nav.querySelectorAll('.nav-link[data-generated="1"]').forEach((node) => node.remove());

      pages.forEach((page) => {
        const link = document.createElement("a");
        link.className = "nav-link";
        link.dataset.page = "custom";
        link.dataset.slug = page.slug;
        link.dataset.generated = "1";
        link.href = `page.html?slug=${encodeURIComponent(page.slug)}`;
        link.textContent = page.navTitle || page.title || page.slug;
        nav.appendChild(link);
      });
    });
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
      const page = link.dataset.page || "";
      const slug = link.dataset.slug || "";
      const active = page === PAGE && (page !== "custom" || slug === CURRENT_CUSTOM_SLUG);
      if (active) link.classList.add("active");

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
      case "custom":
        renderCustomPage();
        break;
      default:
        renderHome();
        break;
    }
  }

  function renderHome() {
    const media = data.media || {};
    const home = data.home || {};

    setImage("#hero-bg", media.heroImage);
    setVideo("#hero-video", media.heroVideo, media.heroPoster);
    setVideo("#process-video", media.processVideo);
    setVideo("#showroom-video", media.showroomVideo);

    setText("#home-hero-eyebrow", home.hero?.eyebrow);
    setText("#hero-title", home.hero?.title);
    setText("#home-hero-description", home.hero?.text);
    setText("#home-hero-primary-btn", home.hero?.primaryButtonText);
    setText("#home-hero-secondary-btn", home.hero?.secondaryButtonText);
    setText("#hero-media-note", home.hero?.mediaNote);

    renderHomeStats(home.stats || []);

    setText("#home-services-title", home.services?.title);
    setText("#home-services-description", home.services?.text);
    renderServiceCards(home.services?.items || []);

    setText("#home-featured-title", home.featured?.title);
    setText("#home-featured-description", home.featured?.text);
    setText("#home-featured-link", home.featured?.linkText);

    const featured = document.getElementById("featured-projects");
    if (featured) {
      featured.innerHTML = (data.projects || [])
        .slice(0, 3)
        .map((project) => projectCardTemplate(project, "reveal"))
        .join("");
    }

    setText("#home-videos-title", home.videos?.title);
    setText("#home-videos-description", home.videos?.text);
    setText("#process-video-title", home.videos?.firstTitle);
    setText("#showroom-video-title", home.videos?.secondTitle);

    setText("#home-about-heading", home.aboutHeading);
    setText("#about-title", data.about?.title);
    setText("#about-text", data.about?.text);
    setText("#home-about-button", home.aboutButtonText);

    const gallery = document.getElementById("gallery-grid");
    if (gallery) {
      gallery.innerHTML = (data.about?.gallery || [])
        .map(
          (src, index) =>
            `<figure class="gallery-item reveal ${index % 2 === 1 ? "delay-1" : ""}"><img src="${escapeAttr(src)}" alt="Галерея аквариумов Oceanica" loading="lazy" /></figure>`,
        )
        .join("");
    }
  }

  function renderProjects() {
    const pageData = data.projectsPage || {};
    setText("#projects-page-eyebrow", pageData.eyebrow);
    setText("#projects-page-title", pageData.title);
    setText("#projects-page-description", pageData.text);

    const container = document.getElementById("projects-grid");
    if (container) {
      container.innerHTML = (data.projects || [])
        .map((project, index) => projectCardTemplate(project, index % 2 ? "reveal delay-1" : "reveal"))
        .join("");
    }
  }

  function renderShop() {
    const pageData = data.shopPage || {};
    setText("#shop-page-eyebrow", pageData.eyebrow);
    setText("#shop-page-title", pageData.title);
    setText("#shop-page-description", pageData.text);

    const filters = document.getElementById("shop-filters");
    const products = document.getElementById("shop-products");
    if (!filters || !products) return;

    const allProducts = Array.isArray(data.products) ? data.products : [];
    const categories = ["Все", ...new Set(allProducts.map((item) => item.category).filter(Boolean))];
    let currentFilter = "Все";

    const renderFilters = () => {
      filters.innerHTML = categories
        .map(
          (category) =>
            `<button class="filter-chip ${category === currentFilter ? "active" : ""}" data-category="${escapeAttr(category)}">${escapeHtml(category)}</button>`,
        )
        .join("");
    };

    const renderProducts = () => {
      const list = currentFilter === "Все" ? allProducts : allProducts.filter((item) => item.category === currentFilter);
      products.innerHTML = list
        .map(
          (product) =>
            `<article class="product-card reveal"><img class="product-image" src="${escapeAttr(product.img || "")}" alt="${escapeAttr(product.name || "")}" loading="lazy" /><div class="product-copy"><span>${escapeHtml(product.category || "")}</span><h3>${escapeHtml(product.name || "")}</h3><p>${escapeHtml(product.description || "")}</p><div class="product-footer"><strong>${formatPrice(product.price)} ₸</strong><a class="btn btn-secondary" href="contacts.html">Оставить заявку</a></div></div></article>`,
        )
        .join("");

      initRevealObserver();
    };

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
    const pageData = data.contactsPage || {};
    const contacts = data.about?.contacts || {};

    setText("#contacts-page-eyebrow", pageData.eyebrow);
    setText("#contacts-page-title", pageData.title);
    setText("#contacts-page-description", pageData.text);
    setText("#contacts-card-title", pageData.cardTitle);

    const form = pageData.form || {};
    setText("#contact-form-name-label", form.nameLabel);
    setText("#contact-form-contact-label", form.contactLabel);
    setText("#contact-form-comment-label", form.commentLabel);
    setText("#contact-form-submit", form.submitText);

    setPlaceholder("#contact-form-name", form.namePlaceholder);
    setPlaceholder("#contact-form-contact", form.contactPlaceholder);
    setPlaceholder("#contact-form-comment", form.commentPlaceholder);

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

    const map = document.getElementById("contacts-map");
    if (map && data.about?.mapEmbedUrl) {
      map.src = data.about.mapEmbedUrl;
    }
  }

  function renderCustomPage() {
    const eyebrowNode = document.getElementById("custom-page-eyebrow");
    const titleNode = document.getElementById("custom-page-title");
    const descriptionNode = document.getElementById("custom-page-description");
    const heroWrap = document.getElementById("custom-page-hero-wrap");
    const heroImage = document.getElementById("custom-page-hero");
    const blocksNode = document.getElementById("custom-page-blocks");

    if (!eyebrowNode || !titleNode || !descriptionNode || !blocksNode) return;

    const pages = getPublishedCustomPages();
    const page = pages.find((item) => item.slug === CURRENT_CUSTOM_SLUG);

    if (!page) {
      eyebrowNode.textContent = "Страница";
      titleNode.textContent = "Страница не найдена";
      descriptionNode.textContent = "Проверьте ссылку или создайте страницу в админ-панели.";
      blocksNode.innerHTML = "";
      if (heroWrap) heroWrap.style.display = "none";
      return;
    }

    document.title = `${data.site?.brand || "Oceanica"} | ${page.title || page.navTitle || page.slug}`;

    eyebrowNode.textContent = page.eyebrow || "Дополнительная страница";
    titleNode.textContent = page.title || page.navTitle || "Страница";
    descriptionNode.textContent = page.description || "";

    if (heroWrap && heroImage) {
      if (page.heroImage) {
        heroWrap.style.display = "block";
        heroImage.src = page.heroImage;
        heroImage.alt = page.title || "Изображение страницы";
      } else {
        heroWrap.style.display = "none";
      }
    }

    const blocks = Array.isArray(page.blocks) ? page.blocks : [];
    blocksNode.innerHTML = blocks
      .map((block, index) => {
        const hasImage = Boolean(block.image);
        return `<article class="custom-block-card reveal ${index % 2 ? "delay-1" : ""}">${
          hasImage ? `<img src="${escapeAttr(block.image)}" alt="${escapeAttr(block.title || page.title || "Блок")}" loading="lazy" />` : ""
        }<div class="custom-block-copy"><h3>${escapeHtml(block.title || "Блок")}</h3><p>${escapeHtml(block.text || "")}</p></div></article>`;
      })
      .join("");
  }

  function renderHomeStats(stats) {
    const node = document.getElementById("hero-stats");
    if (!node) return;

    const list = (Array.isArray(stats) && stats.length ? stats : FALLBACK_DATA.home.stats).slice(0, 6);
    node.innerHTML = list
      .map(
        (item) =>
          `<article class="stat-chip"><strong data-target="${Number(item.value || 0)}">0</strong><span>${escapeHtml(item.label || "")}</span></article>`,
      )
      .join("");
  }

  function renderServiceCards(items) {
    const node = document.getElementById("home-services-grid");
    if (!node) return;

    const list = Array.isArray(items) && items.length ? items : FALLBACK_DATA.home.services.items;
    node.innerHTML = list
      .slice(0, 9)
      .map((item, index) => {
        const delayClass = index === 1 ? "delay-1" : index === 2 ? "delay-2" : "";
        const idx = String(index + 1).padStart(2, "0");
        return `<article class="service-card reveal ${delayClass}"><span class="service-index">${idx}</span><h3>${escapeHtml(item.title || "")}</h3><p>${escapeHtml(item.text || "")}</p></article>`;
      })
      .join("");
  }

  function getPublishedCustomPages() {
    const pages = Array.isArray(data.customPages) ? data.customPages : [];
    return pages
      .map((page) => ({
        ...page,
        slug: slugify(page.slug || page.navTitle || page.title || ""),
      }))
      .filter((page) => Boolean(page.slug) && page.published !== false)
      .sort((a, b) => Number(a.order || 0) - Number(b.order || 0));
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

  function setText(selector, value) {
    if (typeof value !== "string" || !value.trim()) return;
    const node = document.querySelector(selector);
    if (node) node.textContent = value;
  }

  function setPlaceholder(selector, value) {
    if (typeof value !== "string" || !value.trim()) return;
    const node = document.querySelector(selector);
    if (node) node.setAttribute("placeholder", value);
  }

  function projectCardTemplate(project, className = "") {
    return `<article class="project-card ${className}"><img src="${escapeAttr(project.image || "")}" alt="${escapeAttr(project.title || "")}" loading="lazy" /><div class="project-content"><span>${escapeHtml(project.category || "")}</span><h3>${escapeHtml(project.title || "")}</h3><p>${escapeHtml(project.description || "")}</p></div></article>`;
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
    const subtitle = document.querySelector("#home-hero-description");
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

  function getCurrentSlug() {
    const params = new URLSearchParams(window.location.search);
    return slugify(params.get("slug") || "");
  }

  function slugify(value) {
    return String(value || "")
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9а-яё-\s]/gi, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 80);
  }

  function deepMerge(defaultValue, incoming) {
    if (Array.isArray(defaultValue)) {
      return Array.isArray(incoming) ? clone(incoming) : clone(defaultValue);
    }

    if (isObject(defaultValue)) {
      const source = isObject(incoming) ? incoming : {};
      const result = {};

      Object.keys(defaultValue).forEach((key) => {
        result[key] = deepMerge(defaultValue[key], source[key]);
      });

      Object.keys(source).forEach((key) => {
        if (!(key in result)) {
          result[key] = clone(source[key]);
        }
      });

      return result;
    }

    return incoming === undefined || incoming === null ? defaultValue : incoming;
  }

  function isObject(value) {
    return Boolean(value) && typeof value === "object" && !Array.isArray(value);
  }

  function clone(value) {
    if (value === undefined) return undefined;
    return JSON.parse(JSON.stringify(value));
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
