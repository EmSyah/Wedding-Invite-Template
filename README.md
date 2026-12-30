# Wedding Invitation Starter

A starter for a digital wedding invitation (kad jemputan digital) that works on any phone. It's a static site: it runs for free on GitHub Pages, and RSVPs are saved in the client's own Firebase.

Every new copy shows sample pages and **"Nama & Nama"**. Its RSVP form stays switched off until the client's Firebase is added, so a fresh copy never saves anything anywhere.

## What guests get
1. **Opening cover:** the couple's Canva cover. Tapping it opens the invitation and starts the music, if any.
2. **Invitation pages:** the Canva pages, sized to fit any phone screen.
3. **Atur Cara page:** the programme and a **Sahkan Kehadiran** (RSVP) button. Below them are a live countdown, save-the-date buttons and guest wishes (Ucapan Tetamu).
4. **Bottom bar:**
   - **Kalendar:** add the event to Google Calendar or iPhone
   - **RSVP:** the RSVP form
   - **Lokasi:** directions in Google Maps or Waze
5. **Extras:** falling petals, a music button, and a guest's own RSVP remembered on their phone so they can update it later.

## Setting up a new client

### 1. Create the client's copy
1. The client signs in to **their** GitHub and opens this repository. They click **Use this template → Create a new repository**: owner themselves, any name, **Public**, *Include all branches* left unticked.
2. In the new repository, they turn on Pages: **Settings → Pages → Deploy from a branch → `main` / `/ (root)` → Save**. The site will be at `https://<username>.github.io/<repository-name>/`.
3. They add you as a collaborator: **Settings → Collaborators → Add people**.

### 2. Firebase (RSVP and guest wishes)
The client creates the project in **their** Firebase account. Their guests' data then belongs to them.
1. Go to https://console.firebase.google.com and click **Create a project**. Google Analytics isn't needed.
2. **Build → Realtime Database → Create database.** Pick a location (Singapore, `asia-southeast1`, is closest to Malaysia) and start in **locked mode**.
3. **Rules tab:** replace everything with the contents of `database.rules.json` and click **Publish**.
4. **Build → Authentication → Get started → Sign-in method → Anonymous → Enable.** This lets each guest update their own RSVP.
5. **Project settings (gear icon) → Your apps → Web (`</>`):** register an app. Firebase Hosting isn't needed. Copy the values from the `firebaseConfig` block it shows.
6. Paste them into `firebase: { ... }` in `config.js`.

GitHub will probably flag the `apiKey` as a "leaked secret". It isn't one: a Firebase web key is public by design, and the database rules are what protect the data. Close the alert as **False positive**. Optionally, limit the key to the client's site at https://console.cloud.google.com/apis/credentials → the key → **Application restrictions → Websites** → `https://<username>.github.io/*`.

### 3. Event details: `config.js`
Fill in everything in `config.js`:
- couple names
- start and end times
- the date shown in the Kalendar panel
- the calendar event title and description
- venue name, address and the search text for Maps and Waze
- the site link
- the music file
- a unique `rsvpKey`
- the screen-reader text for each page

### 4. Canva pages: `img/canva/`
Export each Canva page as PNG, convert it to WebP (or JPG where shown), and replace the sample image of the same name. Keep the file names, and keep the same sizes for the layout to line up.

| File | Page | Size (px) |
|---|---|---|
| `cover.webp` | Opening cover | 1100 × 1556 |
| `page2.webp` | Walimatulurus: names, verse, date | 1100 × 1556 |
| `page3.webp` | Invitation details: hosts, date, time, venue | 1100 × 1556 |
| `page4-top.webp` | Atur Cara, down to and including the RSVP button | 1100 × 809 |
| `page4-mid.webp` | A thin strip of page 4's background, stretched behind the countdown and wishes | 1100 × 8 |
| `page4-bottom.webp` | The closing border at the foot of page 4 | 1100 × 747 |
| `template.jpg` | Background behind the pages (seen on wide screens) | 1100 × 1556 |
| `template-top.webp`, `template-bottom.webp` | Flower strips at the top of the popups and on plain pages (transparent PNG/WebP) | 1100 wide |
| `letter.jpg` | WhatsApp link preview image | 707 × 1000 |

The sample pages show where the **Google Maps / Waze** icons (page 3) and the **Sahkan Kehadiran** button (page 4) are tapped. If the client's design puts them somewhere else, move the tap areas in `index.html`. They're positioned in layout units, where the page is 360 units wide:
- **Maps / Waze:** the two `<a class="L hotspot" data-nav=...>` on page 3: `--x`, `--y`, `--w`, `--h`
- **RSVP:** `<button ... id="rsvp" ...>` on page 4

To convert a pixel position on a 1100-px-wide page into units, divide by 3.0556.

### 5. Music: `music/`
Add the MP3 and set `music: 'music/<file>.mp3'` in `config.js`. Leave `music: ''` for no music.

Only use a song the client has the right to use. Commercial songs need a licence; royalty-free music, or a song the client supplies and takes responsibility for, is safer.

### 6. WhatsApp preview: top of `index.html`
WhatsApp reads the page without running its scripts, so these lines can't come from `config.js`. Edit by hand:
- `<title>` and `description`
- `og:title`, `og:description`
- `og:url` and `og:image`: the client's site link, and that link followed by `img/canva/letter.jpg`

### 7. iPhone calendar: `event.ics`
Edit the sample values:
- **`DTSTART` / `DTEND`:** in **UTC**, so subtract 8 hours from Malaysia time. For example, 11:00 AM in Malaysia is `T030000Z`.
- **`SUMMARY`:** the event title.
- **`LOCATION`:** commas are written as `\,`.
- **`DESCRIPTION`:** new lines are written as `\n`.
- **`URL`** and **`UID`**.

Keep each line under 75 characters. Continue a long line on the next line, starting with one space.

### 8. Test before sharing the link
On a real iPhone **and** an Android phone:
- [ ] The cover opens and the music plays
- [ ] Every page shows the client's design, with no sample pages left
- [ ] Kalendar: Google Calendar and iPhone both save the right title, date and time
- [ ] Lokasi and the page 3 icons: Google Maps and Waze open directions to the right venue
- [ ] RSVP: send a test reply, check it in Firebase (**Realtime Database → Data**), then delete it from both `rsvps` and `wishes`
- [ ] The countdown shows the right number of days
- [ ] Sending the link on WhatsApp shows the right preview

## Reading RSVPs
In the client's Firebase console, go to **Realtime Database → Data**:
- **`rsvps`:** every reply (name, attending or not, number of guests, wish). This is private: guests can only see their own reply.
- **`wishes`:** the name and wish of guests who wrote one. These show on the invitation for everyone.

The free Spark plan is plenty for one wedding.

## Files
| Path | What it is |
|---|---|
| `config.js` | **The client's event details and Firebase config** |
| `index.html` | The pages, RSVP popup, bottom bar and WhatsApp preview |
| `style.css` | Layout that scales the Canva pages to the phone width |
| `script.js` | Cover, music, countdown, bottom bar, calendar and map links |
| `rsvp.js` | RSVP form and guest wishes (Firebase) |
| `database.rules.json` | Firebase Realtime Database security rules |
| `event.ics` | iPhone / other calendars |
| `img/canva/` | The Canva page images |
| `music/` | The song, if any |
