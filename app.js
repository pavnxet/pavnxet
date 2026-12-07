'use strict';

// ── Constants ──────────────────────────────────────────
const STORAGE_KEY = 'projectMuseum_v1';
const GH_USER = 'pavnxet';
const GH_CACHE_KEY = 'pavnxet_gh_cache_v1';
const GH_CACHE_TTL_MS = 15 * 60 * 1000;
const INITIAL_VISIBLE_COUNT = 9;

// ── Verified GitHub Snapshot (Fallback / Instant Paint) ─
const DEFAULT_PROFILE = {
  public_repos: 79,
  followers: 2,
  contributions: 2594,
  updated_at: '2026-12-07'
};

const DEFAULT_GITHUB_REPOS = [
  {
    id: 'gh-duckai-api',
    name: 'duckai-api',
    url: 'https://pavnxet.github.io/duckai-api/',
    repoUrl: 'https://github.com/pavnxet/duckai-api',
    description: 'Production-hardened OpenAI-compatible API proxy and Web GUI for Duck.ai with streaming SSE support.',
    language: 'Python',
    stars: 8,
    tags: ['ai-proxy', 'fastapi', 'sse'],
    updatedAt: '2026-12-07T07:14:21Z',
    category: 'python',
    source: 'github'
  },
  {
    id: 'gh-ClearLink-PDF',
    name: 'ClearLink-PDF',
    url: 'https://pavnxet.github.io/ClearLink-PDF/',
    repoUrl: 'https://github.com/pavnxet/ClearLink-PDF',
    description: 'Client-side PDF utility using triple-sweep logic to strip hyperlinks and sensitive metadata.',
    language: 'HTML',
    stars: 0,
    tags: ['pdf', 'privacy', 'web-app'],
    updatedAt: '2026-12-05T14:52:25Z',
    category: 'deployed',
    source: 'github'
  },
  {
    id: 'gh-alfi',
    name: 'alfi',
    url: 'https://github.com/pavnxet/alfi',
    repoUrl: 'https://github.com/pavnxet/alfi',
    description: 'Non-root Android lag fixer, OEM telemetry debloater, and malware auditor via ADB.',
    language: 'Python',
    stars: 1,
    tags: ['android', 'adb', 'cli'],
    updatedAt: '2026-12-03T15:31:57Z',
    category: 'python',
    source: 'github'
  },
  {
    id: 'gh-n8n-automation-hub',
    name: 'n8n-automation-hub',
    url: 'https://github.com/pavnxet/n8n-automation-hub',
    repoUrl: 'https://github.com/pavnxet/n8n-automation-hub',
    description: 'Open hub for n8n automations with 531 built-in node schemas, MCP server, and provenance registry.',
    language: 'Python',
    stars: 0,
    tags: ['n8n', 'mcp', 'automation'],
    updatedAt: '2026-11-30T04:48:14Z',
    category: 'python',
    source: 'github'
  },
  {
    id: 'gh-learnings-for-agents',
    name: 'learnings-for-agents',
    url: 'https://github.com/pavnxet/learnings-for-agents',
    repoUrl: 'https://github.com/pavnxet/learnings-for-agents',
    description: 'GitHub repository template for AI coding assistants with tiered persistent memory and secret guardrails.',
    language: 'Python',
    stars: 1,
    tags: ['agents', 'template', 'security'],
    updatedAt: '2026-11-14T10:24:52Z',
    category: 'python',
    source: 'github'
  },
  {
    id: 'gh-freerammer',
    name: 'freerammer',
    url: 'https://pavnxet.github.io/freerammer/',
    repoUrl: 'https://github.com/pavnxet/freerammer',
    description: 'Manifest V3 Chrome extension for tab suspension, memory saving, and ad blocking across 59 locales.',
    language: 'JavaScript',
    stars: 1,
    tags: ['chrome-extension', 'manifest-v3', 'privacy'],
    updatedAt: '2026-11-04T18:26:22Z',
    category: 'extensions',
    source: 'github'
  },
  {
    id: 'gh-bilingual-exam-stitcher',
    name: 'bilingual-exam-stitcher',
    url: 'https://pavnxet.github.io/bilingual-exam-stitcher/',
    repoUrl: 'https://github.com/pavnxet/bilingual-exam-stitcher',
    description: 'Bilingual exam PDF splitter and 2-Up booklet stitcher with in-browser GitHub Pages app and CLI.',
    language: 'JavaScript',
    stars: 0,
    tags: ['pdf', 'cli', 'web-app'],
    updatedAt: '2026-10-30T15:09:31Z',
    category: 'deployed',
    source: 'github'
  },
  {
    id: 'gh-yt-silence-cutter',
    name: 'yt-silence-cutter',
    url: 'https://github.com/pavnxet/yt-silence-cutter',
    repoUrl: 'https://github.com/pavnxet/yt-silence-cutter',
    description: 'Browser extension that skips silent and low-volume segments of any video automatically.',
    language: 'JavaScript',
    stars: 1,
    tags: ['browser-extension', 'video'],
    updatedAt: '2026-10-28T16:32:12Z',
    category: 'extensions',
    source: 'github'
  },
  {
    id: 'gh-yt-video-queue',
    name: 'yt-video-queue',
    url: 'https://pavnxet.github.io/yt-video-queue/',
    repoUrl: 'https://github.com/pavnxet/yt-video-queue',
    description: 'Queue and playback manager deployed on GitHub Pages.',
    language: 'JavaScript',
    stars: 0,
    tags: ['web-app', 'youtube'],
    updatedAt: '2026-10-28T13:00:46Z',
    category: 'deployed',
    source: 'github'
  },
  {
    id: 'gh-gitstorage',
    name: 'gitstorage',
    url: 'https://gitstorage-seven.vercel.app',
    repoUrl: 'https://github.com/pavnxet/gitstorage',
    description: 'Web storage interface hosted on Vercel backed by Git repositories.',
    language: 'HTML',
    stars: 0,
    tags: ['vercel', 'storage', 'web-app'],
    updatedAt: '2026-10-22T08:04:55Z',
    category: 'deployed',
    source: 'github'
  },
  {
    id: 'gh-YT-Video-Batch-Publisher',
    name: 'YT-Video-Batch-Publisher',
    url: 'https://pavnxet.github.io/YT-Video-Batch-Publisher/',
    repoUrl: 'https://github.com/pavnxet/YT-Video-Batch-Publisher',
    description: 'Chrome and Firefox extension to batch-publish YouTube Studio drafts with live progress and dry-run preview.',
    language: 'JavaScript',
    stars: 0,
    tags: ['extension', 'youtube-studio', 'automation'],
    updatedAt: '2026-10-22T07:22:13Z',
    category: 'extensions',
    source: 'github'
  },
  {
    id: 'gh-Mimocode-ponytail',
    name: 'Mimocode-ponytail',
    url: 'https://pavnxet.github.io/Mimocode-ponytail/',
    repoUrl: 'https://github.com/pavnxet/Mimocode-ponytail',
    description: 'Lazy senior dev mode for AI coding agents enforcing YAGNI, standard libraries, and minimal diffs.',
    language: 'Python',
    stars: 4,
    tags: ['ai-agents', 'skills', 'yagni'],
    updatedAt: '2026-10-20T04:44:15Z',
    category: 'python',
    source: 'github'
  },
  {
    id: 'gh-prashn-kosh-tg-bot',
    name: 'prashn-kosh-tg-bot',
    url: 'https://github.com/pavnxet/prashn-kosh-tg-bot',
    repoUrl: 'https://github.com/pavnxet/prashn-kosh-tg-bot',
    description: 'Zero-dependency Telegram bot posting scheduled previous-year questions from a Turso/libSQL database.',
    language: 'JavaScript',
    stars: 0,
    tags: ['telegram-bot', 'turso', 'scheduler'],
    updatedAt: '2026-10-18T16:34:58Z',
    category: 'extensions',
    source: 'github'
  },
  {
    id: 'gh-simple-web-server',
    name: 'simple-web-server',
    url: 'https://pavnxet.github.io/simple-web-server/',
    repoUrl: 'https://github.com/pavnxet/simple-web-server',
    description: 'Multi-threaded HTTP web server written in C handling GET/POST and blocking directory traversal.',
    language: 'C',
    stars: 0,
    tags: ['c', 'http-server', 'systems'],
    updatedAt: '2026-10-15T11:19:40Z',
    category: 'deployed',
    source: 'github'
  },
  {
    id: 'gh-yt-slidesnap',
    name: 'yt-slidesnap',
    url: 'https://github.com/pavnxet/yt-slidesnap',
    repoUrl: 'https://github.com/pavnxet/yt-slidesnap',
    description: 'Turn lecture videos into a slide PDF at given timestamps while auto-picking unobstructed frames.',
    language: 'Python',
    stars: 1,
    tags: ['ffmpeg', 'pdf', 'cli'],
    updatedAt: '2026-10-11T09:33:35Z',
    category: 'python',
    source: 'github'
  },
  {
    id: 'gh-Milk-Bahi',
    name: 'Milk-Bahi',
    url: 'https://github.com/pavnxet/Milk-Bahi',
    repoUrl: 'https://github.com/pavnxet/Milk-Bahi',
    description: 'Local-first Capacitor Android app for tracking daily milk deliveries and expenses with PDF/CSV export.',
    language: 'JavaScript',
    stars: 5,
    tags: ['android', 'capacitor', 'local-first'],
    updatedAt: '2026-09-29T10:45:52Z',
    category: 'deployed',
    source: 'github'
  },
  {
    id: 'gh-standby-mode-pro',
    name: 'standby-mode-pro',
    url: 'https://pavnxet.github.io/standby-mode-pro/',
    repoUrl: 'https://github.com/pavnxet/standby-mode-pro',
    description: 'Responsive StandBy Smart Display and desk dashboard web application.',
    language: 'JavaScript',
    stars: 0,
    tags: ['dashboard', 'web-app'],
    updatedAt: '2026-09-07T08:36:42Z',
    category: 'deployed',
    source: 'github'
  },
  {
    id: 'gh-A1-pdf-tools',
    name: 'A1-pdf-tools',
    url: 'https://pavnxet.github.io/A1-pdf-tools/',
    repoUrl: 'https://github.com/pavnxet/A1-pdf-tools',
    description: 'Client-side PDF suite to compress, merge, watermark, clean links, and convert images to PDF.',
    language: 'HTML',
    stars: 0,
    tags: ['pdf', 'client-side', 'web-app'],
    updatedAt: '2026-07-08T10:16:25Z',
    category: 'deployed',
    source: 'github'
  },
  {
    id: 'gh-markdown-to-pdf',
    name: 'markdown-to-pdf',
    url: 'https://pavnxet.github.io/markdown-to-pdf/',
    repoUrl: 'https://github.com/pavnxet/markdown-to-pdf',
    description: 'Markdown editor with live preview, LaTeX math, Mermaid diagrams, syntax highlighting, and PDF export.',
    language: 'HTML',
    stars: 0,
    tags: ['markdown', 'latex', 'pdf'],
    updatedAt: '2026-06-15T18:55:29Z',
    category: 'deployed',
    source: 'github'
  },
  {
    id: 'gh-cryptonotes',
    name: 'cryptonotes',
    url: 'https://cryptonotes.pages.dev',
    repoUrl: 'https://github.com/pavnxet/cryptonotes',
    description: 'Client-side encrypted note sharing application built with Svelte and hosted on Cloudflare Pages.',
    language: 'Svelte',
    stars: 0,
    tags: ['svelte', 'encryption', 'cloudflare'],
    updatedAt: '2026-02-25T09:38:14Z',
    category: 'deployed',
    source: 'github'
  }
];

// ── State ──────────────────────────────────────────────
let projects = [];       // user's custom localStorage bookmarks (projectMuseum_v1)
let githubRepos = DEFAULT_GITHUB_REPOS.slice();
let activeFilter = 'all';
let showAllItems = false;
let editingId = null;
let uploadedIcon = null;

// ── DOM refs ───────────────────────────────────────────
const projectsGrid = document.getElementById('projectsGrid');
const emptyState = document.getElementById('emptyState');
const modal = document.getElementById('modal');
const modalBackdrop = document.getElementById('modalBackdrop');
const modalTitle = document.getElementById('modalTitle');
const projectForm = document.getElementById('projectForm');
const fName = document.getElementById('projectName');
const fUrl = document.getElementById('projectUrl');
const fDesc = document.getElementById('projectDesc');
const fTags = document.getElementById('projectTags');
const previewImg = document.getElementById('previewImg');
const iconPreview = document.getElementById('iconPreview');
const iconPlaceholder = document.getElementById('iconPlaceholder');
const iconUpload = document.getElementById('iconUpload');
const searchInput = document.getElementById('searchInput');
const btnExport = document.getElementById('btnExport');
const importFile = document.getElementById('importFile');

// Hub enhancement DOM refs
const btnSync = document.getElementById('btnSync');
const btnShowAll = document.getElementById('btnShowAll');
const showMoreWrap = document.getElementById('showMoreWrap');
const indexCount = document.getElementById('indexCount');
const indexSummary = document.getElementById('indexSummary');
const syncStatus = document.getElementById('syncStatus');
const syncTimestamp = document.getElementById('syncTimestamp');
const statRepos = document.getElementById('statRepos');
const statDeployed = document.getElementById('statDeployed');
const statFollowers = document.getElementById('statFollowers');
const topLangsList = document.getElementById('topLangsList');
const filterTabs = Array.from(document.querySelectorAll('.filter-tab'));

// ── Storage ────────────────────────────────────────────
function loadProjects() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY));
    projects = Array.isArray(parsed) ? parsed : [];
  } catch {
    projects = [];
  }
}

function saveProjects() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
}

// ── Export / Import helpers ────────────────────────────
function exportProjects() {
  const data = JSON.stringify(projects, null, 2);
  const blob = new Blob([data], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'projects.json';
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(a.href);
}

function importProjectsFile(file) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function (e) {
    try {
      const parsed = JSON.parse(e.target.result);
      if (!Array.isArray(parsed)) {
        alert('Invalid file: expected an array of projects.');
        return;
      }
      if (!confirm('Importing will replace your local saved bookmarks. Continue?')) return;
      projects = parsed;
      saveProjects();
      render(searchInput.value);
      alert('Bookmarks imported successfully.');
    } catch (err) {
      alert('Error parsing JSON: ' + err.message);
    }
  };
  reader.readAsText(file);
}

function tryLoadGlobalProjects() {
  fetch('projects.json', { cache: 'no-store' })
    .then(function (r) {
      if (!r.ok) return null;
      return r.json();
    })
    .then(function (data) {
      if (!data) return;
      if (Array.isArray(data) && projects.length === 0 && data.length > 0) {
        projects = data;
        saveProjects();
        render(searchInput.value);
      }
    })
    .catch(function () {
      // Optional projects.json file not present; ignore silently.
    });
}

// ── GitHub Live Hydration ──────────────────────────────
function classifyRepo(repo) {
  const text = (
    (repo.name || '') + ' ' +
    (repo.description || '') + ' ' +
    ((repo.topics || []).join(' '))
  ).toLowerCase();

  if (text.includes('extension') || text.includes('bot') || text.includes('chrome') || text.includes('telegram')) {
    return 'extensions';
  }
  if (repo.homepage && isSafeUrl(repo.homepage) && !repo.homepage.includes('github.com/pavnxet')) {
    return 'deployed';
  }
  if ((repo.language || '').toLowerCase() === 'python' || text.includes('cli') || text.includes('adb')) {
    return 'python';
  }
  return 'deployed';
}

function normalizeGitHubRepo(repo) {
  const liveUrl = repo.homepage && isSafeUrl(repo.homepage) ? repo.homepage : repo.html_url;
  const topics = Array.isArray(repo.topics) ? repo.topics.slice(0, 3) : [];
  return {
    id: 'gh-' + repo.name,
    name: repo.name,
    url: liveUrl,
    repoUrl: repo.html_url,
    description: repo.description || 'Repository maintained by @pavnxet.',
    language: repo.language || 'Text',
    stars: repo.stargazers_count || 0,
    tags: topics.length > 0 ? topics : (repo.language ? [repo.language.toLowerCase()] : []),
    updatedAt: repo.updated_at || '',
    category: classifyRepo(repo),
    source: 'github'
  };
}

function updateTelemetry(user, repos, modeLabel) {
  if (statRepos && typeof user.public_repos === 'number') {
    statRepos.textContent = String(user.public_repos);
  }
  if (statFollowers && typeof user.followers === 'number') {
    statFollowers.textContent = String(user.followers);
  }

  const deployedCount = repos.filter(function (r) {
    return r.url && r.url !== r.repoUrl;
  }).length;
  if (statDeployed) {
    statDeployed.textContent = String(deployedCount);
  }

  // Aggregate top languages across non-fork repositories
  const langCounts = {};
  repos.forEach(function (r) {
    if (!r.language || r.language === 'Text') return;
    langCounts[r.language] = (langCounts[r.language] || 0) + 1;
  });

  const sortedLangs = Object.entries(langCounts)
    .sort(function (a, b) { return b[1] - a[1]; })
    .slice(0, 6);

  if (topLangsList && sortedLangs.length > 0) {
    topLangsList.innerHTML = sortedLangs
      .map(function (entry) {
        return '<li class="lang-item"><span>' + escHtml(entry[0]) + '</span><span class="lang-count">' + escHtml(entry[1]) + '</span></li>';
      })
      .join('');
  }

  if (syncStatus) {
    syncStatus.textContent = modeLabel;
  }
  if (syncTimestamp) {
    syncTimestamp.textContent = new Date().toISOString().slice(0, 10);
  }
}

async function fetchGitHubData(forceRefresh) {
  if (!forceRefresh) {
    try {
      const cached = JSON.parse(sessionStorage.getItem(GH_CACHE_KEY));
      if (cached && Date.now() - cached.ts < GH_CACHE_TTL_MS && Array.isArray(cached.repos)) {
        githubRepos = cached.repos;
        updateTelemetry(cached.user || DEFAULT_PROFILE, githubRepos, 'Cached live sync');
        render(searchInput.value);
        return;
      }
    } catch {
      // Ignore invalid cache.
    }
  }

  if (btnSync) btnSync.setAttribute('aria-busy', 'true');
  if (syncStatus) syncStatus.textContent = 'Syncing GitHub API';

  try {
    const [userRes, reposRes] = await Promise.all([
      fetch('https://api.github.com/users/' + GH_USER, { headers: { Accept: 'application/vnd.github+json' } }),
      fetch('https://api.github.com/users/' + GH_USER + '/repos?per_page=100&sort=updated', { headers: { Accept: 'application/vnd.github+json' } })
    ]);

    if (!userRes.ok || !reposRes.ok) {
      throw new Error('GitHub API status ' + userRes.status + '/' + reposRes.status);
    }

    const userData = await userRes.json();
    const rawRepos = await reposRes.json();

    const filteredRepos = rawRepos
      .filter(function (r) { return !r.fork && r.name !== GH_USER; })
      .map(normalizeGitHubRepo);

    if (filteredRepos.length > 0) {
      githubRepos = filteredRepos;
      updateTelemetry(userData, githubRepos, 'Live GitHub API');
      try {
        sessionStorage.setItem(GH_CACHE_KEY, JSON.stringify({
          ts: Date.now(),
          user: { public_repos: userData.public_repos, followers: userData.followers },
          repos: githubRepos
        }));
      } catch {
        // Ignore sessionStorage quota issues.
      }
      render(searchInput.value);
    }
  } catch {
    updateTelemetry(DEFAULT_PROFILE, githubRepos, 'Verified snapshot');
  } finally {
    if (btnSync) btnSync.removeAttribute('aria-busy');
  }
}

// ── Utilities ──────────────────────────────────────────
function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

function faviconUrl(rawUrl) {
  try {
    const { hostname } = new URL(rawUrl);
    if (!hostname) return null;
    return 'https://www.google.com/s2/favicons?domain=' + encodeURIComponent(hostname) + '&sz=64';
  } catch {
    return null;
  }
}

function isSafeUrl(url) {
  try {
    const { protocol } = new URL(url);
    return protocol === 'http:' || protocol === 'https:';
  } catch {
    return false;
  }
}

function initialSvg(name) {
  const initial = (name || '?').charAt(0).toUpperCase();
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64">' +
    '<rect width="64" height="64" rx="8" fill="#1e222b"/>' +
    '<text x="32" y="42" font-family="system-ui,sans-serif" font-size="26" font-weight="500" ' +
    'text-anchor="middle" fill="#e8b86d">' + escHtml(initial) + '</text>' +
    '</svg>';
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}

function escHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatDate(iso) {
  if (!iso) return 'Custom';
  return String(iso).slice(0, 10);
}

// ── Render ─────────────────────────────────────────────
function getFilteredItems(query) {
  const q = (query || '').trim().toLowerCase();

  const customItems = projects.map(function (p) {
    return {
      id: p.id,
      name: p.name,
      url: p.url,
      repoUrl: null,
      description: p.description || '',
      language: 'Bookmark',
      stars: 0,
      tags: p.tags || [],
      icon: p.icon || null,
      updatedAt: p.updatedAt || p.createdAt || '',
      category: 'bookmarks',
      source: 'custom'
    };
  });

  let combined;
  if (activeFilter === 'bookmarks') {
    combined = customItems;
  } else if (activeFilter === 'all') {
    combined = customItems.concat(githubRepos);
  } else {
    combined = githubRepos.filter(function (r) {
      return r.category === activeFilter;
    });
  }

  if (!q) return combined;

  return combined.filter(function (item) {
    return (
      item.name.toLowerCase().includes(q) ||
      (item.description || '').toLowerCase().includes(q) ||
      (item.language || '').toLowerCase().includes(q) ||
      (item.tags || []).some(function (t) { return t.toLowerCase().includes(q); })
    );
  });
}

function render(filter) {
  const q = typeof filter === 'string' ? filter : searchInput.value;
  const fullList = getFilteredItems(q);

  const shouldCap = !showAllItems && !q.trim() && fullList.length > INITIAL_VISIBLE_COUNT;
  const list = shouldCap ? fullList.slice(0, INITIAL_VISIBLE_COUNT) : fullList;

  projectsGrid.innerHTML = '';

  if (indexCount) {
    indexCount.textContent = fullList.length + (fullList.length === 1 ? ' item' : ' items');
  }
  if (indexSummary) {
    const labelMap = {
      all: 'Showing all repositories and local bookmarks',
      deployed: 'Showing live web deployments',
      extensions: 'Showing browser extensions and Telegram bots',
      python: 'Showing Python tools, proxies, and CLI utilities',
      bookmarks: 'Showing custom bookmarks saved in this browser'
    };
    indexSummary.textContent = labelMap[activeFilter] || labelMap.all;
  }

  if (showMoreWrap && btnShowAll) {
    if (shouldCap) {
      showMoreWrap.hidden = false;
      btnShowAll.textContent = 'Show all ' + fullList.length + ' items';
    } else {
      showMoreWrap.hidden = true;
    }
  }

  if (list.length === 0) {
    emptyState.classList.add('visible');
  } else {
    emptyState.classList.remove('visible');
    list.forEach(function (item) {
      projectsGrid.appendChild(makeCard(item));
    });
  }
}

function makeCard(item) {
  const safeUrl = isSafeUrl(item.url) ? item.url : '#';
  const isCustom = item.source === 'custom';
  const iconSrc = item.icon || (isCustom ? faviconUrl(item.url) : null) || initialSvg(item.name);

  const tags = (item.tags || [])
    .slice(0, 3)
    .map(function (t) {
      return '<span class="tag' + (isCustom ? ' tag--custom' : '') + '">' + escHtml(t) + '</span>';
    })
    .join('');

  const card = document.createElement('article');
  card.className = 'project-card';

  const actionsHtml = isCustom
    ? '<div class="card-actions">' +
        '<button type="button" class="btn-card-action" data-id="' + escHtml(item.id) + '" data-action="edit" title="Edit bookmark" aria-label="Edit ' + escHtml(item.name) + '">' +
          '<svg class="btn-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M11.5 2.5 13.5 4.5 5.5 12.5H3.5v-2l8-8Z" stroke-linejoin="round"/></svg>' +
        '</button>' +
        '<button type="button" class="btn-card-action delete" data-id="' + escHtml(item.id) + '" data-action="delete" title="Delete bookmark" aria-label="Delete ' + escHtml(item.name) + '">' +
          '<svg class="btn-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M3.5 4.5h9M6 4.5V3h4v1.5M5 4.5l.5 8.5h5l.5-8.5" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
        '</button>' +
      '</div>'
    : '';

  const metaLabel = isCustom
    ? 'Saved locally'
    : escHtml(item.language) + (item.stars > 0 ? ' / ' + escHtml(item.stars) + ' stars' : '');

  card.innerHTML =
    actionsHtml +
    '<a class="card-link" href="' + escHtml(safeUrl) + '" target="_blank" rel="noopener noreferrer">' +
      '<div class="card-header-row">' +
        '<div class="card-icon">' +
          '<img src="' + escHtml(iconSrc) + '" width="40" height="40" alt="" data-name="' + escHtml(item.name) + '" data-fallback="pending" />' +
        '</div>' +
        '<h3 class="card-title">' + escHtml(item.name) + '</h3>' +
      '</div>' +
      '<div class="card-body">' +
        (item.description ? '<p class="card-desc">' + escHtml(item.description) + '</p>' : '') +
        '<p class="card-url">' + escHtml(item.url.replace(/^https?:\/\//, '')) + '</p>' +
        (tags ? '<div class="card-tags">' + tags + '</div>' : '') +
      '</div>' +
      '<div class="card-footer-row">' +
        '<span class="card-meta-mono">' + metaLabel + ' / ' + escHtml(formatDate(item.updatedAt)) + '</span>' +
        '<span class="card-open" aria-hidden="true">' +
          '<span>Open</span>' +
          '<svg class="btn-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 11 11 5M6 5h5v5" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
        '</span>' +
      '</div>' +
    '</a>';

  const img = card.querySelector('img');
  if (img) {
    img.addEventListener('error', function () {
      if (this.dataset.fallback === 'pending') {
        this.dataset.fallback = 'done';
        this.src = initialSvg(this.dataset.name || '?');
      }
    });
  }

  if (isCustom) {
    const editBtn = card.querySelector('[data-action="edit"]');
    const delBtn = card.querySelector('[data-action="delete"]');
    if (editBtn) {
      editBtn.addEventListener('click', function (e) {
        e.preventDefault();
        openEdit(item.id);
      });
    }
    if (delBtn) {
      delBtn.addEventListener('click', function (e) {
        e.preventDefault();
        deleteProject(item.id);
      });
    }
  }

  return card;
}

// ── Icon preview helpers ───────────────────────────────
function showIconPreview(src) {
  previewImg.src = src;
  previewImg.classList.add('show');
  iconPlaceholder.style.display = 'none';
}

function clearIconPreview() {
  previewImg.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='52' height='52' viewBox='0 0 52 52'%3E%3C/svg%3E";
  previewImg.classList.remove('show');
  iconPlaceholder.style.display = '';
}

// ── Modal open / close ────────────────────────────────
function openModal() {
  modal.classList.add('open');
  modalBackdrop.classList.add('open');
  document.body.style.overflow = 'hidden';
  setTimeout(function () { fName.focus(); }, 60);
}

function closeModal() {
  modal.classList.remove('open');
  modalBackdrop.classList.remove('open');
  document.body.style.overflow = '';
  clearValidation();
}

function openAdd() {
  editingId = null;
  uploadedIcon = null;
  modalTitle.textContent = 'Add bookmark';
  projectForm.reset();
  clearIconPreview();
  openModal();
}

function openEdit(id) {
  const p = projects.find(function (x) { return x.id === id; });
  if (!p) return;
  editingId = id;
  uploadedIcon = p.icon || null;
  modalTitle.textContent = 'Edit bookmark';
  fName.value = p.name;
  fUrl.value = p.url;
  fDesc.value = p.description || '';
  fTags.value = (p.tags || []).join(', ');

  const preview = p.icon || faviconUrl(p.url);
  if (preview) {
    showIconPreview(preview);
  } else {
    clearIconPreview();
  }
  openModal();
}

// ── CRUD ──────────────────────────────────────────────
function deleteProject(id) {
  if (!confirm('Delete this bookmark?')) return;
  projects = projects.filter(function (p) { return p.id !== id; });
  saveProjects();
  render(searchInput.value);
}

// ── Form validation ───────────────────────────────────
function clearValidation() {
  fName.classList.remove('invalid');
  fUrl.classList.remove('invalid');
}

function validateForm(name, url) {
  let ok = true;
  if (!name) {
    fName.classList.add('invalid');
    ok = false;
  } else {
    fName.classList.remove('invalid');
  }

  if (!url || !isSafeUrl(url)) {
    fUrl.classList.add('invalid');
    if (!url) {
      fUrl.setCustomValidity('Please enter a URL');
    } else {
      fUrl.setCustomValidity('URL must start with http:// or https://');
    }
    ok = false;
  } else {
    fUrl.classList.remove('invalid');
    fUrl.setCustomValidity('');
  }
  return ok;
}

// ── Filter tab switcher ───────────────────────────────
function setFilter(nextFilter) {
  activeFilter = nextFilter;
  showAllItems = false;
  filterTabs.forEach(function (tab) {
    const selected = tab.dataset.filter === nextFilter;
    tab.setAttribute('aria-selected', selected ? 'true' : 'false');
    tab.setAttribute('tabindex', selected ? '0' : '-1');
  });
  render(searchInput.value);
}

// ── Event listeners ───────────────────────────────────
document.getElementById('btnAdd').addEventListener('click', openAdd);
document.getElementById('btnClose').addEventListener('click', closeModal);
document.getElementById('btnCancel').addEventListener('click', closeModal);
modalBackdrop.addEventListener('click', closeModal);

document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape' && modal.classList.contains('open')) {
    closeModal();
    return;
  }
  const tag = (document.activeElement && document.activeElement.tagName || '').toLowerCase();
  const isTyping = tag === 'input' || tag === 'textarea';
  if (!isTyping && (e.key === '/' || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k'))) {
    e.preventDefault();
    searchInput.focus();
  }
});

filterTabs.forEach(function (tab, index) {
  tab.addEventListener('click', function () {
    setFilter(tab.dataset.filter);
  });
  tab.addEventListener('keydown', function (e) {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const nextIndex = e.key === 'ArrowRight'
      ? (index + 1) % filterTabs.length
      : (index - 1 + filterTabs.length) % filterTabs.length;
    filterTabs[nextIndex].focus();
    setFilter(filterTabs[nextIndex].dataset.filter);
  });
});

if (btnSync) {
  btnSync.addEventListener('click', function () {
    fetchGitHubData(true);
  });
}

if (btnShowAll) {
  btnShowAll.addEventListener('click', function () {
    showAllItems = true;
    render(searchInput.value);
  });
}

if (btnExport) {
  btnExport.addEventListener('click', exportProjects);
}

if (importFile) {
  importFile.addEventListener('change', function (e) {
    const file = e.target.files[0];
    importProjectsFile(file);
    e.target.value = '';
  });
}

document.getElementById('btnFetchIcon').addEventListener('click', function () {
  const url = fUrl.value.trim();
  if (!url) {
    fUrl.focus();
    fUrl.classList.add('invalid');
    return;
  }
  const src = faviconUrl(url);
  if (!src) {
    alert('Could not determine domain. Make sure the URL is valid.');
    return;
  }
  uploadedIcon = null;
  showIconPreview(src);
});

iconUpload.addEventListener('change', function (e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function (ev) {
    uploadedIcon = ev.target.result;
    showIconPreview(uploadedIcon);
  };
  reader.readAsDataURL(file);
  e.target.value = '';
});

document.getElementById('btnClearIcon').addEventListener('click', function () {
  uploadedIcon = null;
  clearIconPreview();
});

searchInput.addEventListener('input', function (e) {
  render(e.target.value);
});

fName.addEventListener('input', function () { this.classList.remove('invalid'); });
fUrl.addEventListener('input', function () {
  this.classList.remove('invalid');
  this.setCustomValidity('');
});

projectForm.addEventListener('submit', function (e) {
  e.preventDefault();
  const name = fName.value.trim();
  const url = fUrl.value.trim();

  if (!validateForm(name, url)) return;

  const tags = fTags.value
    .split(',')
    .map(function (t) { return t.trim(); })
    .filter(Boolean);

  if (editingId) {
    const idx = projects.findIndex(function (p) { return p.id === editingId; });
    if (idx !== -1) {
      projects[idx] = {
        id: editingId,
        name: name,
        url: url,
        description: fDesc.value.trim(),
        tags: tags,
        icon: uploadedIcon || null,
        createdAt: projects[idx].createdAt,
        updatedAt: new Date().toISOString()
      };
    }
  } else {
    projects.unshift({
      id: uid(),
      name: name,
      url: url,
      description: fDesc.value.trim(),
      tags: tags,
      icon: uploadedIcon || null,
      createdAt: new Date().toISOString()
    });
    setFilter('bookmarks');
  }

  saveProjects();
  render(searchInput.value);
  closeModal();
});

// ── Init ──────────────────────────────────────────────
loadProjects();
render();
fetchGitHubData(false);
