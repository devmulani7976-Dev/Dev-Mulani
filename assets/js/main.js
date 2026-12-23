/* ==========================================================================
   Dev Mulani – AI Digital Marketing Expert in Jaipur
   Shared Interactive Behavior (Header, Drawer, Portfolio Filter, Contact Form)
   Zero dependencies, progressive enhancement, accessible by default.
   ========================================================================== */

(function () {
  'use strict';

  document.documentElement.classList.add('js-ready');

  /* ------------------------------------------------------------------------
     1. Sticky Header Scroll State
     ------------------------------------------------------------------------ */
  const header = document.querySelector('.site-header');
  if (header) {
    const updateHeader = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 12);
    };
    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });
  }

  /* ------------------------------------------------------------------------
     2. Accessible Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const menuBtn = document.querySelector('[data-menu-open]');
  const closeBtn = document.querySelector('[data-menu-close]');
  const drawer = document.querySelector('[data-mobile-drawer]');
  const backdrop = document.querySelector('[data-drawer-backdrop]');

  if (menuBtn && drawer && backdrop) {
    const focusableSelector = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';
    let lastFocused = null;

    const openDrawer = () => {
      lastFocused = document.activeElement;
      drawer.classList.add('is-open');
      backdrop.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      menuBtn.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';

      const firstFocusable = drawer.querySelector(focusableSelector);
      if (firstFocusable) firstFocusable.focus();
    };

    const closeDrawer = () => {
      drawer.classList.remove('is-open');
      backdrop.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      menuBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';

      if (lastFocused && typeof lastFocused.focus === 'function') {
        lastFocused.focus();
      }
    };

    menuBtn.addEventListener('click', openDrawer);
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    backdrop.addEventListener('click', closeDrawer);

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeDrawer);
    });

    document.addEventListener('keydown', (e) => {
      if (!drawer.classList.contains('is-open')) return;

      if (e.key === 'Escape') {
        e.preventDefault();
        closeDrawer();
        return;
      }

      if (e.key === 'Tab') {
        const items = Array.from(drawer.querySelectorAll(focusableSelector));
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Portfolio Category Filter (Accessible with Live Count Announcement)
     ------------------------------------------------------------------------ */
  const filterButtons = document.querySelectorAll('[data-filter]');
  const portfolioCards = document.querySelectorAll('[data-category]');
  const filterStatus = document.querySelector('[data-filter-status]');

  if (filterButtons.length && portfolioCards.length) {
    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter');

        filterButtons.forEach((b) => {
          const isSelected = b === btn;
          b.classList.toggle('is-active', isSelected);
          b.setAttribute('aria-pressed', String(isSelected));
        });

        let visibleCount = 0;
        portfolioCards.forEach((card) => {
          const category = card.getAttribute('data-category');
          const matches = filter === 'all' || category === filter;
          card.classList.toggle('is-hidden', !matches);
          if (matches) visibleCount += 1;
        });

        if (filterStatus) {
          const label = btn.textContent.trim();
          filterStatus.textContent = `Showing ${visibleCount} project ${visibleCount === 1 ? 'card' : 'cards'} for ${label}.`;
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     4. Subtle Scroll Reveal (IntersectionObserver + Immediate Fallback)
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('.reveal');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (revealEls.length) {
    if (prefersReduced || !('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
    } else {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
      );
      revealEls.forEach((el) => observer.observe(el));
    }
  }

  /* ------------------------------------------------------------------------
     5. Pre-select Service from URL Query Parameter on Contact Page
     ------------------------------------------------------------------------ */
  const serviceSelect = document.getElementById('service');
  if (serviceSelect) {
    const params = new URLSearchParams(window.location.search);
    const requestedService = params.get('service');
    if (requestedService) {
      const match = Array.from(serviceSelect.options).find(
        (opt) => opt.value.toLowerCase() === requestedService.toLowerCase()
      );
      if (match) serviceSelect.value = match.value;
    }
  }

  /* ------------------------------------------------------------------------
     6. Accessible, Working Contact Form (FormSubmit.co + WhatsApp Fallback)
     ------------------------------------------------------------------------ */
  const form = document.querySelector('[data-contact-form]');
  if (form) {
    const errorSummary = form.querySelector('[data-error-summary]');
    const errorSummaryList = form.querySelector('[data-error-summary-list]');
    const statusBox = form.querySelector('[data-form-status]');
    const submitBtn = form.querySelector('[data-submit-btn]');
    const defaultBtnHtml = submitBtn ? submitBtn.innerHTML : 'Send Your Enquiry';
    const honeypot = form.querySelector('input[name="_honey"]');

    const validators = {
      fullName: (value) => {
        if (!value.trim()) return 'Please enter your full name.';
        if (value.trim().length < 2) return 'Please enter at least 2 characters for your name.';
        return '';
      },
      email: (value) => {
        const trimmed = value.trim();
        if (!trimmed) return 'Please enter your email address.';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed)) {
          return 'Please enter a valid email address (for example, name@company.com).';
        }
        return '';
      },
      phone: (value) => {
        const trimmed = value.trim();
        if (!trimmed) return 'Please enter your phone or WhatsApp number.';
        const digits = trimmed.replace(/[^\d]/g, '');
        if (digits.length < 8 || digits.length > 15) {
          return 'Please enter a valid phone number (8 to 15 digits).';
        }
        return '';
      },
      service: (value) => {
        if (!value.trim()) return 'Please select the service you are interested in.';
        return '';
      },
      message: (value) => {
        if (!value.trim()) return 'Please briefly describe your project or marketing goals.';
        if (value.trim().length < 10) {
          return 'Please share at least 10 characters so Dev can respond thoughtfully.';
        }
        return '';
      }
    };

    const setFieldError = (field, message) => {
      const errorEl = document.getElementById(`${field.id}-error`);
      if (message) {
        field.setAttribute('aria-invalid', 'true');
        if (errorEl) {
          errorEl.textContent = message;
          errorEl.classList.add('is-visible');
        }
      } else {
        field.removeAttribute('aria-invalid');
        if (errorEl) {
          errorEl.textContent = '';
          errorEl.classList.remove('is-visible');
        }
      }
    };

    const validateField = (field) => {
      const rule = validators[field.id];
      if (!rule) return '';
      const msg = rule(field.value);
      setFieldError(field, msg);
      return msg;
    };

    Object.keys(validators).forEach((id) => {
      const field = document.getElementById(id);
      if (!field) return;

      field.addEventListener('blur', () => {
        if (field.value.trim() !== '') {
          validateField(field);
        }
      });

      field.addEventListener('input', () => {
        if (field.getAttribute('aria-invalid') === 'true') {
          validateField(field);
        }
      });

      if (field.tagName === 'SELECT') {
        field.addEventListener('change', () => {
          if (field.getAttribute('aria-invalid') === 'true') {
            validateField(field);
          }
        });
      }
    });

    const showStatus = (type, heading, htmlBody) => {
      if (!statusBox) return;
      statusBox.className = `form-status is-visible form-status--${type}`;
      statusBox.innerHTML = `<h3>${heading}</h3>${htmlBody}`;
      statusBox.focus();
    };

    const buildWhatsAppLink = (data) => {
      const parts = [
        'Hello Dev, I visited your website and would like to discuss digital marketing services for my business.',
        '',
        `Name: ${data.fullName}`,
        `Email: ${data.email}`,
        `Phone: ${data.phone}`,
        data.company ? `Business: ${data.company}` : null,
        `Service: ${data.service}`,
        data.budget ? `Budget: ${data.budget}` : null,
        `Details: ${data.message}`
      ].filter(Boolean);
      return `https://wa.me/917976230104?text=${encodeURIComponent(parts.join('\n'))}`;
    };

    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      // Ignore bot submissions via honeypot field
      if (honeypot && honeypot.value.trim() !== '') {
        return;
      }

      if (statusBox) {
        statusBox.className = 'form-status';
        statusBox.innerHTML = '';
      }

      const errors = [];
      Object.keys(validators).forEach((id) => {
        const field = document.getElementById(id);
        if (!field) return;
        const msg = validateField(field);
        if (msg) errors.push({ id, msg });
      });

      if (errors.length > 0) {
        if (errorSummary && errorSummaryList) {
          errorSummaryList.innerHTML = errors
            .map((err) => `<li><a href="#${err.id}">${err.msg}</a></li>`)
            .join('');
          errorSummary.classList.add('is-visible');
          errorSummary.focus();
        }
        return;
      }

      if (errorSummary) {
        errorSummary.classList.remove('is-visible');
      }

      const payload = {
        fullName: document.getElementById('fullName').value.trim(),
        email: document.getElementById('email').value.trim(),
        phone: document.getElementById('phone').value.trim(),
        company: (document.getElementById('company')?.value || '').trim(),
        service: document.getElementById('service').value.trim(),
        budget: (document.getElementById('budget')?.value || '').trim(),
        message: document.getElementById('message').value.trim()
      };

      const whatsappUrl = buildWhatsAppLink(payload);

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span class="spinner" aria-hidden="true"></span><span>Sending Enquiry…</span>';
      }

      try {
        const response = await fetch('https://formsubmit.co/ajax/devmulani7976@gmail.com', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            _subject: `New Website Enquiry – ${payload.service} (${payload.fullName})`,
            _template: 'table',
            _captcha: 'false',
            'Full Name': payload.fullName,
            'Email Address': payload.email,
            'Phone / WhatsApp': payload.phone,
            'Company / Business': payload.company || 'Not provided',
            'Service Interested In': payload.service,
            'Project Budget': payload.budget || 'Not specified',
            'Message / Requirements': payload.message
          })
        });

        const result = await response.json().catch(() => ({}));

        if (response.ok && (result.success === 'true' || result.success === true || !('success' in result))) {
          form.reset();
          showStatus(
            'success',
            'Thank you! Your enquiry has been sent.',
            `<p>I have received your message regarding <strong>${payload.service}</strong> and will get back to you at <strong>${payload.email}</strong>.</p>
             <p>Need a faster reply? <a href="${whatsappUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;font-weight:600;">Continue this enquiry on WhatsApp →</a></p>`
          );
        } else {
          throw new Error(result.message || 'Submission could not be completed.');
        }
      } catch (_err) {
        showStatus(
          'error',
          'Could not submit online right now.',
          `<p>Your details are safely kept in the form below. You can try submitting again, or send this exact enquiry directly via WhatsApp or email:</p>
           <div class="btn-group" style="margin-top:0.5rem;">
             <a class="btn btn--whatsapp btn--sm" href="${whatsappUrl}" target="_blank" rel="noopener noreferrer">Send via WhatsApp</a>
             <a class="btn btn--secondary btn--sm" href="mailto:devmulani7976@gmail.com?subject=${encodeURIComponent(`Website Enquiry – ${payload.service}`)}&body=${encodeURIComponent(`Name: ${payload.fullName}\nPhone: ${payload.phone}\nCompany: ${payload.company || 'N/A'}\nBudget: ${payload.budget || 'N/A'}\n\n${payload.message}`)}">Email Dev Directly</a>
           </div>`
        );
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = defaultBtnHtml;
        }
      }
    });
  }
})();
