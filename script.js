// ==========================================================
// Wedding invitation: page behaviour. Event details come from config.js.
// ==========================================================
const $ = s => document.querySelector(s);

// ---------- Fill the page in from config.js ----------
(() => {
    const c = INVITE, enc = encodeURIComponent;
    const address = [c.venue.name, ...c.venue.addressLines].join(', ');
    const text = {
        title: `Walimatulurus ${c.couple}`, day: c.dateLabel.day, date: c.dateLabel.date,
        monthYear: c.dateLabel.monthYear, time: c.timeLabel, venue: c.venue.name
    };
    document.querySelectorAll('[data-text]').forEach(el => {
        if (el.dataset.text === 'address') {   // one line per address line
            c.venue.addressLines.forEach((line, i) => { if (i) el.append(document.createElement('br')); el.append(line); });
        } else el.textContent = text[el.dataset.text] ?? '';
    });
    document.querySelectorAll('[data-alt]').forEach(img => { img.alt = c.pageText[img.dataset.alt] || ''; });
    $('#cover').setAttribute('aria-label', `Sentuh untuk membuka kad jemputan ${c.couple}`);

    // Google Calendar: times in UTC, as Google expects
    const utc = iso => new Date(iso).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
    const details = [...c.calendarDetails, '', `Kad jemputan: ${c.siteUrl}`].join('\n');
    const gcal = 'https://calendar.google.com/calendar/render?action=TEMPLATE' +
        `&text=${enc(c.calendarTitle)}&dates=${utc(c.start)}/${utc(c.end)}&ctz=Asia%2FKuala_Lumpur` +
        `&location=${enc(address)}&details=${enc(details)}`;
    document.querySelectorAll('[data-gcal]').forEach(a => { a.href = gcal; });

    // Directions: Google Maps and Waze search for the venue
    const nav = {
        gmaps: `https://www.google.com/maps/dir/?api=1&destination=${enc(c.venue.search)}`,
        waze: `https://www.waze.com/ul?q=${enc(c.venue.search)}&navigate=yes`
    };
    document.querySelectorAll('a[data-nav]').forEach(a => { a.href = nav[a.dataset.nav]; });

    // Music: none set means no music button
    if (c.music) $('#bg-music').src = c.music;
    else { $('#bg-music').remove(); $('#music-toggle').remove(); }
})();

// ---------- Music (the file set in config.js) ----------
// It starts from the tap on the cover, which every phone browser allows.
// With no music set, a silent stand-in keeps the code below simple.
const music = $('#bg-music') || new Audio();
const musicBtn = $('#music-toggle') || document.createElement('button');
music.volume = 0.7;
const syncBtn = () => musicBtn.classList.toggle('playing', !music.paused);
music.addEventListener('play', syncBtn);
music.addEventListener('pause', syncBtn);

function playMusic() { if (!music.src) return; const p = music.play(); if (p) p.catch(() => {}); }
function toggleMusic() { music.paused ? playMusic() : music.pause(); }
musicBtn.addEventListener('click', toggleMusic);
// pause while the guest is in another app or tab, resume when they come back
let resumeOnReturn = false;
document.addEventListener('visibilitychange', () => {
    if (document.hidden) { resumeOnReturn = !music.paused; music.pause(); }
    else if (resumeOnReturn) playMusic();
});

// ---------- Opening cover (Canva page 1) ----------
(() => {
    const cover = $('#cover');
    let opened = false;
    function open() {
        if (opened) return; opened = true;
        playMusic();
        cover.classList.add('opened');
        startPetals();
        setTimeout(() => $('.reveal').classList.add('in'), 350);      // page 2 blooms in behind the fading cover
        setTimeout(startReveals, 1200);
        setTimeout(() => {
            document.body.classList.remove('locked');
            musicBtn.hidden = false;
            $('#dock').hidden = false;
            cover.remove();
        }, 1700);
    }
    cover.addEventListener('click', open);
    cover.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
    cover.focus({ preventScroll: true });
})();

// ---------- Bottom bar: Kalendar / RSVP / Lokasi ----------
(() => {
    document.querySelectorAll('#dock [data-sheet]').forEach(b =>
        b.addEventListener('click', () => $('#' + b.dataset.sheet).showModal()));
    $('#dock-rsvp').addEventListener('click', () => $('#rsvp').click());   // the RSVP form from rsvp.js
    document.querySelectorAll('dialog.sheet').forEach(d => {
        d.querySelector('[data-close]').addEventListener('click', () => d.close());
        d.addEventListener('click', e => { if (e.target === d) d.close(); });   // tap outside closes
    });
})();

// ---------- Location buttons open the guest's own Maps / Waze app (page 3) ----------
// The links themselves are Google's and Waze's universal links, which open the app when it is installed
// and the website otherwise (iPhone, desktop). On Android an intent link opens the app directly and
// falls back to the website without an error page when the app is missing.
(() => {
    if (!/Android/i.test(navigator.userAgent)) return;
    const pkg = { gmaps: 'com.google.android.apps.maps', waze: 'com.waze' };
    document.querySelectorAll('a[data-nav]').forEach(a => {
        const web = new URL(a.href);
        a.href = `intent://${web.host}${web.pathname}${web.search}#Intent;scheme=https;package=${pkg[a.dataset.nav]};` +
                 `S.browser_fallback_url=${encodeURIComponent(web.href)};end`;
        a.removeAttribute('target');
    });
})();

// ---------- Countdown to the start time in config.js ----------
(() => {
    const target = new Date(INVITE.start).getTime();
    const els = ['days', 'hours', 'mins', 'secs'].map(k => $('#cd-' + k));
    function tick() {
        const s = Math.max(0, Math.floor((target - Date.now()) / 1000));
        [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60]
            .forEach((v, i) => { els[i].textContent = i === 0 ? v : String(v).padStart(2, '0'); });
    }
    tick(); setInterval(tick, 1000);
})();

// ---------- Pages and sections float in as they scroll into view (after the cover opens) ----------
function startReveals() {
    const io = new IntersectionObserver(entries => {
        entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.15 });
    document.querySelectorAll('.reveal:not(.in), .fade').forEach(el => io.observe(el));
}

// ---------- Falling petals ----------
function startPetals() {
    const box = $('#petals'), rnd = (a, b) => a + Math.random() * (b - a);
    for (let i = 0; i < 14; i++) {
        const p = document.createElement('span');
        p.className = 'petal';
        p.style.cssText = `--x:${rnd(-5, 95)}%;--s:${rnd(9, 16)}px;--d:${rnd(10, 17)}s;--delay:${rnd(-6, 8)}s;--drift:${rnd(-60, 60)}px`;
        box.append(p);
    }
}
