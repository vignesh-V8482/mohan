// // ============================================================================
// // GRIDDEZIGN — Single File JavaScript (Fully Working – One init())
// // Last updated: March 2026 – Vignesh / Griddezign
// // ============================================================================

// (function () {
//   'use strict';

//   // ────────────────────────────────────────────────
//   // SHARED UTILITIES
//   // ────────────────────────────────────────────────
//   const Utils = {
//     throttle(fn, limit = 100) {
//       let wait = false;
//       return (...args) => {
//         if (!wait) {
//           fn(...args);
//           wait = true;
//           setTimeout(() => { wait = false; }, limit);
//         }
//       };
//     },

//     rafThrottle(fn) {
//       let ticking = false;
//       return (...args) => {
//         if (!ticking) {
//           ticking = true;
//           requestAnimationFrame(() => {
//             fn(...args);
//             ticking = false;
//           });
//         }
//       };
//     },

//     getBatchSize() {
//       const w = window.innerWidth;
//       if (w >= 1024) return 6;
//       if (w >= 768) return 4;
//       return 3;
//     },

//     getDeviceType() {
//       const w = window.innerWidth;
//       if (w >= 1024) return 'laptop';
//       if (w >= 768) return 'tablet';
//       return 'mobile';
//     },

//     getDeviceForGrid() {
//       const w = window.innerWidth;
//       if (w <= 360) return 'mobile-small';
//       if (w <= 768) return 'mobile';
//       if (w <= 1024) return 'tablet';
//       return 'laptop';
//     }
//   };

//   // ────────────────────────────────────────────────
//   // MAIN INITIALIZE – Everything starts here
//   // ────────────────────────────────────────────────
//   function initialize() {
//     console.log('Griddezign – initializing all features...');

//     // 1. Cache common DOM elements (optional – only if used multiple times)
//     const dom = {
//       navbar: document.querySelector('.navbar'),
//       mobileMenuBtn: document.getElementById('mobile-menu-btn'),
//       mobileMenu: document.getElementById('mobile-menu'),
//       closeMenuBtn: document.getElementById('close-menu-btn'),
//       typewriter: document.getElementById('hero-typewriter-text'),
//       particleCanvas: document.getElementById('hero-particle-canvas'),
//       videoModal: document.getElementById('videoModal'),
//       modalVideo: document.getElementById('modalVideo'),
//       modalTitle: document.getElementById('modalTitle'),
//       modalCloseBtn: document.getElementById('modalCloseBtn'),
//       contactForm: document.getElementById('contact-main-form'),
//       uploadArea: document.getElementById('contact-file-upload-area'),
//       fileInput: document.getElementById('contact-file-input'),
//       filesList: document.getElementById('files-list-container'),
//       fileCount: document.getElementById('file-count'),
//       totalSize: document.getElementById('total-size'),
//       progressLine: document.getElementById('contact-progress-line'),
//       successOverlay: document.getElementById('contact-success-overlay'),
//       loadingOverlay: document.getElementById('contact-loading-overlay')
//     };

//     // ── 1. Navbar (hamburger, mobile menu, submenu, scroll glass, active link)
//     (function initNavbar() {
//       const hamburger = dom.mobileMenuBtn;
//       const menu = dom.mobileMenu;
//       const closeBtn = dom.closeMenuBtn;

//       if (!hamburger || !menu) return;

//       function toggleMenu() {
//         menu.classList.toggle('active');
//         document.body.classList.toggle('menu-open');
//         hamburger.setAttribute('aria-expanded', menu.classList.contains('active'));
//       }

//       hamburger.addEventListener('click', toggleMenu);
//       closeBtn?.addEventListener('click', toggleMenu);

//       // Close on link click & outside click
//       menu.querySelectorAll('.mobile-link').forEach(link => {
//         link.addEventListener('click', toggleMenu);
//       });

//       document.addEventListener('click', e => {
//         if (!menu.contains(e.target) && !hamburger.contains(e.target) && menu.classList.contains('active')) {
//           toggleMenu();
//         }
//       });

//       // Escape key
//       document.addEventListener('keydown', e => {
//         if (e.key === 'Escape' && menu.classList.contains('active')) toggleMenu();
//       });

//       // Scroll → glass effect
//       window.addEventListener('scroll', Utils.throttle(() => {
//         if (dom.navbar) {
//           dom.navbar.classList.toggle('scrolled', window.scrollY > 50);
//         }
//       }, 100), { passive: true });
//     })();

//     // ── 2. Typewriter Effect
//     (function initTypewriter() {
//       if (!dom.typewriter) return;

//       const words = ["Something Creative", "Amazing Websites", "Visual Experiences"];
//       let wordIndex = 0, charIndex = 0, isDeleting = false;
//       const typeSpeed = 100, deleteSpeed = 50, pause = 2000;

//       function type() {
//         const word = words[wordIndex];
//         dom.typewriter.textContent = isDeleting
//           ? word.substring(0, charIndex - 1)
//           : word.substring(0, charIndex + 1);

//         isDeleting ? charIndex-- : charIndex++;

//         let delay = isDeleting ? deleteSpeed : typeSpeed;

//         if (!isDeleting && charIndex === word.length) {
//           delay = pause;
//           isDeleting = true;
//         } else if (isDeleting && charIndex === 0) {
//           isDeleting = false;
//           wordIndex = (wordIndex + 1) % words.length;
//         }

//         setTimeout(type, delay);
//       }

//       type();
//     })();

//     // ── 3. Particle Background
//     (function initParticles() {
//       if (!dom.particleCanvas) return;

//       const canvas = dom.particleCanvas;
//       const ctx = canvas.getContext('2d');
//       let particles = [];

//       canvas.width = window.innerWidth;
//       canvas.height = window.innerHeight;

//       class Particle {
//         constructor() {
//           this.x = Math.random() * canvas.width;
//           this.y = Math.random() * canvas.height;
//           this.size = Math.random() * 3;
//           this.vx = Math.random() * 1 - 0.5;
//           this.vy = Math.random() * 1 - 0.5;
//           this.color = Math.random() > 0.5 ? '#FF1B8D' : '#7209B7';
//         }
//         update() {
//           this.x += this.vx;
//           this.y += this.vy;
//           if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
//           if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
//         }
//         draw() {
//           ctx.fillStyle = this.color;
//           ctx.globalAlpha = 0.5;
//           ctx.beginPath();
//           ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
//           ctx.fill();
//         }
//       }

//       function init() {
//         particles = [];
//         for (let i = 0; i < 50; i++) particles.push(new Particle());
//       }

//       function animate() {
//         ctx.clearRect(0, 0, canvas.width, canvas.height);
//         particles.forEach(p => { p.update(); p.draw(); });
//         requestAnimationFrame(animate);
//       }

//       window.addEventListener('resize', () => {
//         canvas.width = window.innerWidth;
//         canvas.height = window.innerHeight;
//         init();
//       });

//       init();
//       animate();
//     })();

//     // ── 4. Load More / Show Less for Project Categories
//     (function initLoadMore() {
//       document.querySelectorAll('.category-section').forEach(section => {
//         const cards = Array.from(section.querySelectorAll('.project-card'));
//         const loadBtn = section.querySelector('.load-more-btn');
//         const closeBtn = section.querySelector('.close-btn');

//         if (!cards.length) {
//           loadBtn?.style.display = 'none';
//           closeBtn?.style.display = 'none';
//           return;
//         }

//         let visible = 0;

//         function update() {
//           const batch = Utils.getBatchSize();
//           closeBtn.style.display = visible > batch ? 'inline-block' : 'none';
//           loadBtn.style.display = visible < cards.length ? 'inline-block' : 'none';
//         }

//         function showMore() {
//           const batch = Utils.getBatchSize();
//           for (let i = visible; i < visible + batch; i++) {
//             if (cards[i]) cards[i].style.display = 'block';
//           }
//           visible += batch;
//           update();
//         }

//         function showLess() {
//           const batch = Utils.getBatchSize();
//           const min = batch;
//           for (let i = visible - 1; i >= visible - batch; i--) {
//             if (i >= min && cards[i]) cards[i].style.display = 'none';
//           }
//           visible = Math.max(min, visible - batch);
//           update();
//         }

//         showMore();

//         loadBtn?.addEventListener('click', showMore);
//         closeBtn?.addEventListener('click', showLess);
//         update();
//       });
//     })();

//     // ── 5. Service Cards Staggered Animation
//     (function initServiceCards() {
//       const cards = document.querySelectorAll('.service-card');
//       if (!cards.length) return;

//       function applyClasses() {
//         const type = Utils.getDeviceType();
//         cards.forEach((card, i) => {
//           const idx = i + 1;
//           card.classList.remove('from-left', 'from-right', 'delay-1s');

//           if (type === 'laptop') {
//             card.classList.add([1,2,5,6].includes(idx) ? 'from-left' : 'from-right');
//             if ([1,4,5,8].includes(idx)) card.classList.add('delay-1s');
//           } else if (type === 'tablet') {
//             card.classList.add([1,2,5,6].includes(idx) ? 'from-left' : 'from-right');
//           } else {
//             card.classList.add([1,3,5,7].includes(idx) ? 'from-left' : 'from-right');
//           }
//         });
//       }

//       const obs = new IntersectionObserver(entries => {
//         entries.forEach(e => e.target.classList.toggle('show', e.isIntersecting));
//       }, { threshold: 0.25, rootMargin: '0px 0px -80px 0px' });

//       cards.forEach(c => obs.observe(c));

//       applyClasses();
//       window.addEventListener('resize', Utils.throttle(applyClasses, 200));
//     })();

//     // ── 6. Tools Carousel (infinite + auto + pause + dots)
//     (function initToolsCarousel() {
//       const track = document.getElementById('toolsTrack');
//       const dots = document.getElementById('toolsDots');
//       const prev = document.getElementById('toolsPrev');
//       const next = document.getElementById('toolsNext');

//       if (!track || !dots) return;

//       let realCount = track.children.length;
//       Array.from(track.children).forEach(item => track.appendChild(item.cloneNode(true)));

//       let idx = 0, width = 0, interval, paused = false;

//       function calcWidth() {
//         const first = track.children[0];
//         if (!first) return;
//         const s = getComputedStyle(first);
//         width = first.getBoundingClientRect().width + parseFloat(s.marginLeft) + parseFloat(s.marginRight);
//         track.style.transition = 'none';
//         track.style.transform = `translateX(-${idx * width}px)`;
//       }

//       function dotsUpdate() {
//         document.querySelectorAll('.carousel-dot').forEach((d, i) => {
//           d.classList.toggle('active', i === idx % realCount);
//         });
//       }

//       function goTo(n) {
//         idx = n;
//         track.style.transition = 'transform 0.6s ease-in-out';
//         track.style.transform = `translateX(-${idx * width}px)`;
//         dotsUpdate();
//         resetInterval();
//       }

//       function nextSlide() {
//         if (paused) return;
//         idx++;
//         track.style.transition = 'transform 0.6s ease-in-out';
//         track.style.transform = `translateX(-${idx * width}px)`;
//         if (idx >= realCount) {
//           setTimeout(() => {
//             track.style.transition = 'none';
//             idx = 0;
//             track.style.transform = 'translateX(0)';
//           }, 600);
//         }
//         dotsUpdate();
//       }

//       function prevSlide() {
//         if (paused) return;
//         if (idx === 0) {
//           track.style.transition = 'none';
//           idx = realCount;
//           track.style.transform = `translateX(-${idx * width}px)`;
//           requestAnimationFrame(() => {
//             idx--;
//             track.style.transition = 'transform 0.6s ease-in-out';
//             track.style.transform = `translateX(-${idx * width}px)`;
//           });
//         } else {
//           idx--;
//           track.style.transition = 'transform 0.6s ease-in-out';
//           track.style.transform = `translateX(-${idx * width}px)`;
//         }
//         dotsUpdate();
//       }

//       function autoStart() { clearInterval(interval); interval = setInterval(nextSlide, 3000); }
//       function resetInterval() { clearInterval(interval); autoStart(); }

//       // Create dots
//       for (let i = 0; i < realCount; i++) {
//         const d = document.createElement('div');
//         d.className = 'carousel-dot';
//         if (i === 0) d.classList.add('active');
//         d.onclick = () => goTo(i);
//         dots.appendChild(d);
//       }

//       next?.addEventListener('click', () => { nextSlide(); resetInterval(); });
//       prev?.addEventListener('click', () => { prevSlide(); resetInterval(); });

//       if (window.innerWidth > 1024) {
//         track.parentElement.addEventListener('mouseenter', () => { paused = true; clearInterval(interval); });
//         track.parentElement.addEventListener('mouseleave', () => { paused = false; autoStart(); });
//       }

//       window.startToolsAutoSlide  = autoStart;
//       window.stopToolsAutoSlide   = () => { paused = true; clearInterval(interval); };
//       window.resumeToolsAutoSlide = () => { paused = false; autoStart(); };

//       calcWidth();
//       window.addEventListener('resize', Utils.throttle(calcWidth, 150));
//       autoStart();
//     })();

//     // ── 7. Tools Tooltip + Active Highlight
//     (function initToolsFeatures() {
//       const tooltip = document.getElementById('globalTooltip');
//       const tools = document.querySelectorAll('.tool-item');
//       if (!tooltip || !tools.length) return;

//       let timer;
//       const isTouchDevice = () => window.innerWidth <= 1024;

//       function position(t) {
//         const r = t.getBoundingClientRect();
//         let l = r.left + r.width / 2;
//         const tw = tooltip.offsetWidth, sw = window.innerWidth;

//         if (l - tw / 2 < 10) l = tw / 2 + 10;
//         if (l + tw / 2 > sw - 10) l = sw - tw / 2 - 10;

//         tooltip.style.left = l + 'px';
//         tooltip.style.top = (r.top - 12) + 'px';
//         tooltip.style.setProperty('--arrow-left', `${(r.left + r.width / 2) - (l - tw / 2)}px`);
//         tooltip.style.opacity = '1';
//       }

//       function showTip(t) {
//         clearTimeout(timer);
//         window.stopToolsAutoSlide?.();
//         tooltip.textContent = t.dataset.tooltip;
//         position(t);

//         if (isTouchDevice()) {
//           timer = setTimeout(() => {
//             tooltip.style.opacity = '0';
//             setTimeout(window.resumeToolsAutoSlide, 1000);
//           }, 5000);
//         }
//       }

//       function hideTip() {
//         clearTimeout(timer);
//         tooltip.style.opacity = '0';
//       }

//       tools.forEach(t => {
//         t.addEventListener('mouseenter', () => !isTouchDevice() && showTip(t));
//         t.addEventListener('mouseleave', () => !isTouchDevice() && hideTip());
//         t.addEventListener('click', e => { e.stopPropagation(); showTip(t); });
//       });

//       document.addEventListener('click', hideTip);

//       // Active highlight on click (5s)
//       let activeTimer;
//       tools.forEach(t => {
//         t.addEventListener('click', e => {
//           e.stopPropagation();
//           tools.forEach(i => i.classList.remove('active'));
//           t.classList.add('active');
//           clearTimeout(activeTimer);
//           activeTimer = setTimeout(() => t.classList.remove('active'), 5000);
//         });
//       });
//     })();

//     // ── 8. Project Grid Staggered Reveal
//     (function initProjectCardsAnimation() {
//       const cards = document.querySelectorAll('.project-card');
//       if (!cards.length) return;

//       function applyStagger() {
//         const dev = Utils.getDeviceForGrid();
//         cards.forEach((c, i) => {
//           c.classList.remove('from-left', 'from-right', 'from-bottom', 'show');

//           if (dev === 'laptop') {
//             const p = i % 3;
//             c.classList.add(p === 0 ? 'from-left' : p === 1 ? 'from-bottom' : 'from-right');
//           } else if (dev === 'tablet') {
//             c.classList.add(i % 2 === 0 ? 'from-left' : 'from-right');
//           } else {
//             c.classList.add(i % 2 === 0 ? 'from-left' : 'from-right');
//           }
//         });
//       }

//       function checkInView() {
//         const trigger = window.innerHeight * 0.85;
//         cards.forEach(c => {
//           const r = c.getBoundingClientRect();
//           c.classList.toggle('show', r.top < trigger && r.bottom > 0);
//         });
//       }

//       window.addEventListener('scroll', Utils.rafThrottle(checkInView));
//       window.addEventListener('resize', Utils.throttle(() => { applyStagger(); checkInView(); }, 200));

//       applyStagger();
//       checkInView();
//     })();

//     // ── 9. Animation Thumbnails + Video Modal
//     (function initVideoModal() {
//       const cards = document.querySelectorAll('.animations-card');
//       const modal = dom.videoModal;
//       const video = dom.modalVideo;
//       const title = dom.modalTitle;
//       const close = dom.modalCloseBtn;

//       if (!cards.length || !modal) return;

//       let savedScroll = 0;

//       cards.forEach(card => {
//         const thumb = card.querySelector('.animations-thumbnail');
//         const prev = card.querySelector('.Thumb-video');
//         const src = card.dataset.video;
//         const txt = card.dataset.title;

//         if (prev && src) prev.src = src;

//         thumb?.addEventListener('mouseenter', () => {
//           if (prev) { prev.currentTime = 0; prev.play().catch(() => {}); }
//         });

//         thumb?.addEventListener('mouseleave', () => {
//           if (prev) { prev.pause(); prev.currentTime = 0; }
//         });

//         card.addEventListener('click', () => openVideo(src, txt));
//       });

//       function openVideo(src, txt) {
//         savedScroll = window.scrollY;
//         if (video) video.src = src;
//         if (title) title.textContent = txt;
//         modal.classList.add('active');

//         document.body.style.overflow = 'hidden';
//         document.body.style.position = 'fixed';
//         document.body.style.top = `-${savedScroll}px`;
//         document.body.style.width = '100%';

//         if (video) { video.currentTime = 0; video.play().catch(() => {}); }
//       }

//       function closeVideo() {
//         modal.classList.remove('active');
//         if (video) { video.pause(); video.currentTime = 0; }
//         document.body.style.overflow = '';
//         document.body.style.position = '';
//         document.body.style.top = '';
//         document.body.style.width = '';
//         window.scrollTo(0, savedScroll);
//       }

//       close?.addEventListener('click', closeVideo);
//       modal?.addEventListener('click', e => { if (e.target === modal) closeVideo(); });
//       document.addEventListener('keydown', e => {
//         if (e.key === 'Escape' && modal.classList.contains('active')) closeVideo();
//       });
//     })();

//     // ── 10. Contact Form Features (multi-step, files, validation, toast, confetti)
//     (function initContact() {
//       let files = [];

//       const area = dom.uploadArea;
//       const input = dom.fileInput;
//       const list = dom.filesList;
//       const countEl = dom.fileCount;
//       const sizeEl = dom.totalSize;

//       const MAX_F = 10;
//       const MAX_SINGLE = 5 * 1024 * 1024;
//       const MAX_ALL = 50 * 1024 * 1024;

//       if (area && input) {
//         area.addEventListener('click', () => input.click());

//         input.addEventListener('change', e => {
//           if (e.target.files.length) addFiles(Array.from(e.target.files));
//           e.target.value = '';
//         });

//         area.addEventListener('dragover', e => {
//           e.preventDefault();
//           area.classList.add('border-primaryPink', 'bg-primaryPink/10');
//         });

//         area.addEventListener('dragleave', e => {
//           e.preventDefault();
//           area.classList.remove('border-primaryPink', 'bg-primaryPink/10');
//         });

//         area.addEventListener('drop', e => {
//           e.preventDefault();
//           area.classList.remove('border-primaryPink', 'bg-primaryPink/10');
//           if (e.dataTransfer.files.length) addFiles(Array.from(e.dataTransfer.files));
//         });
//       }

//       function addFiles(newF) {
//         if (files.length + newF.length > MAX_F) {
//           showToast(`Max ${MAX_F} files. ${MAX_F - files.length} more allowed.`);
//           area?.classList.add('shake');
//           setTimeout(() => area?.classList.remove('shake'), 400);
//           return;
//         }

//         newF.forEach(f => {
//           if (files.some(ex => ex.name === f.name && ex.size === f.size)) {
//             showToast(`"${f.name}" already added.`);
//             return;
//           }
//           if (f.size > MAX_SINGLE) {
//             showToast(`"${f.name}" > 5MB`);
//             return;
//           }
//           const curTotal = files.reduce((s, x) => s + x.size, 0);
//           if (curTotal + f.size > MAX_ALL) {
//             showToast('Total > 50MB');
//             return;
//           }
//           files.push(f);
//         });

//         renderFiles();
//       }

//       function renderFiles() {
//         if (!list || !countEl || !sizeEl) return;

//         if (!files.length) {
//           list.classList.add('hidden');
//           countEl.textContent = `0 / ${MAX_F} files`;
//           sizeEl.textContent = '0 MB total';
//           return;
//         }

//         list.classList.remove('hidden');
//         list.innerHTML = '';

//         files.forEach((f, i) => {
//           const div = document.createElement('div');
//           div.className = 'file-item flex items-center justify-between bg-white/5 border border-white/10 rounded-lg p-3 hover:bg-white/10 transition-colors';
//           const sz = formatSize(f.size);
//           const ico = getIcon(f.type);

//           div.innerHTML = `
//             <div class="flex items-center gap-3 overflow-hidden">
//               <div class="w-8 h-8 rounded bg-primaryPink/20 flex items-center justify-center flex-shrink-0">
//                 <i class="${ico} text-primaryPink text-sm"></i>
//               </div>
//               <div class="min-w-0">
//                 <p class="text-sm text-white truncate font-medium" title="${f.name}">${f.name}</p>
//                 <p class="text-xs text-gray-400">${sz}</p>
//               </div>
//             </div>
//             <button type="button" onclick="window.removeFile(${i})" class="remove-file-btn ...">
//               <i class="fas fa-times text-xs"></i>
//             </button>
//           `;
//           list.appendChild(div);
//         });

//         const tot = files.reduce((s, f) => s + f.size, 0);
//         countEl.textContent = `${files.length} / ${MAX_F} files`;
//         sizeEl.textContent = `${formatSize(tot)} total`;

//         const maxed = files.length >= MAX_F;
//         countEl.classList.toggle('text-red-400', maxed);
//         area?.classList.toggle('opacity-50 cursor-not-allowed', maxed);
//       }

//       function formatSize(b) {
//         if (!b) return '0 Bytes';
//         const k = 1024, s = ['B','KB','MB','GB'], i = Math.floor(Math.log(b)/Math.log(k));
//         return parseFloat((b / Math.pow(k,i)).toFixed(1)) + ' ' + s[i];
//       }

//       function getIcon(t) {
//         if (t.startsWith('image/')) return 'fas fa-image';
//         if (t.startsWith('video/')) return 'fas fa-video';
//         if (t.startsWith('audio/')) return 'fas fa-music';
//         if (t.includes('pdf')) return 'fas fa-file-pdf';
//         if (t.includes('word') || t.includes('document')) return 'fas fa-file-word';
//         if (t.includes('excel') || t.includes('sheet')) return 'fas fa-file-excel';
//         if (t.includes('zip') || t.includes('compressed')) return 'fas fa-file-archive';
//         return 'fas fa-file';
//       }

//       window.removeFile = i => { files.splice(i, 1); renderFiles(); };
//       window.removeAllFiles = () => { files = []; renderFiles(); };

//       function showToast(msg) {
//         document.querySelector('.toast-notification')?.remove();
//         const t = document.createElement('div');
//         t.className = 'toast-notification fixed bottom-5 left-1/2 -translate-x-1/2 bg-red-500/90 text-white px-6 py-3 rounded-full shadow-lg z-50 text-sm font-medium backdrop-blur-sm flex items-center gap-2';
//         t.innerHTML = `<i class="fas fa-exclamation-circle"></i> ${msg}`;
//         document.body.appendChild(t);
//         setTimeout(() => {
//           t.style.opacity = '0';
//           setTimeout(() => t.remove(), 300);
//         }, 3000);
//       }

//       function shakeForm() {
//         const c = document.querySelector('.contact-form-container');
//         if (c) {
//           c.style.animation = 'shake 0.5s';
//           setTimeout(() => c.style.animation = '', 500);
//         }
//       }

//       // ── Form logic ──────────────────────────────────────────────────────────────
//       window.proceedToNextStep = function() {
//         if (!validateStepOne()) return;
//         document.getElementById('contact-form-step-1')?.classList.remove('contact-step-active');
//         setTimeout(() => document.getElementById('contact-form-step-2')?.classList.add('contact-step-active'), 50);
//         updateProgress(100);

//         const ind = document.querySelectorAll('.contact-step-indicator');
//         ind[0]?.classList.remove('contact-indicator-active','bg-primaryPink','shadow-lg','shadow-primaryPink/50');
//         ind[0]?.classList.add('bg-gray-700');
//         ind[0].innerHTML = '<i class="fas fa-check"></i>';

//         ind[1]?.classList.add('contact-indicator-active','bg-primaryPink','shadow-lg','shadow-primaryPink/50');
//         ind[1]?.classList.remove('bg-gray-700');
//       };

//       window.returnToPreviousStep = function() {
//         document.getElementById('contact-form-step-2')?.classList.remove('contact-step-active');
//         setTimeout(() => document.getElementById('contact-form-step-1')?.classList.add('contact-step-active'), 50);
//         updateProgress(0);

//         const ind = document.querySelectorAll('.contact-step-indicator');
//         ind[1]?.classList.remove('contact-indicator-active','bg-primaryPink','shadow-lg','shadow-primaryPink/50');
//         ind[1]?.classList.add('bg-gray-700');

//         ind[0]?.classList.add('contact-indicator-active','bg-primaryPink','shadow-lg','shadow-primaryPink/50');
//         ind[0]?.classList.remove('bg-gray-700');
//         ind[0].innerHTML = '1';
//       };

//       function updateProgress(p) {
//         if (dom.progressLine) dom.progressLine.style.width = p + '%';
//       }

//       function validateStepOne() {
//         const f = document.getElementById('contact-first-name-input')?.value.trim();
//         const l = document.getElementById('contact-last-name-input')?.value.trim();
//         const e = document.getElementById('contact-email-input')?.value.trim();
//         const m = document.getElementById('contact-mobile-input')?.value.trim();

//         if (!f || !l || !e || !m) { shakeForm(); showToast('Fill all fields.'); return false; }
//         if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)) { showToast('Invalid email.'); return false; }
//         if (!/^[0-9+\-\s()]+$/.test(m)) { showToast('Invalid mobile.'); return false; }
//         return true;
//       }

//       window.updateMessageCharacterCount = function(v) {
//         const max = 500;
//         const c = document.getElementById('contact-character-counter');
//         const ta = document.getElementById('contact-message-textarea');
//         if (!c || !ta) return;

//         if (v.length > max) {
//           ta.value = v.slice(0, max);
//           c.textContent = `${max} / ${max}`;
//           c.classList.add('text-red-500');
//           return;
//         }

//         c.textContent = `${v.length} / ${max}`;
//         c.classList.toggle('text-red-500', v.length > 450);
//         c.classList.toggle('text-primaryPink', v.length <= 450);
//       };

//       window.submitContactForm = function() {
//         const sub = document.getElementById('contact-subject-select')?.value;
//         const msg = document.getElementById('contact-message-textarea')?.value.trim();

//         if (!sub) { showToast('Select subject.'); document.getElementById('contact-subject-select')?.focus(); return; }
//         if (!msg) {
//           showToast('Write message.');
//           const t = document.getElementById('contact-message-textarea');
//           t?.focus();
//           t?.classList.add('border-red-500');
//           setTimeout(() => t?.classList.remove('border-red-500'), 2000);
//           return;
//         }

//         const btn = document.querySelector('.contact-submit-button');
//         const load = dom.loadingOverlay;
//         const succ = dom.successOverlay;

//         load?.classList.remove('hidden');
//         btn.disabled = true;

//         const fd = new FormData(dom.contactForm);
//         files.forEach(f => fd.append('files', f));

//         fetch(dom.contactForm.action, {
//           method: 'POST',
//           body: fd,
//           headers: { 'X-CSRFToken': document.querySelector('[name=csrfmiddlewaretoken]')?.value }
//         })
//         .then(r => r.json())
//         .then(d => {
//           load?.classList.add('hidden');
//           succ?.classList.remove('hidden');
//           triggerConfetti();
//           btn.disabled = false;
//         })
//         .catch(e => {
//           console.error(e);
//           load?.classList.add('hidden');
//           btn.disabled = false;
//           showToast('Error. Try again.');
//         });
//       };

//       window.resetContactForm = function() {
//         dom.successOverlay?.classList.add('hidden');
//         dom.contactForm?.reset();
//         document.getElementById('contact-character-counter')?.textContent = '0 / 500';
//         window.removeAllFiles();
//         window.returnToPreviousStep();
//         document.querySelectorAll('.contact-step-indicator').forEach((s,i) => s.innerHTML = i+1);
//         const b = document.querySelector('.contact-submit-button');
//         if (b) b.disabled = false;
//         dom.loadingOverlay?.classList.add('hidden');
//       };

//       function triggerConfetti() {
//         const cols = ['#FF1B8D','#7209B7','#ffffff','#00FFFF','#F472B6'];
//         for (let i = 0; i < 100; i++) {
//           const p = document.createElement('div');
//           const d = Math.random() * 2 + 2;
//           p.classList.add('contact-confetti-piece');
//           p.style.left = Math.random()*100 + 'vw';
//           p.style.top = '-10px';
//           p.style.background = cols[Math.floor(Math.random()*cols.length)];
//           p.style.animationDuration = d + 's';
//           if (Math.random() > 0.5) p.style.borderRadius = '50%';
//           else { p.style.width = '8px'; p.style.height = '12px'; }
//           document.body.appendChild(p);
//           setTimeout(() => p.remove(), d * 1000);
//         }
//       }

//       // Expose globals for HTML
//       window.proceedToNextStep = proceedToNextStep;
//       window.returnToPreviousStep = returnToPreviousStep;
//       window.updateMessageCharacterCount = updateMessageCharacterCount;
//       window.submitContactForm = submitContactForm;
//       window.resetContactForm = resetContactForm;
//       window.removeFile = i => { files.splice(i,1); renderFiles(); };
//       window.removeAllFiles = () => { files = []; renderFiles(); };
//       window.triggerConfetti = triggerConfetti;
//       window.showToast = showToast;
//     })();

//     // ── 11. Graphical Design Modal (zoom, pan, next/prev)
//     (function initProjectModal() {
//       const overlay = document.getElementById('modalOverlay');
//       if (!overlay) return;

//       const img = document.getElementById('modalImage');
//       const title = document.getElementById('modalTitle');
//       const desc = document.getElementById('modalDescription');
//       const count = document.getElementById('modalCounter');
//       const load = document.getElementById('modalLoading');
//       const info = document.getElementById('modalInfo');
//       const pan = document.getElementById('panIndicator');
//       const imgSec = document.getElementById('modalImageSection');
//       const prevB = document.getElementById('prevBtn');
//       const nextB = document.getElementById('nextBtn');

//       let projects = [];
//       let curIdx = 0;
//       let zoomLvl = 1;
//       let tx = 0, ty = 0, ltx = 0, lty = 0;
//       let drag = false, sx, sy;

//       // Build projects map
//       const cats = {};
//       document.querySelectorAll('.project-card').forEach((c, i) => {
//         const cat = c.dataset.category || 'other';
//         if (!cats[cat]) cats[cat] = [];
//         cats[cat].push({
//           idx: i,
//           el: c,
//           title: c.dataset.title || '',
//           desc: c.dataset.description || '',
//           img: c.querySelector('img')?.src || '',
//           cat
//         });
//       });

//       document.querySelectorAll('.project-card').forEach(c => {
//         c.addEventListener('click', e => {
//           e.preventDefault();
//           const cat = c.dataset.category || 'other';
//           projects = cats[cat] || [];
//           curIdx = projects.findIndex(p => p.el === c);
//           if (curIdx < 0) curIdx = 0;
//           open();
//         });
//       });

//       function open() {
//         if (!projects.length) return;
//         const p = projects[curIdx];
//         if (load) load.style.display = 'block';
//         if (img) img.src = p.img;
//         if (title) title.textContent = p.title;
//         if (desc) desc.textContent = p.desc;
//         updateCount();
//         overlay.classList.add('active');
//         document.body.style.overflow = 'hidden';

//         if (img) {
//           img.onload = () => { load.style.display = 'none'; resetZoom(); };
//           if (img.complete) { load.style.display = 'none'; resetZoom(); }
//         }
//       }

//       function close() {
//         overlay.classList.remove('active');
//         document.body.style.overflow = 'auto';
//         resetZoom();
//       }

//       function updateCount() {
//         if (count) count.textContent = `${curIdx + 1} / ${projects.length}`;
//       }

//       function prev() { curIdx = curIdx > 0 ? curIdx - 1 : projects.length - 1; open(); }
//       function next() { curIdx = curIdx < projects.length - 1 ? curIdx + 1 : 0; open(); }

//       function zoomIn() {
//         if (zoomLvl >= 3) return;
//         zoomLvl = Math.min(zoomLvl * 1.2, 3);
//         apply();
//         uiState();
//         if (zoomLvl > 1) showPan();
//       }

//       function zoomOut() {
//         if (zoomLvl <= 1) return;
//         zoomLvl = Math.max(zoomLvl / 1.2, 1);
//         apply();
//         uiState();
//         if (zoomLvl === 1) { resetPan(); hidePan(); }
//       }

//       function resetZoom() { zoomLvl = 1; resetPan(); apply(); uiState(); hidePan(); }
//       function resetPan() { tx = ltx = ty = lty = 0; }
//       function apply() { if (img) img.style.transform = `scale(${zoomLvl}) translate(${tx}px, ${ty}px)`; }

//       function uiState() {
//         const h = zoomLvl > 1;
//         [info, count, prevB, nextB].forEach(el => el?.classList.toggle('hidden', h));
//       }

//       function showPan() { pan?.classList.add('show'); setTimeout(() => pan?.classList.remove('show'), 2000); }
//       function hidePan() { pan?.classList.remove('show'); }

//       imgSec?.addEventListener('mousedown', e => {
//         if (zoomLvl > 1) {
//           drag = true;
//           sx = e.clientX - ltx;
//           sy = e.clientY - lty;
//           imgSec.classList.add('dragging');
//         }
//       });

//       document.addEventListener('mousemove', e => {
//         if (drag && zoomLvl > 1) {
//           e.preventDefault();
//           tx = e.clientX - sx;
//           ty = e.clientY - sy;
//           apply();
//         }
//       });

//       document.addEventListener('mouseup', () => {
//         if (drag) {
//           drag = false;
//           ltx = tx;
//           lty = ty;
//           imgSec?.classList.remove('dragging');
//         }
//       });

//       let tsx, tsy;
//       imgSec?.addEventListener('touchstart', e => {
//         if (zoomLvl > 1) {
//           const t = e.touches[0];
//           tsx = t.clientX - ltx;
//           tsy = t.clientY - lty;
//           drag = true;
//         }
//       });

//       imgSec?.addEventListener('touchmove', e => {
//         if (drag && zoomLvl > 1) {
//           e.preventDefault();
//           const t = e.touches[0];
//           tx = t.clientX - tsx;
//           ty = t.clientY - tsy;
//           apply();
//         }
//       });

//       imgSec?.addEventListener('touchend', () => {
//         if (drag) {
//           drag = false;
//           ltx = tx;
//           lty = ty;
//         }
//       });

//       imgSec?.addEventListener('wheel', e => {
//         e.preventDefault();
//         e.deltaY < 0 ? zoomIn() : zoomOut();
//       });

//       document.addEventListener('keydown', e => {
//         if (!overlay.classList.contains('active')) return;
//         switch (e.key) {
//           case 'Escape': close(); break;
//           case 'ArrowLeft':  e.shiftKey ? prev() : zoomLvl > 1 && (tx += 20, apply()); break;
//           case 'ArrowRight': e.shiftKey ? next() : zoomLvl > 1 && (tx -= 20, apply()); break;
//           case 'ArrowUp':   zoomLvl > 1 && (ty += 20, apply()); break;
//           case 'ArrowDown': zoomLvl > 1 && (ty -= 20, apply()); break;
//           case '+': case '=': zoomIn(); break;
//           case '-': case '_': zoomOut(); break;
//           case '0': resetZoom(); break;
//         }
//       });

//       overlay.addEventListener('click', e => { if (e.target === overlay) close(); });
//       img?.addEventListener('dragstart', e => e.preventDefault());

//       // Expose for HTML
//       window.closeModal = close;
//       window.previousImage = prev;
//       window.nextImage = next;
//       window.zoomIn = zoomIn;
//       window.zoomOut = zoomOut;
//       window.resetZoom = resetZoom;
//     })();

//     console.log('Griddezign – all features ready!');
//   }

//   // ── Start when DOM is ready ────────────────────────────────────────────────
//   if (document.readyState === 'loading') {
//     document.addEventListener('DOMContentLoaded', initialize);
//   } else {
//     initialize();
//   }
// })();