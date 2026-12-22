const copy = {
  en: {
    skip:'Skip to content',navAbout:'About',navExperience:'Experience',navProjects:'Projects',navContact:'Contact',role:'Senior Product Designer',location:'Tbilisi, Georgia',firstName:'Mikhail',lastName:'Nikipelov<span class="title-dot">.</span>',fullName:'Mikhail Nikipelov',
    heroIntro:'Making complexity<br>feel simple.',heroBody:'I design digital products, from the first question to a working solution. Mobile apps, B2B platforms, and everything in between.',discuss:'Let’s talk about your project',artAlt:'A portrait of Mikhail making the metal horns gesture, merging into a scrambler engine and skull, with bold flowing ink lines',artCaption:'Complexity inside. Simplicity outside.',heroFoot:'Designing since 2010',heroFields:'Mobile / Web / Systems',
    aboutTitle:'Good design helps<br>people take action.',aboutBody:'I’m a product designer with 15+ years of experience. I work where human needs, business goals, and technology meet. I take design from discovery to release, and use real data to evaluate the results.',aboutBody2:'I’m drawn to problems that take some untangling: investments, financial workflows, and data-heavy interfaces. I build design systems, collaborate with developers, and help teams find common ground.',factExperience:'years in design',factConversion:'investment application completion after a redesign at AE&T',factPlatforms:'from user flows to a design system',
    experienceTitle:'From the details<br>to the whole system.',mosttDates:'2024 — present',mosttBody:'Sole designer of an investing app for iOS and Android. Onboarding and KYC, automated investing, and portfolio management, from user flows through release.',mosttNote:'95% of development tasks passed design review without rework, supported by shared components and design tokens.',aetBody:'Redesigned an investment platform: applications, assets, transfers, and payments. Funnel analysis and session recordings helped identify friction and inform hypotheses.',aetNote:'End-to-end investment application completion rose from 6% to 73% after redesigning the multi-step flow.',distilleryBody:'Led a team of up to 9 designers across 3–6 concurrent projects. Designed enterprise platforms, established design reviews, and worked directly with clients.',earlier:'Earlier · 2010–2016',
    projectsTitle:'Personal ideas.<br>Real products.',projectsIntro:'A place for the things I build myself.',mobileApp:'Mobile application',vocaDescription:'Foreign languages.<br>One word at a time.',projectMore:'About the project',expertiseLabel:'Approach & skills',expertiseTitle:'Thinking in systems.<br>Caring for the details.',skill1Title:'Understand',skill1Body:'Product discovery, interviews and usability testing, journey mapping, funnel analysis, and session recordings.',skill2Title:'Design',skill2Body:'UX/UI, native iOS and Android, responsive web, complex workflows, and interactive prototypes.',skill3Title:'Build a system',skill3Body:'Figma components, variables and tokens, themes, Ant Design, and accessibility checks.',skill4Title:'Ship with care',skill4Body:'Developer collaboration, design reviews and QA, mentoring, art direction, and AI-assisted prototyping.',education:'Master’s in Design · SFEDU · 2007–2013',languages:'Russian — native · English — proficient',contactKicker:'A challenge, an idea, or an opportunity?',contactTitle:'Let’s<br>talk<span class="title-dot">.</span>',footerLocation:'with <svg class="inline-icon heart-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 21 3.8 13C-3 6.5 6.5-2 12 5.2 17.5-2 27 6.5 20.2 13Z"/></svg> from Tbilisi',backTop:'Back to top',backHome:'Back to homepage',vocaStatus:'More details soon',vocaIntro:'Learn foreign words on your iPhone and Apple Watch. Build your own dictionary and return to it throughout the day.',vocaNote:'This is where I’ll share more about the app, its design, and its development.',vocaPageLabel:'Personal project',home:'Home'
  },
  ru: {
    backHome:'На главную',vocaStatus:'Подробности скоро',vocaIntro:'Учите иностранные слова с экрана iPhone и Apple Watch. Соберите свой словарь — и возвращайтесь к нему в течение дня.',vocaNote:'Здесь появится рассказ о приложении, его дизайне и разработке.',vocaPageLabel:'Личный проект',home:'Главная'
  }
};
Object.assign(copy.en, {
  "vocaEulaLink": "Terms of Use (EULA)",
  "vocaSupportLink": "Customer Support",
  "vocaPrivacyLink": "Privacy policy",
  "vocaFreeNote": "The app is free. Support is entirely optional — every feature is available without payment.",
  "vocaHeadline": "New words.<br>Always in sight.",
  "vocaExplore": "Explore the features",
  "vocaPlatform": "Widgets · Your dictionaries · Practice",
  "vocaHeroShot": "VocaWord on your screen",
  "vocaHeroShotHint": "Screenshot: iPhone Home Screen with VocaWord widgets.",
  "vocaStrip1": "Several languages at once",
  "vocaStrip2": "No account or server needed",
  "vocaStrip3": "Free. Support is optional.",
  "widgetsLabel": "Widgets",
  "widgetsTitle": "Practice.<br>Between everything else.",
  "widgetsBody": "A word and its translation, right on your Home Screen or Lock Screen. Add several widgets, each with its own dictionary: English beside Spanish, work beside travel.",
  "widgetsNote": "Small and medium Home Screen widgets. A rectangular widget for the Lock Screen.",
  "widgetsShot": "Two languages. One screen.",
  "widgetsShotHint": "Screenshots: two widgets using different dictionaries, plus a Lock Screen widget.",
  "dictionariesLabel": "Dictionaries",
  "dictionariesTitle": "Your words.<br>Your context.",
  "dictionariesBody": "Collect the words you actually need. Add translations, pronunciation and examples to remember both what a word means and how to use it.",
  "dictionariesNote": "Start with one of 10 built-in dictionaries. Select words for your widgets, then tap a word to open its card.",
  "dictionariesShot": "Dictionary and word card",
  "dictionariesShotHint": "Screenshots: word list with selections, and a card with pronunciation and an example.",
  "practiceLabel": "Practice",
  "practiceTitle": "A minute to spare?<br>Make words stick.",
  "practiceBody": "Choose a dictionary and a batch size. Recall the translation, then reveal the answer. Practice selected words or the whole dictionary — whatever works for you.",
  "practiceNote": "In sequence, at random or in batches. Set the order and word-change interval for widgets too.",
  "practiceShot": "First the word. Then the answer.",
  "practiceShotHint": "Screenshots: practice with the translation hidden, then revealed.",
  "transferLabel": "Import & export",
  "transferTitle": "Familiar word lists.<br>A new home.",
  "transferBody": "Bring your dictionaries from CSV or a Reword category. Open a file in VocaWord or send it through the Share menu, and keep learning your words.",
  "transferNote": "CSV export preserves pronunciation and examples. Reword import transfers words and Russian translations.",
  "transferShot": "From file to dictionary",
  "transferShotHint": "Screenshots: file import and the resulting dictionary.",
  "watchLabel": "Apple Watch",
  "watchTitle": "One more word.<br>Just a glance away.",
  "watchBody": "Review words when your iPhone is out of reach. Choose a dictionary for your Apple Watch widget and keep a word and its translation close throughout the day.",
  "watchNote": "Your library transfers from iPhone. Add words and manage settings on your phone, then review them on your wrist.",
  "watchShot": "Words on your wrist",
  "watchShotHint": "Screenshot: VocaWord widget in the Apple Watch Smart Stack.",
  "vocaPrinciples": "A simple approach",
  "vocaClosing": "Room for words.<br>Nothing extra.",
  "vocaLocalTitle": "Your words stay with you",
  "vocaLocalBody": "Words and settings are stored locally. No sign-up or server is needed to use your dictionaries.",
  "vocaSupportTitle": "Support, if you choose",
  "vocaSupportBody": "Every feature is available without a paid unlock. If the app helps you, you can support it with a one-time or monthly contribution through the App Store.",
  "vocaSystemNote": "Widget refreshes and watch syncing depend on background scheduling in iOS and watchOS. Updates may be delayed."
});
copy.en.storageNotice = 'This site saves your selected language and theme in your browser’s local storage. These settings are not used for tracking and are not sent to a server. You can remove them by clearing this site’s data in your browser.';
Object.assign(copy.en, {"watchGallery0": "Smart Stack widget", "watchGallery1": "Analog watch face complication", "watchGallery2": "Modular watch face complication", "watchGallery3": "Word card on Apple Watch", "watchBody": "Review words when your iPhone is out of reach. Add a VocaWord widget to the Smart Stack or a complication to your watch face — a word and its translation are just a glance away.", "watchNote": "Your library transfers from iPhone. Choose a dictionary for your widget and watch face, and add or edit words on your phone.", "watchSettingsCaption": "Set up your watch face in the Watch app on iPhone."});
Object.assign(copy.en, {"watchBody": "Review words when your iPhone is out of reach. Add a VocaWord widget to the Smart Stack or a complication to an analog or modular watch face \u2014 a word and its translation are just a glance away. You can also open a separate word card on your watch.", "watchSetupCopy": "Add a complication and set up your watch face in the Watch app on iPhone."});
Object.assign(copy.en, {
  "tunerVocaHeadline": "Tune up.<br>Keep the rhythm.",
  "tunerVocaIntro": "A chromatic tuner and metronome on one screen. Tune your instrument and practice at your own pace on iPhone, iPad and Apple Watch.",
  "tunerVocaPlatform": "Tuner · Metronome · Apple Watch",
  "tunerVocaStrip1": "Tuner with A4 reference at 424–454 Hz",
  "tunerVocaStrip2": "Metronome at 20–300 BPM",
  "tunerVocaStrip3": "iPhone, iPad and Apple Watch",
  "tunerWidgetsLabel": "Tuner",
  "tunerWidgetsTitle": "The right note.<br>At a glance.",
  "tunerWidgetsBody": "Allow microphone access to detect the note, octave and deviation in cents. The indicator’s color and position show which way to adjust your instrument.",
  "tunerWidgetsNote": "The arrow disappears within ±10 cents of the target. With a weak signal, the indicator turns gray.",
  "tunerDictionariesLabel": "Metronome",
  "tunerDictionariesTitle": "Your tempo.<br>Your rhythm.",
  "tunerDictionariesBody": "Choose a tempo from 20 to 300 BPM and a time signature. Tap the beat circles to change accents; the current beat is highlighted during playback.",
  "tunerDictionariesNote": "Your tempo stays the same when you change the time signature. Choose from three sounds: Click, Wood or Bell.",
  "tunerPracticeLabel": "Working together",
  "tunerPracticeTitle": "Pitch and rhythm.<br>On one screen.",
  "tunerPracticeBody": "Use the tuner and metronome together. While the tuner is on, the metronome is silent: follow the beats on screen and use vibration on iPhone.",
  "tunerPracticeNote": "Visual beats work with or without sound. Vibration is controlled separately and is unavailable on iPad.",
  "tunerTransferLabel": "Settings",
  "tunerTransferTitle": "For your instrument.<br>For your practice.",
  "tunerTransferBody": "Adjust the A4 reference from 424 to 454 Hz and set tuner sensitivity. Choose a metronome sound and enable vibration; your settings are saved between sessions.",
  "tunerTransferNote": "Tempo, A4, time signature, accents and other settings sync with paired Apple Watch. Open both apps at least once to get started.",
  "tunerWatchTitle": "Tools at hand.<br>Even without your phone.",
  "tunerWatchBody": "The standalone Apple Watch app uses the watch microphone for tuning, and its speaker and haptics for the metronome. Tap beats around the ring to change accents.",
  "tunerWatchNote": "Turn the Digital Crown to adjust volume on the main screen. In settings, select BPM, A4HZ or SCALE and turn the crown to change its value.",
  "tunerWatchSetupCopy": "Requires watchOS 11 or later on Apple Watch, and iOS/iPadOS 17.6 or later on iPhone and iPad.",
  "tunerVocaSystemNote": "On iPhone and iPad, audio and tuning stop when you leave the app. Settings changes transfer later if the watch is disconnected.",
  "tunerVocaClosing": "Ready for practice.<br>Nothing extra.",
  "tunerVocaLocalTitle": "Settings stay with you",
  "tunerVocaLocalBody": "Your settings are saved locally, so your next practice starts with your preferred tempo and tuning reference.",
  "tunerVocaSupportTitle": "Microphone for tuning",
  "tunerVocaSupportBody": "Audio is processed on the device and is not saved to an audio file. On Apple Watch, the microphone also stays active while the metronome runs.",
  "tunerDescription": "Tune your instrument.<br>Keep the rhythm."
});
Object.assign(copy.en, {
  tunerAltWatchSettings: 'Simple Tuner settings on Apple Watch',
  tunerAltWatchMain: 'Simple Tuner on Apple Watch',
  tunerAltSettings: 'Tuner and metronome settings on iPhone',
  tunerAltMain: 'Tuner and metronome on iPhone'
});
// Russian copy lives in the HTML so the page remains readable without JavaScript.
// Keep conjunctions and prepositions with the following word in both languages.
const typographyWords = ["а", "и", "но", "да", "или", "либо", "зато", "однако", "чтобы", "чтоб", "если", "когда", "пока", "хотя", "поскольку", "потому", "поэтому", "как", "также", "тоже", "причём", "причем", "в", "во", "на", "с", "со", "к", "ко", "у", "о", "об", "обо", "от", "ото", "до", "из", "изо", "за", "по", "под", "подо", "над", "надо", "при", "про", "для", "без", "безо", "перед", "передо", "через", "между", "среди", "после", "около", "вокруг", "возле", "вдоль", "вместо", "кроме", "ради", "благодаря", "вопреки", "согласно", "сквозь", "and", "or", "but", "nor", "for", "yet", "so", "as", "if", "though", "although", "because", "while", "unless", "until", "whether", "than", "when", "before", "after", "since", "of", "in", "on", "at", "to", "by", "with", "without", "from", "into", "onto", "upon", "over", "under", "above", "below", "between", "among", "through", "across", "around", "about", "against", "during", "within", "beyond", "beside", "besides", "despite", "toward", "towards", "throughout"];
const typographyPattern = new RegExp(`(?<![\\p{L}\\p{N}_/\\-])(${typographyWords.join('|')})[ \\t\\r\\n]+(?=[^\\s.,;:!?—–)\\]}])`, 'giu');
function keepFunctionWordsTogether(html) {
  const template = document.createElement('template');
  template.innerHTML = html;
  const walker = document.createTreeWalker(template.content, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (!node.parentElement?.closest('script, style, pre, code, textarea')) {
      node.textContent = node.textContent.replace(typographyPattern, '$1\u00a0');
    }
  }
  return template.innerHTML;
}
Object.values(copy).forEach(translations => {
  Object.keys(translations).forEach(key => {
    translations[key] = keepFunctionWordsTogether(translations[key]);
  });
});

document.querySelectorAll('[data-i18n]').forEach(el=>{const key=el.dataset.i18n;if(!(key in copy.ru))copy.ru[key]=el.innerHTML});
document.querySelectorAll('[data-alt]').forEach(el=>{copy.ru[el.dataset.alt]=el.alt});
const languageButton=document.getElementById('language-toggle');
const themeButton=document.getElementById('theme-toggle');
function remember(key,value){try{localStorage.setItem(key,value)}catch(e){}}
function setLanguage(lang){
  document.documentElement.lang=lang;
  document.querySelectorAll('[data-i18n]').forEach(el=>{const value=copy[lang][el.dataset.i18n];if(value!==undefined)el.innerHTML=value});
  document.querySelectorAll('[data-alt]').forEach(el=>{el.alt=copy[lang][el.dataset.alt]||el.alt});
  languageButton.textContent=lang==='ru'?'EN':'RU';languageButton.setAttribute('aria-label',lang==='ru'?'Switch to English':'Переключить на русский');
  document.querySelector('[data-nav]')?.setAttribute('aria-label',lang==='ru'?'Навигация':'Navigation');
  const project=document.body.classList.contains('project-page');
  const appName=document.body.dataset.appName || 'VocaWord';
  document.title=document.body.classList.contains('privacy-page')?`Политика конфиденциальности — ${appName}`:project?`${appName} — Mikhail Nikipelov`:lang==='ru'?'Михаил Никипелов — Product Designer':'Mikhail Nikipelov — Product Designer';
  document.querySelector('meta[name="description"]').content=document.body.classList.contains('privacy-page')?`Политика конфиденциальности ${appName}: хранение и обработка данных.`:project?copy[lang][document.body.dataset.introKey || 'vocaIntro']:lang==='ru'?'Михаил Никипелов — Senior Product Designer. Мобильные приложения, сложные B2B-системы и собственные проекты.':'Mikhail Nikipelov — Senior Product Designer. Mobile apps, complex B2B platforms, and personal projects.';
  document.querySelector('[data-i18n="footerLocation"]')?.setAttribute('aria-label',lang==='ru'?'С любовью из Тбилиси':'With love from Tbilisi');
  updateThemeLabel();remember('language',lang);
  prepareCounters();
  requestAnimationFrame(measureIllustrations);
}
function updateThemeLabel(){const dark=document.documentElement.dataset.theme==='dark';themeButton.setAttribute('aria-label',document.documentElement.lang==='ru'?(dark?'Включить светлую тему':'Включить тёмную тему'):(dark?'Use light theme':'Use dark theme'));themeButton.setAttribute('aria-pressed',String(dark))}
languageButton.addEventListener('click',()=>setLanguage(document.documentElement.lang==='ru'?'en':'ru'));
const systemTheme = matchMedia('(prefers-color-scheme: dark)');
let manualTheme = false;
try{manualTheme=['light','dark'].includes(localStorage.getItem('theme'))}catch(e){}
systemTheme.addEventListener('change',event=>{if(!manualTheme){document.documentElement.dataset.theme=event.matches?'dark':'light';updateThemeLabel()}});
themeButton.addEventListener('click',()=>{manualTheme=true;const theme=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=theme;remember('theme',theme);updateThemeLabel()});
document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const completedCounterBlocks = new Set();
let counterGeneration = 0;
const activeCounters = new Set();
const counterBlocks = new Map();
const counterObserver = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (!entry.isIntersecting || entry.intersectionRatio < .12) continue;
    const block = entry.target;
    counterObserver.unobserve(block);
    const key = block.dataset.counterBlock;
    if (completedCounterBlocks.has(key)) continue;
    completedCounterBlocks.add(key);
    const generation = counterGeneration;
    const start = performance.now();
    const counters = [...block.querySelectorAll('[data-count]')];
    const state = {block, counters};
    activeCounters.add(state);
    function tick(now) {
      if (generation !== counterGeneration || !block.isConnected || !counterBlocks.has(block)) { activeCounters.delete(state); return; }
      const progress = reducedMotion.matches ? 1 : Math.min((now - start) / 1500, 1);
      counters.forEach(el => el.textContent = Math.round(Number(el.dataset.count) * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) requestAnimationFrame(tick);
      else activeCounters.delete(state);
    }
    requestAnimationFrame(tick);
  }
}, {threshold: .12, rootMargin: '0px 0px -10% 0px'});

function prepareCounters() {
  counterGeneration++;
  counterObserver.disconnect();
  activeCounters.clear();
  counterBlocks.clear();
  const selectors = '.facts strong, .about-copy p, .experience-note, .experience-item p:not(.job-role):not(.experience-note)';
  document.querySelectorAll(selectors).forEach((parent) => {
    parent.querySelectorAll('[data-count]').forEach(el => el.replaceWith(document.createTextNode(el.dataset.count)));
    const block = parent.closest('.facts, .about-copy, .experience-note') || parent;
    if (!/\d/.test(parent.textContent)) return;
    if (!counterBlocks.has(block)) {
      const key = String(counterBlocks.size);
      block.dataset.counterBlock = key;
      counterBlocks.set(block, key);
    }
    const finished = reducedMotion.matches || completedCounterBlocks.has(counterBlocks.get(block));
    const walker = document.createTreeWalker(parent, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    for (const node of nodes) {
      if (!/\d/.test(node.textContent)) continue;
      const fragment = document.createDocumentFragment();
      for (const part of node.textContent.split(/(\d+)/)) {
        if (!/^\d+$/.test(part)) { fragment.append(part); continue; }
        const el = document.createElement('span');
        el.className = 'metric-number';
        el.dataset.count = part;
        el.style.minWidth = `${part.length}ch`;
        el.setAttribute('aria-label', part);
        el.textContent = finished ? part : '0';
        fragment.append(el);
      }
      node.replaceWith(fragment);
    }
  });
  counterBlocks.forEach((key, block) => {
    if (reducedMotion.matches) completedCounterBlocks.add(key);
    else if (!completedCounterBlocks.has(key)) counterObserver.observe(block);
  });
}

// Hover decoration stays separate from content, pointer targets and scroll geometry.
const hoverArtwork = [
  ['.hero', 'hero', 'portrait-metal.webp', 820],
  ['#about', 'about', 'skull-engine.webp', 896],
  ['#experience', 'experience', 'serpent-exhaust.webp', 810],
  ['#projects', 'projects', 'wing-wheel.webp', 862],
  ['#expertise', 'expertise', 'expertise-detailed-hover.webp', 811],
  ['#contact', 'contact', 'gauntlet.webp', 733]
];
const hoverPointer = matchMedia('(hover: hover) and (pointer: fine)');
function prepareHomepageHover() {
  hoverArtwork.forEach(([selector, key, echo, echoWidth]) => {
    const section = document.querySelector(selector);
    const art = section?.querySelector('.hero-art, .section-art, .contact-art');
    if (!section || !art) return;
    section.dataset.hoverSection = key;
    if (!hoverPointer.matches || section.querySelector('.hover-scene')) return;
    const scene = document.createElement('div');
    scene.className = 'hover-scene';
    scene.setAttribute('aria-hidden', 'true');
    const background = document.createElement('img');
    background.className = 'hover-echo';
    background.alt = '';
    background.src = `/assets/${echo}`;
    background.srcset = `/assets/${echo.replace('.webp', '-480w.webp')} 480w, /assets/${echo} ${echoWidth}w`;
    background.sizes = '(max-width: 1000px) 70vw, 1000px';
    background.decoding = 'async';
    background.loading = 'lazy';
    section.style.setProperty('--spray-mask', `url("/assets/spray-${key}.webp")`);
    const corner = document.createElement('div');
    corner.className = 'hover-corner-spray';
    scene.append(background, corner);
    section.prepend(scene);
    const spray = document.createElement('div');
    spray.className = 'art-spray';
    spray.setAttribute('aria-hidden', 'true');
    art.append(spray);
  });
}

// Reuse the homepage spray textures in a different sequence for VocaWord.
const vocaSprays = [
  ['projects', '#7B63FF'], ['expertise', '#00CFEA'],
  ['contact', '#FFE447'], ['about', '#00ED69'],
  ['hero', '#FF3572'], ['experience', '#FF8A28'],
  ['voca', '#FF4D36']
];
const tunerWaveTextures = ['balanced', 'sparse', 'dense'];
const tunerHorizontalTextures = ['swell', 'bursts', 'rhythm'];
function prepareVocaHover() {
  document.querySelectorAll('.voca-hero, .voca-feature').forEach((section,index)=>{
    const [key,color]=vocaSprays[index % vocaSprays.length];
    const tuner = document.body.classList.contains('tuner-page');
    section.dataset.hoverSection='voca';
    section.style.setProperty('--spray-color', tuner && index === 0 ? '#ADFF32' : color);
    if (!hoverPointer.matches || section.querySelector('.voca-hover-scene')) return;
    const horizontal = tuner && index % 2 === 1;
    const texture = horizontal
      ? tunerHorizontalTextures[Math.floor(index / 2) % tunerHorizontalTextures.length]
      : tunerWaveTextures[Math.floor(index / 2) % tunerWaveTextures.length];
    if (tuner) section.dataset.waveform = horizontal ? 'horizontal' : 'circular';
    const asset = horizontal ? `horizontal-${texture}` : `circular-${texture}`;
    section.style.setProperty('--spray-mask', tuner
      ? `image-set(url("/assets/waves/${asset}-600.webp") 1x, url("/assets/waves/${asset}-1200.webp") 2x)`
      : `url("/assets/spray-${key}.webp")`);
    const scene=document.createElement('div');
    scene.className='hover-scene voca-hover-scene';
    scene.setAttribute('aria-hidden','true');
    const corner=document.createElement('div');
    corner.className='hover-corner-spray';
    scene.append(corner);
    if (!tuner) {
      const lower=document.createElement('div');
      lower.className='hover-corner-spray voca-lower-spray';
      scene.append(lower);
    }
    section.prepend(scene);
  });
}
function prepareHoverDecorations() {
  prepareHomepageHover();
  prepareVocaHover();
}
prepareHoverDecorations();
hoverPointer.addEventListener('change', prepareHoverDecorations);

// Anchor the hero paint to the lower-left corner of its first phone at every size.
const vocaHero=document.querySelector('.voca-hero');
const firstHeroPhone=vocaHero?.querySelector('.voca-screens-hero .voca-screen');
if(firstHeroPhone && !document.body.classList.contains('tuner-page')){
  const positionHeroSpray=()=>{
    const section=vocaHero.getBoundingClientRect();
    const phone=firstHeroPhone.getBoundingClientRect();
    vocaHero.style.setProperty('--hero-spray-x',`${phone.left-section.left}px`);
    vocaHero.style.setProperty('--hero-spray-y',`${phone.bottom-section.top}px`);
  };
  const sprayAnchorObserver=new ResizeObserver(positionHeroSpray);
  sprayAnchorObserver.observe(vocaHero);
  sprayAnchorObserver.observe(firstHeroPhone);
  window.addEventListener('resize',positionHeroSpray);
  window.addEventListener('load',positionHeroSpray);
  requestAnimationFrame(positionHeroSpray);
}

const movingSections = [...document.querySelectorAll('main>.hero, main>.section, main>.contact-section')];
const visibleSections = new Set();
const illustrationLayouts = new Map();
let motionFrame = 0;
function measureIllustrations() {
  const mobile = innerWidth <= 650;
  const headerHeight = document.querySelector('.site-header')?.offsetHeight || 88;
  movingSections.forEach(section => {
    const art = section.querySelector('.section-art, .contact-art');
    if (!art) return;
    const contact = section.classList.contains('contact-section');
    const heading = section.querySelector(!mobile && !contact ? '.section-label' : 'h2');
    const image = art.querySelector('img');
    if (!heading || !image) return;
    // Remove the mobile spacer before measuring the unshifted heading.
    section.style.setProperty('--mobile-art-space', '0px');
    const rect = section.getBoundingClientRect();
    const headingBottom = heading.getBoundingClientRect().bottom - rect.top;
    const gap = mobile && contact ? 40 : 80;
    const start = headingBottom + gap - (contact && !mobile ? 200 : 0);
    const artHeight = art.offsetWidth * (image.naturalHeight || Number(image.getAttribute('height'))) / (image.naturalWidth || Number(image.getAttribute('width')));
    section.style.setProperty('--art-start', `${start}px`);
    section.style.setProperty('--art-height', `${artHeight}px`);
    if (mobile) section.style.setProperty('--mobile-art-space', `${gap + artHeight + 112}px`);
    // Mobile keeps the illustration in its own reading row; desktop follows the scroll.
    const crop = Math.min(artHeight * .20, 100);
    const maxTravel = Math.max(0, section.offsetHeight + crop - artHeight - start);
    illustrationLayouts.set(section, {start, artHeight, maxTravel, headerHeight, mobile});
  });
  queueMotion();
}
// Move screenshot layers independently while their clipping frames stay fixed.
const screenshotGroups = [...document.querySelectorAll('.voca-screens, .watch-gallery')].map(frame => ({
  frame,
  layers: [...frame.querySelectorAll('.voca-screen, .watch-gallery-faces figure, .watch-settings-screens img')]
}));
function renderScreenshotMotion() {
  const viewport = innerHeight;
  const distance = innerWidth <= 650 ? 64 : 150;
  screenshotGroups.forEach(({frame, layers}) => {
    const rect = frame.getBoundingClientRect();
    const progress = Math.max(0, Math.min(1, (viewport - rect.top) / (viewport + rect.height)));
    layers.forEach((layer, index) => {
      const front = layer.matches('.watch-settings-screens img:first-child') ||
        (layer.classList.contains('voca-screen') &&
          index === 1);
      const speed = layer.dataset.parallaxSpeed ? Number(layer.dataset.parallaxSpeed) : (front ? 1 : 0.4);
      const offset = reducedMotion.matches ? 0 : -progress * distance * speed;
      layer.style.setProperty('--screen-y', `${offset.toFixed(2)}px`);
    });
  });
}
function renderScrollMotion() {
  motionFrame = 0;
  renderScreenshotMotion();
  const height = innerHeight;
  for (const section of visibleSections) {
    const rect = section.getBoundingClientRect();
    const progress = Math.max(-1, Math.min(1, (height/2 - (rect.top + rect.height/2)) / height));
    section.style.setProperty('--content-y', reducedMotion.matches ? '0px' : `${(progress * -28).toFixed(2)}px`);
    const layout = illustrationLayouts.get(section);
    if (layout) {
      const pinLine = layout.headerHeight + 80;
      const travel = reducedMotion.matches ? 0 : Math.max(0, Math.min(layout.mobile ? 48 : layout.maxTravel, pinLine - rect.top - layout.start));
      section.style.setProperty('--art-y', `${travel.toFixed(2)}px`);
    } else {
      section.style.setProperty('--art-y', reducedMotion.matches ? '0px' : `${(progress * (innerWidth <= 650 ? 58 : 110)).toFixed(2)}px`);
    }
  }
}
function queueMotion(){ if (!motionFrame) motionFrame = requestAnimationFrame(renderScrollMotion); }
const sectionObserver = new IntersectionObserver(entries=>{
  entries.forEach(entry=>entry.isIntersecting?visibleSections.add(entry.target):visibleSections.delete(entry.target));
  queueMotion();
},{rootMargin:'100px'});
movingSections.forEach(section=>sectionObserver.observe(section));
window.addEventListener('scroll',queueMotion,{passive:true});
window.addEventListener('resize',measureIllustrations,{passive:true});
document.querySelectorAll('.section-art img,.contact-art img').forEach(image=>image.addEventListener('load',measureIllustrations));
const layoutObserver = new ResizeObserver(measureIllustrations);
movingSections.forEach(section=>layoutObserver.observe(section));
reducedMotion.addEventListener('change',()=>{
  if (reducedMotion.matches) {
    activeCounters.forEach(({counters})=>counters.forEach(el=>el.textContent=el.dataset.count));
  }
  prepareCounters();
  measureIllustrations();
});
setLanguage(document.documentElement.lang==='en'?'en':'ru');

