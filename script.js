// script.js - merge semua logic, dipanggil di akhir body
document.addEventListener('DOMContentLoaded', () => {

  /* ---------- VARS ---------- */
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  const btnQris = document.getElementById('btnQris');
  const popupQris = document.getElementById('popupQris');
  const closePopupBtns = document.querySelectorAll('.popup-close, .close-btn');
  const openPesan = document.getElementById('openPesan');
  const pesanModal = document.getElementById('pesanModal');
  const closeModal = document.getElementById('closeModal');
  const plus = document.getElementById('plus');
  const minus = document.getElementById('minus');
  const qtyDisplay = document.getElementById('qty');
  const totalDisplay = document.getElementById('total');
  const priceSpan = document.getElementById('price');

  /* ---------- MOBILE MENU ---------- */
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      const shown = navLinks.classList.toggle('show');
      menuToggle.setAttribute('aria-expanded', shown ? 'true' : 'false');
    });
  }

  /* ---------- SMOOTH SCROLL (anchor links only) ---------- */
  document.querySelectorAll('.nav-links a[href^="#"]').forEach(a => {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (!target) return;
      const navH = document.querySelector('.navbar').offsetHeight || 0;
      const pos = target.offsetTop - navH - 8;
      window.scrollTo({ top: pos, behavior: 'smooth' });
      // close mobile menu if open
      navLinks.classList.remove('show');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------- QRIS POPUP ---------- */
  if (btnQris && popupQris) {
    btnQris.addEventListener('click', () => {
      popupQris.classList.add('show');
      popupQris.setAttribute('aria-hidden', 'false');
    });
  }

  // close popup by buttons or clicking overlay
  closePopupBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const target = e.currentTarget.getAttribute('data-target');
      if (target) document.getElementById(target).classList.remove('show');
      // generic close also: remove all shown popups/modals
      document.querySelectorAll('.popup.show, .modal.show').forEach(el => {
        el.classList.remove('show');
        el.setAttribute('aria-hidden', 'true');
      });
    });
  });

  document.querySelectorAll('.popup').forEach(p => {
    p.addEventListener('click', (e) => {
      if (e.target === p) p.classList.remove('show');
    });
  });

  /* ---------- PESAN MODAL ---------- */
  if (openPesan && pesanModal) {
    openPesan.addEventListener('click', () => {
      pesanModal.classList.add('show');
      pesanModal.setAttribute('aria-hidden', 'false');
    });
  }
  if (closeModal && pesanModal) {
    closeModal.addEventListener('click', () => {
      pesanModal.classList.remove('show');
      pesanModal.setAttribute('aria-hidden', 'true');
    });
  }
  pesanModal.addEventListener('click', (e) => {
    if (e.target === pesanModal) pesanModal.classList.remove('show');
  });

  /* ---------- ORDER LOGIC ---------- */
  let qty = 1;
  const price = 7000;
  function updateTotal() {
    qtyDisplay.textContent = qty;
    totalDisplay.textContent = (qty * price).toLocaleString('id-ID');
    priceSpan.textContent = price.toLocaleString('id-ID');
  }
  updateTotal();
  if (plus) plus.addEventListener('click', () => { qty++; updateTotal(); });
  if (minus) minus.addEventListener('click', () => { if (qty>1) { qty--; updateTotal(); } });

  document.getElementById('sendWA').addEventListener('click', () => {
    const notes = document.getElementById('notes').value || '-';
    const message = `Halo, saya ingin memesan:\n- Porsi Churros: ${qty}\nTotal: Rp ${ (qty*price).toLocaleString('id-ID') }\n\nCatatan: ${notes}`;
    const phone = '6281290030340';
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank');
  });

  /* ---------- SCROLL: NAV SHADOW & SCROLL-SPY ---------- */
  const nav = document.querySelector('.navbar');
  const sectionList = document.querySelectorAll('main section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

  function onScroll() {
    // shadow
    if (window.scrollY > 12) nav.classList.add('scrolled'); else nav.classList.remove('scrolled');

    // scroll spy
    let current = '';
    sectionList.forEach(sec => {
      const top = sec.offsetTop - (nav.offsetHeight + 14);
      const bottom = top + sec.offsetHeight;
      if (window.scrollY >= top && window.scrollY < bottom) current = sec.id;
    });
    navAnchors.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${current}`));
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // initial run

}); // DOMContentLoaded
