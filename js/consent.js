/* Google Tag Manager (GTM-MKN577NV) with Google Consent Mode v2 and a small cookie banner.
   Analytics cookies stay off until the visitor accepts in the EU, EEA, UK and Switzerland, where consent is required.
   A visitor's choice is kept in this browser (localStorage "tm-consent") and can be changed from "Cookie settings" in the footer. */
(function () {
  var GTM = 'GTM-MKN577NV';
  var EU = ['AT','BE','BG','HR','CY','CZ','DK','EE','FI','FR','DE','GR','HU','IE','IT','LV','LT','LU','MT','NL','PL','PT','RO','SK','SI','ES','SE','IS','LI','NO','GB','CH'];
  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  window.gtag = gtag;
  var off = { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied' };
  var on = { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'granted' };
  // defaults: denied where consent is required, analytics allowed elsewhere; we never use advertising cookies
  gtag('consent', 'default', Object.assign({ region: EU, wait_for_update: 500 }, off));
  gtag('consent', 'default', on);
  gtag('set', 'ads_data_redaction', true);
  gtag('set', 'url_passthrough', false);
  var saved = null;
  try { saved = localStorage.getItem('tm-consent'); } catch (e) {}
  if (saved === 'granted') gtag('consent', 'update', on);
  if (saved === 'denied') gtag('consent', 'update', off);
  gtag('js', new Date());
  dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
  var s = document.createElement('script');
  s.async = true; s.src = 'https://www.googletagmanager.com/gtm.js?id=' + GTM;
  document.head.appendChild(s);

  function save(v) {
    try { localStorage.setItem('tm-consent', v); } catch (e) {}
    gtag('consent', 'update', v === 'granted' ? on : off);
    dataLayer.push({ event: 'consent_' + v });
    var b = document.getElementById('ckb'); if (b) { b.classList.remove('on'); setTimeout(function () { b.hidden = true; }, 400); }
  }
  function banner() {
    var b = document.getElementById('ckb');
    if (!b) {
      b = document.createElement('div'); b.id = 'ckb'; b.className = 'ckb'; b.setAttribute('role', 'dialog'); b.setAttribute('aria-label', 'Cookie settings');
      b.innerHTML = '<p><b>Cookies</b>We use Google Analytics cookies to see which pages help our visitors. No advertising. <a href="privacy.html#cookies">Privacy policy</a></p>' +
        '<div class="ckb-a"><button type="button" class="btn gl" data-c="denied">Decline</button><button type="button" class="btn o" data-c="granted">Accept</button></div>';
      document.body.appendChild(b);
      b.addEventListener('click', function (e) { var t = e.target.closest('[data-c]'); if (t) save(t.getAttribute('data-c')); });
    }
    b.hidden = false; requestAnimationFrame(function () { b.classList.add('on'); });
  }
  function ready() {
    if (!saved) banner();
    document.querySelectorAll('[data-cookie-settings]').forEach(function (a) { a.addEventListener('click', function (e) { e.preventDefault(); banner(); }); });
    // count enquiries: quote emails, catalogue requests and phone taps
    document.addEventListener('click', function (e) {
      var a = e.target.closest('a[href^="mailto:"],a[href^="tel:"]'); if (!a) return;
      dataLayer.push({ event: a.href.indexOf('tel:') === 0 ? 'phone_click' : 'email_click', link_url: a.href.split('?')[0], page_path: location.pathname });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready); else ready();
})();
