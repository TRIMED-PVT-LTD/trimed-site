/* Google Tag Manager (GTM-MKN577NV) and the cookie banner.
   Nothing from Google loads, and no cookie is set, until the visitor clicks Accept, in every country.
   The choice is kept in this browser (localStorage "tm-consent") and can be changed under "Cookie settings" in the footer. */
(function () {
  var GTM = 'GTM-MKN577NV', loaded = false, saved = null;
  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  window.gtag = gtag;
  function state(a) { return { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: a }; }
  gtag('consent', 'default', state('denied'));
  gtag('set', 'ads_data_redaction', true);
  function load() {
    gtag('consent', 'update', state('granted'));
    if (loaded) return; loaded = true;
    dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
    var s = document.createElement('script');
    s.async = true; s.src = 'https://www.googletagmanager.com/gtm.js?id=' + GTM;
    document.head.appendChild(s);
  }
  function wipe() { // withdraw: stop analytics and delete its cookies
    gtag('consent', 'update', state('denied'));
    var host = location.hostname.replace(/^www\./, '');
    document.cookie.split(';').forEach(function (c) {
      var n = c.split('=')[0].trim(); if (n.indexOf('_ga') !== 0) return;
      ['', ';domain=' + host, ';domain=.' + host].forEach(function (d) { document.cookie = n + '=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/' + d; });
    });
  }
  try { saved = localStorage.getItem('tm-consent'); } catch (e) {}
  if (saved === 'granted') load();

  function save(v) {
    saved = v;
    try { localStorage.setItem('tm-consent', v); } catch (e) {}
    if (v === 'granted') load(); else wipe();
    var b = document.getElementById('ckb'); if (b) { b.classList.remove('on'); setTimeout(function () { b.hidden = true; }, 400); }
  }
  function banner() {
    var b = document.getElementById('ckb');
    if (!b) {
      b = document.createElement('div'); b.id = 'ckb'; b.className = 'ckb'; b.setAttribute('role', 'region'); b.setAttribute('aria-label', 'Cookie settings');
      b.innerHTML = '<p><b>Cookies</b>May we use Google Analytics cookies to see which pages help our visitors? No advertising. <a href="privacy.html#cookies">Privacy policy</a></p>' +
        '<div class="ckb-a"><button type="button" class="btn gl" data-c="denied">Decline</button><button type="button" class="btn gl" data-c="granted">Accept</button></div>';
      document.body.appendChild(b);
      b.addEventListener('click', function (e) { var t = e.target.closest('[data-c]'); if (t) save(t.getAttribute('data-c')); });
    }
    b.hidden = false; requestAnimationFrame(function () { b.classList.add('on'); });
  }
  function ready() {
    if (!saved) banner();
    document.querySelectorAll('[data-cookie-settings]').forEach(function (a) { a.addEventListener('click', function (e) { e.preventDefault(); banner(); }); });
    // enquiry clicks, only recorded after consent
    document.addEventListener('click', function (e) {
      if (!loaded || saved !== 'granted') return;
      var a = e.target.closest('a[href^="mailto:"],a[href^="tel:"]'); if (!a) return;
      dataLayer.push({ event: a.href.indexOf('tel:') === 0 ? 'phone_click' : 'email_click', link_url: a.href.split('?')[0], page_path: location.pathname });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready); else ready();
})();
