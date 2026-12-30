// ==========================================================
// Butiran majlis / Event details
// For a new client, change the values in this file. The page fills itself in from here.
// Four things are NOT in this file (see README → "Setting up a new client"):
//   1. the Canva page images in img/canva/
//   2. the song in music/
//   3. the WhatsApp preview lines at the top of index.html (<title> and og: tags)
//   4. the iPhone calendar file event.ics
// ==========================================================
const INVITE = {
    // ---------- Couple ----------
    couple: 'Nama & Nama',                          // short names, e.g. 'Aisyah & Hakim'

    // ---------- Date and time ----------
    // Start and end in ISO format with the Malaysia offset (+08:00). Used by the countdown and Google Calendar.
    start: '2027-01-01T11:00:00+08:00',
    end:   '2027-01-01T15:30:00+08:00',
    // How the date shows in the Kalendar panel of the bottom bar
    dateLabel: { day: 'Jumaat', date: '1', monthYear: 'Jan 2027' },
    timeLabel: '11:00 AM – 3:30 PM',

    // ---------- Calendar event ----------
    calendarTitle: 'Walimatulurus Nama & Nama 💕💍',
    // Lines of the event description; the invitation link (siteUrl) is added at the end
    calendarDetails: [
        'Majlis perkahwinan Nama & Nama.',
        '11:00 AM Kehadiran Tetamu',
        '12:00 PM Ketibaan Pengantin',
        '1:30 PM Makan Beradab',
        '3:30 PM Majlis Berakhir'
    ],

    // ---------- Venue ----------
    venue: {
        name: 'Nama Dewan',
        addressLines: ['No. Jalan, Taman', 'Poskod Bandar'],
        // What Google Maps and Waze search for: the venue name and address usually work best
        search: 'Nama Dewan, No. Jalan, Poskod Bandar'
    },

    // ---------- Site ----------
    siteUrl: 'https://username.github.io/repository-name/',   // the client's live link, for the calendar description
    music: '',                    // e.g. 'music/lagu.mp3'; leave '' for no music (the music button is hidden)
    rsvpKey: 'rsvp-nama-nama',    // unique per client, so one phone never mixes up two invites

    // Read aloud by screen readers in place of the Canva page images
    pageText: {
        cover: 'Kad jemputan Nama & Nama',
        page2: 'Walimatulurus Nama & Nama.',
        page3: 'Butiran majlis: tuan rumah, tarikh, masa dan tempat.',
        page4: 'Atur Cara Majlis.'
    },

    // ---------- Firebase (RSVP and guest wishes) ----------
    // Paste the client's web app config from Firebase → Project settings → Your apps.
    // While it is empty, the RSVP form shows "RSVP belum dibuka" and nothing is saved anywhere.
    firebase: {
        apiKey: '',
        authDomain: '',
        databaseURL: '',
        projectId: '',
        storageBucket: '',
        messagingSenderId: '',
        appId: ''
    }
};
