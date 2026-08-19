document.addEventListener('DOMContentLoaded', () => {
  // --- Mobile Navigation Menu ---
  const menuBtn = document.getElementById('menu-btn');
  const navMenu = document.getElementById('nav-menu');

  if (menuBtn && navMenu) {
    menuBtn.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      const icon = menuBtn.querySelector('i');
      if (icon) {
        if (navMenu.classList.contains('active')) {
          icon.className = 'fa-solid fa-xmark';
        } else {
          icon.className = 'fa-solid fa-bars';
        }
      }
    });

    // Close menu when clicking a link
    const navLinks = navMenu.querySelectorAll('a');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const icon = menuBtn.querySelector('i');
        if (icon) icon.className = 'fa-solid fa-bars';
      });
    });
  }

  // --- Active Link Scroll Spy ---
  const sections = document.querySelectorAll('section');
  const navItems = document.querySelectorAll('.nav-links a');

  window.addEventListener('scroll', () => {
    let current = '';
    const scrollPos = window.scrollY + 100; // offset

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navItems.forEach(item => {
      item.classList.remove('active');
      if (item.getAttribute('href') === `#${current}`) {
        item.classList.add('active');
      }
    });
  });

  // --- Skill Matrix Category Filtering ---
  const filterButtons = document.querySelectorAll('.skills-filter-btn');
  const skillCards = document.querySelectorAll('.skill-category-card');

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Toggle active class on buttons
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      skillCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        if (filterValue === 'all' || cardCategory === filterValue) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(10px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 300);
        }
      });
    });
  });

  // --- Resume Download Modal Handlers ---
  const resumeBtn = document.getElementById('btn-download-resume');
  const resumeModal = document.getElementById('resume-modal');
  const closeModalBtn = document.getElementById('btn-close-modal');

  if (resumeBtn && resumeModal && closeModalBtn) {
    // Open Modal
    resumeBtn.addEventListener('click', () => {
      resumeModal.classList.add('active');
      document.body.style.overflow = 'hidden'; // prevent page scroll
    });

    // Close Modal
    const closeModal = () => {
      resumeModal.classList.remove('active');
      document.body.style.overflow = 'auto'; // restore page scroll
    };

    closeModalBtn.addEventListener('click', closeModal);

    // Close Modal on clicking outside the content panel
    resumeModal.addEventListener('click', (e) => {
      if (e.target === resumeModal) {
        closeModal();
      }
    });
  }

  // --- Contact Form Submission & Mocking ---
  const contactForm = document.getElementById('portfolio-contact-form');
  const formStatus = document.getElementById('contact-form-status');

  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Retrieve form values
      const name = document.getElementById('contact-name').value.trim();
      const email = document.getElementById('contact-email').value.trim();
      const message = document.getElementById('contact-message').value.trim();

      // Simple Validation
      if (!name || !email || !message) {
        formStatus.textContent = 'Please fill out all fields.';
        formStatus.className = 'form-status error';
        return;
      }

      // Display Sending State
      const submitBtn = document.getElementById('btn-submit-message');
      const originalBtnHtml = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';

      // Perform actual network request
      fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ name, email, message })
      })
      .then(response => response.json())
      .then(data => {
        if (data.success) {
          formStatus.textContent = `Thanks ${name}! Your message has been sent successfully. Vrund will get back to you soon.`;
          formStatus.className = 'form-status success';
          
          // Reset form
          contactForm.reset();
        } else {
          formStatus.textContent = data.error || 'Failed to send message. Please try again.';
          formStatus.className = 'form-status error';
        }
      })
      .catch(error => {
        console.error('Error:', error);
        formStatus.textContent = 'Network error. Please try again later.';
        formStatus.className = 'form-status error';
      })
      .finally(() => {
        // Restore submit button
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHtml;
        formStatus.style.display = 'block';

        // Fade out success message after 5 seconds
        if (formStatus.className.includes('success')) {
          setTimeout(() => {
            formStatus.style.display = 'none';
          }, 5000);
        }
      });
    });
  }

  // --- Update Footer Copyright Year Dynamically ---
  const currentYearSpan = document.getElementById('current-year');
  if (currentYearSpan) {
    currentYearSpan.textContent = new Date().getFullYear();
  }
});
