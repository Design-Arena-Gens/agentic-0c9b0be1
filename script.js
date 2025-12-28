const STORAGE_KEY = 'avatarCreatorState';

const deepClone = (value) => {
  if (typeof structuredClone === 'function') {
    return structuredClone(value);
  }
  return JSON.parse(JSON.stringify(value));
};

const translations = {
  de: {
    appTitle: 'Avatar Clone Pro',
    appHeader: 'Avatar Clone Pro',
    appSubheader: 'Telegram-first KI-Avatar Content Studio',
    languageLabel: 'Sprache',
    channelsTitle: 'Kanalausrichtung',
    channelsDescription: 'Wähle den Fokus für deinen Content.',
    channelTelegram: 'Telegram Broadcast',
    channelTiktok: 'TikTok Vertical',
    channelGuidanceTitle: 'Guidelines',
    avatarConfigTitle: 'Avatar-Setup',
    avatarConfigDescription: 'Leg Stimme und Persona für deine KI fest.',
    personaLabel: 'Persona',
    personaCoach: 'Growth Coach',
    personaAnalyst: 'Daten-Analyst',
    personaStoryteller: 'Storyteller',
    toneLabel: 'Tonfall',
    toneDirect: 'Direkt & Actionable',
    toneFriendly: 'Locker & Nahbar',
    toneExpert: 'Fachlich & Präzise',
    ctaLabel: 'Call-to-Action',
    ctaDm: 'Telegram DM Flow',
    ctaLink: 'Link in Bio',
    ctaComment: 'Kommentar Keyword',
    scriptTitle: 'Content Composer',
    scriptDescription: 'Erstelle Snippets, bevor du generierst.',
    hookLabel: 'Hook',
    hookPlaceholder: 'Konzentriert den Pain-Point.',
    insightLabel: 'Kern-Insight',
    insightPlaceholder: 'Teile 1 Insight oder Framework.',
    ctaContentLabel: 'CTA',
    ctaPlaceholder: 'Sag exakt, was der nächste Schritt ist.',
    previewButton: 'Preview aktualisieren',
    previewTitle: 'Preview',
    generateButton: 'Video-Output simulieren',
    challengeTitle: 'Challenge',
    challengeDescription: 'Nutze Sprint-Formate für tägliches Posting.',
    challenge7: '7 Tage Fokus',
    challenge15: '15 Tage Momentum',
    challenge30: '30 Tage Mastery',
    logProgress: 'Heutigen Post markieren',
    resetProgress: 'Challenge zurücksetzen',
    distributionTitle: 'Distribution & Automationen',
    distributionDescription: 'Definiere, wie dein Content weiterläuft.',
    automationLabel: 'Automation',
    automationManual: 'Manuelle Veröffentlichung',
    automationBot: 'Telegram Bot Scheduler',
    automationRepurpose: 'TikTok Repurpose Reminder',
    kpiLabel: 'KPI',
    kpiClicks: 'Klicks auf Telegram CTA',
    kpiJoins: 'Neue Gruppeneintritte',
    kpiWatch: 'Watch-Through TikTok',
    omittedFeaturesTitle: 'Welche Features sind bewusst ausgelassen und warum',
    omitted1: 'Komplexe Analytics entfallen zugunsten schneller MVP-Validierung.',
    omitted2: 'Kein automatischer Upload – Fokus auf Content-Qualität statt Integrationen.',
    omitted3: 'Keine Monetarisierungs-API – Monetarisierung läuft über Challenges & Community.'
  },
  en: {
    appTitle: 'Avatar Clone Pro',
    appHeader: 'Avatar Clone Pro',
    appSubheader: 'Telegram-first AI Avatar Content Studio',
    languageLabel: 'Language',
    channelsTitle: 'Channel Focus',
    channelsDescription: 'Select where your content lands first.',
    channelTelegram: 'Telegram Broadcast',
    channelTiktok: 'TikTok Vertical',
    channelGuidanceTitle: 'Guidelines',
    avatarConfigTitle: 'Avatar Setup',
    avatarConfigDescription: 'Set voice and persona for your AI.',
    personaLabel: 'Persona',
    personaCoach: 'Growth Coach',
    personaAnalyst: 'Data Analyst',
    personaStoryteller: 'Storyteller',
    toneLabel: 'Tone of Voice',
    toneDirect: 'Direct & Actionable',
    toneFriendly: 'Friendly & Relatable',
    toneExpert: 'Expert & Precise',
    ctaLabel: 'Call to Action',
    ctaDm: 'Telegram DM Flow',
    ctaLink: 'Link in Bio',
    ctaComment: 'Comment Keyword',
    scriptTitle: 'Content Composer',
    scriptDescription: 'Draft snippets before generating.',
    hookLabel: 'Hook',
    hookPlaceholder: 'Summarise the pain point.',
    insightLabel: 'Core Insight',
    insightPlaceholder: 'Share one insight or framework.',
    ctaContentLabel: 'CTA',
    ctaPlaceholder: 'Spell out the next step clearly.',
    previewButton: 'Update preview',
    previewTitle: 'Preview',
    generateButton: 'Simulate video output',
    challengeTitle: 'Challenge',
    challengeDescription: 'Use sprints for daily posting.',
    challenge7: '7 Day Focus',
    challenge15: '15 Day Momentum',
    challenge30: '30 Day Mastery',
    logProgress: 'Mark today as posted',
    resetProgress: 'Reset challenge',
    distributionTitle: 'Distribution & Automations',
    distributionDescription: 'Define how your content keeps moving.',
    automationLabel: 'Automation',
    automationManual: 'Manual publishing',
    automationBot: 'Telegram bot scheduler',
    automationRepurpose: 'TikTok repurpose reminder',
    kpiLabel: 'KPI',
    kpiClicks: 'Clicks on Telegram CTA',
    kpiJoins: 'New community joins',
    kpiWatch: 'TikTok watch-through',
    omittedFeaturesTitle: 'Intentionally omitted features',
    omitted1: 'Advanced analytics postponed to focus on MVP validation speed.',
    omitted2: 'No auto-upload integrations – prioritising content quality before integrations.',
    omitted3: 'No monetisation API – revenue flows through challenges & community first.'
  }
};

const channelConfigs = {
  telegram: {
    guidelines: {
      de: [
        'Hook <= 100 Zeichen, klarer Trigger.',
        'CTA auf Chat-Befehl oder DM lenken.',
        'Medienmix: GIF + Kurztext für Forwardability.'
      ],
      en: [
        'Hook <= 100 chars with a single trigger.',
        'CTA must lead into chat command or DM.',
        'Media mix: GIF + short caption for forwards.'
      ]
    }
  },
  tiktok: {
    guidelines: {
      de: [
        'Vertikal, 9:16. Hook in 1,5 Sekunden sprechen.',
        'CTAs auf Kommentare oder Link in Bio.',
        'Finale Slide recycelt als Telegram Teaser.'
      ],
      en: [
        'Vertical 9:16. Deliver hook within 1.5s.',
        'CTA directs to comments or link in bio.',
        'Last slide doubles as Telegram teaser.'
      ]
    }
  }
};

const personaHints = {
  coach: {
    de: 'Fokussiere dich auf klare Growth-Loops und kleine Wins pro Tag.',
    en: 'Reinforce clear growth loops and one quick win per day.'
  },
  analyst: {
    de: 'Nutze Zahlenbelege und Screenshots aus Telegram-Dashboards.',
    en: 'Lean on numbers and snippets from Telegram dashboards.'
  },
  storyteller: {
    de: 'Baue Mini-Cases aus echten Nutzerstories ein.',
    en: 'Layer in mini case studies pulled from real user stories.'
  }
};

const automationNotes = {
  manual: {
    de: 'Nutze 10 Minuten am Morgen, setze Reminder im Kalender.',
    en: 'Block 10 minutes every morning; set a calendar reminder.'
  },
  bot: {
    de: 'Verbinde deinen Bot via BotFather, plane Wochenpakete vor.',
    en: 'Connect via BotFather and pre-plan weekly content batches.'
  },
  repurpose: {
    de: 'Export dein Telegram Script als Caption für TikTok Clips.',
    en: 'Export the Telegram script as the caption for TikTok clips.'
  }
};

const defaultState = {
  language: 'de',
  activeChannel: 'telegram',
  contentDraft: {
    hook: '',
    insight: '',
    cta: ''
  },
  persona: 'coach',
  tone: 'direct',
  ctaStyle: 'dm',
  automation: 'manual',
  kpi: 'clicks',
  activeChallenge: {
    duration: 7,
    progress: 0,
    startedAt: null
  },
  challengeHistory: {
    7: { progress: 0, startedAt: null },
    15: { progress: 0, startedAt: null },
    30: { progress: 0, startedAt: null }
  },
  generationLog: []
};

let appState = loadState();

const ui = {};

document.addEventListener('DOMContentLoaded', () => {
  cacheDom();
  bindEvents();
  applyLanguage(appState.language);
  renderState();
});

function cacheDom() {
  ui.languageSwitch = document.getElementById('language-switch');
  ui.channelButtons = Array.from(document.querySelectorAll('.channel-btn'));
  ui.guidelineList = document.getElementById('channel-guidelines');
  ui.avatarForm = document.getElementById('avatar-form');
  ui.avatarHints = document.getElementById('avatar-hints');
  ui.contentForm = document.getElementById('content-form');
  ui.previewBtn = document.getElementById('preview-btn');
  ui.previewContent = document.getElementById('preview-content');
  ui.generateBtn = document.getElementById('generate-btn');
  ui.generationLog = document.getElementById('generation-log');
  ui.challengeButtons = Array.from(document.querySelectorAll('.challenge-btn'));
  ui.challengeProgress = document.getElementById('challenge-progress');
  ui.logProgress = document.getElementById('log-progress');
  ui.resetProgress = document.getElementById('reset-progress');
  ui.distributionForm = document.getElementById('distribution-form');
  ui.distributionNotes = document.getElementById('distribution-notes');
}

function bindEvents() {
  ui.languageSwitch.addEventListener('change', (event) => {
    updateState({ language: event.target.value });
    applyLanguage(appState.language);
    renderState();
  });

  ui.channelButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const channel = button.dataset.channel;
      updateState({ activeChannel: channel });
      renderChannels();
      refreshPreview();
    });
  });

  ui.avatarForm.addEventListener('change', (event) => {
    const { name, value } = event.target;
    updateState({ [name]: value });
    renderAvatarHints();
    refreshPreview();
  });

  ui.contentForm.addEventListener('input', (event) => {
    const { name, value } = event.target;
    updateState({
      contentDraft: {
        ...appState.contentDraft,
        [name]: value
      }
    });
  });

  ui.previewBtn.addEventListener('click', () => {
    refreshPreview();
    persistState();
  });

  ui.generateBtn.addEventListener('click', () => {
    refreshPreview();
    logGeneration();
    persistState();
  });

  ui.challengeButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const duration = Number(button.dataset.duration);
      const historyEntry = appState.challengeHistory[duration]
        ? { ...appState.challengeHistory[duration] }
        : { progress: 0, startedAt: null };
      updateState({
        activeChallenge: {
          duration,
          progress: historyEntry.progress,
          startedAt: historyEntry.startedAt
        }
      });
      renderChallenges();
    });
  });

  ui.logProgress.addEventListener('click', () => {
    const active = { ...appState.activeChallenge };
    if (!active.startedAt) {
      active.startedAt = new Date().toISOString();
    }
    if (active.progress < active.duration) {
      active.progress += 1;
    }
    appState.challengeHistory[active.duration] = { ...active };
    updateState({ activeChallenge: { ...active } });
    renderChallenges();
  });

  ui.resetProgress.addEventListener('click', () => {
    const active = { ...appState.activeChallenge };
    appState.challengeHistory[active.duration] = { progress: 0, startedAt: null };
    updateState({
      activeChallenge: {
        duration: active.duration,
        progress: 0,
        startedAt: null
      }
    });
    renderChallenges();
  });

  ui.distributionForm.addEventListener('change', (event) => {
    const { name, value } = event.target;
    const updatePayload = name === 'kpidefinition' ? { kpi: value } : { automation: value };
    updateState(updatePayload);
    renderDistribution();
  });
}

function renderState() {
  ui.languageSwitch.value = appState.language;
  renderChannels();
  renderAvatar();
  renderAvatarHints();
  renderDraft();
  refreshPreview();
  renderChallenges();
  renderGenerationLog();
  renderDistribution();
}

function renderChannels() {
  ui.channelButtons.forEach((button) => {
    button.classList.toggle('active', button.dataset.channel === appState.activeChannel);
  });
  renderGuidelines();
}

function renderGuidelines() {
  const { activeChannel, language } = appState;
  const list = channelConfigs[activeChannel]?.guidelines[language] || [];
  ui.guidelineList.innerHTML = '';
  list.forEach((item) => {
    const li = document.createElement('li');
    li.textContent = item;
    ui.guidelineList.appendChild(li);
  });
}

function renderAvatar() {
  const { persona, tone, ctaStyle } = appState;
  ui.avatarForm.persona.value = persona;
  ui.avatarForm.tone.value = tone;
  ui.avatarForm.ctaStyle.value = ctaStyle;
}

function renderAvatarHints() {
  const personaKey = appState.persona;
  const language = appState.language;
  ui.avatarHints.textContent = personaHints[personaKey]?.[language] || '';
}

function renderDraft() {
  const { hook, insight, cta } = appState.contentDraft;
  ui.contentForm.hook.value = hook;
  ui.contentForm.insight.value = insight;
  ui.contentForm.cta.value = cta;
}

function refreshPreview() {
  ui.previewContent.innerHTML = generatePreviewMarkup();
}

function generatePreviewMarkup() {
  const { contentDraft, persona, tone, ctaStyle, activeChannel, language } = appState;
  if (!contentDraft.hook && !contentDraft.insight && !contentDraft.cta) {
    return language === 'de' ? 'Noch kein Draft. Ergänze Hook, Insight oder CTA.' : 'No draft yet. Add hook, insight or CTA.';
  }

  const channelLabel = translations[language][activeChannel === 'telegram' ? 'channelTelegram' : 'channelTiktok'];
  const personaLabelKey = persona === 'coach' ? 'personaCoach' : persona === 'analyst' ? 'personaAnalyst' : 'personaStoryteller';
  const toneLabelKey =
    tone === 'direct' ? 'toneDirect' : tone === 'friendly' ? 'toneFriendly' : 'toneExpert';
  const ctaLabelKey =
    ctaStyle === 'dm' ? 'ctaDm' : ctaStyle === 'link' ? 'ctaLink' : 'ctaComment';

  const localeCopy = language === 'de'
    ? {
        sections: {
          hook: 'Hook',
          insight: 'Insight',
          cta: 'CTA'
        },
        meta: 'Kanal: {channel} · Persona: {persona} · Ton: {tone} · CTA-Modus: {cta}',
        empty: 'Noch kein Draft. Ergänze Hook, Insight oder CTA.'
      }
    : {
        sections: {
          hook: 'Hook',
          insight: 'Insight',
          cta: 'CTA'
        },
        meta: 'Channel: {channel} · Persona: {persona} · Tone: {tone} · CTA mode: {cta}',
        empty: 'No draft yet. Add hook, insight or CTA.'
      };

  const metaLine = localeCopy.meta
    .replace('{channel}', channelLabel)
    .replace('{persona}', translations[language][personaLabelKey])
    .replace('{tone}', translations[language][toneLabelKey])
    .replace('{cta}', translations[language][ctaLabelKey]);

  const renderBlock = (label, value) => `
    <section>
      <strong>${label}</strong>
      <p>${value ? sanitize(value) : '—'}</p>
    </section>
  `;

  return `
    <div class="preview-meta">${metaLine}</div>
    ${renderBlock(localeCopy.sections.hook, contentDraft.hook)}
    ${renderBlock(localeCopy.sections.insight, contentDraft.insight)}
    ${renderBlock(localeCopy.sections.cta, contentDraft.cta)}
  `;
}

function sanitize(value) {
  return value.replace(/[&<>]/g, (char) => {
    const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;' };
    return map[char] || char;
  });
}

function logGeneration() {
  const timestamp = new Date();
  const formatted = timestamp.toLocaleString(appState.language === 'de' ? 'de-DE' : 'en-US', {
    hour: '2-digit',
    minute: '2-digit',
    day: '2-digit',
    month: '2-digit'
  });
  const entry = {
    time: formatted,
    channel: appState.activeChannel,
    persona: appState.persona,
    tone: appState.tone
  };
  appState.generationLog.unshift(entry);
  appState.generationLog = appState.generationLog.slice(0, 5);
  updateState({ generationLog: appState.generationLog });
  renderGenerationLog();
}

function renderGenerationLog() {
  if (!appState.generationLog.length) {
    ui.generationLog.textContent = appState.language === 'de'
      ? 'Noch nichts generiert.'
      : 'No simulations yet.';
    return;
  }

  const locale = appState.language === 'de'
    ? {
        label: 'Letzte Simulationen',
        channel: 'Kanal',
        persona: 'Persona',
        tone: 'Ton'
      }
    : {
        label: 'Recent simulations',
        channel: 'Channel',
        persona: 'Persona',
        tone: 'Tone'
      };

  const items = appState.generationLog
    .map((entry) => `
      <li>
        <span>${entry.time}</span>
        <span>${locale.channel}: ${translations[appState.language][entry.channel === 'telegram' ? 'channelTelegram' : 'channelTiktok']}</span>
        <span>${locale.persona}: ${translations[appState.language][
          entry.persona === 'coach'
            ? 'personaCoach'
            : entry.persona === 'analyst'
            ? 'personaAnalyst'
            : 'personaStoryteller'
        ]}</span>
        <span>${locale.tone}: ${translations[appState.language][
          entry.tone === 'direct' ? 'toneDirect' : entry.tone === 'friendly' ? 'toneFriendly' : 'toneExpert'
        ]}</span>
      </li>
    `)
    .join('');

  ui.generationLog.innerHTML = `<strong>${locale.label}</strong><ul>${items}</ul>`;
}

function renderChallenges() {
  const { activeChallenge, language } = appState;
  ui.challengeButtons.forEach((button) => {
    button.classList.toggle('active', Number(button.dataset.duration) === activeChallenge.duration);
  });

  const progress = activeChallenge.progress || 0;
  const percentage = Math.min(100, Math.round((progress / activeChallenge.duration) * 100));
  const startedAt = activeChallenge.startedAt
    ? new Date(activeChallenge.startedAt).toLocaleDateString(language === 'de' ? 'de-DE' : 'en-US')
    : language === 'de'
    ? 'noch nicht gestartet'
    : 'not started yet';

  const copy = language === 'de'
    ? {
        status: `Fortschritt: ${progress}/${activeChallenge.duration} Tage`,
        started: `Start: ${startedAt}`,
        hint: 'Tipp: Poste dein Preview direkt in der Challenge-Gruppe.'
      }
    : {
        status: `Progress: ${progress}/${activeChallenge.duration} days`,
        started: `Start: ${startedAt}`,
        hint: 'Tip: Drop the preview into your challenge group immediately.'
      };

  ui.challengeProgress.innerHTML = `
    <div>${copy.status}</div>
    <div class="progress-bar"><span style="width: ${percentage}%"></span></div>
    <div>${copy.started}</div>
    <small>${copy.hint}</small>
  `;
}

function renderDistribution() {
  ui.distributionForm.automation.value = appState.automation;
  ui.distributionForm.kpidefinition.value = appState.kpi;
  const note = automationNotes[appState.automation]?.[appState.language] || '';
  ui.distributionNotes.textContent = note;
}

function applyLanguage(language) {
  const map = translations[language];
  document.documentElement.lang = language;
  if (!map) return;

  document.querySelectorAll('[data-i18n]').forEach((element) => {
    const key = element.dataset.i18n;
    if (map[key]) {
      element.textContent = map[key];
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((element) => {
    const key = element.dataset.i18nPlaceholder;
    if (map[key]) {
      element.placeholder = map[key];
    }
  });
}

function updateState(update, persist = true) {
  appState = {
    ...appState,
    ...update
  };
  if (persist) {
    persistState();
  }
}

function persistState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
  } catch (error) {
    console.error('Persist failed', error);
  }
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return deepClone(defaultState);
    const parsed = JSON.parse(raw);
    return {
      ...deepClone(defaultState),
      ...parsed,
      contentDraft: {
        ...deepClone(defaultState.contentDraft),
        ...parsed.contentDraft
      },
      activeChallenge: {
        ...deepClone(defaultState.activeChallenge),
        ...parsed.activeChallenge
      },
      challengeHistory: {
        ...deepClone(defaultState.challengeHistory),
        ...parsed.challengeHistory
      }
    };
  } catch (error) {
    console.warn('Failed to load state, fallback to default.', error);
    return deepClone(defaultState);
  }
}
