/* Voz Local — script.js (Vanilla JS, sem dependências) */
(function () {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const NEWS_KEY = 'vozlocal:noticias';
  const SEED_KEY = 'vozlocal:v1.3:seeded';
  const THEME_KEY = 'vozlocal:tema';
  const CATEGORIES = ['Cidade', 'Cultura', 'Esporte', 'Educação'];

  const FALLBACK_NEWS = [
    {
      id: 'noticia-aguas-do-piaui',
      title: 'Novo comunicado da Águas do Piauí',
      category: 'Cidade',
      summary: 'Manutenção no sistema de abastecimento de água de Piripiri interrompe fornecimento em bairros de Piripiri.',
      body: 'A concessionária Águas do Piauí realiza, nesta quarta-feira (23), uma manutenção no sistema de abastecimento de água de Piripiri. Em razão do serviço, o fornecimento pode ser temporariamente interrompido em bairros da cidade.\n\nSegundo a empresa, a suspensão pode afetar moradores do Centro, Fontes dos Matos, Garibaldi, Germano, Prado, Paciência, Morro da Saudade, Vila Alegre e Santa Maria.\n\nOs trabalhos tiveram início às 10h40, com previsão de conclusão às 19h. A normalização do abastecimento ocorrerá de forma gradativa, com previsão de retorno até as 21h.',
      image: 'img/aguas-do-piaui.jpg',
      link: '',
      source: 'Piripiri Repórter',
      date: '2026-09-23T16:36:00'
    },
    {
      id: 'noticia-bicicleta-gts',
      title: 'Bicicleta é encontrada e polícia procura o dono',
      category: 'Cidade',
      summary: 'Bicicleta estava na rodovia que dá acesso ao Caldeirão, perto do engancho.',
      body: 'Uma bicicleta da marca GTS, nas cores preta e verde, foi encontrada na estrada do Caldeirão, nas proximidades do balão do Engancho, próximo à rotatória, em Piripiri.\n\nO veículo foi encaminhado à Delegacia de Polícia Civil, onde permanece à disposição do proprietário. A Polícia Civil está tentando identificar o dono para realizar a devolução.\n\nQuem reconhecer a bicicleta ou souber informar quem é o proprietário pode procurar a Delegacia de Polícia Civil de Piripiri.',
      image: 'img/bicicleta-gts.jpg',
      link: '',
      source: 'Piripiri Repórter',
      date: '2026-12-04T13:40:00'
    },
    {
      id: 'noticia-chico-fogoio',
      title: 'Morre em Piripiri Chico Fogoió, aos 91 anos',
      category: 'Cidade',
      summary: 'Comerciante, vaqueiro e criador, ele tinha raízes em Cocal da Estação e chegou a Piripiri, onde construiu sua história.',
      body: 'Morreu nesta terça-feira (8), aos 91 anos, Francisco das Chagas Silva, conhecido popularmente como Chico Fogoió. Comerciante, vaqueiro e criador, ele tinha raízes em Cocal da Estação e chegou a Piripiri, onde construiu sua história e deixou sua contribuição para o comércio local e o Mercado Municipal, tendo atuado como chefe do espaço durante a gestão do ex-prefeito Odival Andrade.\n\nNascido em 4 de outubro de 1935, Chico Fogoió faleceu neste dia 8 de dezembro de 2026. O velório acontece na Capela Mortuária Campo das Palmas, em Piripiri.\n\nO sepultamento está marcado para esta quarta-feira (9), às 8h, no Cemitério Jardim da Saudade. A família agradece as manifestações de carinho e solidariedade neste momento de despedida.',
      image: 'img/chico-fogoio.jpg',
      link: '',
      source: 'Piripiri Repórter',
      date: '2026-12-08T20:13:00'
    },
    {
      id: 'noticia-senac-jovem-aprendiz',
      title: 'Senac de Piripiri reúne empresários e explica sobre o Programa Jovem Aprendiz',
      category: 'Educação',
      summary: 'Será dia 14, segunda-feira! Encontro com empresários aborda legislação, obrigações, critérios de contratação e vantagens do programa.',
      body: 'O Senac Piripiri realizará, na próxima segunda-feira, 14 de dezembro, às 14h30, um Encontro com Empresários voltado à apresentação e ao esclarecimento de informações sobre o Programa Jovem Aprendiz.\n\nA iniciativa tem como objetivo aproximar a instituição do setor empresarial, promovendo um momento de diálogo sobre a legislação, as obrigações das empresas, os critérios de contratação e as vantagens da participação no programa.\n\nO encontro contará com a participação de Gerardo Andrade, professor, especialista em Direito Trabalhista e servidor público do Tribunal Regional do Trabalho da 22ª Região – Vara do Trabalho de Piripiri, e Ienes Oliveira, gestora pedagógica do Programa Jovem Aprendiz do Senac Piripiri.',
      image: 'img/senac-jovem-aprendiz.jpg',
      link: '',
      source: 'Piripiri Repórter',
      date: '2026-12-10T08:58:00'
    },
    {
      id: 'noticia-francisco-limma',
      title: 'Livro sobre a trajetória do deputado Francisco Limma vai ser lançado',
      category: 'Cultura',
      summary: 'Nesta segunda-feira (14), reunindo relatos sobre a história pessoal, a militância social e a atuação pública do deputado estadual.',
      body: 'A trajetória de vida e a caminhada política do deputado estadual Francisco Limma (PT), vice-presidente da Assembleia Legislativa do Piauí (Alepi), são o tema do livro "Vozes Políticas – Francisco Limma", que será lançado na próxima segunda-feira (14), às 18h, no Salão Nobre Francisca Trindade.\n\nEscrito pelo jornalista e escritor Wellington Soares, o livro inaugura a coleção Vozes Políticas, da Lamparina Editora, que propõe dar espaço a personalidades da vida pública para falar sobre suas histórias, experiências e visões a respeito dos principais temas da atualidade.\n\nA obra percorre diferentes momentos da vida de Francisco Limma, desde a infância em São João do Arraial e a formação em Agronomia até o envolvimento com os movimentos sociais e a entrada na vida pública. Também aborda sua experiência como prefeito do município, a atuação na Alepi e a relação construída ao longo dos anos com organizações populares e comunidades.',
      image: 'img/francisco-limma.jpg',
      link: '',
      source: 'Piripiri Repórter',
      date: '2026-12-11T10:56:00'
    }
  ];

  function getInitialNews() {
    const tag = $('#initialNews');
    if (tag) {
      try {
        const parsed = JSON.parse(tag.textContent);
        if (Array.isArray(parsed) && parsed.length) return parsed;
      } catch (e) { /* usa fallback */ }
    }
    return FALLBACK_NEWS;
  }

  /* ---------- Armazenamento (localStorage com fallback seguro) ---------- */
  const store = {
    get() {
      try { return JSON.parse(localStorage.getItem(NEWS_KEY)) || []; } catch (e) { return []; }
    },
    set(list) {
      try { localStorage.setItem(NEWS_KEY, JSON.stringify(list)); } catch (e) { /* ignora */ }
    },
    seed() {
      try {
        if (!localStorage.getItem(SEED_KEY)) {
          const existing = this.get();
          const ids = new Set(existing.map((n) => n.id));
          const missing = getInitialNews().filter((n) => !ids.has(n.id));
          if (missing.length) this.set(missing.concat(existing));
          localStorage.setItem(SEED_KEY, '1');
        }
      } catch (e) { /* ignora */ }
    }
  };
  store.seed();

  /* ---------- Utilidades ---------- */
  const isUrl = (v) => {
    try { const u = new URL(v); return u.protocol === 'http:' || u.protocol === 'https:'; } catch (e) { return false; }
  };
  const fmtDate = (iso) => new Date(iso).toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' });
  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };

  /* ---------- 5. Feedback visual (toast) ---------- */
  function toast(message, type) {
    const box = $('#toasts');
    if (!box) return;
    const isError = type === 'error';
    const t = el('div', 'ui icon message ' + (isError ? 'negative' : 'positive'));
    t.setAttribute('role', isError ? 'alert' : 'status');
    t.appendChild(el('i', (isError ? 'exclamation triangle' : 'check circle') + ' icon'));
    t.appendChild(el('div', 'content', message));
    box.appendChild(t);
    setTimeout(() => t.remove(), 4500);
  }

  /* ---------- Validação genérica ---------- */
  // rules: [elemento, funçãoDeTeste(valorLimpo), mensagemDeErro]
  function validate(rules) {
    let first = null;
    rules.forEach(([input, ok, msg]) => {
      const bad = !ok(input.value.trim());
      const field = input.closest('.field');
      if (field) field.classList.toggle('error', bad);
      input.setAttribute('aria-invalid', String(bad));
      if (bad && !first) first = { input, msg };
    });
    if (first) { toast(first.msg, 'error'); first.input.focus(); return false; }
    return true;
  }
  document.addEventListener('input', (e) => {
    const field = e.target.closest && e.target.closest('.field.error');
    if (field) field.classList.remove('error');
  });
  const required = (v) => v.length > 0;
  const minLen = (n) => (v) => v.length >= n;
  const optionalUrl = (v) => !v || isUrl(v);
  const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

  /* ---------- 6. Tema claro/escuro (nas 3 páginas) ---------- */
  const themeBtn = $('#themeToggle');
  function applyTheme(dark) {
    document.documentElement.classList.toggle('dark', dark);
    document.documentElement.classList.toggle('light', !dark);
    document.body.classList.toggle('dark', dark);
    document.body.classList.toggle('light', !dark);
    const meta = $('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', dark ? '#111923' : '#174a78');
    if (themeBtn) {
      themeBtn.setAttribute('aria-pressed', String(dark));
      const label = dark ? 'Mudar para modo claro' : 'Mudar para modo escuro';
      themeBtn.setAttribute('aria-label', label);
      themeBtn.setAttribute('title', label);
      const icon = $('i', themeBtn);
      if (icon) icon.className = (dark ? 'sun' : 'moon') + ' icon';
    }
  }
  let savedTheme = null;
  try { savedTheme = localStorage.getItem(THEME_KEY); } catch (e) { /* ignora */ }
  applyTheme(savedTheme === 'dark');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const dark = !document.body.classList.contains('dark');
      applyTheme(dark);
      try { localStorage.setItem(THEME_KEY, dark ? 'dark' : 'light'); } catch (e) { /* ignora */ }
    });
  }

  /* ---------- 1. Menu responsivo (classList.toggle) ---------- */
  const menuBtn = $('#menuToggle');
  const nav = $('#mainNav');
  function closeMenu() {
    if (!nav) return;
    nav.classList.remove('open');
    if (menuBtn) { menuBtn.setAttribute('aria-expanded', 'false'); menuBtn.setAttribute('aria-label', 'Abrir menu'); }
  }
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
      const icon = $('i', menuBtn);
      if (icon) icon.className = (open ? 'close' : 'bars') + ' icon';
    });
    nav.addEventListener('click', (e) => {
      if (e.target.closest('a')) {
        closeMenu();
        const icon = $('i', menuBtn);
        if (icon) icon.className = 'bars icon';
      }
    });
  }

  /* ---------- Sidebar off-canvas (celular/tablet) ---------- */
  const sidebar = $('#sidebar');
  const sideBtn = $('#sidebarToggle');
  const overlay = $('#overlay');
  function setSidebar(open) {
    if (!sidebar) return;
    sidebar.classList.toggle('open', open);
    if (overlay) overlay.classList.toggle('show', open);
    document.body.classList.toggle('no-scroll', open);
    if (sideBtn) sideBtn.setAttribute('aria-expanded', String(open));
    if (open) { const close = $('#sidebarClose'); if (close) close.focus(); } else if (sideBtn && document.activeElement !== document.body) { /* mantém foco */ }
  }
  if (sidebar && sideBtn) {
    sideBtn.addEventListener('click', () => setSidebar(!sidebar.classList.contains('open')));
    const closeBtn = $('#sidebarClose');
    if (closeBtn) closeBtn.addEventListener('click', () => { setSidebar(false); sideBtn.focus(); });
    if (overlay) overlay.addEventListener('click', () => setSidebar(false));
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { setSidebar(false); closeMenu(); }
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth >= 1024) { setSidebar(false); closeMenu(); }
  });

  /* ---------- Imagem/placeholder reutilizáveis ---------- */
  function placeholder(cls, iconName) {
    const ph = el('div', cls + ' ph');
    ph.appendChild(el('i', (iconName || 'newspaper outline') + ' big icon'));
    return ph;
  }
  function buildImage(news, cls) {
    if (!news.image) return placeholder(cls);
    const img = el('img', cls);
    img.src = news.image;
    img.alt = news.title;
    img.loading = 'lazy';
    img.addEventListener('error', () => img.replaceWith(placeholder(cls)));
    return img;
  }

  /* ---------- Card de notícia (createElement + appendChild) ---------- */
  function createCard(n) {
    const href = 'article.html?id=' + encodeURIComponent(n.id);
    const card = el('article', 'ui card news-card');
    card.dataset.id = n.id;
    card.dataset.category = n.category;

    const media = el('a', 'card-media');
    media.href = href;
    media.setAttribute('aria-label', 'Abrir notícia: ' + n.title);
    media.appendChild(buildImage(n, 'card-img'));

    const body = el('div', 'content');
    const meta = el('div', 'card-meta');
    meta.appendChild(el('span', 'ui tiny label cat-label', n.category));
    const time = el('time', '', fmtDate(n.date));
    time.dateTime = n.date;
    meta.appendChild(time);
    if (n.source) meta.appendChild(el('span', 'card-source', n.source));
    const h = el('h3', 'header headline');
    const link = el('a', '', n.title);
    link.href = href;
    h.appendChild(link);
    body.appendChild(meta);
    body.appendChild(h);
    body.appendChild(el('p', 'description', n.summary));

    const extra = el('div', 'extra content');
    const read = el('a', 'ui mini basic button', 'Ler notícia');
    read.href = href;
    extra.appendChild(read);
    if (n.link) {
      const src = el('a', 'ui mini basic button', 'Fonte original');
      src.href = n.link;
      src.target = '_blank';
      src.rel = 'noopener noreferrer';
      extra.appendChild(src);
    }

    card.appendChild(media);
    card.appendChild(body);
    card.appendChild(extra);
    return card;
  }

  /* ---------- Página inicial ---------- */
  const grid = $('#noticias');
  if (grid) {
    const emptyState = $('#emptyState');
    const removeBtn = $('#removeLastNews');
    let currentFilter = 'Todas';

    /* 3. Filtro de editorias */
    const updateEmpty = () => {
      const cards = $$('.news-card', grid);
      const visible = cards.filter((c) => !c.hidden).length;
      if (emptyState) {
        emptyState.hidden = visible > 0;
        const msg = $('.content', emptyState);
        if (msg) msg.textContent = cards.length === 0
          ? 'Nenhuma notícia publicada ainda. Use o painel lateral para publicar a primeira.'
          : 'Nenhuma notícia nesta editoria ainda.';
      }
      if (removeBtn) removeBtn.disabled = store.get().length === 0;
    };
    function applyFilter(cat) {
      currentFilter = cat;
      $$('.news-card', grid).forEach((c) => { c.hidden = !(cat === 'Todas' || c.dataset.category === cat); });
      $$('[data-filter]').forEach((b) => {
        const on = b.dataset.filter === cat;
        b.classList.toggle('active', on);
        if (b.tagName === 'BUTTON') b.setAttribute('aria-pressed', String(on));
      });
      const home = $('[data-home]');
      if (home) home.classList.toggle('active', cat === 'Todas');
      updateEmpty();
    }
    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('[data-filter]');
      if (!trigger) return;
      e.preventDefault();
      applyFilter(trigger.dataset.filter);
      const target = $('#titNoticias');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    /* 2. Carrossel automático com indicadores (setInterval) */
    const heroImg = $('#heroImg');
    const heroPh = $('#heroPh');
    const heroCat = $('#heroCat');
    const heroTitle = $('#heroTitle');
    const heroSummary = $('#heroSummary');
    const heroLink = $('#heroLink');
    const heroDots = $('#heroDots');
    const heroBox = $('#hero');
    const heroProgressBar = $('#heroProgressBar');
    const INTERVAL_MS = 5000;
    let slides = [];
    let idx = 0;
    let timer = null;

    function resetProgress() {
      if (!heroProgressBar) return;
      heroProgressBar.classList.remove('running');
      void heroProgressBar.offsetWidth;
      if (slides.length > 1) heroProgressBar.classList.add('running');
    }
    function showSlide(i) {
      if (!slides.length) return;
      idx = i;
      const n = slides[i];
      if (n.image) {
        heroImg.onerror = () => { heroImg.hidden = true; heroPh.hidden = false; };
        heroImg.setAttribute('src', n.image);
        heroImg.alt = n.title;
        heroImg.hidden = false;
        heroPh.hidden = true;
      } else {
        heroImg.hidden = true;
        heroPh.hidden = false;
      }
      heroCat.textContent = n.category;
      heroTitle.textContent = n.title;
      heroSummary.textContent = n.summary;
      heroLink.href = 'article.html?id=' + encodeURIComponent(n.id);
      heroLink.hidden = false;
      $$('.dot', heroDots).forEach((d, k) => d.setAttribute('aria-current', String(k === i)));
      resetProgress();
    }
    function stopTimer() {
      clearInterval(timer);
      timer = null;
      if (heroBox) heroBox.classList.add('paused');
    }
    function startTimer() {
      clearInterval(timer);
      timer = null;
      if (heroBox) heroBox.classList.remove('paused');
      if (slides.length > 1) {
        resetProgress();
        timer = setInterval(() => showSlide((idx + 1) % slides.length), INTERVAL_MS);
      }
    }
    function buildHero() {
      const sourceList = store.get().length ? store.get() : getInitialNews();
      slides = sourceList.slice(-5).reverse();
      heroDots.textContent = '';
      if (!slides.length) {
        stopTimer();
        if (heroProgressBar) heroProgressBar.classList.remove('running');
        heroImg.hidden = true;
        heroPh.hidden = false;
        heroCat.textContent = 'Destaques';
        heroTitle.textContent = 'Destaques do dia';
        heroSummary.textContent = 'Os destaques do portal aparecem aqui. Publique notícias pelo painel lateral.';
        heroLink.hidden = true;
        return;
      }
      slides.forEach((n, k) => {
        const dot = el('button', 'dot');
        dot.type = 'button';
        dot.setAttribute('aria-label', 'Ir para o destaque ' + (k + 1));
        dot.addEventListener('click', () => { showSlide(k); startTimer(); });
        heroDots.appendChild(dot);
      });
      showSlide(0);
      startTimer();
    }
    heroBox.addEventListener('mouseenter', stopTimer);
    heroBox.addEventListener('mouseleave', startTimer);
    heroBox.addEventListener('focusin', stopTimer);
    heroBox.addEventListener('focusout', startTimer);
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stopTimer();
      else startTimer();
    });

    /* 4. Publicação dinâmica de notícias */
    const refresh = () => { buildHero(); updateEmpty(); };
    const initialList = store.get().length ? store.get() : getInitialNews();
    grid.textContent = '';
    initialList.slice().reverse().forEach((n) => grid.appendChild(createCard(n)));

    const form = $('#newsForm');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const title = $('#nTitle'), category = $('#nCategory'), summary = $('#nSummary'), body = $('#nBody'), image = $('#nImage'), link = $('#nLink');
      const ok = validate([
        [title, minLen(5), 'Informe um título com pelo menos 5 caracteres.'],
        [category, (v) => CATEGORIES.includes(v), 'Selecione uma categoria.'],
        [summary, minLen(20), 'O resumo precisa ter pelo menos 20 caracteres.'],
        [body, minLen(50), 'O texto completo precisa ter pelo menos 50 caracteres.'],
        [image, optionalUrl, 'A URL da imagem deve começar com http:// ou https://.'],
        [link, optionalUrl, 'O link da notícia deve começar com http:// ou https://.']
      ]);
      if (!ok) return;
      const news = {
        id: Date.now().toString(36),
        title: title.value.trim(),
        category: category.value,
        summary: summary.value.trim(),
        body: body.value.trim(),
        image: image.value.trim(),
        link: link.value.trim(),
        source: $('#nSource').value.trim(),
        date: new Date().toISOString()
      };
      const list = store.get();
      list.push(news);
      store.set(list);
      grid.prepend(createCard(news));
      form.reset();
      refresh();
      applyFilter('Todas');
      toast('Notícia publicada com sucesso!');
      setSidebar(false);
    });


    /* Importação por URL (Open Graph) — o administrador revisa e publica manualmente */
    const fetchBtn = $('#fetchNews');
    const statusBox = $('#fetchStatus');
    const linkInput = $('#nLink');
    const imageInput = $('#nImage');
    const preview = $('#imgPreview');
    const previewImg = $('#imgPreviewImg');
    const previewNote = $('#imgPreviewNote');

    function setStatus(type, text) {
      statusBox.textContent = '';
      statusBox.className = 'ui icon message';
      if (!type) { statusBox.hidden = true; return; }
      const icons = { loading: 'notched circle loading', success: 'check circle', warning: 'exclamation circle', error: 'exclamation triangle' };
      statusBox.classList.add({ loading: 'info', success: 'positive', warning: 'warning', error: 'negative' }[type]);
      statusBox.appendChild(el('i', icons[type] + ' icon'));
      statusBox.appendChild(el('div', 'content', text));
      statusBox.hidden = false;
    }
    function updatePreview() {
      const url = imageInput.value.trim();
      if (!url || !isUrl(url)) { preview.hidden = true; previewImg.removeAttribute('src'); return; }
      previewNote.textContent = 'Carregando prévia…';
      previewImg.hidden = false;
      previewImg.src = url;
      preview.hidden = false;
    }
    previewImg.addEventListener('load', () => { previewNote.textContent = 'Prévia da imagem encontrada.'; });
    previewImg.addEventListener('error', () => {
      previewImg.hidden = true;
      previewNote.textContent = 'Não foi possível carregar a prévia (o site pode bloquear a imagem). Confira a URL.';
    });
    imageInput.addEventListener('input', updatePreview);

    // Tenta primeiro o backend próprio. Se ele falhar (inclusive com 403/422),
    // tenta o serviço alternativo Microlink antes de desistir da importação.
    async function fetchMeta(url) {
      const errors = [];

      try {
        const r = await fetch('/api/preview?url=' + encodeURIComponent(url), {
          signal: AbortSignal.timeout(20000),
          headers: { 'Accept': 'application/json' }
        });
        const type = (r.headers.get('content-type') || '').toLowerCase();
        if (!type.includes('application/json')) {
          throw new Error('O servidor do portal não retornou dados JSON.');
        }
        const d = await r.json();
        if (!r.ok) throw new Error(d.error || 'O servidor não conseguiu ler a página.');
        if (!d.title && !d.description && !d.image) {
          throw new Error('A página não forneceu metadados suficientes.');
        }
        return d;
      } catch (e) {
        errors.push('Servidor do portal: ' + (e.message || 'falha na consulta'));
      }

      try {
        const r = await fetch('https://api.microlink.io/?url=' + encodeURIComponent(url), {
          signal: AbortSignal.timeout(25000),
          headers: { 'Accept': 'application/json' }
        });
        const d = await r.json();
        if (!r.ok || d.status !== 'success') {
          throw new Error((d && (d.message || d.status)) || 'serviço alternativo indisponível');
        }
        const x = d.data || {};
        const result = {
          title: x.title || null,
          description: x.description || null,
          image: x.image && x.image.url || null,
          siteName: x.publisher || x.url && new URL(x.url).hostname.replace(/^www\./, '') || null,
          url: x.url || url
        };
        if (!result.title && !result.description && !result.image) {
          throw new Error('O serviço alternativo não encontrou metadados nesta página.');
        }
        return result;
      } catch (e) {
        errors.push('Serviço alternativo: ' + (e.message || 'falha na consulta'));
      }

      throw new Error('Não foi possível importar esta notícia automaticamente. ' + errors.join(' | ') + ' Confira o link ou preencha os campos manualmente.');
    }

    async function importFromUrl() {
      const url = linkInput.value.trim();
      if (!isUrl(url)) {
        linkInput.closest('.field').classList.add('error');
        setStatus('error', 'Cole um link válido, começando com http:// ou https://.');
        linkInput.focus();
        return;
      }
      fetchBtn.disabled = true;
      fetchBtn.classList.add('loading');
      setStatus('loading', 'Buscando dados da notícia…');
      try {
        const d = await fetchMeta(url);
        $('#nTitle').value = d.title || '';
        $('#nSummary').value = d.description || '';
        imageInput.value = d.image || '';
        $('#nSource').value = d.siteName || '';
        linkInput.value = d.url || url;
        $$('#newsForm .field.error').forEach((f) => f.classList.remove('error'));
        updatePreview();
        const missing = [['título', d.title], ['resumo', d.description], ['imagem', d.image]].filter((x) => !x[1]).map((x) => x[0]);
        if (missing.length) setStatus('warning', 'Dados importados, mas não encontramos: ' + missing.join(', ') + '. Preencha manualmente. Escolha a categoria e revise antes de publicar.');
        else setStatus('success', 'Dados importados! Escolha a categoria, revise e clique em Publicar notícia.');
      } catch (e) {
        const timeout = e && (e.name === 'TimeoutError' || e.name === 'AbortError');
        const msg = timeout ? 'A busca demorou demais. Tente novamente ou preencha manualmente.' : (e.message && e.message !== 'Failed to fetch' ? e.message : 'Não foi possível processar o link. Preencha manualmente.');
        setStatus('error', msg);
        toast(msg, 'error');
      } finally {
        fetchBtn.disabled = false;
        fetchBtn.classList.remove('loading');
      }
    }
    fetchBtn.addEventListener('click', importFromUrl);
    // Enter no campo de link busca os dados e NÃO publica a notícia
    linkInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); importFromUrl(); } });
    form.addEventListener('reset', () => setTimeout(() => { setStatus(null); updatePreview(); }, 0));

    removeBtn.addEventListener('click', () => {
      const list = store.get();
      const last = list.pop();
      if (!last) { toast('Não há notícia para remover.', 'error'); return; }
      store.set(list);
      const card = grid.querySelector('[data-id="' + last.id + '"]');
      if (card) grid.removeChild(card);
      refresh();
      toast('Última notícia removida.');
    });

    buildHero();
    const q = new URLSearchParams(window.location.search).get('cat');
    applyFilter(CATEGORIES.includes(q) ? q : 'Todas');
  }

  /* ---------- article.html ---------- */
  const articleRoot = $('#articleRoot');
  if (articleRoot) {
    const id = new URLSearchParams(window.location.search).get('id');
    const savedList = store.get();
    const all = savedList.length ? savedList : getInitialNews();
    const news = all.find((n) => n.id === id) || getInitialNews().find((n) => n.id === id);
    if (news) {
      document.title = news.title + ' — Voz Local';
      $('#articleEmpty').hidden = true;
      articleRoot.hidden = false;
      $('#artCategory').textContent = news.category;
      $('#artTitle').textContent = news.title;
      if (news.summary) {
        const subtitle = $('#artSubtitle');
        subtitle.textContent = news.summary;
        subtitle.hidden = false;
      }
      const time = $('#artDate');
      time.textContent = fmtDate(news.date);
      time.dateTime = news.date;
      const img = $('#artImg');
      if (news.image) {
        img.addEventListener('error', () => { img.hidden = true; $('#artPh').hidden = false; });
        img.src = news.image;
        img.alt = news.title;
        img.hidden = false;
        $('#artPh').hidden = true;
      }
      if (news.source) {
        const origin = $('#artOrigin');
        origin.textContent = ' · Fonte: ' + news.source;
        origin.hidden = false;
      }
      const fullText = (news.body || news.summary || '').trim();
      fullText.split(/\n\s*\n/).filter((paragraph) => paragraph.trim()).forEach((paragraph) => {
        $('#artBody').appendChild(el('p', '', paragraph.trim()));
      });
      if (news.link) {
        const src = $('#artSource');
        src.href = news.link;
        src.hidden = false;
      }
    }
    const related = all.filter((n) => n.id !== id).slice(-5).reverse();
    const relList = $('#relatedList');
    $('#relatedEmpty').hidden = related.length > 0;
    related.forEach((n) => {
      const a = el('a');
      a.href = 'article.html?id=' + encodeURIComponent(n.id);
      a.appendChild(el('span', '', n.title));
      a.appendChild(el('small', '', n.category + ' · ' + fmtDate(n.date)));
      relList.appendChild(a);
    });

    /* 4 e 5. Comentários dinâmicos */
    const cForm = $('#commentForm');
    const cList = $('#commentList');
    const cCount = $('#commentCount');
    const cEmpty = $('#noComments');
    const sync = () => {
      const total = cList.children.length;
      cCount.textContent = String(total);
      cEmpty.hidden = total > 0;
    };
    cForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('#cName'), text = $('#cText');
      if (!validate([
        [name, minLen(2), 'Informe seu nome (mínimo 2 caracteres).'],
        [text, minLen(3), 'Escreva um comentário com pelo menos 3 caracteres.']
      ])) return;
      const item = el('div', 'comment');
      item.appendChild(el('span', 'c-avatar', name.value.trim().charAt(0).toUpperCase()));
      const content = el('div', 'content');
      const head = el('div');
      head.appendChild(el('span', 'author', name.value.trim()));
      head.appendChild(el('span', 'when', new Date().toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' })));
      content.appendChild(head);
      content.appendChild(el('div', 'text', text.value.trim()));
      item.appendChild(content);
      cList.appendChild(item);
      cForm.reset();
      sync();
      toast('Comentário publicado!');
    });
    $('#removeLastComment').addEventListener('click', () => {
      const last = cList.lastElementChild;
      if (!last) { toast('Não há comentário para remover.', 'error'); return; }
      cList.removeChild(last);
      sync();
      toast('Último comentário removido.');
    });
    sync();
  }

  /* ---------- about.html ---------- */
  const contactForm = $('#contactForm');
  if (contactForm) {
    let sending = false;
    const submitBtn = $('button[type="submit"]', contactForm);
    const defaultLabel = submitBtn ? submitBtn.textContent : 'Enviar mensagem';

    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (sending) return;

      const ctName = $('#ctName');
      const ctEmail = $('#ctEmail');
      const ctSubject = $('#ctSubject');
      const ctMessage = $('#ctMessage');

      if (!validate([
        [ctName, minLen(3), 'Informe seu nome completo.'],
        [ctEmail, emailOk, 'Informe um e-mail válido.'],
        [ctSubject, required, 'Selecione o assunto.'],
        [ctMessage, minLen(10), 'A mensagem precisa ter pelo menos 10 caracteres.']
      ])) return;

      sending = true;
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.classList.add('loading');
        submitBtn.textContent = 'Enviando...';
      }

      try {
        const resp = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify({
            name: ctName.value.trim(),
            email: ctEmail.value.trim(),
            subject: ctSubject.value,
            message: ctMessage.value.trim()
          })
        });
        const type = (resp.headers.get('content-type') || '').toLowerCase();
        const data = type.includes('application/json') ? await resp.json() : null;
        if (!resp.ok) {
          throw new Error((data && data.error) || 'Não foi possível enviar a mensagem. Tente novamente.');
        }
        contactForm.reset();
        toast((data && data.message) || 'Mensagem enviada com sucesso!');
      } catch (err) {
        toast((err && err.message && err.message !== 'Failed to fetch') ? err.message : 'Não foi possível conectar ao servidor para enviar a mensagem.', 'error');
      } finally {
        sending = false;
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.classList.remove('loading');
          submitBtn.textContent = defaultLabel;
        }
      }
    });
  }

  /* Accordion de FAQ (opção 4B) */
  $$('.ui.accordion .title').forEach((title) => {
    title.addEventListener('click', () => {
      const panel = title.nextElementSibling;
      const open = title.classList.toggle('active');
      if (panel) panel.classList.toggle('active', open);
      title.setAttribute('aria-expanded', String(open));
    });
  });
})();
