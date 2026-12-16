(() => {
  'use strict';
  const data = window.HOMEPAGE;
  const $ = selector => document.querySelector(selector);
  const icons = {
    life: '<circle cx="12" cy="12" r="9.6"/><path d="m5.2 18.8 13.6-13.6M5.2 5.2l13.6 13.6M2.5 11.5a9 9 0 0 0 9-9m1 19a9 9 0 0 1 9-9"/>',
    location: '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="2.7"/>',
    email: '<rect x="2" y="4.5" width="20" height="15" rx="2"/><path d="m3 6 9 7 9-7"/>',
    github: '<path stroke="none" fill="currentColor" d="M12 .9a11.4 11.4 0 0 0-3.61 22.2c.57.1.78-.25.78-.55v-2.13c-3.18.69-3.85-1.35-3.85-1.35-.51-1.32-1.26-1.67-1.26-1.67-1.04-.71.07-.7.07-.7 1.15.08 1.75 1.18 1.75 1.18 1.02 1.75 2.68 1.24 3.33.95.11-.74.41-1.25.73-1.54-2.54-.29-5.2-1.27-5.2-5.65 0-1.25.45-2.27 1.18-3.07-.12-.3-.51-1.46.11-3.03 0 0 .96-.31 3.14 1.17a11 11 0 0 1 5.72 0c2.18-1.48 3.14-1.17 3.14-1.17.62 1.57.23 2.73.11 3.03.73.8 1.18 1.82 1.18 3.07 0 4.39-2.67 5.36-5.21 5.64.41.36.78 1.05.78 2.12v3.15c0 .3.21.66.79.55A11.4 11.4 0 0 0 12 .9Z"/>',
    scholar: '<path d="m1 9 11-5 11 5-11 5zM5.5 11.2v5.6q6 4.5 13 0v-5.6M22 10v7"/>',
    linkedin: '<rect x="2.5" y="2.5" width="19" height="19" rx="3"/><path d="M7 11v6M7 7v.3M11 17v-6m0 3a3 3 0 0 1 6 0v3"/>',
    blog: '<path d="M4 4h7M4 4v16h16v-7M9 11 18 2l4 4-9 9-5 1z"/>',
    up: '<path d="m5 11 7-7 7 7M12 4v16"/>',
    network: '<g stroke-width="1.35"><circle cx="12" cy="12" r="3"/><circle cx="12" cy="3.2" r="1.8"/><circle cx="4" cy="8" r="1.8"/><circle cx="20" cy="8" r="1.8"/><circle cx="5.7" cy="19" r="1.8"/><circle cx="18.3" cy="19" r="1.8"/><path d="M12 5v4m-6.4-.2 3.8 2m9-2-3.8 2m-7.7 6.9 3-3.5m7.2 3.5-3-3.5M5.6 7l4.7-3m3.4 0 4.7 3M4.2 10l1.3 7m14.3-7-1.3 7m-11 2.5h9"/></g>',
    layers: '<g stroke-width="1.45"><path d="m2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5"/></g>',
    cube: '<g stroke-width="1.4"><path d="M12 1.7 21.3 7v10L12 22.3 2.7 17V7zM2.9 7.1 12 12.4l9.1-5.3M12 12.5v9.7M7.3 4.4l9.3 5.3v4.8"/></g>'
  };
  function icon(key) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg','svg');
    svg.setAttribute('viewBox','0 0 24 24');
    svg.setAttribute('aria-hidden','true');
    svg.innerHTML = icons[key];
    return svg;
  }
  const labels = {
    about:'About Me', home:'Homepage', news:'News', research:'Research Interests', researchNav:'Research',
    publications:'Selected Publications', publicationsNav:'Papers', experience:'Experience', projects:'Projects',
    teaching:'Teaching', collaborations:'Collaborations', life:'Life', top:'Back to top',
    paper:'Paper', code:'Code', project:'Project', cv:'Curriculum Vitae', blog:'Blog',
    site:'Personal homepage', profile:'Profile'
  };
  const pages = {home:'index.html', papers:'papers.html', experience:'experience.html', cv:'cv.html'};
  const pageTitles = {home:'Home', papers:'Papers', experience:'Experience', cv:'CV'};
  const mode = document.body?.dataset?.page || 'home';
  const single = mode === 'single';
  const requested = single ? new URLSearchParams(location.search).get('page') : mode;
  const legacy = { '#experience':'experience', '#papers':'papers', '#cv':'cv' };
  let currentPage = Object.hasOwn(pages,requested) ? requested : 'home';
  const homeKeys = ['about','news','research','publications','projects','teaching','collaborations','life'];
  let homeSections, content, selected, cvTarget, resumeSections, navLinks;
  function pageURL(page) {
    if (page === 'cv' && cvTarget) return cvTarget;
    return single ? '?page=' + page : pages[page];
  }
  function pageLink(page, text) {
    const a = el('a','',text);
    a.href = pageURL(page);
    a.dataset.page = page;
    return a;
  }
  function clean(value) {
    return typeof value === 'string' ? value.trim() : '';
  }
  function el(tag, cls, ...children) {
    const item = document.createElement(tag);
    if (cls) item.className = cls;
    item.append(...children.filter(child => child != null));
    return item;
  }
  function safeURL(value) {
    const raw = clean(value);
    if (!raw || raw === 'sample') return '';
    if (raw === '#top') return raw;
    if (Object.hasOwn(legacy,raw)) return pageURL(legacy[raw]);
    if (/^#[a-z]+$/i.test(raw)) {
      const id = raw.slice(1);
      if (id === 'publications' && currentPage === 'papers') return raw;
      if (homeSections.includes(id)) return currentPage === 'home' ? raw : pageURL('home') + raw;
      if (id === 'publications' && content.publications?.length) return pageURL('papers');
      return '';
    }
    if (/^(?:https?:\/\/|mailto:)[^\s]+$/i.test(raw) || /^(?:\.\/)?[a-z0-9_-][a-z0-9_.\/-]*\.(pdf|html?)$/i.test(raw)) return raw;
    return '';
  }
  function link(text, url, cls = '') {
    const target = safeURL(url);
    const a = el(target ? 'a' : 'span', cls, text);
    if (target) a.href = target;
    return a;
  }
  function rich(value) {
    const fragment = document.createDocumentFragment();
    const text = clean(value);
    const pattern = /\*\*([^*\n]+)\*\*|\[([^\]\n]+)\]\(([^\s)]+)\)/g;
    let pos = 0;
    for (const m of text.matchAll(pattern)) {
      fragment.append(text.slice(pos, m.index));
      fragment.append(m[1] ? el('strong','',m[1]) : link(m[2], m[3]));
      pos = m.index + m[0].length;
    }
    fragment.append(text.slice(pos));
    return fragment;
  }
  function paragraphs(parent, value) {
    clean(value).split(/\n\s*\n/).forEach(p => parent.append(el('p','',rich(p))));
  }
  function profile(name) {
    const holder = $('#profile');
    const photo = el('img','avatar');
    photo.src = document.body?.dataset?.avatar || 'assets/avatar.jpg';
    photo.alt = '';
    const bio = el('div','bio',el('h2','',name));
    for (const key of ['role','affiliation']) if (clean(data[key])) bio.append(el('div',key,clean(data[key])));
    const contacts = el('ul','contacts');
    const fields = {location:clean(data.location), email:clean(data.email), github:'GitHub', scholar:'Google Scholar', linkedin:'LinkedIn', blog:labels.blog};
    for (const [key,label] of Object.entries(fields)) {
      const raw = clean(data[key]);
      if (!raw) continue;
      let url = raw;
      if (key === 'location' || (key === 'email' && raw === 'name@example.com')) url = '';
      else if (key === 'email') url = 'mailto:' + raw;
      else if (key === 'github' && raw !== 'sample' && /^@?[\w-]+$/.test(raw)) url = 'https://github.com/' + raw.replace(/^@/,'');
      const line = link(el('span','',label),url,key);
      line.prepend(icon(key));
      contacts.append(el('li','',line));
    }
    holder.setAttribute('aria-label',labels.profile);
    holder.replaceChildren(photo,bio,contacts);
    if (currentPage !== 'home') return;
    const shortcuts = el('div','shortcuts');
    for (const id of homeSections) {
      if (id === 'about' || id === 'publications') continue;
      const a = link(labels[id+'Nav'] || labels[id], '#' + id);
      if (id === 'life') a.prepend(icon('life'));
      shortcuts.append(a);
    }
    if (shortcuts.childNodes.length) holder.append(shortcuts);
  }
  function date(value) {
    const s = clean(value);
    if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(s)) return s;
    const [year,month] = s.split('-');
    return 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ')[month-1] + ' ' + year;
  }
  function resources(entry) {
    const group = el('div','resources');
    for (const key of ['paper','code','project','url']) {
      if (clean(entry[key])) group.append(link(labels[key === 'url' ? 'project' : key],entry[key]));
    }
    return group.childNodes.length ? group : null;
  }
  function buildSection(id, entries) {
    const section = el('section','',el(id === 'about' ? 'h1' : 'h2','',labels[id]));
    section.id = id;
    if (!Array.isArray(entries)) {
      paragraphs(section,entries);
      return section;
    }
    section.append(entryList(id,entries));
    return section;
  }
  // Shared experience logos
  const logoFiles = {
    huawei:'assets/logos/huawei.png',
    jd:'assets/logos/jd.png',
    stepfun:'assets/logos/stepfun.png',
    beihang:'assets/logos/beihang.jpg',
    buct:'assets/logos/buct.png'
  };
  function uploadedLogo(value) {
    return typeof value === 'string' && /^data:image\/(?:png|jpeg|webp);base64,[a-zA-Z0-9+/]+={0,2}$/.test(value);
  }
  function logoKey(row) {
    const choice = row.logo || '';
    if (choice === 'none') return '';
    if (Object.hasOwn(logoFiles,choice)) return choice;
    if (uploadedLogo(choice)) return 'custom';
    const title = (row.title || '').toLowerCase().trim();
    if (/\bhua\s*wei\b|\u534e\u4e3a/.test(title)) return 'huawei';
    if (/\b(?:jd(?:\.com|tech|technology|logistics|cloud|retail|health)?|jing\s*dong)\b|\u4eac\u4e1c/.test(title)) return 'jd';
    if (/\bstep[\s-]*fun(?:ai)?\b|\u9636\u8dc3\u661f\u8fb0/.test(title)) return 'stepfun';
    if (/\b(?:beihang|buaa|beijing university of aeronautics and astronautics)\b|\u5317\u4eac\u822a\u7a7a\u822a\u5929\u5927\u5b66|\u5317\u822a/.test(title)) return 'beihang';
    if (/\b(?:buct|beijing university of chemical technology)\b|\u5317\u4eac\u5316\u5de5\u5927\u5b66|\u5317\u5316(?:\u5de5)?/.test(title)) return 'buct';
    if (!title && /\bhccl\b/i.test(row.text || '')) return 'huawei';
    return '';
  }
  function makeMark(item, embedded = {}) {
    const key = logoKey(item);
    if (!key) return null;
    const box = document.createElement('span');
    box.className = 'org-mark org-' + key;
    box.setAttribute('aria-hidden','true');
    const img = document.createElement('img');
    img.alt = '';
    const path = logoFiles[key];
    img.src = key === 'custom' ? item.logo : (embedded[path] || path);
    box.append(img);
    if (key === 'stepfun') box.append('StepFun');
    return box;
  }
  // End experience logos
  function entryList(id,entries) {
    const list = el('ul',id);
    if (id === 'experience' && entries.some(logoKey)) list.className += ' branded';
    entries.forEach((item,i) => {
      const title = clean(item.title);
      const row = el('li');
      if (id === 'news') {
        const when = el('time','',date(item.date));
        if (/^\d{4}-(0[1-9]|1[0-2])$/.test(clean(item.date))) when.dateTime = clean(item.date);
        row.append(when,el('div','',rich(item.text)));
      } else if (id === 'research') {
        row.append(icon(['network','layers','cube'][i%3]),el('div','',title ? el('h3','',title) : null,el('div','muted',rich(item.text))));
      } else if (id === 'experience') {
        const period = clean(item.period);
        const mark = makeMark(item,window.orgImages);
        const copy = el('div','entry-copy');
        const text = clean(item.text);
        const when = period ? el('span','period',period) : null;
        const institution = title ? link(title,item.url,'institution') : null;
        const university = /educat|academic background/i.test(clean(item.category)) ||
          ['beihang','buct'].includes(logoKey(item)) || /university|college/i.test(title);
        if (university) {
          const line = el('div','school-line');
          if (institution) line.append(el('h3','',institution));
          if (when) line.append(when);
          if (line.childNodes.length) copy.append(line);
          if (text) copy.append(el('div','detail',rich(text)));
        } else {
          const [role,...notes] = text.split(/\r?\n/);
          const line = el('div','role-line');
          if (when) line.append(when,el('span','date-comma',', '));
          if (role) line.append(rich(role));
          // Don't repeat the employer if it is already in the position line.
          if (institution && !role.toLowerCase().includes(title.toLowerCase())) {
            if (role) line.append(/[.!?]$/.test(role) ? ' ' : ', ');
            line.append(institution);
          }
          copy.append(line);
          if (notes.join('').trim()) copy.append(el('div','detail',rich(notes.join('\n'))));
        }
        if (mark) row.append(mark);
        row.append(copy);
      } else if (id === 'teaching') {
        row.append(el('span','term',clean(item.term)),el('div','',title ? el('h3','',link(title,item.url)) : null,el('div','muted',rich(item.text))));
      } else {
        if (title) row.append(el('h3','',link(title,item.paper || item.url)));
        if (clean(item.authors)) row.append(el('div','authors',rich(item.authors)));
        if (clean(item.text)) paragraphs(row,item.text);
        const meta = el('div','meta');
        if (clean(item.venue)) meta.append(el('em','',rich(item.venue)));
        const links = resources(item);
        if (links) meta.append(links);
        if (meta.childNodes.length) row.append(meta);
      }
      list.append(row);
    });
    return list;
  }
  // The CV combines jobs and internships. Leave education and custom sections in place.
  function newestWorkFirst(entries) {
    const isWork = row => /^(?:(?:professional|work) experience|internships?)$/i.test(clean(row.category));
    function startMonth(row) {
      const match = clean(row.period).match(/^(\d{4})(?:\s*[./-]\s*(0?[1-9]|1[0-2])(?!\d))?/);
      return match ? Number(match[1]) * 12 + Number(match[2] || 0) : -1;
    }
    const work = entries.filter(isWork).sort((a,b) => startMonth(b) - startMonth(a));
    let next = 0;
    return entries.map(row => isWork(row) ? work[next++] : row);
  }
  function experiencePage() {
    const section = el('section','experience-page',el('h1','',labels.experience));
    section.id = 'experience';
    if (content.experienceIntro) paragraphs(section,content.experienceIntro);
    if (content.experienceHighlights.length) {
      const items = el('ul','highlights');
      for (const item of content.experienceHighlights) {
        const row = el('li');
        if (clean(item.title)) row.append(el('h3','',rich(item.title)));
        if (clean(item.text)) paragraphs(row,item.text);
        items.append(row);
      }
      section.append(el('div','experience-group highlights-group',el('h2','','Experiences I Value Most'),items));
    }
    const groups = new Map();
    for (const row of content.experience || []) {
      const name = clean(row.category);
      if (!groups.has(name)) groups.set(name,[]);
      groups.get(name).push(row);
    }
    for (const [name, rows] of groups) {
      const block = el('div','experience-group');
      if (name) block.append(el('h2','',name));
      block.append(entryList('experience',rows));
      section.append(block);
    }
    return section;
  }
  function resumePage() {
    const intro = el('section','cv-intro');
    intro.id = 'cv';
    const head = el('div','cv-heading',el('h1','',labels.cv));
    if (!window.previewPhoto) {
      const print = el('button','print','Print / Save PDF');
      print.type = 'button';
      print.addEventListener('click', () => window.print());
      head.append(print);
    }
    intro.append(head);
    if (clean(data.cvSummary)) paragraphs(intro,data.cvSummary);
    return [intro,...resumeSections.map(key => buildSection(key,content[key]))];
  }
  function renderPage(name) {
    const main = $('#main');
    const title = pageTitles[currentPage];
    document.title = name + ' · ' + title;
    $('meta[name=description]').content = name + ' · ' + (currentPage === 'home' ? labels.site : title);
    if (currentPage === 'experience') {
      main.replaceChildren(experiencePage());
    } else if (currentPage === 'papers') {
      const papers = el('section','papers-page',el('h1','','Papers'));
      papers.id = 'publications';
      if (content.publications?.length) papers.append(entryList('publications',content.publications));
      else if (clean(data.publicationsNote)) paragraphs(papers,data.publicationsNote);
      main.replaceChildren(papers);
    } else if (currentPage === 'cv' && cvTarget) {
      main.replaceChildren(el('h1','',labels.cv),el('p','',link('Open CV',cvTarget)));
    } else if (currentPage === 'cv') {
      main.replaceChildren(...resumePage());
    } else {
      main.replaceChildren(...homeSections.map(id => buildSection(id, id === 'publications' ? selected : content[id])));
      if (!homeSections.length) main.append(el('h1','',labels.about),el('p','','Hi, I’m ' + name + '. Welcome to my homepage!'));
    }
    const home = currentPage === 'home';
    const back = home ? link(labels.top,'#top') : pageLink('home','Back to homepage');
    if (home) back.append(icon('up'));
    $('footer .wrap').replaceChildren(el('span','', '© ' + new Date().getFullYear() + ' ' + name),back);
  }
  function render() {
    const name = clean(data.name) || labels.site;
    content = {};
    for (const key of [...homeKeys,'experienceIntro','experienceHighlights','experience']) {
      const value = data[key];
      content[key] = Array.isArray(value) ? value.filter(row => clean(row.title) || clean(row.text)) : clean(value);
    }
    content.experience = newestWorkFirst(content.experience || []);
    const allPapers = content.publications || [];
    selected = allPapers.filter(p => p.selected !== false);
    if (!selected.length) selected = clean(data.publicationsNote);
    homeSections = homeKeys.filter(key => (key === 'publications' ? selected : content[key]).length);
    resumeSections = ['experience','research','publications','projects','teaching']
      .filter(id => Array.isArray(content[id]) && content[id].length);
    const raw = clean(data.cv);
    cvTarget = raw && !raw.startsWith('#') && !/^mailto:/i.test(raw) ? safeURL(raw) : '';
    const visible = {
      home:true,
      papers:allPapers.length || selected.length,
      experience:content.experienceIntro || content.experienceHighlights.length || content.experience.length,
      cv:cvTarget || resumeSections.length || clean(data.cvSummary)
    };
    navLinks = [];
    for (const page of Object.keys(pages)) {
      if (!visible[page] && !window.previewPhoto) continue;
      const a = pageLink(page,page === 'home' ? labels.home : pageTitles[page]);
      if (page === currentPage) a.setAttribute('aria-current','page');
      navLinks.push(a);
    }
    $('#nav').replaceChildren(...navLinks);
    profile(name);
    renderPage(name);
  }
  // Support links shared before these sections moved to dedicated documents.
  const movedTo = currentPage === 'home' && Object.hasOwn(legacy,location.hash) && legacy[location.hash];
  if (movedTo && !window.previewPhoto && typeof location.replace === 'function') location.replace(pageURL(movedTo));
  else render();
})();
