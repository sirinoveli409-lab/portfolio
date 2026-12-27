const STORAGE_KEY = 'eli_sirinov_portfolio_light_v1';

const DEFAULT_DATA = {
  name: 'Eli Şirinov',
  role: 'Oyun və Veb Proqramçısı · C# / Unity · Python · HTML/CSS/JS',
  bio: 'Salam, mən Eli. Boş vaxtlarımda və layihələrimdə real işləyən proqramlar qurmağı sevirəm — Unity-də C# ilə 3D FPS oyunlarından tutmuş, Python ilə obyekt-yönümlü sistemlərə və sadə, sürətli veb-saytlara qədər.',
  location: 'Bakı, Azərbaycan',
  contact: 'eli.sirinov@example.com',
  skills: 'C#, Unity 3D, Python, OOP, HTML5, CSS3, JavaScript, Git, Firebase, Netlify',
  photo: '',
  projects: [
    {
      tag: 'Unity · C#',
      title: '3D FPS Oyunu (PC & Mobil)',
      desc: 'Həm mobil toxunma (joystick və UI düymələri), həm də kompüter klaviatura/siçan idarəetməsini dəstəkləyən 3D first-person shooter layihəsi.',
      year: '2026',
      link: '#'
    },
    {
      tag: 'Python · OOP',
      title: 'Avtomobil İcarəsi Sistemi',
      desc: 'Obyekt-yönümlü proqramlaşdırma ilə hazırlanmış avtomobil qeydiyyatı, icarə müddəti və hesablaşma modulu.',
      year: '2026',
      link: '#'
    },
    {
      tag: 'HTML · CSS · JS',
      title: 'Şəxsi Portfolio Saytı',
      desc: 'Təmiz ağ-mavi dizaynlı, profil şəkli yükləmə və canlı redaktə imkanı verən portfolio saytı.',
      year: '2026',
      link: '#'
    }
  ]
};

let state = loadState();

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_DATA);
    return { ...structuredClone(DEFAULT_DATA), ...JSON.parse(raw) };
  } catch {
    return structuredClone(DEFAULT_DATA);
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove('show'), 2200);
}

function getInitials(name) {
  return name.trim().split(/\s+/).slice(0, 2).map(p => p[0] || '').join('').toUpperCase() || 'EŞ';
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderPortfolio() {
  document.title = state.name + ' — Proqramçı Portfoliosu';
  document.getElementById('navBrandName').textContent = state.name;
  document.getElementById('heroName').textContent = state.name;
  document.getElementById('footerName').textContent = state.name;
  document.getElementById('heroRole').textContent = state.role;
  document.getElementById('heroBio').textContent = state.bio;
  document.getElementById('heroLocation').textContent = state.location;
  document.getElementById('heroContact').textContent = state.contact;

  const img = document.getElementById('avatarImg');
  const ph = document.getElementById('avatarPlaceholder');
  const remBtn = document.getElementById('removePhotoBtn');
  if (state.photo) {
    img.src = state.photo;
    img.style.display = 'block';
    ph.style.display = 'none';
    remBtn.style.display = 'inline-block';
  } else {
    img.style.display = 'none';
    ph.style.display = 'block';
    ph.querySelector('strong').textContent = getInitials(state.name);
    remBtn.style.display = 'none';
  }

  const skillsEl = document.getElementById('skillsContainer');
  skillsEl.innerHTML = '';
  state.skills.split(',').map(s => s.trim()).filter(Boolean).forEach(skill => {
    const chip = document.createElement('span');
    chip.className = 'skill-chip';
    chip.textContent = skill;
    skillsEl.appendChild(chip);
  });

  const projEl = document.getElementById('projectsContainer');
  projEl.innerHTML = '';
  document.getElementById('projectCount').textContent = state.projects.length + ' layihə';
  state.projects.forEach(p => {
    const card = document.createElement('article');
    card.className = 'project-card';
    card.innerHTML = `
      <div>
        <div class="project-tag">${escapeHtml(p.tag)}</div>
        <h3>${escapeHtml(p.title)}</h3>
        <p>${escapeHtml(p.desc)}</p>
      </div>
      <div class="project-footer">
        <span>${escapeHtml(p.year)}</span>
        ${p.link && p.link !== '#' ? `<a href="${escapeHtml(p.link)}" target="_blank" rel="noopener">Layihəyə bax ↗</a>` : '<span>Şəxsi layihə</span>'}
      </div>
    `;
    projEl.appendChild(card);
  });

  renderPrompt();
}

function renderPrompt() {
  const projLines = state.projects.map((p, i) =>
    `${i + 1}. ${p.title} (${p.tag}, ${p.year}) — ${p.desc}`
  ).join('\n');
  document.getElementById('dynamicPrompt').textContent =
`Mənə index.html, style.css və script.js fayllarına bölünmüş, ağ fonlu və mavi toxunuşlu (#2563eb), süni intellekt şablonlarından uzaq, real bir proqramçının özü yaratmış kimi görünən portfolio saytı hazırla.

Ad və Soyad: ${state.name}
İstiqamət: ${state.role}
Şəhər: ${state.location}
Əlaqə: ${state.contact}
Haqqımda: ${state.bio}
Texnologiyalar: ${state.skills}

Layihələrim:
${projLines}`;
}

function renderEditor() {
  document.getElementById('inName').value = state.name;
  document.getElementById('inRole').value = state.role;
  document.getElementById('inBio').value = state.bio;
  document.getElementById('inLocation').value = state.location;
  document.getElementById('inContact').value = state.contact;
  document.getElementById('inSkills').value = state.skills;

  const wrap = document.getElementById('projectsEditor');
  wrap.innerHTML = '';
  state.projects.forEach((p, idx) => {
    const div = document.createElement('div');
    div.className = 'proj-item';
    div.innerHTML = `
      <div class="proj-item-head">
        <span>Layihə #${idx + 1}</span>
        <button type="button" class="btn btn-danger" data-del="${idx}">Sil</button>
      </div>
      <div class="field">
        <input type="text" data-idx="${idx}" data-key="title" placeholder="Layihənin adı" value="${escapeHtml(p.title)}" />
      </div>
      <div class="field">
        <input type="text" data-idx="${idx}" data-key="tag" placeholder="Texnologiya (məs: Unity · C#)" value="${escapeHtml(p.tag)}" />
      </div>
      <div class="field">
        <textarea data-idx="${idx}" data-key="desc" placeholder="Qısa təsvir">${escapeHtml(p.desc)}</textarea>
      </div>
      <div style="display:grid; grid-template-columns: 1fr 2fr; gap:8px;">
        <input type="text" data-idx="${idx}" data-key="year" placeholder="İl" value="${escapeHtml(p.year)}" style="background:var(--surface);border:1px solid var(--border);color:var(--text);padding:7px 10px;border-radius:7px;" />
        <input type="text" data-idx="${idx}" data-key="link" placeholder="Link (GitHub / sayt)" value="${escapeHtml(p.link)}" style="background:var(--surface);border:1px solid var(--border);color:var(--text);padding:7px 10px;border-radius:7px;" />
      </div>
    `;
    wrap.appendChild(div);
  });

  wrap.querySelectorAll('input, textarea').forEach(el => {
    el.addEventListener('input', e => {
      state.projects[Number(e.target.dataset.idx)][e.target.dataset.key] = e.target.value;
      saveState();
      renderPortfolio();
    });
  });

  wrap.querySelectorAll('[data-del]').forEach(btn => {
    btn.addEventListener('click', e => {
      state.projects.splice(Number(e.target.dataset.del), 1);
      saveState();
      renderEditor();
      renderPortfolio();
    });
  });
}

document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('view-' + btn.dataset.tab).classList.add('active');
  });
});

[['inName','name'], ['inRole','role'], ['inBio','bio'], ['inLocation','location'], ['inContact','contact'], ['inSkills','skills']].forEach(([id, key]) => {
  document.getElementById(id).addEventListener('input', e => {
    state[key] = e.target.value;
    saveState();
    renderPortfolio();
  });
});

document.getElementById('addProjectBtn').addEventListener('click', () => {
  state.projects.push({ tag: 'Yeni · Texnologiya', title: 'Yeni Layihə', desc: 'Bu layihənin qısa izahını bura yaz.', year: '2026', link: '#' });
  saveState();
  renderEditor();
  renderPortfolio();
});

document.getElementById('resetBtn').addEventListener('click', () => {
  if (!confirm('Bütün dəyişikliklər ilkin vəziyyətə qaytarılsın?')) return;
  state = structuredClone(DEFAULT_DATA);
  saveState();
  renderEditor();
  renderPortfolio();
  showToast('İlkin vəziyyətə qaytarıldı');
});

document.getElementById('photoInput').addEventListener('change', e => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    state.photo = reader.result;
    saveState();
    renderPortfolio();
    showToast('Şəkil yadda saxlanıldı');
  };
  reader.readAsDataURL(file);
});

document.getElementById('removePhotoBtn').addEventListener('click', () => {
  state.photo = '';
  saveState();
  renderPortfolio();
  showToast('Şəkil silindi');
});

document.querySelectorAll('.copy-btn').forEach(btn => {
  btn.addEventListener('click', async () => {
    const text = document.getElementById(btn.dataset.target).textContent;
    try {
      await navigator.clipboard.writeText(text);
      showToast('Prompt kopyalandı!');
    } catch {
      showToast('Kopyalamaq mümkün olmadı');
    }
  });
});

renderPortfolio();
renderEditor();
