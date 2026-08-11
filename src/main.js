import './style.css';

// ========== NAVBAR ========== 
class Navbar {
  constructor() {
    this.navbar = document.getElementById('navbar');
    this.hamburger = document.getElementById('hamburger');
    this.navMenu = document.getElementById('nav-menu');
    this.navLinks = this.navMenu.querySelectorAll('.nav-link');
    this.init();
  }

  init() {
    this.hamburger.addEventListener('click', () => this.toggleMenu());
    this.navLinks.forEach(link => {
      link.addEventListener('click', () => this.closeMenu());
    });
    window.addEventListener('scroll', () => this.handleScroll());
  }

  toggleMenu() {
    this.hamburger.classList.toggle('active');
    this.navMenu.classList.toggle('active');
  }

  closeMenu() {
    this.hamburger.classList.remove('active');
    this.navMenu.classList.remove('active');
  }

  handleScroll() {
    if (window.scrollY > 50) {
      this.navbar.classList.add('scrolled');
    } else {
      this.navbar.classList.remove('scrolled');
    }
    this.updateActiveLink();
  }

  updateActiveLink() {
    let current = '';
    this.navLinks.forEach(link => {
      const section = document.querySelector(link.getAttribute('href'));
      if (section && section.offsetTop <= window.scrollY + 100) {
        current = link.getAttribute('href');
      }
    });

    this.navLinks.forEach(link => {
      link.classList.remove('active');
    });
    if (current) {
      document.querySelector(`a[href="${current}"]`)?.classList.add('active');
    }
  }
}

// ========== COUNTER ANIMATION ==========
class Counter {
  constructor() {
    this.statCards = document.querySelectorAll('[data-count]');
    this.init();
  }

  init() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.dataset.counted) {
          this.animateCounter(entry.target);
          entry.target.dataset.counted = 'true';
        }
      });
    }, { threshold: 0.5 });

    this.statCards.forEach(card => observer.observe(card));
  }

  animateCounter(element) {
    const target = parseInt(element.dataset.count);
    const duration = 2000;
    const start = 0;
    const startTime = Date.now();

    const animate = () => {
      const now = Date.now();
      const progress = (now - startTime) / duration;

      if (progress < 1) {
        const current = Math.floor(start + (target - start) * progress);
        element.textContent = current.toLocaleString('ar-EG');
        requestAnimationFrame(animate);
      } else {
        element.textContent = target.toLocaleString('ar-EG');
      }
    };

    animate();
  }
}

// ========== FAQ ACCORDION ==========
class FAQ {
  constructor() {
    this.faqItems = document.querySelectorAll('.faq-item');
    this.init();
  }

  init() {
    this.faqItems.forEach(item => {
      const question = item.querySelector('.faq-question');
      question.addEventListener('click', () => this.toggleItem(item));
    });
  }

  toggleItem(item) {
    // Close all other items
    this.faqItems.forEach(other => {
      if (other !== item) {
        other.classList.remove('active');
      }
    });

    // Toggle current item
    item.classList.toggle('active');
  }
}

// ========== SCROLL ANIMATIONS ==========
class ScrollAnimations {
  constructor() {
    this.init();
  }

  init() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.animation = `fadeInUp 0.8s ease-out forwards`;
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    // Observe all card elements
    document.querySelectorAll(
      '.why-card, .result-card, .package-card, .portfolio-item, .stat-card'
    ).forEach(el => {
      el.style.opacity = '0';
      observer.observe(el);
    });
  }
}

// Add fadeInUp animation
const style = document.createElement('style');
style.textContent = `
  @keyframes fadeInUp {
    from {
      opacity: 0;
      transform: translateY(30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;
document.head.appendChild(style);

// ========== CONTACT FORM ==========
class ContactForm {
  constructor() {
    this.form = document.getElementById('booking-form');
    if (this.form) {
      this.init();
    }
  }

  init() {
    this.form.addEventListener('submit', (e) => this.handleSubmit(e));
  }

  handleSubmit(e) {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const company = document.getElementById('company').value;
    const phone = document.getElementById('phone').value;
    const business = document.getElementById('business').value;
    const budget = document.getElementById('budget').value;
    const message = document.getElementById('message').value;

    if (!name || !company || !phone || !business || !budget || !message) {
      this.showMessage('الرجاء ملء جميع الحقول', 'error');
      return;
    }

    // Simulate submission
    const button = this.form.querySelector('button');
    const originalText = button.textContent;
    button.textContent = 'جاري الإرسال...';
    button.disabled = true;

    setTimeout(() => {
      this.showMessage('تم استلام طلبك بنجاح! سنتواصل معك قريباً', 'success');
      this.form.reset();
      button.textContent = originalText;
      button.disabled = false;
    }, 1000);
  }

  showMessage(text, type) {
    const message = document.createElement('div');
    message.style.cssText = `
      position: fixed;
      top: 100px;
      right: 20px;
      background: ${type === 'success' ? '#16A34A' : '#EF4444'};
      color: white;
      padding: 15px 25px;
      border-radius: 10px;
      z-index: 10000;
      animation: slideInDown 0.3s ease-out;
      font-family: 'Cairo', sans-serif;
      font-size: 14px;
      box-shadow: 0 10px 30px rgba(0,0,0,0.3);
    `;
    message.textContent = text;
    document.body.appendChild(message);

    setTimeout(() => {
      message.style.animation = 'slideOutUp 0.3s ease-in';
      setTimeout(() => message.remove(), 300);
    }, 3000);
  }
}

// ========== PORTFOLIO LIGHTBOX ==========
class Portfolio {
  constructor() {
    this.portfolioItems = document.querySelectorAll('.portfolio-item');
    this.init();
  }

  init() {
    this.portfolioItems.forEach(item => {
      item.addEventListener('click', () => this.openLightbox(item));
    });
  }

  openLightbox(item) {
    const title = item.querySelector('h3').textContent;
    // Lightbox functionality would go here
    console.log('Open lightbox for:', title);
  }
}

// ========== SMOOTH SCROLL ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// ===== Screen Broadcast =====
const video = document.getElementById('screenVideo');
const placeholder = document.getElementById('videoPlaceholder');
const startBtn = document.getElementById('startBroadcast');
const stopBtn = document.getElementById('stopBroadcast');
const recordBtn = document.getElementById('recordBroadcast');
const downloadBtn = document.getElementById('downloadRecording');
const statusBar = document.getElementById('broadcastStatus');

let stream = null;
let mediaRecorder = null;
let recordedChunks = [];
let isRecording = false;

function updateStatus(text, type = 'info') {
  const colors = {
    info: '#94a3b8',
    live: '#22C55E',
    rec: '#EF4444',
    error: '#EF4444'
  };
  if (statusBar) {
    statusBar.innerHTML = text;
    statusBar.style.color = colors[type] || '#94a3b8';
  }
}

function stopBroadcast() {
  if (stream) {
    stream.getTracks().forEach(track => track.stop());
    if (video) video.srcObject = null;
    stream = null;
  }

  if (placeholder) placeholder.style.display = 'flex';
  if (startBtn) startBtn.classList.remove('hidden');
  if (stopBtn) stopBtn.classList.add('hidden');
  if (recordBtn) recordBtn.classList.add('hidden');
  if (downloadBtn) downloadBtn.classList.add('hidden');

  if (mediaRecorder && mediaRecorder.state !== 'inactive') {
    mediaRecorder.stop();
  }

  updateStatus('⏹️ تم إيقاف البث', 'info');
}

if (startBtn) {
  startBtn.addEventListener('click', async () => {
    try {
      stream = await navigator.mediaDevices.getDisplayMedia({
        video: { cursor: 'always' },
        audio: true
      });

      if (video) {
        video.srcObject = stream;
      }
      if (placeholder) placeholder.style.display = 'none';

      startBtn.classList.add('hidden');
      if (stopBtn) stopBtn.classList.remove('hidden');
      if (recordBtn) recordBtn.classList.remove('hidden');

      updateStatus('🟢 <span class="live">● بث مباشر</span> — جاري مشاركة الشاشة', 'live');

      stream.getVideoTracks()[0].addEventListener('ended', () => {
        stopBroadcast();
      });
    } catch (err) {
      updateStatus('❌ خطأ: ' + err.message, 'error');
      console.error(err);
    }
  });
}

if (stopBtn) {
  stopBtn.addEventListener('click', stopBroadcast);
}

if (recordBtn) {
  recordBtn.addEventListener('click', () => {
    if (!stream) {
      updateStatus('⚠️ يجب بدء البث أولاً', 'error');
      return;
    }

    if (isRecording) {
      if (mediaRecorder && mediaRecorder.state !== 'inactive') {
        mediaRecorder.stop();
      }
      isRecording = false;
      recordBtn.textContent = '🔴 تسجيل';
      updateStatus('🟢 <span class="live">● بث مباشر</span> — تم إيقاف التسجيل', 'live');
      return;
    }

    recordedChunks = [];
    mediaRecorder = new MediaRecorder(stream, {
      mimeType: 'video/webm;codecs=vp9'
    });

    mediaRecorder.ondataavailable = (e) => {
      if (e.data.size > 0) recordedChunks.push(e.data);
    };

    mediaRecorder.onstop = () => {
      if (recordedChunks.length > 0) {
        const blob = new Blob(recordedChunks, { type: 'video/webm' });
        const url = URL.createObjectURL(blob);
        if (downloadBtn) {
          downloadBtn.dataset.url = url;
          downloadBtn.classList.remove('hidden');
          downloadBtn.onclick = () => {
            const a = document.createElement('a');
            a.href = url;
            a.download = 'تسجيل-الشاشة-' + Date.now() + '.webm';
            a.click();
            updateStatus('💾 تم تحميل التسجيل بنجاح', 'info');
            downloadBtn.classList.add('hidden');
          };
        }
        updateStatus('💾 تم حفظ التسجيل — اضغط "تحميل"', 'info');
      }
      isRecording = false;
      if (recordBtn) recordBtn.textContent = '🔴 تسجيل';
    };

    mediaRecorder.start();
    isRecording = true;
    if (recordBtn) recordBtn.textContent = '⏹️ إيقاف التسجيل';
    updateStatus('🔴 <span class="rec">● جاري التسجيل</span> — اضغط "إيقاف التسجيل" للحفظ', 'rec');
  });
}

// ========== INITIALIZATION ==========
document.addEventListener('DOMContentLoaded', () => {
  new Navbar();
  new Counter();
  new FAQ();
  new ScrollAnimations();
  new ContactForm();
  new Portfolio();
  initBarcode();

  console.log('✓ Maximum 3D Platform Loaded');
});

function initBarcode() {
  const barcodeSvg = document.getElementById('barcodeSvg');
  const downloadBtn = document.getElementById('downloadBarcode');
  const barcodeValue = 'https://maximum3d.com';

  if (!barcodeSvg || !window.JsBarcode) {
    return;
  }

  JsBarcode(barcodeSvg, barcodeValue, {
    format: 'CODE128',
    displayValue: true,
    fontSize: 18,
    height: 80,
    width: 2,
    margin: 10,
    background: '#fff',
    lineColor: '#0EA5E9',
    font: 'Cairo'
  });

  if (downloadBtn) {
    downloadBtn.addEventListener('click', () => {
      const serializer = new XMLSerializer();
      const svgString = serializer.serializeToString(barcodeSvg);
      const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'maximum-barcode.svg';
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
    });
  }
}