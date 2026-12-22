<p align="center"><img src="docs/brand/zroleslabs-header.png" alt="T8 HUD by ZRolesLabs" width="800"></p>

# T8 HUD

An un-enshittified, read-only, account-free “now playing” telemetry display for the Eversolo T8 streaming transport. No subscriptions, no sign-ups, no corporate servers sniffing your listening habits, no sudden UI “upgrades” that break your workflow. Just pure, unfiltered stats straight from your T8, running on your own network. The only things it ever fetches from the internet are cover art for streamed tracks, from the streaming service’s own image server, and (in the Google TV app) a check for new versions on GitHub. Lyrics are optional and off by default; looking them up online is a second switch that is also off by default (see **[Lyrics](#lyrics)**).

![T8 HUD on a TV](docs/screenshot.png)

Big cover art and deep, live telemetry: the real stream format (DSD64 · 2.8224 MHz · 1-bit · 5.645 Mbps), container, bit depth, channels, bitrate, what the T8 is outputting and on which interface, whether the output rate matches the source, volume lock, and EQ / DSP / MQA state. New in version 3: **lyrics**, lit line by line in time with the music, if you want them (with a big thank you to the open lyrics folks at [LRCLIB](https://lrclib.net)). It works with local files and with streaming: TIDAL in the T8's own app, TIDAL Connect, and other connect and network sources the T8 reports.

It comes two ways:

- **Google TV app:** install it on your Google TV or Android TV and you're done. It talks to the T8 directly, so there's no computer to leave running. See **[Google TV app](#google-tv-app)**.
- **Browser version:** a tiny server on an always-on computer (Windows, Mac, Linux or a Raspberry Pi), and any web browser shows the HUD: a TV, tablet, phone or laptop. See **[Quick start](#quick-start)**.

Both show the same screen: cover art, track info, telemetry, a clock and (if you switch them on) lyrics. More is on the way (see **Coming later**).

**Everything on screen is real.** It comes from your T8 (or, for lyrics, from LRCLIB if you switch that on), or it's a label you set yourself, like a source name or your EQ's name. There are no fake level meters or invented specs.

ZRolesLabs is NOT affiliated with Eversolo. App reads the same local HTTP API the Eversolo Control app uses (port 9529) and never sends a command to your player. During a DLNA cast it also asks the T8's own DLNA renderer what format the track arrived in (a read-only status query; see **[What the T8 reports](#what-the-t8-does-and-doesnt-tell-us)**).

## Google TV app

The easiest way. The app runs on the TV itself, finds the T8 by itself and polls it directly. No PC, no Pi, no account and no Play Store. It keeps the screen awake while the HUD is up, so Google TV's ambient mode (screensaver) stays away.

**You need:** a Google TV or Android TV device running Android 7 or newer (for example the Google TV Streamer, Chromecast with Google TV, or a TV with Google TV built in), on the same network as the T8 (or another Eversolo, see **[Other Eversolo players](#other-eversolo-players)**). Tested on a Google TV Streamer (Android TV 14). Fire TV and other Android boxes will probably work too, and reports are welcome.

> **Rather have someone hold your hand? [Let an AI walk you through it](#let-an-ai-install-it-for-you).**

### Install it (about 5 minutes, all with the remote)

1. **[TV] Get the Downloader app.** Open the Google Play Store on the TV, search for **Downloader** and install the orange one **by AFTVnews**. It's a free, well-known app for downloading files onto a TV.

   > ⚠️ **Watch out for lookalikes.** The search also shows apps such as "Downloader TV: APK Installer". Those are not the same thing. The right one says **AFTVnews** under the name and has the orange **D** icon.

   <img src="docs/tv/dl-1-store.png" alt="Downloader by AFTVnews in the Play Store" width="640">

2. **[TV] Turn on developer mode.** Go to **Settings → System → About**, scroll to the bottom, then press OK on **Android TV OS build** 7 times, until it says "You are now a developer!". Google TV hides the switch in the next step until you do this.

   <img src="docs/tv/dl-2-about.png" alt="About screen with Android TV OS build highlighted" width="420">

3. **[TV] Let Downloader install apps.** Go to **Settings → Apps → Security & restrictions → Unknown sources**. On some TVs this screen is called **Install unknown apps**. Switch **Downloader** on, so it says **Allowed**.

   <img src="docs/tv/dl-3-unknown.png" alt="Install unknown apps with Downloader allowed" width="420">

4. **[TV] Download T8 HUD.** Open Downloader. If it asks for permission to access files, choose **Allow**. Select the address box at the top:

   <img src="docs/tv/dl-4-downloader.png" alt="Downloader's address box" width="640">

   Type this address exactly, then press **Load**:
   ```
   github.com/ZRolesLabs/t8-hud/releases/latest/download/t8-hud.apk
   ```
   <img src="docs/tv/dl-5-url.png" alt="The T8 HUD address typed into Downloader" width="640">

   When the download finishes, press **Install**. If Android says Downloader isn't allowed to install apps, press **Settings**, switch Downloader on, press **Back** and try again. When it says "App installed", press **Done** (or **Open** to start T8 HUD straight away). Downloader then offers to delete the downloaded file. Say yes: the app is installed, and the file is no longer needed.

5. **[TV] Open T8 HUD.** It's under Apps: scroll to the end of "Your apps", or open "See all apps". Make sure the T8 is switched on. While it searches, the screen says "Looking for your T8 on the network…". It finds the T8 within about 10 seconds and the HUD appears.

**Tidy-up (optional):** once T8 HUD is installed you can switch Downloader off again under Unknown sources, or uninstall Downloader. T8 HUD installs its own updates and asks for its own permission the first time.

<img src="docs/tv/tv-hud.png" alt="The T8 HUD app on a TV" width="800">

### Using it

- **The HUD is clean.** There are no buttons or hints on screen while music plays. Press any button on the remote and a small menu appears in the corner: **Settings · Skin · Lyrics · Meters · About · Exit**. Move along it with left and right, press **OK** to pick. **Skin** steps through the skins (see **[Skins](#skins)**). With the Christmas skin on, a **Tree** item appears next to it and steps through the four tree styles. **Lyrics** and **Meters** are there on the Standard screen; a skin has its own meters built in and no lyrics, so with a skin on the menu leaves those two out. **Lyrics** switches the lyrics on or off right there, without leaving the HUD. **Meters** steps through the live meter styles and off (see **[Live meters](#live-meters)**). **About** shows the version, where the project lives and how to get in touch. **Back** closes the menu, and Back on the HUD closes the app. The **Menu** button, if your remote has one, goes straight to Settings.
- **Set it up from your phone.** Typing with a remote is slow, so the setup page shows a QR code. Point your phone camera at it and tap the link, and the same setup page opens on your phone. You can also type the address shown next to it, such as `http://192.168.1.20:8080/setup`, into any browser on the same network. Changes you save on the phone show on the TV straight away. The remote works on that page too: the arrows go row by row, and the on-screen keyboard only opens when you press OK on a box.

<p>
<img src="docs/tv/tv-setup.png" alt="The setup page on the TV, with the QR code" width="560">
<img src="docs/tv/phone-setup.png" alt="The same setup page on a phone" width="220">
</p>

- **Updates:** the app checks GitHub for a new version every so often. That's the only thing it contacts outside your home, apart from cover art and, only if you switch it on, the lyrics lookup. When one is out, the HUD mentions it briefly and the top of the setup page says **Update ready** with an **Install update** button, already selected on the TV: press OK. The first time, Android asks you to allow T8 HUD to install apps: say yes. Your settings stay as they are.
- **The T8 is never touched:** like the browser version, the app only reads from the T8.
- **Pin it:** in "Your apps", hold OK on T8 HUD and choose **Move**, to put it at the front.

## What you need (browser version)

- An Eversolo T8. The T10 and other Eversolo players will very likely work too (see **Other Eversolo players**), and reports are welcome.
- An always-on computer on the same network (Windows, Mac, Linux or a Raspberry Pi) with **Node.js 18 or newer**. It doesn't need to be your main PC: the HUD uses almost no CPU, so an old laptop, a mini PC in the media cabinet or a Raspberry Pi is plenty.
- A TV, TV box, tablet or phone with a web browser (for example TV Bro on Google TV, the TV's own built-in browser, or a tablet's browser)

There are no npm packages and no accounts, and the fonts are bundled. Out of the box, the only internet request is cover art for streamed tracks: the T8 hands over the streaming service's own cover link (for TIDAL, `resources.tidal.com`), and the HUD fetches that picture once and caches it. Local files get their cover straight from the T8. The optional online lyrics lookup is described under **[Lyrics](#lyrics)**.

## Works with

| Source | Track info | Cover art | Format telemetry |
| --- | --- | --- | --- |
| Local files (T8 SSD, USB, network shares) | yes | from the T8 | full, including file bitrate |
| TIDAL in the T8's own app | yes | TIDAL cover | full, including stream bitrate |
| TIDAL Connect | yes | TIDAL cover | rate, bit depth, channels, container. The T8 gives no bitrate, so that box shows N/A |
| Spotify Connect | yes | Spotify cover | rate, bit depth, channels. The T8 only reports the decoded PCM, so container and bitrate show N/A |
| Qobuz, HIGHRESAUDIO, Amazon Music, Deezer in the T8's own app | expected to work like in-app TIDAL (untested) | expected | expected |
| DLNA/UPnP cast (BubbleUPnP, Symphonium, Windows "Cast to device", …) | yes | when the sender provides one | rate, bit depth, channels, plus container and bitrate from the T8's DLNA renderer. If the sending app converted the track first (Windows sends FLAC as plain LPCM), the HUD says so |
| Qobuz Connect, Roon Ready, Squeeze Connect | expected to work like TIDAL/Spotify Connect (untested) | when the T8 provides one | what the T8 reports |
| Bluetooth, AirPlay | untested: the author's T8 runs on SFP fibre with its Wi-Fi and Bluetooth radios switched off | when the T8 provides one | what the T8 reports |

**N/A is on purpose.** When a box says **N/A · not reported by …**, the T8 simply doesn't send that value for the source. For example, with Spotify Connect the T8 only reports the decoded output (PCM 44.1/16), not whether Spotify sent Ogg or FLAC, or at what bitrate. The HUD won't fill the gap with a guess or with the decoded PCM rate dressed up as a stream bitrate. The line under the boxes still shows the real raw PCM figure.

Tested on firmware v1.6.15 and v1.6.40 with local files, in-app TIDAL, TIDAL Connect and Spotify Connect. Use one of the untested ones, or a source looks wrong? Open the raw-data page while it plays (`http://<computer-IP>:8080/api/raw`, or the Google TV app's setup address with `/api/raw` on the end) and attach the text to an issue. That's the fastest way to get it confirmed or fixed.

## Quick start

> **Not a command-line person? [Let an AI install it for you](#let-an-ai-install-it-for-you).** Copy one prompt into an AI assistant and it walks you through every step, one at a time.

You don't need to know any IP addresses. The HUD finds your T8 by itself and tells you what to type on the TV.

Setup happens on the computer. The TV only ever opens the final address in step 5.

1. Install **Node.js** (the LTS version from [nodejs.org](https://nodejs.org)) on your always-on computer.
2. Download this repo (green **Code** button → **Download ZIP**), unzip it, and rename the folder to `t8hud`, for example `C:\t8hud`.
3. Start it from that folder:
   ```
   node server.js
   ```
   It prints the address to use, for example `On the TV, open: http://192.168.1.20:8080`.
4. On that same computer, open `http://localhost:8080/setup` in a browser. If the T8 isn't found yet, press **Find my T8**, pick it, and press **Save**. Everything else on that page is optional.
5. The top of the setup page shows **Open this on your TV**. Type that address into your TV's browser. Done.

Make sure the T8 is switched on (not in standby) and on the same network as the computer. "Same network" means the same subnet: **Find my T8** checks every address on the computer's own network, so it won't reach a T8 on a guest Wi-Fi, a separate VLAN, or a Wi-Fi with "client isolation" / "AP isolation" turned on. If it finds nothing, type the T8's address into the setup page by hand (the T8 shows it under Settings → Network Settings).

Tip: give the T8 a static IP or a router reservation. The HUD finds the T8 again by itself if its address changes, but a fixed address means no gap while it searches.

No T8 handy? `node server.js --demo` replays a recorded T8.

## Let an AI install it for you

Hand the job to an AI assistant, like [Claude](https://claude.ai/). Pick the prompt for the version you want, paste it in, and it walks you through every step, one at a time.

### Google TV app

```text
I want to install the T8 HUD Google TV app (https://github.com/ZRolesLabs/t8-hud),
a read-only "now playing" display for my Eversolo T8. It's not on the Play
Store: it's sideloaded from GitHub Releases with the Downloader app.

My TV device is: [e.g. Google TV Streamer / Chromecast with Google TV / Sony TV]
  (if I left this blank, ask me first)

Read the "Google TV app" section of the repo's README first and follow it.
If you can't open web pages, say so and I'll paste that section in for you.

I'm not technical. Walk me through it ONE step at a time and wait for my
reply after each step. Start every step with the device it happens on,
e.g. "[TV]" or "[Phone]". Give exact menu names and the exact text to type,
never "something like". Menu names differ a bit between TV models: if what
I see doesn't match, ask me to describe or photograph the screen.

Steps to cover:
1. Install Downloader by AFTVnews from the Play Store on the TV (NOT the
   lookalikes such as "Downloader TV: APK Installer").
2. Turn on developer mode (About → Android TV OS build, 7 presses).
3. Allow Downloader under Unknown sources (called "Install unknown apps" on
   some TVs).
4. Download and install the APK from the README's address.
5. Open T8 HUD and check it finds my T8 (the T8 must be on, not in standby).
6. Show me how to open the setup page from my phone (press OK on the
   remote, pick Settings, then scan the QR code with my phone camera; the phone must be on
   the same Wi-Fi as the TV).

If the app can't find the T8, check the README's Troubleshooting section,
then ask me what the screen says before guessing.
```

### Browser version (always-on computer)

Fill in the two blanks if you know them; if not, leave them and the assistant will ask you.

```text
I want to install T8 HUD (https://github.com/ZRolesLabs/t8-hud), a read-only
"now playing" display for my Eversolo T8 that shows in my TV's web browser.

My always-on computer is: [Windows 11 / macOS / Raspberry Pi / Linux]
  (if I left this blank, ask me before step 1)
My TV device and browser is: [e.g. Google TV with TV Bro]
  (if I left this blank, ask me before step 5)

Read the repo's README first and follow it. Its commands are tested.

I'm not technical. Please walk me through it ONE step at a time and wait
for my reply after each step. Start every step with the device it happens
on, e.g. "[PC]" or "[TV]". Give exact clicks and copy-paste
commands, never "something like". Warn me clearly before any step that
needs an administrator / sudo window. Don't ask me for IP addresses: the
HUD finds the T8 itself and prints the address for the TV.

Steps to cover:
1. Install Node.js (LTS) and download and unzip the repo into a folder
   called t8hud.
2. Run node server.js in that folder and read me the "On the TV, open"
   address it prints.
3. Open http://localhost:8080/setup on the same computer. If my T8 isn't
   connected yet, press Find my T8 and Save. Everything else is optional.
4. Make it start at boot, using the README's "Run it at boot" recipe for
   my computer. First stop the copy from step 2 (Ctrl+C in that window),
   or the two will fight over port 8080. Allow port 8080 through the
   firewall for my local network only, and stop the computer from going
   to sleep (the recipe covers both).
5. Only now, on the TV: type the "Open this on your TV" address into
   the TV's browser. Steps 1 to 4 all happen on the computer.
6. Help me stop the TV or TV box from sleeping or going to its
   screensaver (see the README's Troubleshooting section).

If anything goes wrong at any step (T8 not found, TV can't connect,
screen goes dark, page freezes), check the README's Troubleshooting
section first, then ask me to paste the exact output before guessing.
```

## Live meters

> **Requires Eversolo firmware 1.6.40 or later.** Everything else in T8 HUD works on older firmware exactly as before; only the meters need 1.6.40. At the time of writing 1.6.40 is a public beta: on the T8, go to Settings → Update and switch on **Receive the beta version**. On older firmware the meters simply stay hidden.

Version 4 gives the HUD meters that move with the music. Eversolo firmware **1.6.40** lets the T8 report a live 20-band spectrum and its left and right level over the local API, and the HUD draws them under the cover art. Meters are **off by default**. Pick a style under **Live meters** on the setup page, or with **Meters** in the Google TV app's remote menu.

- **Neon Tubes:** glowing spectrum bars with peak markers, and left and right level bars underneath.
- **Lab Needles:** two needle gauges for left and right, with the spectrum between them.
- **Sprawl Skyline:** the spectrum as a night skyline, lows in the middle, with a sun that swells with the level.
- **Tape Counter:** an amber video-recorder style readout.

What to know:

- **You need firmware 1.6.40 or later.** At the time of writing that is a public beta: on the T8, Settings → Update → **Receive the beta version**. On older firmware the T8 sends no readings, and the meters stay hidden. Nothing is simulated, ever.
- **Read-only and local.** The readings come from your T8 over the same local API as everything else, about 23 times a second, and only while music plays and a meter style is switched on. Nothing leaves your network.
- **No dB or Hz labels.** Eversolo doesn't publish the units or the band frequencies, so the meters show movement, not measurements.
- Tested on a T8 with local files (including DSD) and in-app TIDAL. Other models on 1.6.40 may well work; tell us if yours does.

## Skins

Version 4.1 adds four retro player skins, and 4.25.12 (yes, the 25th of December) adds a **Christmas** skin. Each one replaces the standard screen with a different look, drawn from the same real readings. Pick one under **Look → Skin** on the setup page, or with **Skin** in the Google TV app's remote menu. **Standard** (the screen above) stays the default.

- **Chrome Classic:** a chrome player window with a green LCD: big time digits, format boxes, a segmented spectrum with peak caps, a seek bar, PLAY / PAUSE / IDLE lamps, EQ, DSP, MQA and RG lights, a level bank and the album notes.
- **Gold Deck:** a brushed gold faceplate with a sample-rate dial whose needle points at the real rate of the track (44.1 kHz to 384 kHz, then DSD64 to DSD512), a small screen with the spectrum, two needle VU meters, and rows of input, output and status lights.
- **Neon Classic:** the classic window in ZRolesLabs neon.
- **ZRL Sprawl:** a neon title, a format readout, left and right level tubes, and the spectrum as a skyline of 20 towers in the rain.

<img src="docs/skins/chrome.png" alt="Chrome Classic skin" width="400"> <img src="docs/skins/gold.png" alt="Gold Deck skin" width="400">
<img src="docs/skins/neon.png" alt="Neon Classic skin" width="400"> <img src="docs/skins/sprawl.png" alt="ZRL Sprawl skin" width="400">

**Christmas** comes in four tree styles, picked under **Look → Tree style** or with **Tree** on the remote. Every tree has a round purple ZRolesLabs bauble, and every light on it is a real reading:

- **Neon Pine:** a neon tube tree. Its 20 lights are the T8's 20 spectrum bands (treble at the top, bass at the bottom), and the star glows with the peak level.
- **Spectrum Tree:** the tree *is* the spectrum. Each of its 20 branches grows with one band, bass at the bottom, on a brushed-metal deck with left and right level bars.
- **Fireside:** a red and gold deck. The baubles glow with the spectrum, the star with the level, and two VU needles show left and right.
- **Snow Globe:** the tree inside a globe. Its lights follow the spectrum, and the snow swirls with the level and settles when the music stops. The base shows the format and rate.

<img src="docs/skins/xmas-neon.png" alt="Christmas skin, Neon Pine" width="400"> <img src="docs/skins/xmas-spec.png" alt="Christmas skin, Spectrum Tree" width="400">
<img src="docs/skins/xmas-fire.png" alt="Christmas skin, Fireside" width="400"> <img src="docs/skins/xmas-globe.png" alt="Christmas skin, Snow Globe" width="400">

What to know:

- **Still nothing fake.** The spectrum, the level meters, the needles, the slider knobs, the skyline and the Christmas tree lights all move with the T8's own 20-band spectrum and left and right level, so they need **firmware 1.6.40 or later** (see **[Live meters](#live-meters)**). On older firmware they sit at zero and say why. The screenshots show one still frame of real-style readings.
- **No volume knob, no EQ.** The T8 sends no EQ settings, and most people run it at a fixed level, so no skin pretends otherwise. A **FIXED OUT** light shows when the T8's volume is locked; otherwise the skin shows the volume the T8 reports. The slider bank is a level display that rides the spectrum, not an equaliser.
- **Meters are built in, lyrics stay on Standard.** Every skin has its own meters, always on whenever the T8 sends readings, so there is nothing to switch. The **Live meters** style (the strip under the cover) and lyrics belong to the Standard screen. With a skin on, the remote menu leaves **Lyrics** and **Meters** out; pick Standard and they come back.
- **Each skin has its own colours.** The palette, font and text size settings only change the Standard screen.
- With a skin picked, the HUD asks the T8 for its readings while music plays, even with the meter strip set to off.

## Lyrics

<img src="docs/lyrics.png" alt="The HUD with lyrics: three lines under the album name, the line being sung lit up" width="800">

Version 3 teaches the HUD to sing along. Switch on **Show lyrics** on the setup page (or **Lyrics** in the Google TV app's remote menu) and the words appear under the album name: three lines, with the line being sung full size and lit in the format colour. Everything else stays exactly where it was, because a lyrics feature that bulldozes the layout isn't a feature. Lyrics are **off by default**, like everything else here that you didn't ask for.

Where the words come from, in this order:

1. **The T8 itself.** For tracks in its own library, the T8 can hold a lyric (the same one the Eversolo app shows). The HUD asks the T8 for it, once per track, over the same read-only local API as everything else. Nothing leaves your home network. The label says **Lyrics · from the T8**. Fair warning: our own T8 had no lyric stored for anything we played while testing, so for most music the words will come from the second switch.
2. **LRCLIB, only if you tick “Look up missing lyrics on LRCLIB”.** [LRCLIB](https://lrclib.net) is a free, open-source lyrics database that needs no account and no key. This is **off by default**, and it's the only way lyrics ever touch the internet. When it's on:
   - A lookup sends the track's **title, artist, album and length**, and nothing else: no ID, no cookies, no account. As with any website, their server sees your internet address.
   - It's only asked about tracks the T8 has no lyric for, and each answer is kept by the HUD (in `data/lyrics/` for the browser version, in the app's own storage on a TV), so **a track is only ever asked for once**. “Nothing found” is asked again after a week.
   - The label says **Lyrics · LRCLIB**.

What you see is honest, like the rest of the HUD:

- **Timed lyrics** follow the music line by line. Three dots fill up during a break in the singing, so you can see the next line coming.
- Timed lyrics are only used when they were made for a recording of the same length (within 3 seconds). If the only lyrics found are for a different cut, or have no timing at all, the words are shown as plain text that rolls slowly with the track, labelled **not timed**.
- No lyrics found, an instrumental, a radio stream with no artist: no words, just one small line that says why (**Lyrics · none found for this track**, or **none on the T8 · online lookup is off**), so you can tell it from the HUD not working. The HUD never invents words or timing.

Words landing a beat early or late on your system? **Timing nudge** on the setup page shifts them in steps of 50 milliseconds.

The lyric lines in the screenshots here are sample lines written for the preview, not the words of the song on screen. The **Preview HUD** button uses the same sample lines.

### Thank you, LRCLIB

The online half of this only exists because of [LRCLIB](https://lrclib.net): a free lyrics database, built in the open ([the source is on GitHub](https://github.com/tranxuanthang/lrclib)) and filled in by volunteers who sit down and time songs line by line so the rest of us can read along. No account. No API key. No “sign in to continue”. That is exactly the kind of internet we want more of, and exactly what we mean by UN-enshittified.

So, a big thank you from ZRolesLabs to the people who run LRCLIB and to everyone who has ever added a lyric to it. If the HUD shows you words tonight, somebody out there took the time to line them up.

If a song you love is missing, or the timing is off, you can fix it for everybody: LRCLIB takes contributions, and their free app [LRCGET](https://github.com/tranxuanthang/lrcget) is one way to send them in.

T8 HUD is not affiliated with LRCLIB. We try to be a polite guest: one lookup per track, answers kept on your side so we never ask twice, and a User-Agent that says who we are.

Running your own copy of LRCLIB? In the browser version, add `"lyricsServer": "http://your-server:port"` to `config.json` and lookups go there instead.

## The setup page

<img src="docs/setup.png" alt="The T8 HUD setup page: the TV address, your T8, sources, EQ, look and lyrics" width="480">

Open it on the computer running the HUD at `http://localhost:8080/setup`, or from any phone or PC at home using the address the HUD printed when it started. The top of the page shows the address to type on your TV.

It only changes how the HUD looks. Nothing you do here changes a setting on your T8, because the HUD only ever reads from the T8.

- **Your T8:** its address, and a **Find my T8** button that scans your network.
- **Sources:** friendlier names for the source the T8 reports. For example, `LOCAL` can show as "T8 SSD", or `TIDAL Connect` as "TIDAL". A source appears in the list once the T8 has played from it, and stays there (it's remembered in `config.json`, so restarts and updates don't lose it).
- **EQ:** the T8 only reports whether its EQ is on or off, and the status chip shows that ("EQ on" / "EQ off"). You can rename the label and add a short note of your own. Untick **Show the EQ chip** to hide it.
- **Look:** the **skin** (Standard, Christmas with its tree style, Chrome Classic, Gold Deck, Neon Classic or ZRL Sprawl, see **[Skins](#skins)**), the palette (Cyberpunk, Studio amber, Mono, or **Custom** with a colour you pick), the font for the track title, artist and album (Classic, Modern, Serif or Terminal), the artist and album size (Standard, Large or Extra large), night mode timing, **Show the clock**, and an optional ZRolesLabs flask signature in the bottom corner (off by default).
- **Live meters:** off, or one of four styles. See **[Live meters](#live-meters)**.
- **Lyrics:** **Show lyrics**, the separate **Look up missing lyrics on LRCLIB** switch, and a timing nudge. Both switches are off by default. See **[Lyrics](#lyrics)**.

At the bottom of the page:

- **Preview HUD** opens the HUD with a sample track, drawn with the settings on the page right now, before you save. It's labelled PREVIEW so nobody mistakes it for your T8. With lyrics ticked, the preview shows sample lines (labelled as such), so you can see how they look without anything being looked up.
- **Open live HUD** opens the real thing. It's greyed out until the T8 answers.

Changes only save from devices on your own network. Every open screen updates within a second.

## Tablets, phones and laptops

Any browser on your home network can show the HUD at `http://<computer-IP>:8080`, not just a TV. The screen is a fixed 16:9 frame that scales to fit:

- **Landscape** looks just like the TV. This is the way to use a tablet.
- **Portrait** works, but letterboxes with black bars top and bottom.
- For a tablet as a permanent display: set the screen timeout to **Never** (or "stay awake while charging"), and use the browser's full-screen or **Add to Home screen** option to hide the address bar.
- On a laptop or PC the mouse pointer hides after 3 seconds without movement, and comes back when you move it.

## On the TV

In the browser version every setting lives on the setup page, so there are no remote-control shortcuts to learn (TV browsers all handle remote keys differently). After a while with nothing playing, the page goes to Night by itself. It also shifts a few pixels every few minutes to protect OLED panels. If the computer reboots or the network blips, the page reconnects by itself, and it reloads by itself after you update the HUD.

## Run it at boot (Windows)

In an **administrator** PowerShell, with the HUD in `C:\t8hud`:

```powershell
$node = (Get-Command node).Source
$action = New-ScheduledTaskAction -Execute "cmd.exe" -Argument "/c `"`"$node`" server.js >> C:\t8hud\hud.log 2>&1`"" -WorkingDirectory "C:\t8hud"
$trigger = New-ScheduledTaskTrigger -AtStartup
$principal = New-ScheduledTaskPrincipal -UserId "SYSTEM" -LogonType ServiceAccount -RunLevel Highest
$settings = New-ScheduledTaskSettingsSet -ExecutionTimeLimit ([TimeSpan]::Zero) -RestartCount 999 -RestartInterval (New-TimeSpan -Minutes 1) -StartWhenAvailable
Register-ScheduledTask -TaskName "T8 HUD" -Action $action -Trigger $trigger -Principal $principal -Settings $settings -Force
New-NetFirewallRule -DisplayName "T8 HUD (LAN only)" -Direction Inbound -Protocol TCP -LocalPort 8080 -RemoteAddress LocalSubnet -Action Allow -Profile Any
Start-ScheduledTask -TaskName "T8 HUD"
```

The firewall rule matters. Windows often marks home Ethernet as a *Public* network, and without the rule the TV can't connect. It only allows devices on your own subnet.

To update later: unzip the new version over `C:\t8hud`. Then, in an admin PowerShell, run `Stop-Process -Name node -Force; Start-ScheduledTask "T8 HUD"`.

Then stop Windows from sleeping: Settings → System → Power (or Power & battery) → Screen and sleep → set every "put my device to sleep" option to **Never**. The screen can still turn off.

## Run it at boot (Raspberry Pi / Linux)

This uses systemd, which Raspberry Pi OS, Ubuntu and Debian all have. With the HUD unzipped to `~/t8hud`, paste this into a terminal (it asks for your password once, for `sudo`):

```bash
sudo tee /etc/systemd/system/t8hud.service > /dev/null <<EOF
[Unit]
Description=T8 HUD
After=network-online.target
Wants=network-online.target

[Service]
User=$USER
WorkingDirectory=$HOME/t8hud
ExecStart=$(command -v node) server.js
Restart=always
RestartSec=10

[Install]
WantedBy=multi-user.target
EOF
sudo systemctl daemon-reload
sudo systemctl enable --now t8hud
systemctl status t8hud --no-pager
```

The last line should say `active (running)`. The log is at `journalctl -u t8hud`.

- **Firewall:** Raspberry Pi OS has none switched on, so there's nothing to do. If you use `ufw`, allow your own network, for example `sudo ufw allow from 192.168.0.0/24 to any port 8080 proto tcp` (use your network's first three numbers).
- **Sleep:** a Pi never sleeps. On a desktop or laptop running Linux, `sudo systemctl mask sleep.target suspend.target hibernate.target hybrid-sleep.target` stops it.
- **To update later:** unzip the new version over `~/t8hud`, then run `sudo systemctl restart t8hud`.

## Run it at boot (Mac)

Untested by the author (no Mac here), so reports are welcome. With the HUD unzipped to `~/t8hud`, paste this into Terminal:

```bash
cat > ~/Library/LaunchAgents/com.t8hud.plist <<EOF
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict>
  <key>Label</key><string>com.t8hud</string>
  <key>ProgramArguments</key><array><string>$(command -v node)</string><string>server.js</string></array>
  <key>WorkingDirectory</key><string>$HOME/t8hud</string>
  <key>RunAtLoad</key><true/>
  <key>KeepAlive</key><true/>
  <key>StandardOutPath</key><string>$HOME/t8hud/hud.log</string>
  <key>StandardErrorPath</key><string>$HOME/t8hud/hud.log</string>
</dict></plist>
EOF
launchctl load ~/Library/LaunchAgents/com.t8hud.plist
```

- It starts when you log in, so turn on automatic login (System Settings → Users & Groups → Automatically log in as) if the Mac restarts on its own.
- **Firewall:** if macOS asks whether `node` may accept incoming connections, click **Allow**.
- **Sleep:** run `sudo pmset -a sleep 0`, or on a laptop, System Settings → Battery → Options → turn on "Prevent automatic sleeping on power adapter when the display is off".
- **To update later:** unzip the new version over `~/t8hud`, then run `launchctl unload ~/Library/LaunchAgents/com.t8hud.plist` followed by `launchctl load ~/Library/LaunchAgents/com.t8hud.plist`.

## Troubleshooting

- **The T8's address keeps changing.** Set a static IP on the T8 itself, under Settings → Network Settings, and keep it outside your router's DHCP pool. If the T8 sits behind a Wi-Fi bridge, a router reservation may not stick, because bridges often share one MAC between devices. The HUD also searches for the T8 if it goes missing.
- **The TV or phone times out, but `http://localhost:8080` works on the HUD computer.** Something on that computer is dropping connections from your network. The usual cause is a **VPN app** (Proton VPN, NordVPN and others): its kill switch or "block LAN" setting can block your TV even while the VPN is disconnected. Turn on the VPN's "allow LAN connections" option, quit the app, or uninstall it, then reload the page on the TV. Also check the firewall rule from the boot recipe above.
- **The whole HUD stops answering after a while (Windows).** Windows puts the computer to sleep after 30 minutes by default, and the HUD sleeps with it. Settings → System → Power (or Power & battery) → Screen and sleep → set "put my device to sleep" to **Never** (the screen can still turn off). If it still drops, open Device Manager → Network adapters → your Ethernet adapter → Power Management and untick "Allow the computer to turn off this device to save power".
- **"T8 asleep or offline".** The T8 drops its network API when it's in standby. Waking it brings the HUD back. Setting Other Settings → Power Mode → **Startup after power plug in** brings it back after a power cut.
- **The Google TV app can't find the T8** (it keeps saying "Looking for your T8 on the network…" or "T8 asleep or offline"). Make sure the T8 is on (not in standby) and on the same network as the TV, not a guest Wi-Fi. Open the setup page (OK on the remote, then Settings, or the address from your phone) and press **Find my T8**, or type the T8's address by hand (the T8 shows it under Settings → Network Settings).
- **Downloader says the download failed.** Check the address letter by letter: it's case-sensitive (`ZRolesLabs`). If a release has only just been published, wait a few minutes and try again.
- **The TV goes to its screensaver or switches itself off (browser version).** This is the TV, not the HUD. The Google TV app keeps the screen awake by itself, so this only applies to the browser version. Smart TVs and TV boxes only stay awake for what they count as video, and a web page isn't video, so the TV's idle timer keeps running while the HUD is up. Turn the timers off on the TV or TV box itself. On Google TV, set Settings → System → Ambient mode → Start ambient mode after → **Never**, and Settings → System → Power & Energy → Energy saver (or "Turn off display") → **Never**. If the browser runs on a stick or box (Chromecast, Fire TV, Apple TV), that box's own sleep timer counts too, and with HDMI-CEC on it can switch the TV off when it sleeps. Menu names differ between models and firmware versions, so on other TVs look for "screensaver", "auto power off", "sleep timer" or "no signal power off". The HUD can't change these for you.
- **The TV page freezes after days of running.** Some TV browsers get sluggish when left open for days. The HUD page reloads itself once a day while nothing is playing; if it still freezes, close and reopen the browser. For a cleaner full-screen look, use your browser's full-screen or kiosk option (TV Bro has one in its menu).
- **The meters don't show.** Live meters need Eversolo firmware **1.6.40 or later** on the player (a public beta at the time of writing: Settings → Update → Receive the beta version). Check the firmware version on the T8, that a style is picked under **Live meters**, and that music is actually playing: the meters hide when it's paused. See **[Live meters](#live-meters)**.
- **The TV shows an old version.** Some TV browsers cache hard. On Google TV: Settings → Apps → TV Bro → Force stop, then Clear data, then reopen. From v0.1.5 on, this shouldn't happen.

## What the T8 does and doesn't tell us

From `getState` (firmware v1.6.15): track, artist, album, container, codec, sample rate, bit depth, channels, bitrate, file size, output codec and rate, output interface, volume and lock, EQ/DSP/sub/MQA flags, and ReplayGain when the file is tagged.

- **The T8's own player** (`playType` 5: local files and in-app TIDAL/Qobuz): the track is in `playingMusic`. Local covers come from `getImage?id=<id>&musicType=0&type=0&target=16` as a 1500 × 1500 JPEG; streamed tracks carry their own `albumArt` link. The T8 labels in-app streaming as `LOCAL`, so the HUD reads the service from the stream's own fields (`streamId`, `streamUrl`).
- **Connect sources** (`playType` 6, e.g. "Tidal connect", "Spotify connect"; AirPlay, Bluetooth): the live track is in `everSoloPlayInfo.everSoloPlayAudioInfo`, with the cover in `everSoloPlayInfo.icon`. `playingMusic` still holds the last in-app track, so the HUD ignores it.
- **Live levels** (firmware v1.6.40): `getSpectrumData` returns `spectrum`, 20 whole numbers (we have seen 0 to 45), and `getVuData` returns `leftVoltage` and `rightVoltage` (we have seen up to about 126), each with `available` and a `timestamp`. Both sit beside `getState` under `/ZidooMusicControl/v2/`. The first answer after a pause can say `available: false`. Units and band frequencies aren't documented.
- **Lyrics:** `getState` carries `hasLyric`, which means lyrics are supported for the current source, not that this track has one. `getLyric?id=<id>&type=<type>&duration=<duration>&number=<track number>` (the values straight from `getState`, as the Eversolo app sends them) returns the lyric file itself as LRC text when the T8 holds one, and the T8's catch-all error (`{"status":805,…}`) when it doesn't. Connect sources have no library id, so the T8 has no lyric for them.
- **DLNA casts** (`playType` 7, "DLNA"): the track is in `everSoloPlayAudioInfo` like a Connect source, but `getState` only says `PCM` with bitrate 0. The T8's DLNA renderer (UPnP, port 1848 on firmware v1.6.15, found by SSDP otherwise) still holds what the sender handed over: AVTransport `GetPositionInfo` returns the track's DIDL-Lite, whose `<res>` gives the MIME type, bitrate, size and duration. The HUD asks it about every 10 seconds while a DLNA cast plays, uses only the `<res>` the T8 is actually playing, and says so when the sender marked it as converted (`DLNA.ORG_CI=1`).
- `/api/raw` on the HUD shows the T8's last answer exactly as sent, and `/api/dlna` the DLNA renderer's last answer during a cast.

It does **not** expose audio levels or which drive a file is on, so the HUD doesn't pretend to show them.

## Other Eversolo players

The HUD reads the same local API that the Eversolo Control app uses, so it should work on any Eversolo streamer that speaks it:

- **T8:** built and tested on it (firmware v1.6.15).
- **T10:** runs the same OS as the T8, so it should work the same.
- **DMP-A6, A8 and A10:** appear to share the API, so they should work too. These have digital inputs: while an input is selected, the player sends no track info, so the HUD shows "Nothing playing" instead of guessing.

Finding the player: the **Find my T8** button and the automatic search look for any player that answers on that API, whatever the model, so "T8" in the name is just the name. If yours isn't found, type its address by hand on the setup page (the player shows it in its network settings).

Got a model other than the T8? Please help: play something, open the raw-data page and attach the text to an issue with your model and firmware version. That's usually all it takes to add proper support. The raw-data page is `http://<computer-IP>:8080/api/raw` for the browser version, or for the Google TV app, the address shown on its setup page with `/api/raw` on the end (e.g. `http://192.168.1.20:8080/api/raw`).

## Coming later

- Signal chain: your DAC, amp and speakers drawn as a live path (already built, being polished)
- A DAC window for settings your DAC can't report itself, and local listening stats
- Real level meters, if a clean way to get the audio turns up. A spare-output tap won't do it: the T8 plays through the one output port you select (USB, IIS or COAX/OPT/AES), so with IIS to your DAC, nothing else carries the music.

## Bugs, questions and ideas

Open an issue: **[Report a bug, ask a question, or suggest an idea](https://github.com/ZRolesLabs/t8-hud/issues/new/choose)**. Each has a short form. For a bug, pasting the raw-data page (`http://<computer-IP>:8080/api/raw`, or the TV app's setup address with `/api/raw` on the end) while the track plays is the single most useful thing you can add.

## Development

```
npm test                 # checks the payload normaliser and the lyrics logic
node test/fake-t8.js     # a stand-in T8 on port 19529 for testing (SAMPLE=tidal for TIDAL Connect, SAMPLE=dlna for a DLNA cast, LYRICS=1 to serve a lyric)
node server.js --demo    # replay a recorded T8
```

## License

MIT
