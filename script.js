// ── TAB DATA ──
const tabData = [
  {
    heading : 'About Us',
    bg      : 'https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=1600&q=80',
    thumb   : 'https://images.unsplash.com/photo-1551076805-e1869033e561?w=300&q=80',
    lead    : 'Historically, drugs were discovered through identifying the active ingredient from traditional remedies or by serendipitous discovery. Later chemical libraries of synthetic small molecules.',
    body    : 'Modern drug discovery involves the identification of screening hits, medicinal chemistry and optimization of those hits to increase the affinity, selectivity (to reduce the potential of side effects), efficacy/potency, metabolic stability (to increase the half-life), and oral bioavailability.'
  },
  {
    heading : 'Why Us',
    bg      : 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1600&q=80',
    thumb   : 'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?w=300&q=80',
    lead    : 'We choose excellence in every aspect of patient care. Our team of world-class specialists combined with state-of-the-art facilities ensures the best medical outcomes.',
    body    : 'From advanced diagnostic tools to compassionate nursing staff, every element of our hospital is designed around one goal — your complete recovery and wellbeing. We are accredited by leading health bodies globally.'
  },
  {
    heading : 'Our Innovation',
    bg      : 'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?w=1600&q=80',
    thumb   : 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=300&q=80',
    lead    : 'Historically, drugs were discovered through identifying the active ingredient from traditional remedies or by serendipitous discovery. Later chemical libraries of synthetic small molecules.',
    body    : 'Modern drug discovery involves the identification of screening hits, medicinal chemistry and optimization of those hits to increase the affinity, selectivity (to reduce the potential of side effects), efficacy/potency, metabolic stability (to increase the half-life), and oral bioavailability. Once a compound that fulfills all of these requirements.'
  },
  {
    heading : 'Give Back',
    bg      : 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=1600&q=80',
    thumb   : 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=300&q=80',
    lead    : 'Historically, drugs were discovered through identifying the active ingredient from traditional remedies or by serendipitous discovery. Later chemical libraries of synthetic small molecules.',
    body    : 'Modern drug discovery involves the identification of screening hits, medicinal chemistry and optimization of those hits to increase the affinity, selectivity (to reduce the potential of side effects), efficacy/potency, metabolic stability (to increase the half-life), and oral bioavailability. Once a compound that fulfills all of these requirements.'
  }
];

// ── HERO SLIDER ──
const slides = document.querySelectorAll('.slide');
const dots   = document.querySelectorAll('.dot');
let current  = 0;
let timer;

if (slides.length > 0) {
  function goTo(index) {
    if (!slides[current] || !dots[current]) return;
    slides[current].classList.remove('active');
    dots[current].classList.remove('active');
    current = (index + slides.length) % slides.length;
    if (slides[current] && dots[current]) {
      slides[current].classList.add('active');
      dots[current].classList.add('active');
    }
  }
  function next() { goTo(current + 1); }
  function prev() { goTo(current - 1); }
  function startAuto() { timer = setInterval(next, 5000); }
  function stopAuto()  { clearInterval(timer); }

  const nextBtn = document.getElementById('nextBtn');
  const prevBtn = document.getElementById('prevBtn');

  if (nextBtn) nextBtn.addEventListener('click', () => { stopAuto(); next(); startAuto(); });
  if (prevBtn) prevBtn.addEventListener('click', () => { stopAuto(); prev(); startAuto(); });
  
  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      stopAuto();
      goTo(parseInt(dot.dataset.index));
      startAuto();
    });
  });
  startAuto();
}

// ── ANIMATED COUNTER ──
function prepareCounters() {
  document.querySelectorAll('.stat-num').forEach(el => {
    if (el.dataset.prepared) return;
    let target = parseInt(el.dataset.target);
    let suffix = el.dataset.suffix || '';
    
    if (isNaN(target)) {
      const rawText = el.textContent.trim();
      target = parseInt(rawText.replace(/,/g, ''));
      if (isNaN(target)) return;
      suffix = rawText.replace(target.toString(), '').trim();
      el.dataset.target = target;
      el.dataset.suffix = suffix;
    }
    el.dataset.prepared = 'true';
  });
}

function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  const suffix = el.dataset.suffix || '';
  if (isNaN(target)) return;

  el.textContent = '0' + suffix;

  const duration = 1800;
  const fps      = 60;
  const steps    = Math.ceil(duration / (1000 / fps));
  let step       = 0;
  
  function easeOutExpo(t) { return t === 1 ? 1 : 1 - Math.pow(2, -10 * t); }
  function tick() {
    step++;
    const progress = easeOutExpo(step / steps);
    el.textContent = Math.round(progress * target).toLocaleString() + suffix;
    if (step < steps) requestAnimationFrame(tick);
    else el.textContent = target.toLocaleString() + suffix;
  }
  requestAnimationFrame(tick);
}

function initCounters() {
  prepareCounters();
  const statsBars = document.querySelectorAll('.stats-bar');
  
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const bar = entry.target;
          
          // Verify that it is actually in the viewport (prevent false positives on load)
          const rect = bar.getBoundingClientRect();
          const inViewport = rect.top < window.innerHeight && rect.bottom > 0;
          
          if (inViewport) {
            if (!bar.classList.contains('has-animated')) {
              bar.classList.add('has-animated');
              bar.querySelectorAll('.stat-num').forEach(el => animateCounter(el));
            }
            observer.unobserve(bar);
          }
        }
      });
    }, {
      threshold: 0.15
    });
    
    statsBars.forEach(bar => observer.observe(bar));
  } else {
    // Fallback for older browsers
    const fallbackInit = () => {
      statsBars.forEach(bar => {
        if (bar.classList.contains('has-animated')) return;
        const rect = bar.getBoundingClientRect();
        const inViewport = (rect.top < window.innerHeight && rect.bottom > 0);
        if (inViewport) {
          bar.classList.add('has-animated');
          bar.querySelectorAll('.stat-num').forEach(el => animateCounter(el));
        }
      });
    };
    window.addEventListener('scroll', fallbackInit);
    window.addEventListener('resize', fallbackInit);
    fallbackInit();
  }
}

window.addEventListener('DOMContentLoaded', () => {
  prepareCounters();
  initCounters();
});
setTimeout(() => {
  prepareCounters();
  initCounters();
}, 150);


// ── INFO TABS ──
const infoTabs = document.querySelectorAll('.info-tab');
const videoBg  = document.getElementById('videoBg');
const vaHeading = document.getElementById('vaHeading');
const vaThumb   = document.getElementById('vaThumb');
const vaLead    = document.getElementById('vaLead');
const vaBody    = document.getElementById('vaBody');

function setTabContent(index) {
  const d = tabData[index];
  // Fade out
  [vaHeading, vaLead, vaBody, vaThumb].forEach(el => { if(el) el.style.opacity = '0'; });

  setTimeout(() => {
    // Update background
    if (videoBg) videoBg.style.backgroundImage = `url('${d.bg}')`;
    // Update content
    if (vaHeading) vaHeading.innerHTML = d.heading + ' <span class="va-dash"></span>';
    if (vaThumb)   vaThumb.src = d.thumb;
    if (vaLead)    vaLead.textContent = d.lead;
    if (vaBody)    vaBody.textContent = d.body;
    // Fade in
    [vaHeading, vaLead, vaBody, vaThumb].forEach(el => {
      if(el) { el.style.transition = 'opacity .4s'; el.style.opacity = '1'; }
    });
  }, 300);
}

// Set initial background from tabData[0]
if (videoBg) videoBg.style.backgroundImage = `url('${tabData[0].bg}')`;

infoTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    const index = parseInt(tab.dataset.tab);
    // Update active tab style
    infoTabs.forEach(t => {
      t.classList.remove('active-tab');
      // Remove dash if present
      const dash = t.querySelector('.itab-dash');
      if (dash) dash.remove();
    });
    tab.classList.add('active-tab');
    // Add dash to active
    const dash = document.createElement('div');
    dash.className = 'itab-dash';
    dash.textContent = '—';
    tab.insertBefore(dash, tab.firstChild);
    // Update content
    setTabContent(index);
  });
});

// ── VIDEO MODAL ──
const playBtn       = document.getElementById('playBtn');
const videoModal    = document.getElementById('videoModal');
const modalClose    = document.getElementById('modalClose');
const modalBackdrop = document.getElementById('modalBackdrop');
const videoFrame    = document.getElementById('videoFrame');
const videoSrc      = 'https://www.youtube.com/embed/EEHlOKbL1sA?autoplay=1';

function openModal()  { videoModal.classList.add('open'); videoFrame.src = videoSrc; }
function closeModal() { videoModal.classList.remove('open'); videoFrame.src = ''; }

if (playBtn)       playBtn.addEventListener('click', openModal);
if (modalClose)    modalClose.addEventListener('click', closeModal);
if (modalBackdrop) modalBackdrop.addEventListener('click', closeModal);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

// ── OUR DOCTORS SLIDER ──
const doctorsTrack = document.getElementById('doctorsTrack');
const doctorsDots  = document.querySelectorAll('#doctorsDots .doc-dot');

if (doctorsTrack && doctorsDots.length > 0) {
  doctorsDots.forEach(dot => {
    dot.addEventListener('click', () => {
      doctorsDots.forEach(d => d.classList.remove('active'));
      dot.classList.add('active');
      const slideIndex = parseInt(dot.dataset.slide);
      doctorsTrack.style.transform = `translateX(-${slideIndex * 100}%)`;
    });
  });
}

// ── TESTIMONIAL SLIDER ──
const testiTrack = document.getElementById('testiTrack');
const prevTesti  = document.getElementById('prevTesti');
const nextTesti  = document.getElementById('nextTesti');

if (testiTrack && prevTesti && nextTesti) {
  const testiSlides = testiTrack.children;
  let testiIndex = 0;
  let testiInterval;
  
  function showTesti(index) {
    testiIndex = (index + testiSlides.length) % testiSlides.length;
    testiTrack.style.transform = `translateX(-${testiIndex * 100}%)`;
  }
  
  function nextTestiSlide() { showTesti(testiIndex + 1); }
  function prevTestiSlide() { showTesti(testiIndex - 1); }
  
  function startTestiAuto() { testiInterval = setInterval(nextTestiSlide, 6000); }
  function stopTestiAuto()  { clearInterval(testiInterval); }
  
  prevTesti.addEventListener('click', () => { stopTestiAuto(); prevTestiSlide(); startTestiAuto(); });
  nextTesti.addEventListener('click', () => { stopTestiAuto(); nextTestiSlide(); startTestiAuto(); });
  
  startTestiAuto();
}

// ── SKILL BARS ANIMATION ──
function animateSkillBars() {
  const skillsWrap = document.querySelector('.skills-wrap');
  if (!skillsWrap) return;
  if (skillsWrap.classList.contains('skills-prepared')) return;
  skillsWrap.classList.add('skills-prepared');

  const skillBars = skillsWrap.querySelectorAll('.skill-bar-fill');
  const skillVals = skillsWrap.querySelectorAll('.skill-val');

  // Set initial state for animation (0% width and 0% text) and force a layout flush
  skillBars.forEach(bar => {
    bar.style.width = '0%';
    void bar.offsetWidth; // Force browser reflow to register 0% state
  });
  skillVals.forEach(val => {
    val.textContent = '0%';
  });

  function animateVal(el) {
    const target = parseInt(el.dataset.target);
    if (isNaN(target)) return;
    let current = 0;
    const duration = 1200; // Match CSS transition duration (1.2s)
    const stepTime = Math.abs(Math.floor(duration / target));
    const timer = setInterval(() => {
      current += 1;
      el.textContent = current + '%';
      if (current >= target) {
        clearInterval(timer);
        el.textContent = target + '%';
      }
    }, stepTime);
  }

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          skillsWrap.classList.add('skills-animated');
          
          // Delay width update slightly to guarantee browser renders the transition
          setTimeout(() => {
            // Fill bars
            skillBars.forEach(bar => {
              bar.style.width = bar.dataset.width;
            });
            // Animate numbers
            skillVals.forEach(val => {
              animateVal(val);
            });
          }, 100);

          observer.unobserve(skillsWrap);
        }
      });
    }, { threshold: 0.15 });
    
    observer.observe(skillsWrap);
  } else {
    // Fallback for older browsers
    skillBars.forEach(bar => {
      bar.style.width = bar.dataset.width;
    });
    skillVals.forEach(val => {
      val.textContent = val.dataset.target + '%';
    });
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', animateSkillBars);
} else {
  animateSkillBars();
}
setTimeout(animateSkillBars, 150); // Extra safety fallback

// ── MEGA DROPDOWN — Our Doctors ──
(function () {
  const megaTrigger = document.querySelector('.mega-dropdown-trigger');
  if (!megaTrigger) return;

  // Close mega menu when clicking anywhere outside it
  document.addEventListener('click', function (e) {
    if (!megaTrigger.contains(e.target)) {
      megaTrigger.classList.remove('open');
    }
  });

  // Toggle on click for touch / mobile screens
  megaTrigger.addEventListener('click', function (e) {
    if (window.innerWidth <= 768) {
      e.preventDefault();
      this.classList.toggle('open');
    }
  });

  // Close mega menu on Escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      megaTrigger.classList.remove('open');
    }
  });
})();