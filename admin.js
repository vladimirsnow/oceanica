(() => {
  const { createApp } = Vue;

  const FALLBACK_TEMPLATE = {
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
      heroImage: "",
      heroPoster: "",
      heroVideo: "",
      processVideo: "",
      showroomVideo: "",
    },
    home: {
      hero: {
        eyebrow: "",
        title: "",
        text: "",
        primaryButtonText: "",
        secondaryButtonText: "",
        mediaNote: "",
      },
      stats: [],
      services: {
        title: "",
        text: "",
        items: [],
      },
      featured: {
        title: "",
        text: "",
        linkText: "",
      },
      videos: {
        title: "",
        text: "",
        firstTitle: "",
        secondTitle: "",
      },
      aboutHeading: "",
      aboutButtonText: "",
    },
    projectsPage: {
      eyebrow: "",
      title: "",
      text: "",
    },
    shopPage: {
      eyebrow: "",
      title: "",
      text: "",
    },
    contactsPage: {
      eyebrow: "",
      title: "",
      text: "",
      cardTitle: "",
      form: {
        nameLabel: "",
        namePlaceholder: "",
        contactLabel: "",
        contactPlaceholder: "",
        commentLabel: "",
        commentPlaceholder: "",
        submitText: "",
      },
    },
    projects: [],
    products: [],
    about: {
      title: "",
      text: "",
      gallery: [],
      contacts: {
        phone: "",
        email: "",
        address: "",
      },
      mapEmbedUrl: "",
    },
    customPages: [],
  };

  const PAGE_TEMPLATE_LIBRARY = [
    {
      id: "service-showcase",
      title: "Презентация услуги",
      description: "Подходит для продажи одной услуги: блоки преимуществ, этапы и CTA.",
      makePage(ctx) {
        return {
          ...ctx.base,
          navTitle: "Услуги",
          slug: "uslugi",
          eyebrow: "Премиальный сервис",
          title: "Аквариумы под ключ",
          description:
            "Проектируем, изготавливаем и запускаем аквариумные системы для дома и бизнеса.",
          heroImage: ctx.heroImage,
          blocks: [
            {
              title: "Что входит в услугу",
              text: "Выезд на объект, проект, подбор оборудования, монтаж, запуск и инструкции по уходу.",
              image: ctx.gallery[0],
            },
            {
              title: "Этап 1: Концепция",
              text: "Формируем техническую задачу, согласовываем объем, стиль и бюджет.",
              image: ctx.gallery[1],
            },
            {
              title: "Этап 2: Производство и запуск",
              text: "Собираем систему, проводим монтаж на объекте и запускаем биобаланс.",
              image: ctx.gallery[2],
            },
          ],
        };
      },
    },
    {
      id: "portfolio-case",
      title: "Кейс / Портфолио",
      description: "Для презентации реализованного проекта: задача, решение, результат.",
      makePage(ctx) {
        return {
          ...ctx.base,
          navTitle: "Кейс",
          slug: "keis",
          eyebrow: "Реализованный проект",
          title: "Кейс: аквариум для ресторана",
          description:
            "Показ кейса с фокусом на бизнес-задаче, визуальном результате и сервисном сопровождении.",
          heroImage: ctx.projects[0]?.image || ctx.heroImage,
          blocks: [
            {
              title: "Задача клиента",
              text: "Создать акцентную витрину в зоне ожидания с тихой работой и стабильной водой.",
              image: ctx.projects[1]?.image || ctx.gallery[0],
            },
            {
              title: "Наше решение",
              text: "Встроенная система фильтрации, свет по сценариям дня и ночи, сервисный регламент.",
              image: ctx.projects[2]?.image || ctx.gallery[1],
            },
            {
              title: "Результат",
              text: "Рост вовлеченности гостей и сильный визуальный акцент в интерьере.",
              image: ctx.projects[3]?.image || ctx.gallery[2],
            },
          ],
        };
      },
    },
    {
      id: "catalog-landing",
      title: "Тематический каталог",
      description: "Для отдельной категории: подборка товаров, преимущества, консультация.",
      makePage(ctx) {
        return {
          ...ctx.base,
          navTitle: "Категория",
          slug: "katalog-kategoriya",
          eyebrow: "Подборка решений",
          title: "Каталог: морские аквариумы",
          description:
            "Выделенная страница категории с акцентом на подбор комплекта и помощь специалиста.",
          heroImage: ctx.products[0]?.img || ctx.heroImage,
          blocks: [
            {
              title: "Базовые комплекты",
              text: "Готовые конфигурации для быстрого старта с возможностью доработки под интерьер.",
              image: ctx.products[1]?.img || ctx.gallery[0],
            },
            {
              title: "Премиальные решения",
              text: "Индивидуальные комплекты с расширенной автоматикой и сервисным пакетом.",
              image: ctx.products[2]?.img || ctx.gallery[1],
            },
            {
              title: "Нужна консультация",
              text: "Подберем объем, оборудование и план обслуживания под ваш объект.",
              image: ctx.products[3]?.img || ctx.gallery[2],
            },
          ],
        };
      },
    },
    {
      id: "faq-contact",
      title: "FAQ + заявка",
      description: "Для частых вопросов, условий работы и быстрого перехода к заявке.",
      makePage(ctx) {
        return {
          ...ctx.base,
          navTitle: "FAQ",
          slug: "faq",
          eyebrow: "Ответы на вопросы",
          title: "FAQ по заказу аквариума",
          description: "Ключевые ответы по срокам, стоимости и сервису перед запуском проекта.",
          heroImage: ctx.gallery[0] || ctx.heroImage,
          blocks: [
            {
              title: "Сколько стоит аквариум на заказ?",
              text: "Стоимость зависит от объема, типа стекла, оборудования и сценария обслуживания.",
              image: ctx.gallery[1],
            },
            {
              title: "Сколько длится реализация?",
              text: "В среднем от 2 до 6 недель: проект, производство, монтаж и запуск системы.",
              image: ctx.gallery[2],
            },
            {
              title: "Есть ли сервис после запуска?",
              text: "Да, доступны пакеты обслуживания с выездом, контролем воды и обновлением акваскейпа.",
              image: ctx.gallery[3],
            },
          ],
        };
      },
    },
  ];

  createApp({
    data() {
      return {
        bootLoading: true,
        actionLoading: false,
        authenticated: false,
        loginPassword: "",
        message: "",
        error: "",
        activeTab: "site",
        defaultTemplate: clone(FALLBACK_TEMPLATE),
        data: clone(FALLBACK_TEMPLATE),
        jsonEditor: "",
        lastUploadedPath: "",
        passwordForm: {
          currentPassword: "",
          newPassword: "",
        },
        selectedCustomPageIndex: 0,
        lastDeletedCustomPage: null,
        pageTemplates: clone(PAGE_TEMPLATE_LIBRARY),
        selectedTemplateId: PAGE_TEMPLATE_LIBRARY[0]?.id || "",
        previewDevice: "desktop",
        previewDevices: [
          { id: "desktop", label: "Desktop", width: 1366, height: 860 },
          { id: "tablet", label: "Tablet", width: 834, height: 1040 },
          { id: "mobile", label: "Mobile", width: 390, height: 844 },
        ],
      };
    },

    computed: {
      selectedCustomPage() {
        if (!Array.isArray(this.data?.customPages) || this.data.customPages.length === 0) return null;
        return this.data.customPages[this.selectedCustomPageIndex] || null;
      },

      selectedPageTemplate() {
        return this.pageTemplates.find((item) => item.id === this.selectedTemplateId) || null;
      },

      currentPreviewDevice() {
        return this.previewDevices.find((item) => item.id === this.previewDevice) || this.previewDevices[0];
      },

      pagePreviewFrameStyle() {
        const device = this.currentPreviewDevice;
        return {
          width: `${device.width}px`,
          height: `${device.height}px`,
        };
      },

      pagePreviewSrcdoc() {
        return this.buildPagePreviewSrcdoc(this.selectedCustomPage);
      },
    },

    mounted() {
      void this.bootstrap();
    },

    methods: {
      async bootstrap() {
        this.clearMessages();

        try {
          this.defaultTemplate = await this.loadDefaultTemplate();

          const me = await this.apiFetch("/api/auth/me");
          if (me.authenticated) {
            this.authenticated = true;
            await this.loadAdminData();
          }
        } catch (error) {
          this.error = error.message || "Не удалось подключиться к серверу";
        } finally {
          this.bootLoading = false;
        }
      },

      async loadDefaultTemplate() {
        try {
          const response = await fetch("default-content.json", { cache: "no-store" });
          if (!response.ok) return clone(FALLBACK_TEMPLATE);
          const payload = await response.json();
          return this.mergeDeep(FALLBACK_TEMPLATE, payload);
        } catch (_error) {
          return clone(FALLBACK_TEMPLATE);
        }
      },

      async apiFetch(url, options = {}) {
        const config = {
          credentials: "include",
          ...options,
          headers: {
            ...(options.headers || {}),
          },
        };

        if (options.body && typeof options.body === "object" && !(options.body instanceof FormData)) {
          config.headers["Content-Type"] = "application/json";
          config.body = JSON.stringify(options.body);
        }

        const response = await fetch(url, config);
        const contentType = response.headers.get("content-type") || "";
        const payload = contentType.includes("application/json") ? await response.json() : null;

        if (!response.ok) {
          throw new Error(payload?.error || `Ошибка запроса (${response.status})`);
        }

        return payload;
      },

      clearMessages() {
        this.message = "";
        this.error = "";
      },

      async login() {
        this.clearMessages();
        if (!this.loginPassword) {
          this.error = "Введите пароль";
          return;
        }

        this.actionLoading = true;
        try {
          await this.apiFetch("/api/auth/login", {
            method: "POST",
            body: { password: this.loginPassword },
          });

          this.authenticated = true;
          this.loginPassword = "";
          await this.loadAdminData();
          this.message = "Вход выполнен";
        } catch (error) {
          this.error = error.message;
        } finally {
          this.actionLoading = false;
        }
      },

      async logout() {
        this.clearMessages();
        this.actionLoading = true;

        try {
          await this.apiFetch("/api/auth/logout", { method: "POST" });
          this.authenticated = false;
          this.data = clone(this.defaultTemplate);
          this.jsonEditor = "";
          this.activeTab = "site";
        } catch (error) {
          this.error = error.message;
        } finally {
          this.actionLoading = false;
        }
      },

      async loadAdminData() {
        this.clearMessages();
        this.actionLoading = true;

        try {
          const payload = await this.apiFetch("/api/admin/site");
          this.data = this.mergeDeep(this.defaultTemplate, payload);
          this.normalizeRuntimeData();
          this.ensureSelectedCustomPage();
          this.syncJsonFromData();
        } catch (error) {
          this.error = error.message;
        } finally {
          this.actionLoading = false;
        }
      },

      async saveAll() {
        this.clearMessages();
        this.actionLoading = true;

        try {
          const payload = this.sanitizeBeforeSave(this.data);
          await this.apiFetch("/api/admin/site", {
            method: "PUT",
            body: payload,
          });

          this.data = this.mergeDeep(this.defaultTemplate, payload);
          this.normalizeRuntimeData();
          this.ensureSelectedCustomPage();
          this.syncJsonFromData();
          this.message = "Контент сохранен";
        } catch (error) {
          this.error = error.message;
        } finally {
          this.actionLoading = false;
        }
      },

      openJsonTab() {
        this.activeTab = "json";
        this.syncJsonFromData();
      },

      syncJsonFromData() {
        this.jsonEditor = JSON.stringify(this.data, null, 2);
      },

      applyJsonEditor() {
        this.clearMessages();
        try {
          const parsed = JSON.parse(this.jsonEditor);
          this.data = this.mergeDeep(this.defaultTemplate, parsed);
          this.normalizeRuntimeData();
          this.ensureSelectedCustomPage();
          this.message = "JSON применен к форме";
        } catch (error) {
          this.error = `JSON ошибка: ${error.message}`;
        }
      },

      removeAt(list, index) {
        if (!Array.isArray(list)) return;
        list.splice(index, 1);
      },

      addProject() {
        this.data.projects.push({
          id: Date.now(),
          title: "",
          category: "",
          image: "",
          description: "",
        });
      },

      addProduct() {
        this.data.products.push({
          id: Date.now(),
          name: "",
          price: 0,
          category: "",
          img: "",
          description: "",
        });
      },

      addCustomPage() {
        this.lastDeletedCustomPage = null;
        this.data.customPages.push(this.createEmptyCustomPage());
        this.selectedCustomPageIndex = this.data.customPages.length - 1;
        this.previewDevice = "desktop";
      },

      createEmptyCustomPage() {
        return {
          id: Date.now() + Math.floor(Math.random() * 1000),
          slug: "",
          navTitle: "",
          eyebrow: "",
          title: "",
          description: "",
          heroImage: "",
          order: this.data.customPages.length + 1,
          published: true,
          blocks: [
            {
              title: "",
              text: "",
              image: "",
            },
          ],
        };
      },

      addCustomPageFromTemplate() {
        this.lastDeletedCustomPage = null;

        const template = this.selectedPageTemplate;
        if (!template) {
          this.error = "Выберите шаблон страницы";
          return;
        }

        const page = template.makePage(this.makeTemplateContext());
        this.data.customPages.push(page);
        this.selectedCustomPageIndex = this.data.customPages.length - 1;
        this.previewDevice = "desktop";
        this.message = `Страница создана по шаблону «${template.title}»`;
        this.error = "";
      },

      makeTemplateContext() {
        const fallbackImage = this.data.media?.heroImage || "";
        const gallery = Array.isArray(this.data.about?.gallery) ? this.data.about.gallery : [];
        const products = Array.isArray(this.data.products) ? this.data.products : [];
        const projects = Array.isArray(this.data.projects) ? this.data.projects : [];
        const idx = this.data.customPages.length + 1;

        return {
          index: idx,
          heroImage: fallbackImage,
          gallery: [
            gallery[0] || fallbackImage,
            gallery[1] || fallbackImage,
            gallery[2] || fallbackImage,
            gallery[3] || fallbackImage,
          ],
          products,
          projects,
          base: {
            id: Date.now() + Math.floor(Math.random() * 1000),
            slug: `stranica-${idx}`,
            navTitle: `Страница ${idx}`,
            eyebrow: "Новая страница",
            title: `Новая страница ${idx}`,
            description: "Добавьте текст, изображения и блоки под свою задачу.",
            heroImage: fallbackImage,
            order: idx,
            published: true,
            blocks: [],
          },
        };
      },

      ensureSelectedCustomPage() {
        if (!Array.isArray(this.data.customPages) || this.data.customPages.length === 0) {
          this.selectedCustomPageIndex = 0;
          return;
        }

        if (this.selectedCustomPageIndex < 0 || this.selectedCustomPageIndex >= this.data.customPages.length) {
          this.selectedCustomPageIndex = this.data.customPages.length - 1;
        }
      },

      getCustomPageLabel(page, index) {
        return String(page?.navTitle || page?.title || `Страница ${index + 1}`);
      },

      getCustomPageSlug(page, index) {
        return this.slugify(page?.slug || page?.navTitle || page?.title || `page-${index + 1}`);
      },

      deleteCustomPage(index) {
        if (!Array.isArray(this.data.customPages)) return;
        if (index < 0 || index >= this.data.customPages.length) return;

        const [removed] = this.data.customPages.splice(index, 1);
        if (!removed) return;

        this.lastDeletedCustomPage = {
          page: removed,
          index,
        };

        this.ensureSelectedCustomPage();
        this.message = `Страница «${this.getCustomPageLabel(removed, index)}» удалена`;
        this.error = "";
      },

      undoDeleteCustomPage() {
        if (!this.lastDeletedCustomPage) return;

        const { page, index } = this.lastDeletedCustomPage;
        const safeIndex = Math.max(0, Math.min(index, this.data.customPages.length));
        this.data.customPages.splice(safeIndex, 0, page);
        this.selectedCustomPageIndex = safeIndex;
        this.lastDeletedCustomPage = null;
        this.message = "Удаление страницы отменено";
        this.error = "";
      },

      isImagePath(value) {
        return typeof value === "string" && value.trim().length > 0;
      },

      buildPagePreviewSrcdoc(page) {
        const brand = this.escapeHtml(this.data.site?.brand || "Oceanica");
        const footer = this.escapeHtml(this.data.site?.footer || "");
        const navHome = this.escapeHtml(this.data.site?.nav?.home || "Главная");
        const navProjects = this.escapeHtml(this.data.site?.nav?.projects || "Проекты");
        const navShop = this.escapeHtml(this.data.site?.nav?.shop || "Каталог");
        const navContacts = this.escapeHtml(this.data.site?.nav?.contacts || "Контакты");
        const pageTitle = this.escapeHtml(page?.title || "Предпросмотр страницы");
        const pageEyebrow = this.escapeHtml(page?.eyebrow || "Новая страница");
        const pageDescription = this.escapeHtml(page?.description || "Описание страницы");
        const heroImage = this.escapeHtml(page?.heroImage || this.data.media?.heroImage || "");
        const blocks = Array.isArray(page?.blocks) ? page.blocks : [];

        return `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <base href="${this.getPreviewBaseHref()}" />
    <title>${pageTitle}</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Manrope:wght@400;500;600;700&display=swap" rel="stylesheet" />
    <link rel="stylesheet" href="style.css" />
    <style>
      html, body { margin: 0; padding: 0; }
      body { overflow-x: hidden; min-height: auto; }
      .preview-root { min-height: 100vh; }
      .preview-root .main-content { padding-top: 78px; }
    </style>
  </head>
  <body>
    <div class="site-root preview-root">
      <header class="site-nav">
        <div class="nav-inner">
          <a class="brand" href="#">${brand}</a>
          <nav class="nav-links">
            <a class="nav-link" href="#">${navHome}</a>
            <a class="nav-link" href="#">${navProjects}</a>
            <a class="nav-link" href="#">${navShop}</a>
            <a class="nav-link active" href="#">${navContacts}</a>
          </nav>
        </div>
      </header>
      <main class="main-content">
        <section class="page-wrap">
          <div class="container">
            <header class="page-header">
              <p class="eyebrow">${pageEyebrow}</p>
              <h1>${pageTitle}</h1>
              <p>${pageDescription}</p>
            </header>
            ${heroImage ? `<article class="custom-hero"><img src="${heroImage}" alt="${pageTitle}" /></article>` : ""}
            <div class="custom-block-grid">
              ${this.renderPreviewBlocks(blocks)}
            </div>
          </div>
        </section>
      </main>
      <footer class="site-footer">
        <p>${footer}</p>
      </footer>
    </div>
  </body>
</html>`;
      },

      getPreviewBaseHref() {
        try {
          const basePath = window.location.pathname.replace(/[^/]+$/, "");
          return `${window.location.origin}${basePath}`;
        } catch (_error) {
          return "/";
        }
      },

      renderPreviewBlocks(blocks) {
        if (!blocks.length) {
          return `<article class="custom-block-card"><div class="custom-block-copy"><h3>Добавьте блок</h3><p>Используйте кнопку «Добавить блок», чтобы наполнить страницу контентом.</p></div></article>`;
        }

        return blocks
          .map((block) => {
            const title = this.escapeHtml(block?.title || "Заголовок блока");
            const text = this.escapeHtml(block?.text || "");
            const image = this.escapeHtml(block?.image || "");
            return `<article class="custom-block-card">${image ? `<img src="${image}" alt="${title}" />` : ""}<div class="custom-block-copy"><h3>${title}</h3><p>${text}</p></div></article>`;
          })
          .join("");
      },

      escapeHtml(value) {
        return String(value ?? "").replace(/[&<>'"]/g, (char) => {
          const map = { "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" };
          return map[char] || char;
        });
      },

      async uploadStandalone(event) {
        this.clearMessages();
        try {
          const uploadedPath = await this.uploadFile(event);
          if (uploadedPath) {
            this.lastUploadedPath = uploadedPath;
            this.message = `Файл загружен: ${uploadedPath}`;
          }
        } catch (error) {
          this.error = error.message;
        }
      },

      async uploadTo(target, key, event) {
        this.clearMessages();
        try {
          const uploadedPath = await this.uploadFile(event);
          if (!uploadedPath) return;
          target[key] = uploadedPath;
          this.lastUploadedPath = uploadedPath;
          this.message = `Файл загружен: ${uploadedPath}`;
        } catch (error) {
          this.error = error.message;
        }
      },

      async uploadGallery(index, event) {
        this.clearMessages();
        try {
          const uploadedPath = await this.uploadFile(event);
          if (!uploadedPath) return;
          this.data.about.gallery[index] = uploadedPath;
          this.lastUploadedPath = uploadedPath;
          this.message = `Файл загружен: ${uploadedPath}`;
        } catch (error) {
          this.error = error.message;
        }
      },

      async uploadFile(event) {
        const input = event.target;
        const file = input.files && input.files[0];
        if (!file) return "";

        const formData = new FormData();
        formData.append("file", file);

        const response = await fetch("/api/admin/upload", {
          method: "POST",
          credentials: "include",
          body: formData,
        });

        const payload = await response.json();
        input.value = "";

        if (!response.ok) {
          throw new Error(payload?.error || "Ошибка загрузки файла");
        }

        return payload.path;
      },

      async copyLastUpload() {
        if (!this.lastUploadedPath) {
          this.error = "Сначала загрузите изображение";
          return;
        }

        try {
          await navigator.clipboard.writeText(this.lastUploadedPath);
          this.message = "Путь скопирован в буфер обмена";
        } catch (_error) {
          this.error = "Не удалось скопировать автоматически";
        }
      },

      async changePassword() {
        this.clearMessages();

        if (!this.passwordForm.currentPassword || !this.passwordForm.newPassword) {
          this.error = "Заполните оба поля для смены пароля";
          return;
        }

        this.actionLoading = true;
        try {
          await this.apiFetch("/api/admin/password", {
            method: "POST",
            body: {
              currentPassword: this.passwordForm.currentPassword,
              newPassword: this.passwordForm.newPassword,
            },
          });

          this.passwordForm.currentPassword = "";
          this.passwordForm.newPassword = "";
          this.message = "Пароль обновлен";
        } catch (error) {
          this.error = error.message;
        } finally {
          this.actionLoading = false;
        }
      },

      sanitizeBeforeSave(source) {
        const payload = this.mergeDeep(this.defaultTemplate, source);

        payload.products = (payload.products || []).map((item, index) => ({
          id: Number(item.id) || Date.now() + index,
          name: String(item.name || "").trim(),
          price: Number(item.price || 0),
          category: String(item.category || "").trim(),
          img: String(item.img || "").trim(),
          description: String(item.description || "").trim(),
        }));

        payload.projects = (payload.projects || []).map((item, index) => ({
          id: Number(item.id) || Date.now() + index,
          title: String(item.title || "").trim(),
          category: String(item.category || "").trim(),
          image: String(item.image || "").trim(),
          description: String(item.description || "").trim(),
        }));

        payload.home.stats = (payload.home.stats || []).map((item) => ({
          value: Number(item.value || 0),
          label: String(item.label || "").trim(),
        }));

        payload.home.services.items = (payload.home.services.items || []).map((item) => ({
          title: String(item.title || "").trim(),
          text: String(item.text || "").trim(),
        }));

        payload.about.gallery = (payload.about.gallery || []).map((item) => String(item || "").trim()).filter(Boolean);

        payload.customPages = (payload.customPages || []).map((page, index) => {
          const slug = this.slugify(page.slug || page.navTitle || page.title || `page-${index + 1}`);
          return {
            id: Number(page.id) || Date.now() + index,
            slug,
            navTitle: String(page.navTitle || page.title || slug),
            eyebrow: String(page.eyebrow || ""),
            title: String(page.title || page.navTitle || slug),
            description: String(page.description || ""),
            heroImage: String(page.heroImage || "").trim(),
            order: Number(page.order || index + 1),
            published: page.published !== false,
            blocks: (page.blocks || []).map((block) => ({
              title: String(block.title || "").trim(),
              text: String(block.text || "").trim(),
              image: String(block.image || "").trim(),
            })),
          };
        });

        return payload;
      },

      normalizeRuntimeData() {
        this.data = this.mergeDeep(this.defaultTemplate, this.data);

        if (!Array.isArray(this.data.projects)) this.data.projects = [];
        if (!Array.isArray(this.data.products)) this.data.products = [];
        if (!Array.isArray(this.data.about.gallery)) this.data.about.gallery = [];
        if (!Array.isArray(this.data.home.stats)) this.data.home.stats = [];
        if (!Array.isArray(this.data.home.services.items)) this.data.home.services.items = [];
        if (!Array.isArray(this.data.customPages)) this.data.customPages = [];

        this.data.customPages.forEach((page) => {
          if (!Array.isArray(page.blocks)) page.blocks = [];
          if (typeof page.published !== "boolean") page.published = true;
        });

        this.ensureSelectedCustomPage();
      },

      slugify(value) {
        return String(value || "")
          .toLowerCase()
          .trim()
          .replace(/[^a-z0-9а-яё-\s]/gi, "")
          .replace(/\s+/g, "-")
          .replace(/-+/g, "-")
          .replace(/^-|-$/g, "")
          .slice(0, 80);
      },

      mergeDeep(defaultValue, incoming) {
        if (Array.isArray(defaultValue)) {
          return Array.isArray(incoming) ? clone(incoming) : clone(defaultValue);
        }

        if (this.isObject(defaultValue)) {
          const source = this.isObject(incoming) ? incoming : {};
          const result = {};

          Object.keys(defaultValue).forEach((key) => {
            result[key] = this.mergeDeep(defaultValue[key], source[key]);
          });

          Object.keys(source).forEach((key) => {
            if (!(key in result)) {
              result[key] = clone(source[key]);
            }
          });

          return result;
        }

        return incoming === undefined || incoming === null ? defaultValue : incoming;
      },

      isObject(value) {
        return Boolean(value) && typeof value === "object" && !Array.isArray(value);
      },
    },
  }).mount("#admin-app");

  function clone(value) {
    if (value === undefined) return undefined;
    return JSON.parse(JSON.stringify(value));
  }
})();
