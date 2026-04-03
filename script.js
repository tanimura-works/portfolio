/* ===========================
   script.js — Portfolio interactions
=========================== */
 
document.addEventListener('DOMContentLoaded', () => {
 
  // ===========================
  // スクロール検知 — 要素のフェードイン
  // ===========================
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
 
  // セクション内の主要要素にrevealクラスを自動付与
  const revealTargets = document.querySelectorAll(
    '.about-grid, .about-card, .award-badge, .about-text, ' +
    '.skill-category, .service-card, .work-item, ' +
    '.contact-catch, .contact-sub, .platform-card, .contact-note'
  );
 
  revealTargets.forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${(i % 5) * 0.1}s`;
    revealObserver.observe(el);
  });
 
  // ===========================
  // スキルバー アニメーション
  // ===========================
  const skillBarObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fills = entry.target.querySelectorAll('.skill-bar-fill');
        fills.forEach(fill => {
          setTimeout(() => fill.classList.add('animated'), 200);
        });
        skillBarObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });
 
  const skillSection = document.querySelector('.skills');
  if (skillSection) skillBarObserver.observe(skillSection);
 
  // ===========================
  // プログレスサークル アニメーション
  // ===========================
  const circleObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const circle = entry.target.querySelector('.progress-circle');
        if (circle) {
          setTimeout(() => circle.classList.add('animated'), 300);
        }
        circleObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });
 
  document.querySelectorAll('.result-circle').forEach(el => circleObserver.observe(el));
 
  // ===========================
  // カウントアップ アニメーション (ヒーロー統計)
  // ===========================
  const countUp = (el, target, duration = 1500, suffix = '') => {
    let start = 0;
    const step = (timestamp) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target) + suffix;
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
 
  // ヒーローが表示されたらカウント開始
  const heroObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const nums = document.querySelectorAll('.stat-num');
        // 各数値を取得してカウント
        setTimeout(() => {
          nums.forEach(num => {
            const text = num.textContent.trim();
            const match = text.match(/^(\d+)/);
            if (match) {
              const target = parseInt(match[1]);
              const hasPct = num.querySelector('.stat-pct');
              const suffix = '';
              if (!hasPct) {
                countUp(num, target, 1400, suffix);
              } else {
                // %がある場合は数値部分のみ
                countUp({ set textContent(v) { num.innerHTML = v + '<span class="stat-pct">%</span>'; } }, target, 1400);
              }
            }
          });
        }, 600);
        heroObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
 
  const hero = document.querySelector('.hero');
  if (hero) heroObserver.observe(hero);
 
  // ===========================
  // ナビゲーション — スクロール時のスタイル変更
  // ===========================
  const nav = document.querySelector('.nav');
  let lastScrollY = 0;
 
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
 
    // 少し下にスクロールしたらナビを縮める
    if (scrollY > 60) {
      nav.style.padding = '1rem 3rem';
      nav.style.background = 'rgba(20,20,32,0.96)';
    } else {
      nav.style.padding = '1.4rem 3rem';
      nav.style.background = 'rgba(20,20,32,0.82)';
    }
 
    // 下にスクロール中は非表示、上にスクロール中は表示
    if (scrollY > lastScrollY && scrollY > 200) {
      nav.style.transform = 'translateY(-100%)';
    } else {
      nav.style.transform = 'translateY(0)';
    }
    nav.style.transition = 'all 0.4s ease';
 
    lastScrollY = scrollY;
  }, { passive: true });
 
  // ===========================
  // アクティブナビリンク
  // ===========================
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');
 
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.style.color = '';
          if (link.getAttribute('href') === '#' + entry.target.id) {
            link.style.color = 'var(--accent)';
          }
        });
      }
    });
  }, { threshold: 0.4 });
 
  sections.forEach(sec => sectionObserver.observe(sec));
 
  // ===========================
  // タグクリック — 対応セクションへスクロール
  // ===========================
  document.querySelectorAll('.tag[data-target]').forEach(tag => {
    tag.addEventListener('click', () => {
      const targetId = tag.dataset.target;
      const target = document.getElementById(targetId);
      if (!target) return;
 
      // クリックアニメーション
      tag.classList.add('clicked');
      setTimeout(() => tag.classList.remove('clicked'), 400);
 
      // スクロール
      setTimeout(() => {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 150);
    });
  });
  // ===========================
  // ライトボックス
  // ===========================
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxClose = document.getElementById('lightbox-close');
 
  document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
      const src = item.dataset.src || item.querySelector('img').src;
      const alt = item.querySelector('img').alt;
      lightboxImg.src = src;
      lightboxImg.alt = alt;
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });
 
  const closeLightbox = () => {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
    setTimeout(() => { lightboxImg.src = ''; }, 300);
  };
 
  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });
 
  // ===========================
  // スムーズスクロール (旧ブラウザ対応補完)
  // ===========================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
 
  // ===========================
  // パーティクル効果 (ヒーロー背景)
  // ===========================
  const hero_el = document.querySelector('.hero');
  if (hero_el) {
    const canvas = document.createElement('canvas');
    canvas.style.cssText = 'position:absolute;inset:0;pointer-events:none;opacity:0.65;z-index:1;';
    hero_el.prepend(canvas);
 
    const ctx = canvas.getContext('2d');
    let particles = [];
 
    const resize = () => {
      canvas.width = hero_el.offsetWidth;
      canvas.height = hero_el.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });
 
    class Particle {
      constructor() { this.reset(); }
      reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * 0.3;
        this.vy = -Math.random() * 0.5 - 0.2;
        this.alpha = Math.random() * 0.5 + 0.1;
        this.size = Math.random() * 1.5 + 0.5;
        this.life = 1;
        this.decay = Math.random() * 0.003 + 0.001;
      }
      update() {
        this.x += this.vx;
        this.y += this.vy;
        this.life -= this.decay;
        if (this.life <= 0) this.reset();
      }
      draw() {
        ctx.save();
        ctx.globalAlpha = this.alpha * this.life;
        ctx.fillStyle = Math.random() > 0.7 ? '#c8a96e' : '#8b7caa';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }
 
    for (let i = 0; i < 60; i++) particles.push(new Particle());
 
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => { p.update(); p.draw(); });
      requestAnimationFrame(animate);
    };
    animate();
  }
 
  // ===========================
  // マウスムーブ — デコレーション視差
  // ===========================
  const decoration = document.querySelector('.hero-decoration');
  if (decoration) {
    document.addEventListener('mousemove', (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      decoration.style.transform = `translateY(-50%) translate(${x}px, ${y}px)`;
      decoration.style.transition = 'transform 0.1s ease-out';
    });
  }
 
  // ===========================
  // サービスカード — ホバーグロー
  // ===========================
  document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty('--mx', x + '%');
      card.style.setProperty('--my', y + '%');
      card.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(200,169,110,0.05), var(--surface) 60%)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.background = '';
    });
  });
 
  console.log('%c 谷村 Portfolio 🚀', 'color:#c8a96e;font-size:1.2rem;font-weight:bold;');
  console.log('%c IT Engineer — VBA / C# / Web', 'color:#8b7caa;font-size:.9rem;');
});