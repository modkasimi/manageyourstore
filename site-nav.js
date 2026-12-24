// Shared top bar for every page: Home button + language menu.
// Loaded with <script src="site-nav.js" defer> in each page's <head>; styled in theme.css (.site-bar).
// The bar's labels carry data-en/fr/ar, so language.js translates them like the rest of the page.
(function () {
    var LANGS = [['en', 'English'], ['fr', 'Français'], ['ar', 'العربية']];
    var page = location.pathname.split('/').pop() || 'index.html';
    var isHome = page === '' || page === 'index.html';

    var bar = document.createElement('nav');
    bar.className = 'site-bar';
    bar.setAttribute('aria-label', 'Site');

    var home = document.createElement('a');
    home.className = 'site-bar-home';
    home.href = 'index.html';
    // The site's name with the My Store app icon: says which site this is and promotes the app on every page.
    home.setAttribute('aria-label', 'Manage Your Store - Home');
    home.innerHTML = '<img src="assets/pictures/mystore_logo_64.png" alt="" width="26" height="26"> <span>Manage Your Store</span>';
    if (isHome) home.style.visibility = 'hidden';   // keep the layout, no point linking home from home

    var label = document.createElement('label');
    label.className = 'site-bar-lang';
    label.innerHTML = '<span aria-hidden="true">&#127760;</span>';
    var select = document.createElement('select');
    select.setAttribute('aria-label', 'Language');
    LANGS.forEach(function (l) {
        var o = document.createElement('option');
        o.value = l[0]; o.textContent = l[1];
        select.appendChild(o);
    });
    select.value = localStorage.getItem('selectedLanguage') || 'en';
    label.appendChild(select);

    select.addEventListener('change', function () {
        var lang = select.value;
        localStorage.setItem('selectedLanguage', lang);
        var params = new URLSearchParams(location.search);
        // Pages that set things up once at load (tutorial videos, WhatsApp text) or were opened
        // from an ad link with ?lang= need a reload so the new choice sticks everywhere.
        var needsReload = params.has('lang') || document.getElementById('video-frame') || document.querySelector('.wa-link');
        if (needsReload) {
            params.delete('lang');
            var q = params.toString();
            location.replace(location.pathname + (q ? '?' + q : '') + location.hash);
        } else if (typeof changeLanguage === 'function') {
            changeLanguage(lang);
        }
    });

    // The legal pages on every page, so they are always one click away
    // (payment providers check this during their website review). Prices
    // are in the home page's own menu.
    var links = document.createElement('div');
    links.className = 'site-bar-links';
    [['terms.html', 'Terms', 'Conditions', 'الشروط'],
     ['refund-policy.html', 'Refunds', 'Remboursement', 'الاسترداد'],
     ['privacy-policy.html', 'Privacy', 'Confidentialité', 'الخصوصية']
    ].forEach(function (l) {
        var a = document.createElement('a');
        a.href = l[0];
        a.setAttribute('data-en', l[1]);
        a.setAttribute('data-fr', l[2]);
        a.setAttribute('data-ar', l[3]);
        a.setAttribute('data-centered', '1');
        a.textContent = l[1];
        if (page === l[0]) a.setAttribute('aria-current', 'page');
        links.appendChild(a);
    });

    bar.appendChild(home);
    bar.appendChild(links);
    bar.appendChild(label);
    document.body.insertBefore(bar, document.body.firstChild);

    // One line of trade-page links at the bottom of every page (helps visitors and Google find them).
    // Same order as the home-page tiles and store/marketing/scripts/build_trade_pages.py (ORDER).
    // Not on the checkout pages. The current trade page is left out of its own line.
    var TRADES = [
        ['epicerie', 'Grocery', 'Épicerie', 'البقالة'],
        ['cosmetique', 'Cosmetics', 'Cosmétique', 'مواد التجميل'],
        ['vetements', 'Clothes', 'Vêtements', 'الملابس'],
        ['articles-menagers', 'Household goods', 'Articles ménagers', 'الأواني المنزلية'],
        ['materiaux-construction', 'Building materials', 'Matériaux de construction', 'مواد البناء'],
        ['telephonie', 'Phones', 'Téléphonie', 'الهواتف'],
        ['electronique', 'Electronics', 'Électronique', 'الإلكترونيات'],
        ['produits-nettoyage', 'Cleaning products', 'Produits de nettoyage', 'مواد التنظيف']
    ];
    if (page !== 'pay.html' && page !== 'payment-done.html') {
        var line = document.createElement('p');
        line.className = 'site-trades';
        var lead = document.createElement('span');
        lead.setAttribute('data-en', 'My Store for:');
        lead.setAttribute('data-fr', 'My Store pour :');
        lead.setAttribute('data-ar', '<span dir="rtl"><bdi>My&nbsp;Store</bdi> لـ:</span>');
        lead.setAttribute('data-centered', '1');
        lead.textContent = 'My Store for:';
        line.appendChild(lead);
        var first = true;
        TRADES.forEach(function (t) {
            if (page === t[0] + '.html') return;
            line.appendChild(document.createTextNode(first ? ' ' : ' · '));
            first = false;
            var a = document.createElement('a');
            a.href = t[0] + '.html';
            a.setAttribute('data-en', t[1]);
            a.setAttribute('data-fr', t[2]);
            a.setAttribute('data-ar', t[3]);
            a.setAttribute('data-centered', '1');
            a.textContent = t[1];
            line.appendChild(a);
        });
        var foot = document.querySelector('footer, .footer');
        if (!foot) {
            foot = document.createElement('footer');
            foot.className = 'site-trades-footer';
            document.body.appendChild(foot);
        }
        foot.insertBefore(line, foot.firstChild);
    }
})();
