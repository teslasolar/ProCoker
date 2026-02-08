// PROCOKER - Main JS
// Mobile nav toggle + smooth scroll + nav background on scroll

(function () {
  'use strict';

  // Mobile nav toggle
  var toggle = document.getElementById('navToggle');
  var navLinks = document.getElementById('navLinks');

  if (toggle && navLinks) {
    toggle.addEventListener('click', function () {
      navLinks.classList.toggle('active');
    });

    // Close mobile nav when a link is clicked
    var links = navLinks.querySelectorAll('a');
    for (var i = 0; i < links.length; i++) {
      links[i].addEventListener('click', function () {
        navLinks.classList.remove('active');
      });
    }
  }

  // Nav background change on scroll
  var nav = document.getElementById('nav');
  if (nav) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 100) {
        nav.style.background = 'rgba(26, 26, 26, 0.98)';
      } else {
        nav.style.background = 'rgba(26, 26, 26, 0.95)';
      }
    });
  }

  // Smooth scroll for anchor links (fallback for browsers without CSS scroll-behavior)
  var anchors = document.querySelectorAll('a[href^="#"]');
  for (var j = 0; j < anchors.length; j++) {
    anchors[j].addEventListener('click', function (e) {
      var href = this.getAttribute('href');
      if (href === '#') return;
      var target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        var offset = 80; // nav height
        var top = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    });
  }

  // Simple fade-in animation for timeline items on scroll
  var timelineItems = document.querySelectorAll('.timeline-item, .system-card, .isa-level');

  if (timelineItems.length > 0) {
    // Set initial state
    for (var k = 0; k < timelineItems.length; k++) {
      timelineItems[k].style.opacity = '0';
      timelineItems[k].style.transform = 'translateY(20px)';
      timelineItems[k].style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    }

    function checkVisibility() {
      for (var m = 0; m < timelineItems.length; m++) {
        var rect = timelineItems[m].getBoundingClientRect();
        if (rect.top < window.innerHeight - 80) {
          timelineItems[m].style.opacity = '1';
          timelineItems[m].style.transform = 'translateY(0)';
        }
      }
    }

    window.addEventListener('scroll', checkVisibility);
    window.addEventListener('load', checkVisibility);
    // Run once on DOMContentLoaded too
    checkVisibility();
  }
})();
