// Contact Form Module
export function initContactForm() {
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            handleFormSubmit(contactForm);
        });
    }
}

function handleFormSubmit(form) {
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);

    // Validation
    if (!validateForm(data)) {
        showMessage('يرجى ملء جميع الحقول المطلوبة بشكل صحيح', 'error');
        return;
    }

    // Show loading state
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = 'جاري الإرسال...';

    // Simulate form submission
    setTimeout(() => {
        // Here you would normally send data to server
        console.log('Form Data:', data);

        // Show success message
        showMessage('تم إرسال رسالتك بنجاح! سنتواصل معك قريباً', 'success');

        // Reset form
        form.reset();

        // Restore button
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
    }, 1000);
}

function validateForm(data) {
    const nameRegex = /^[\u0600-\u06FF\s]{3,}$/; // Arabic characters
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^\+?[0-9]{7,}$/;

    if (!nameRegex.test(data.name)) {
        console.error('Invalid name');
        return false;
    }

    if (!emailRegex.test(data.email)) {
        console.error('Invalid email');
        return false;
    }

    if (!phoneRegex.test(data.phone)) {
        console.error('Invalid phone');
        return false;
    }

    if (!data.subject || data.subject === '') {
        console.error('Subject not selected');
        return false;
    }

    if (!data.message || data.message.trim().length < 10) {
        console.error('Message too short');
        return false;
    }

    return true;
}

function showMessage(message, type) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `form-message message-${type}`;
    messageDiv.textContent = message;
    messageDiv.style.cssText = `
    position: fixed;
    top: 100px;
    right: 20px;
    padding: 15px 20px;
    border-radius: 8px;
    background: ${type === 'success' ? '#16A34A' : '#EF4444'};
    color: white;
    z-index: 1001;
    animation: slideInDown 0.3s ease;
    font-weight: 600;
  `;

    document.body.appendChild(messageDiv);

    // Auto remove after 4 seconds
    setTimeout(() => {
        messageDiv.style.animation = 'slideOutUp 0.3s ease forwards';
        setTimeout(() => messageDiv.remove(), 300);
    }, 4000);
}

// Send form data to WhatsApp
export function sendToWhatsApp(formData) {
    const message = `
    *طلب جديد من الموقع*
    الاسم: ${formData.name}
    البريد: ${formData.email}
    الهاتف: ${formData.phone}
    الموضوع: ${formData.subject}
    الرسالة: ${formData.message}
  `;

    const whatsappUrl = `https://wa.me/967XXXXXXXXX?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
}

// Email validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Phone validation
function isValidPhone(phone) {
    const phoneRegex = /^(\+?967|0)?[0-9]{9}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
}

// Add injection CSS for form messages
export function injectFormStyles() {
    const style = document.createElement('style');
    style.textContent = `
    @keyframes slideInDown {
      from {
        opacity: 0;
        transform: translateY(-30px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    @keyframes slideOutUp {
      from {
        opacity: 1;
        transform: translateY(0);
      }
      to {
        opacity: 0;
        transform: translateY(-30px);
      }
    }
  `;
    document.head.appendChild(style);
}

// Initialize form styles on load
injectFormStyles();