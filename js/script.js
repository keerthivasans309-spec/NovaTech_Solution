// ===== NAVBAR SCROLL EFFECT =====
window.addEventListener('scroll', function () {
  const navbar = document.getElementById('navbar');
  if (window.scrollY > 50) {
    navbar.style.padding = '8px 0';
    navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.3)';
  } else {
    navbar.style.padding = '14px 0';
    navbar.style.boxShadow = 'none';
  }
});

// ===== SMOOTH ACTIVE NAV LINK =====
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) {
      link.classList.add('active');
    }
  });
});

// ===== CONTACT FORM SUBMIT =====
document.querySelector('.btn-primary-custom:not(a)') && 
document.querySelector('.btn-primary-custom:not(a)').addEventListener('click', function () {
  const inputs = document.querySelectorAll('.custom-input');
  let allFilled = true;
  inputs.forEach(input => {
    if (!input.value.trim()) allFilled = false;
  });

  if (allFilled) {
    this.textContent = '✅ Message Sent!';
    this.style.background = '#16a34a';
    setTimeout(() => {
      this.innerHTML = 'Send Message <i class="bi bi-send ms-2"></i>';
      this.style.background = '';
      inputs.forEach(input => input.value = '');
    }, 3000);
  } else {
    this.textContent = '⚠️ Please fill all fields';
    this.style.background = '#dc2626';
    setTimeout(() => {
      this.innerHTML = 'Send Message <i class="bi bi-send ms-2"></i>';
      this.style.background = '';
    }, 2000);
  }
});

// ===== CLOSE NAVBAR ON MOBILE CLICK =====
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    const navCollapse = document.getElementById('navMenu');
    if (navCollapse.classList.contains('show')) {
      new bootstrap.Collapse(navCollapse).hide();
    }
  });
});
