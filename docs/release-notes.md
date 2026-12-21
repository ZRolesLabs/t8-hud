<img src="https://raw.githubusercontent.com/ZRolesLabs/t8-hud/main/docs/brand/zroleslabs-header.png" alt="T8 HUD by ZRolesLabs" width="600">

## 4.25.12

- **Christmas skin.** A new skin, between Standard and the retro decks, with four tree styles: **Neon Pine**, **Spectrum Tree**, **Fireside** and **Snow Globe**. Pick it under **Look → Skin**, then the style under **Look → Tree style**. On the Google TV app, **Skin** on the remote menu steps to it and a **Tree** item appears to step through the styles. Every tree has a round purple ZRolesLabs bauble. Same rule as every skin: the tree lights, branches, baubles, star, VU needles and globe snow all move with the T8's own spectrum and level (firmware 1.6.40 or later) and rest on older firmware.

## 4.1.0

- **Skins.** Four retro player looks for the HUD: **Chrome Classic**, **Gold Deck**, **Neon Classic** and **ZRL Sprawl**. Pick one under **Look → Skin** on the setup page, or with the new **Skin** item in the Google TV app's remote menu. **Standard** stays the default. Every skin draws only real readings: the spectrum, level meters, needles, slider knobs and skyline all move with the T8's own spectrum and left and right level (firmware 1.6.40 or later), and sit at zero on older firmware. There is no volume knob and no EQ: a **FIXED OUT** light shows when the T8's volume is locked, and the slider bank is a level display, not an equaliser. Every skin has its meters built in. Lyrics and the meter strip under the cover belong to the Standard screen, so with a skin on the remote menu leaves **Lyrics** and **Meters** out. On **Gold Deck** the dial is a sample-rate gauge: its needle points at the real rate of the track, from 44.1 kHz to DSD512.

## 4.0.2

- **The chip row fix from 4.0.1 now works on the TV too.** A Google TV draws the page at half size and won't draw very small text any smaller, so shrinking the chips did nothing there and the last chip still dropped to a row of its own. The row is now scaled as a whole.

## 4.0.1

- **The chips under the format boxes stay on one row.** When the row of chips (output, volume, EQ, DSP, MQA…) was a touch too wide, the last one dropped to a row of its own. The chips now shrink slightly to fit instead.

## 4.0.0

- **Live meters (needs Eversolo firmware 1.6.40 or later).** Everything else works on older firmware as before. Firmware 1.6.40 lets the T8 report a live 20-band spectrum and left and right level, and T8 HUD can now draw them under the cover art. Four styles: **Neon Tubes**, **Lab Needles**, **Sprawl Skyline** and **Tape Counter**. Off by default: pick one under **Live meters** on the setup page, or with the new **Meters** item in the Google TV app's remote menu. The readings come from your T8 over the same read-only local API as everything else, and only while music plays. Nothing is simulated: on older firmware the T8 sends no readings and the strip stays hidden. Eversolo doesn't publish the units or the band frequencies, so the meters carry no dB or Hz labels. At the time of writing 1.6.40 is a public beta (T8: Settings → Update → Receive the beta version). The HUD reads the T8 about 23 times a second and draws every frame.
- **Lyrics: credit lines are no longer shown as words.** Some online lyric records hold only lines like "Artist: …" and "Album: …" behind an odd time stamp. The HUD showed them as lyrics (spotted on an instrumental). They are now left out.

## 3.1.0

- **DLNA casts show their container and bitrate.** Cast to the T8 from BubbleUPnP, Symphonium, Windows "Cast to device" or any other DLNA app, and the Container and Bitrate boxes no longer say N/A. The T8's usual status leaves them out for DLNA, so the HUD now also asks the T8's own DLNA renderer what the track arrived as. It's a read-only question to your T8 and nothing else. If the sending app converted the track before sending it, the HUD says so: Windows, for example, sends a FLAC as plain LPCM, and the Container box then reads **LPCM · converted by the DLNA sender**. Thanks to the A8 Gen 2 owner who reported it.

## 3.0.2

- **The TV's screensaver can start when the music stops.** The Google TV app used to hold the screen on for as long as it was open. Now it holds the screen on only while music is playing. Paused or idle, your TV's own screensaver starts after its usual wait, and any button on the remote brings the HUD back. Prefer the HUD to stay up no matter what? Untick **let the TV's screensaver start when nothing is playing** on the setup page.
- **A new tile.** The flask on the Google TV tile is now shaped like a valve, with a level meter for the liquid.

## 3.0.1

- **New Google TV tile.** The T8 HUD banner on the TV home screen now follows the same ZRolesLabs tile design as our other TV apps: the ZRolesLabs flask on top and the app name in a cyan pill underneath, like our desktop icons. Nothing else changed.

## Lyrics

<img src="https://raw.githubusercontent.com/ZRolesLabs/t8-hud/main/docs/lyrics.png" alt="T8 HUD with lyrics" width="800">

T8 HUD 3.0 can show the words of the playing track: three lines under the album name, with the line being sung lit in the format colour. Nothing else on the screen moves, and a track without lyrics gets one small line that says so.

- **Off by default.** Switch it on with **Show lyrics** on the setup page, or with the new **Lyrics** item in the Google TV app's remote menu (press any button on the remote).
- **From your T8 first.** If the T8 already has a lyric for a track in its library, the HUD reads it from the T8, over the same read-only local API as everything else. Nothing leaves your network. Our own T8 had none stored for anything we played while testing, so for most music you will want the next switch.
- **Online lookup is a separate switch, also off by default.** Tick **Look up missing lyrics on LRCLIB** and tracks the T8 has no words for are looked up at [lrclib.net](https://lrclib.net), a free, open-source lyrics database with no account and no key. A lookup sends the title, artist, album and length, and nothing else. Each track is only asked for once; the answer is kept by the HUD.
- **Nothing made up.** Timed lyrics are only used when they fit the recording. Otherwise the words are shown as plain text and labelled "not timed". No lyrics found means no words shown, and one small line says why (none found, or the online lookup is off).
- **Timing nudge** on the setup page, if the words land a little early or late on your system.

The lyric lines in the screenshot are sample lines written for the preview.

**Thank you, LRCLIB.** The online lookup only exists because of [LRCLIB](https://lrclib.net), a free, open lyrics database filled in by volunteers who time songs line by line. No account, no key, no “sign in to continue”. A big thank you from ZRolesLabs to the people who run it and to everyone who has ever added a lyric. Missing song or timing off? You can fix it for everybody, and their free app [LRCGET](https://github.com/tranxuanthang/lrcget) is one way to do it.

## Also new

- **Update ready, right at the top.** When a new version is out, the Google TV setup screen now says so at the top with the **Install update** button already selected. Press OK.
- **The setup screen behaves with a remote.** On the TV, up and down now go row by row and never skip a tick box, and the on-screen keyboard only opens when you press OK on a box, so you can arrow straight past the ones you do not want to change.
- The ZRolesLabs flask signature (setup page → Look) is still there and still off by default.

**Updating:** the app offers the update by itself (OK → Settings → Install update). New here? The README has the [5 steps, all with the remote](https://github.com/ZRolesLabs/t8-hud#google-tv-app).

Tested with an Eversolo T8 on firmware v1.6.15. Bugs and ideas go in the [issue forms](https://github.com/ZRolesLabs/t8-hud/issues/new/choose).
