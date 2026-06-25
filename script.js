(function () {
    var nav = document.getElementById('topnav');
    if (nav) {
      window.addEventListener('scroll', function () {
        nav.style.boxShadow = window.scrollY > 50
          ? '0 2px 24px rgba(0,0,0,0.28)' : 'none';
      }, { passive: true });
    }

    if (!('IntersectionObserver' in window)) {
      document.querySelectorAll('.fade').forEach(function (el) {
        el.classList.add('in');
      });
      return;
    }

    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -54px 0px' });

    var revealItems = document.querySelectorAll(
      '.sec-label, .sec-h, .sec-sub, .about-p, .qf-row, .comp-block, .tk-group, .sk-card, .t-item, .edu-card, .stat-cell, .contact-sub, .contact-row, .contact-loc'
    );

    revealItems.forEach(function (el, index) {
      if (!el.classList.contains('fade')) {
        el.classList.add('fade');
      }
      if (el.matches('.qf-row, .tk-group, .sk-card, .stat-cell, .contact-row')) {
        el.classList.add('reveal-pop');
      } else if (el.matches('.t-item, .about-p')) {
        el.classList.add('reveal-left');
      } else if (el.matches('.edu-card, .comp-block, .contact-loc')) {
        el.classList.add('reveal-right');
      }
      el.style.setProperty('--reveal-delay', (index % 6) * 70 + 'ms');
      obs.observe(el);
    });
  })();

