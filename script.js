// =========================================================
// Portfolio Interactivity — Caesar Vawwaz Alvairuz Hidayat
// =========================================================

const PROJECTS = {
  website: {
    id: 'website',
    title: 'Landing Page & Website Kabah Tour',
    category: 'Website',
    categoryBadge: 'Web & Conversion',
    year: '2026',
    client: 'Kabah Tour Travel Haji & Umrah',
    image: 'asset/project_website.png',
    imageAlt: 'Mockup laptop website landing page Kabah Tour',
    externalUrl: 'https://kabahtour.my.id',
    externalLabel: 'Kunjungi Website',
    summary:
      'Merancang website landing page resmi bertema hitam-emas elegan untuk memperkuat kredibilitas travel haji & umrah sekaligus mengarahkan pengunjung langsung ke konsultasi WhatsApp.',
    challenge:
      'Calon jamaah membutuhkan informasi paket, fasilitas, dan jaminan kepercayaan yang ringkas, mudah diakses dari HP, serta memiliki alur konsultasi yang jelas tanpa membingungkan.',
    solution: [
      'Menyusun hierarki copywriting persuasif mulai dari hero ("Wujudkan Niat Suci Menuju Baitullah") hingga section keunggulan dan testimoni.',
      'Menempatkan CTA konsultasi WhatsApp yang kontras di header dan area utama agar mendorong konversi cepat.',
      'Mengoptimalkan tampilan responsif desktop & mobile serta struktur navigasi yang rapi.'
    ],
    metrics: [
      { label: 'Fokus Utama', value: 'Lead Generation' },
      { label: 'CTA Utama', value: 'WhatsApp Funnel' },
      { label: 'Estetika', value: 'Premium Dark Gold' }
    ]
  },
  social: {
    id: 'social',
    title: 'Manajemen Konten Instagram @kab.ahtour',
    category: 'Social Media',
    categoryBadge: 'Social Media Marketing',
    year: '2026',
    client: 'Kabah Tour (@kab.ahtour)',
    image: 'asset/project_sosialmedia.png',
    imageAlt: 'Kolase 9 konten feed Instagram Kabah Tour',
    externalUrl: 'https://www.instagram.com/kab.ahtour/',
    externalLabel: 'Lihat Instagram @kab.ahtour',
    summary:
      'Mengelola strategi konten visual dan copywriting feed Instagram @kab.ahtour untuk membangun kedekatan emosional, edukasi seputar ibadah umrah/haji, dan konsistensi branding.',
    challenge:
      'Feed media sosial travel religi perlu seimbang antara nuansa spiritual yang menyentuh, informasi praktis yang terpercaya, dan ajakan bertindak (soft-selling) yang tidak terasa memaksa.',
    solution: [
      'Menyusun content pillar terstruktur: Edukasi Umrah & Haji, Pengingat & Doa, Tanya-Jawab Interaktif, serta Promosi Paket.',
      'Menjaga konsistensi visual (palet emas, hitam, hijau & putih) dan penempatan info kontak admin yang mudah dibaca.',
      'Menulis caption storytelling dengan hashtag tertarget untuk memperluas jangkauan organik.'
    ],
    metrics: [
      { label: 'Content Pillar', value: '4 Kategori' },
      { label: 'Platform', value: 'Instagram Feed' },
      { label: 'Tujuan', value: 'Awareness & Trust' }
    ]
  },
  artikel: {
    id: 'artikel',
    title: 'Artikel SEO: Pentingnya Kepercayaan Travel Haji & Umrah',
    category: 'Artikel & SEO',
    categoryBadge: 'SEO & Content Writing',
    year: '2026',
    client: 'Blog Resmi kabahtour.my.id',
    image: 'asset/project_artikel.png',
    imageAlt: 'Mockup artikel blog Pentingnya Kepercayaan dalam Memilih Travel Haji dan Umrah',
    externalUrl: 'https://kabahtour.my.id/pentingnya-kepercayaan-travel-haji-umrah/',
    externalLabel: 'Baca Artikel Lengkap',
    summary:
      'Menulis artikel blog edukatif dan SEO-friendly untuk menjawab keraguan calon jamaah dalam memilih biro perjalanan haji dan umrah yang amanah serta terpercaya.',
    challenge:
      'Banyak calon jamaah khawatir terkait legalitas dan transparansi biro travel. Diperlukan artikel informatif yang mampu membangun rasa aman sekaligus mendukung pencarian organik di Google.',
    solution: [
      'Riset keyword relevan seputar tips memilih travel haji dan umrah yang terpercaya.',
      'Struktur heading jelas (H1–H3), paragraf ringkas, dan nada bahasa yang menenangkan serta profesional.',
      'Integrasi internal link ke halaman layanan utama Kabah Tour untuk membantu perjalanan pembaca.'
    ],
    metrics: [
      { label: 'Format', value: 'Long-form SEO' },
      { label: 'Target Audiens', value: 'Calon Jamaah' },
      { label: 'Peran', value: 'Trust Building' }
    ]
  },
  tiktok: {
    id: 'tiktok',
    title: 'Video Pendek TikTok — #RinduBaitullah',
    category: 'Video & Ads',
    categoryBadge: 'Short-Form Video',
    year: '2026',
    client: 'Kabah Tour',
    image: null,
    externalUrl: '#video-showcase',
    externalLabel: 'Putar Video di Halaman',
    closeOnExternal: true,
    summary:
      'Konsep dan publikasi konten video vertikal 9:16 bernuansa emosional & doa di depan Ka\'bah untuk memicu keterlibatan organik (komentar "Aamiin", share, dan save) di TikTok.',
    challenge:
      'Di platform short-form video, 3 detik pertama menentukan apakah penonton bertahan atau melewati konten. Konten religi harus terasa tulus dan hangat agar mudah dibagikan.',
    solution: [
      'Menggunakan hook emosional yang dekat dengan kerinduan banyak muslim terhadap Tanah Suci.',
      'Menulis deskripsi dan kombinasi hashtag tematik (#RinduBaitullah #ImpianUmrah #TanahSuci #KabahTour #UmrahBersama #DoaMuslim).',
      'Mengarahkan momentum interaksi komentar menuju awareness brand Kabah Tour.'
    ],
    metrics: [
      { label: 'Format', value: 'Vertikal 9:16' },
      { label: 'Strategi', value: 'Emotional Hook' },
      { label: 'Platform', value: 'TikTok' }
    ]
  },
  ads: {
    id: 'ads',
    title: 'Strategi Funnel & Iklan Umrah (Meta Ads)',
    category: 'Video & Ads',
    categoryBadge: 'Paid Ads Case Study',
    year: '2026',
    client: 'Konsep Kampanye Travel Religi',
    image: null,
    externalUrl: 'https://wa.me/6285600122008?text=Halo%20Caesar%2C%20saya%20ingin%20diskusi%20tentang%20strategi%20iklan%20dan%20funnel%20digital.',
    externalLabel: 'Diskusikan Strategi Serupa',
    summary:
      'Perancangan alur full-funnel iklan digital (Awareness → Consideration → Conversion) untuk menangkap prospek jamaah potensial dan mengoptimalkan biaya per pesan WhatsApp.',
    challenge:
      'Iklan langsung berjualan paket umrah berisiko menghasilkan biaya lead tinggi jika audiens belum mengenal brand atau belum memahami keunggulannya.',
    solution: [
      'Top Funnel: Konten video & edukasi singkat untuk mengumpulkan audiens hangat yang menonton dan berinteraksi.',
      'Middle Funnel: Retargeting dengan konten legalitas, fasilitas, dan cerita keberangkatan jamaah.',
      'Bottom Funnel: Iklan Click-to-WhatsApp dengan copywriting penawaran jelas dan pesan pembuka otomatis.'
    ],
    metrics: [
      { label: 'Struktur', value: '3-Stage Funnel' },
      { label: 'Tujuan', value: 'Click-to-WA' },
      { label: 'Evaluasi', value: 'CTR, CPC & CPL' }
    ]
  },
  waFunnel: {
    id: 'waFunnel',
    title: 'Copywriting & Alur Closing WhatsApp',
    category: 'Artikel & SEO',
    categoryBadge: 'Conversion Optimization',
    year: '2026',
    client: 'Konsep Optimasi Penjualan',
    image: null,
    externalUrl: 'https://wa.me/6285600122008?text=Halo%20Caesar%2C%20saya%20tertarik%20optimasi%20copywriting%20dan%20closing%20WhatsApp.',
    externalLabel: 'Konsultasi via WhatsApp',
    summary:
      'Penyusunan skrip balasan ramah, template follow-up terstruktur, dan micro-copy di landing page agar lebih banyak pengunjung yang masuk ke chat lalu berubah menjadi pendaftar.',
    challenge:
      'Sering kali leads yang sudah masuk via website atau iklan tidak lanjut mendaftar karena respon terlalu lama, penjelasan kurang runtut, atau tidak ada follow-up yang sopan.',
    solution: [
      'Membuat template pesan pembuka otomatis yang langsung memetakan kebutuhan calon jamaah.',
      'Menyusun panduan FAQ ringkas (jadwal, estimasi biaya, kelengkapan dokumen) agar admin merespon cepat & konsisten.',
      'Menjadwalkan urutan follow-up H+1, H+3, dan H+7 yang bernilai tambah tanpa terkesan spam.'
    ],
    metrics: [
      { label: 'Fokus', value: 'Chat-to-Close' },
      { label: 'Asset', value: 'Script & FAQ' },
      { label: 'Follow-Up', value: '3 Tahap Sopan' }
    ]
  }
};

// Render ilustrasi fallback bergaya editorial untuk modal proyek tanpa file raster
function createEditorialVisual(project) {
  const accentLabel = project.categoryBadge.toUpperCase();
  const safeTitle = project.title.replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return `
    <div class="w-full h-56 sm:h-64 rounded-xl bg-[#111111] text-white p-6 flex flex-col justify-between border-2 border-[#111111] relative overflow-hidden">
      <div class="absolute inset-0 opacity-20" style="background-image: linear-gradient(to right, rgba(255,255,255,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.18) 1px, transparent 1px); background-size: 24px 24px;"></div>
      <div class="relative z-10 flex items-center justify-between">
        <span class="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full bg-[#ef233c] text-white">${accentLabel}</span>
        <span class="text-xs font-semibold text-white/60">${project.year}</span>
      </div>
      <div class="relative z-10">
        <p class="font-display text-2xl sm:text-3xl leading-tight">${safeTitle}</p>
        <p class="text-sm text-white/70 mt-2">${project.client}</p>
      </div>
    </div>
  `;
}

document.addEventListener('DOMContentLoaded', () => {
  // 1. Sticky Navbar shadow & blur on scroll
  const header = document.getElementById('site-header');
  const toggleHeaderState = () => {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 18);
  };
  toggleHeaderState();
  window.addEventListener('scroll', toggleHeaderState, { passive: true });

  // 2. Mobile Hamburger Menu
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileLinks = mobileMenu ? mobileMenu.querySelectorAll('a') : [];

  const setMenuOpen = (open) => {
    if (!menuBtn || !mobileMenu) return;
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.classList.toggle('menu-open', open);
    mobileMenu.classList.toggle('hidden', !open);
  };

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      const isOpen = menuBtn.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!isOpen);
    });

    mobileLinks.forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });

    document.addEventListener('click', (event) => {
      const clickedInside = menuBtn.contains(event.target) || mobileMenu.contains(event.target);
      if (!clickedInside && menuBtn.getAttribute('aria-expanded') === 'true') {
        setMenuOpen(false);
      }
    });
  }

  // 3. Scroll Reveal Animations (Intersection Observer)
  const revealItems = document.querySelectorAll('.reveal');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReduced || !('IntersectionObserver' in window)) {
    revealItems.forEach((el) => el.classList.add('in-view'));
  } else {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealItems.forEach((el) => observer.observe(el));
  }

  // 4. Active nav link highlighting saat scroll
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  if ('IntersectionObserver' in window && sections.length && navLinks.length) {
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              const match = link.getAttribute('href') === `#${id}`;
              link.classList.toggle('active', match);
            });
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    sections.forEach((sec) => spyObserver.observe(sec));
  }

  // 5. Filter Portofolio
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selected = btn.dataset.filter;
      filterBtns.forEach((b) => {
        b.classList.toggle('active', b === btn);
        b.setAttribute('aria-pressed', String(b === btn));
      });

      projectCards.forEach((card) => {
        const category = card.dataset.category;
        const show = selected === 'all' || category === selected;
        card.classList.toggle('is-hidden', !show);
        if (show) {
          card.classList.add('in-view');
        }
      });
    });
  });

  // 6. Modal Detail Proyek
  const modal = document.getElementById('project-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalBody = document.getElementById('modal-body');
  let lastTrigger = null;

  const openModal = (projectId, triggerEl) => {
    const project = PROJECTS[projectId];
    if (!project || !modal || !modalBody) return;
    lastTrigger = triggerEl || null;

    const mediaHtml = project.image
      ? `<div class="rounded-xl overflow-hidden border-2 border-[#111111] bg-[#e9e9e6]">
           <img src="${project.image}" alt="${project.imageAlt}" class="w-full max-h-[340px] object-cover object-center" />
         </div>`
      : createEditorialVisual(project);

    const solutionItems = project.solution
      .map(
        (item) =>
          `<li class="flex items-start gap-2.5 text-sm text-[#333331] leading-relaxed">
             <span class="mt-1.5 w-2 h-2 rounded-full bg-[#ef233c] shrink-0"></span>
             <span>${item}</span>
           </li>`
      )
      .join('');

    const metricsHtml = project.metrics
      .map(
        (m) =>
          `<div class="rounded-lg border border-[#111111]/15 bg-[#f7f7f5] px-3 py-2.5">
             <p class="text-[11px] font-semibold uppercase tracking-wider text-[#666663]">${m.label}</p>
             <p class="text-sm font-extrabold text-[#111111] mt-0.5">${m.value}</p>
           </div>`
      )
      .join('');

    const isExternal = project.externalUrl.startsWith('http');
    const externalAttrs = isExternal ? 'target="_blank" rel="noopener noreferrer"' : '';
    const externalActionAttr = project.closeOnExternal ? 'data-close-modal="true"' : '';

    modalBody.innerHTML = `
      <div class="space-y-5">
        <div class="flex flex-wrap items-center gap-2">
          <span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#111111] text-white">
            ${project.categoryBadge}
          </span>
          <span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold border border-[#111111]/20 text-[#4a4a48]">
            ${project.year}
          </span>
          <span class="text-xs font-semibold text-[#5e5e5b]">${project.client}</span>
        </div>

        <h3 id="modal-title" class="font-display text-2xl sm:text-3xl leading-tight text-[#111111]">
          ${project.title}
        </h3>

        ${mediaHtml}

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          ${metricsHtml}
        </div>

        <div class="space-y-2">
          <h4 class="text-xs font-extrabold uppercase tracking-widest text-[#ef233c]">Ringkasan</h4>
          <p class="text-sm sm:text-[15px] text-[#2e2e2c] leading-relaxed">${project.summary}</p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
          <div class="rounded-xl border border-[#111111]/15 bg-[#fafaf8] p-4">
            <h4 class="text-xs font-extrabold uppercase tracking-widest text-[#111111] mb-2">Tantangan</h4>
            <p class="text-sm text-[#424240] leading-relaxed">${project.challenge}</p>
          </div>
          <div class="rounded-xl border border-[#111111]/15 bg-[#fafaf8] p-4">
            <h4 class="text-xs font-extrabold uppercase tracking-widest text-[#111111] mb-2">Strategi & Eksekusi</h4>
            <ul class="space-y-2">${solutionItems}</ul>
          </div>
        </div>

        <div class="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#111111]/12">
          <button type="button" data-close-modal="true" class="px-4 py-2.5 rounded-lg border-2 border-[#111111]/20 text-sm font-bold text-[#111111] hover:border-[#111111] transition-colors">
            Tutup
          </button>
          <a href="${project.externalUrl}" ${externalAttrs} ${externalActionAttr} class="btn-editorial inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#111111] text-white text-sm font-bold">
            <span>${project.externalLabel}</span>
            <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M7 17L17 7"></path>
              <path d="M7 7h10v10"></path>
            </svg>
          </a>
        </div>
      </div>
    `;

    modalBody.querySelectorAll('[data-close-modal="true"]').forEach((el) => {
      el.addEventListener('click', closeModal);
    });

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (modalCloseBtn) modalCloseBtn.focus();
  };

  const closeModal = () => {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
  };

  document.querySelectorAll('[data-project-open]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openModal(btn.dataset.projectOpen, btn);
    });
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeModal);
  }

  if (modal) {
    modal.addEventListener('click', (event) => {
      if (event.target === modal) closeModal();
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal && modal.classList.contains('open')) {
      closeModal();
    }
  });

  // 7. Tahun otomatis di footer (fallback 2026)
  const yearEl = document.getElementById('footer-year');
  if (yearEl) {
    const nowYear = new Date().getFullYear();
    yearEl.textContent = nowYear >= 2026 ? String(nowYear) : '2026';
  }
});
