/* ============================================================
   DrTani.com - Main JavaScript (Bootstrap 5.3.8 version)

   SECURITY PRINCIPLES in this file:
   1. No eval() or innerHTML with user data (prevents XSS attacks)
   2. Form inputs are validated and sanitized
   3. Honeypot field catches automated spam bots
   4. All DOM manipulation uses safe methods (textContent, not innerHTML)
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  /* ----------------------------------------------------------
     ACTIVE NAV LINK HIGHLIGHTING
     ---------------------------------------------------------- */
  var currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.navbar-nav .nav-link').forEach(function (link) {
    if (link.getAttribute('href') === currentPage) {
      link.classList.add('active');
    }
  });

  /* ----------------------------------------------------------
     SERVICE CARD "LEARN MORE" TOGGLES

     Uses Bootstrap Collapse events to toggle button text
     between "Learn More" and "Show Less".
     ---------------------------------------------------------- */
  document.querySelectorAll('.service-toggle').forEach(function (button) {
    var collapseTarget = document.querySelector(button.getAttribute('data-bs-target'));
    if (collapseTarget) {
      collapseTarget.addEventListener('shown.bs.collapse', function () {
        button.textContent = '- Show Less';
      });
      collapseTarget.addEventListener('hidden.bs.collapse', function () {
        button.textContent = '+ Learn More';
      });
    }
  });

  /* ----------------------------------------------------------
     CONTACT FORM VALIDATION & SUBMISSION

     SECURITY LAYERS:
     1. HTML5 "required" attribute (first defense - browser-level)
     2. JavaScript validation (second defense - custom rules)
     3. Honeypot field (third defense - catches bots)
     ---------------------------------------------------------- */
  const contactForm = document.getElementById('contactForm');

  if (contactForm) {
    contactForm.addEventListener('submit', function (event) {
      event.preventDefault();

      /* HONEYPOT CHECK */
      const honeypot = document.getElementById('website');
      if (honeypot && honeypot.value !== '') {
        showFormSuccess();
        return;
      }

      /* Clear previous errors */
      clearFormErrors();

      /* Validate each field */
      let isValid = true;

      /* Name validation */
      const name = document.getElementById('name');
      if (name && name.value.trim().length < 2) {
        showFieldError(name, 'Please enter your full name.');
        isValid = false;
      }

      /* Email validation */
      const email = document.getElementById('email');
      const emailPattern = /^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/;
      if (email && !emailPattern.test(email.value.trim())) {
        showFieldError(email, 'Please enter a valid email address.');
        isValid = false;
      }

      /* Phone validation - optional but must be valid format if provided */
      const phone = document.getElementById('phone');
      if (phone && phone.value.trim() !== '') {
        const phoneClean = phone.value.replace(/[\s\-().]/g, '');
        if (phoneClean.length < 7 || !/^\+?[0-9]+$/.test(phoneClean)) {
          showFieldError(phone, 'Please enter a valid phone number.');
          isValid = false;
        }
      }

      /* Message validation */
      const message = document.getElementById('message');
      if (message && message.value.trim().length < 10) {
        showFieldError(message, 'Please enter a message (at least 10 characters).');
        isValid = false;
      }

      if (isValid) {
        const formData = new FormData(contactForm);
        const submitBtn = contactForm.querySelector('button[type="submit"]');

        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = 'Sending...';
        }

        fetch(contactForm.action, {
          method: 'POST',
          body: formData,
          headers: { 'Accept': 'application/json' }
        })
        .then(function (response) {
          if (response.ok) {
            showFormSuccess();
            contactForm.reset();
          } else {
            showFormError('Something went wrong. Please try again or call us directly.');
          }
        })
        .catch(function () {
          showFormError('Could not send message. Please check your connection or call us at (801) 269-8989.');
        })
        .finally(function () {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Send Message';
          }
        });
      }
    });
  }

  /* Helper function: show error on a specific field (Bootstrap validation) */
  function showFieldError(input, message) {
    input.classList.add('is-invalid');
    const feedback = input.parentElement.querySelector('.invalid-feedback');
    if (feedback) {
      feedback.textContent = message;
    }
  }

  /* Helper function: clear all form errors */
  function clearFormErrors() {
    document.querySelectorAll('.is-invalid').forEach(function (input) {
      input.classList.remove('is-invalid');
    });
  }

  /* Helper function: show success message */
  function showFormSuccess() {
    const successEl = document.querySelector('.form-success');
    if (successEl) {
      successEl.style.display = 'block';
      setTimeout(function () {
        successEl.style.display = 'none';
      }, 5000);
    }
  }

  /* Helper function: show form-level error message */
  function showFormError(msg) {
    var errorEl = document.querySelector('.form-submit-error');
    if (!errorEl) {
      errorEl = document.createElement('div');
      errorEl.className = 'form-submit-error';
      errorEl.style.cssText = 'background:#fce4ec;border:1px solid #c0392b;color:#c0392b;padding:1rem;border-radius:8px;text-align:center;margin-top:1rem;';
      var form = document.getElementById('contactForm');
      if (form) form.appendChild(errorEl);
    }
    errorEl.textContent = msg;
    errorEl.style.display = 'block';
    setTimeout(function () {
      errorEl.style.display = 'none';
    }, 8000);
  }

  /* ----------------------------------------------------------
     SMOOTH SCROLL FOR ANCHOR LINKS
     ---------------------------------------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (event) {
      var targetId = this.getAttribute('href');
      if (targetId === '#') return;

      var target = document.querySelector(targetId);
      if (target) {
        event.preventDefault();
        var headerHeight = document.querySelector('.navbar').offsetHeight;
        var targetPosition = target.offsetTop - headerHeight - 20;
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

});
