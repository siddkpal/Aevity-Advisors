// MLF site — shared behaviour
document.addEventListener('DOMContentLoaded', function () {

  /* Mobile nav toggle */
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      nav.classList.toggle('open');
      var expanded = nav.classList.contains('open');
      toggle.setAttribute('aria-expanded', expanded);
      toggle.textContent = expanded ? '✕' : '☰';
    });
    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        nav.classList.remove('open');
        toggle.textContent = '☰';
      });
    });
  }

  /* Animated stat counters (elements with data-count) */
  var counters = document.querySelectorAll('[data-count]');
  if (counters.length) {
    var animate = function (el) {
      var target = parseFloat(el.getAttribute('data-count'));
      var suffix = el.getAttribute('data-suffix') || '';
      var decimals = el.getAttribute('data-decimals') ? parseInt(el.getAttribute('data-decimals')) : 0;
      var dur = 1200, start = null;
      function step(ts) {
        if (!start) start = ts;
        var p = Math.min((ts - start) / dur, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        var val = (target * eased).toFixed(decimals);
        el.textContent = Number(val).toLocaleString(undefined, {minimumFractionDigits:decimals, maximumFractionDigits:decimals}) + suffix;
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    };
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { animate(e.target); io.unobserve(e.target); }
      });
    }, { threshold: 0.4 });
    counters.forEach(function (c) { io.observe(c); });
  }

  /* Story filter chips */
  var chips = document.querySelectorAll('.filter-chip');
  if (chips.length) {
    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        chips.forEach(function (c) { c.classList.remove('active'); });
        chip.classList.add('active');
        var cat = chip.getAttribute('data-filter');
        document.querySelectorAll('[data-category]').forEach(function (card) {
          var show = cat === 'all' || card.getAttribute('data-category') === cat;
          card.style.display = show ? '' : 'none';
        });
      });
    });
  }

  /* Donate page: frequency toggle + amount grid + custom amount + impact note */
  var freqButtons = document.querySelectorAll('.give-toggle button');
  var amountBtns = document.querySelectorAll('.amount-btn');
  var customInput = document.getElementById('customAmount');
  var impactNote = document.getElementById('impactNote');
  var donateForm = document.getElementById('donateForm');
  var selectedAmount = 50;
  var selectedFreq = 'monthly';

  var impactCopy = {
    11: "£11 funds a full financial-literacy training session for a rural woman entrepreneur.",
    50: "£50 is roughly a first loan disbursement — enough to help a woman launch her business.",
    156: "£156 a year is enough to support one woman with a full year of loans and training.",
    custom: "Every pound you give is trained, lent, repaid and recycled — helping more women, again and again."
  };

  function updateImpactNote() {
    if (!impactNote) return;
    var copy = impactCopy[selectedAmount] || impactCopy.custom;
    impactNote.textContent = copy;
  }

  freqButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      freqButtons.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      selectedFreq = btn.getAttribute('data-freq');
    });
  });

  amountBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      amountBtns.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      selectedAmount = btn.getAttribute('data-amount');
      if (customInput) customInput.value = '';
      updateImpactNote();
    });
  });

  if (customInput) {
    customInput.addEventListener('input', function () {
      amountBtns.forEach(function (b) { b.classList.remove('active'); });
      selectedAmount = 'custom';
      updateImpactNote();
    });
  }
  updateImpactNote();

  if (donateForm) {
    donateForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var amt = (customInput && customInput.value) ? customInput.value : selectedAmount;
      var confirmBox = document.getElementById('donateConfirm');
      var name = document.getElementById('donorName');
      var displayName = (name && name.value.trim()) ? name.value.trim() : 'friend';
      if (confirmBox) {
        confirmBox.style.display = 'block';
        confirmBox.innerHTML = '<strong>Thank you, ' + displayName + '.</strong> Your ' + selectedFreq + ' gift of £' + amt +
          ' has been recorded for this prototype. In a live deployment this step would connect to a secure payment processor, then take you straight to <a href="dashboard.html">your Impact Account</a>.';
        confirmBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  }

  /* Capital journey impact calculator */
  var calcInput = document.getElementById('calcAmount');
  var calcOut = document.getElementById('calcOutput');
  function runCalc() {
    if (!calcInput || !calcOut) return;
    var v = parseFloat(calcInput.value) || 0;
    var women = Math.max(1, Math.round(v / 156));
    var recycled = Math.round(women * 2.4);
    calcOut.innerHTML =
      '<div class="grid grid-3">' +
      '<div class="kpi-card"><b>' + women + '</b><span>Women trained &amp; funded (yr 1)</span></div>' +
      '<div class="kpi-card"><b>~' + recycled + '</b><span>Total women reached as capital recycles</span></div>' +
      '<div class="kpi-card"><b>95.5%</b><span>Of loans repaid, ready to relend</span></div>' +
      '</div>';
  }
  if (calcInput) {
    calcInput.addEventListener('input', runCalc);
    runCalc();
  }

  /* Dashboard tab switching */
  var dashLinks = document.querySelectorAll('.dash-nav a[data-tab]');
  var dashPanels = document.querySelectorAll('.dash-panel');
  if (dashLinks.length) {
    dashLinks.forEach(function (link) {
      link.addEventListener('click', function (e) {
        e.preventDefault();
        dashLinks.forEach(function (l) { l.classList.remove('active'); });
        link.classList.add('active');
        var target = link.getAttribute('data-tab');
        dashPanels.forEach(function (p) {
          p.style.display = (p.getAttribute('data-panel') === target) ? '' : 'none';
        });
      });
    });
  }

  /* Set current year in footer */
  document.querySelectorAll('.cur-year').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
});
