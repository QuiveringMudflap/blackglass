# BlackGlass

```text
 ________  ___       ________  ________  ___  __
|\   __  \|\  \     |\   __  \|\   ____\|\  \|\  \
\ \  \|\ /\ \  \    \ \  \|\  \ \  \___|\ \  \/  /|_
 \ \   __  \ \  \    \ \   __  \ \  \    \ \   ___  \
  \ \  \|\  \ \  \____\ \  \ \  \ \  \____\ \  \\ \  \
   \ \_______\ \_______\ \__\ \__\ \_______\ \__\\ \__\
    \|_______|\|_______|\|__|\|__|\|_______|\|__| \|__|

 ________  ___       ________  ________   ________
|\   ____\|\  \     |\   __  \|\   ____\ |\   ____\
\ \  \___|\ \  \    \ \  \|\  \ \  \___|_\ \  \___|_
 \ \  \  __\ \  \    \ \   __  \ \_____  \\ \_____  \
  \ \  \|\  \ \  \____\ \  \ \  \|____|\  \\|____|\  \
   \ \_______\ \_______\ \__\ \__\____\_\  \ ____\_\  \
    \|_______|\|_______|\|__|\|__|\_________\\_________\
                                 \|_________\|_________|
```

A plugin that gives Spotify on iPhone a full redesign. Liquid glass everywhere, OLED black or themed pages, and a rebuilt player. It runs inside **LiveContainer** and updates itself from this repo, so you set it up once and never touch it again.

Not made by or affiliated with Spotify.

---

## What it does

**Look**
- Liquid glass on the tab bar, mini player, sheets, menus, buttons and cards
- Looks (wallpapers for every page), accent colours and plain backgrounds, plus making your own look
- Optional: every page takes its colours from the song that's playing
- Glass squircle pills on Home, glass "new release" banners, grainy gradients on the Search category squares
- Soft shadows under titles and covers, squircle covers everywhere

**Player**
- Wallpaper made from the cover art, several styles to pick from
- Progress bar wrapped around the cover as a squircle ring, title centred, times on top
- 3D depth when you swipe between songs or drag the background
- Background that moves to the music (experimental)
- Glass play, skip and back buttons
- Hold the cover to see it full screen, pinch to zoom, save it
- No canvas videos behind the player

**Everywhere else**
- Lyrics in the mini player
- Pull the mini player down to skip to the next song
- Swipe the mini player right to go back to the song before
- Jelly tab bar
- Playlist covers and headers cleaned up, nothing left floating over your songs when you scroll
- Tap the artist on a song with collaborators to pick which artist
- Hide short videos, no screenshot pop-up, quicker taps
- Stats, in the tab bar: your plays and minutes, top songs, artists, albums and genres, when you listen, streaks and records, and a page for every song, artist and album. For today, this week, any year or any two dates
- Add the listening history Spotify sends you (Settings > Stats has the steps) and all of that goes back to the day you joined
- The graph on it moves with your fingers: slide through the years, pinch down to the hours of one day, hold to read. The rest of the page follows
- Habits and finds: what kind of listener you are, songs you were obsessed with, songs you forgot, comebacks, this day in other years
- A streak: a flame with your days in a row, next to the filters on Home. The line round it fills while you listen, and long runs earn records for your wall
- Smart shuffle: every song has a goodness number in a ring. Listening raises it, skipping early lowers it, and shuffle passes over the low ones

Everything can be switched on and off in BlackGlass settings.

---

## What you need

- An iPhone on **iOS 15 or later** (made on iOS 27)
- A computer (Windows, Mac or Linux), **only for the first setup**
- A USB cable that carries data, not a charge-only one
- An Apple Account. A free one works.
- A decrypted **Spotify IPA**. BlackGlass is made for **Spotify 9.0.98**, the version inside SpotC++ 2.6.3 (see [Credits](#credits)). This repo doesn't host one.

---

## Setup

Do the parts in order. You only ever do this once.

**The apps, so the names make sense:**

- **iloader** runs on your computer and puts the first app on your phone.
- **LiveContainer** is that first app. Spotify and BlackGlass live inside it.
- **SideStore** is built into LiveContainer. It renews the app every week so it keeps opening.
- **LocalDevVPN** lets SideStore do that without a computer. It comes from the App Store.

### Part 1: Get your computer ready

1. **Windows only:** install [iTunes](https://apple.co/ms). iloader needs it to see your iPhone. On a Mac you need nothing extra. On Linux, install `usbmuxd` if you don't have it.
2. Download the newest **iloader** from https://iloader.app or its [releases page](https://github.com/nab138/iloader/releases). Those are the only official places.
3. Install it. Always use the newest version, because older ones can't sign LiveContainer properly.

### Part 2: Get your phone ready

1. Install **LocalDevVPN** from the App Store.
2. Unlock the phone and plug it into the computer.
3. When it asks, tap **Trust** and enter your passcode.

### Part 3: Install LiveContainer with iloader (computer)

1. Open iloader. Under **Apple ID**, add your account and sign in. If Apple sends you a code, type it in.
2. Under **iDevice**, pick your iPhone. Not there? Unlock it, replug it and press **Refresh Devices**.
3. Under **Installers**, choose **LiveContainer + SideStore (Stable)**. Don't pick plain SideStore.
4. Keep the phone unlocked and plugged in until it says **LiveContainer+SideStore Installed!** The last step, **Place Pairing File**, matters too, so don't unplug early.

If it says **Maximum certificates reached**, iloader has to remove an old certificate to carry on. Other apps you've sideloaded with that Apple Account may stop opening until you reinstall or refresh them.

You're done with the computer now.

### Part 4: Let the app open (phone)

1. Go to **Settings > General > VPN & Device Management**, tap your Apple Account and tap **Trust**.
2. Go to **Settings > Privacy & Security > Developer Mode**, turn it on and let the phone restart. Confirm when it asks after the restart.

The Developer Mode switch only shows up once a sideloaded app is installed, so don't worry if it wasn't there before.

### Part 5: Set up LiveContainer (phone)

Don't skip this part. Without it, Spotify won't open.

1. Open **LocalDevVPN** and tap **Connect**. Allow it to add a VPN if it asks.
2. Open **LiveContainer**. On the **Apps** page, tap the **SideStore** button at the top left.
3. In SideStore, open **Settings** and sign in with the **same Apple Account** you used in iloader.
4. Go to **My Apps** and tap **Refresh All**. Wait for it to finish.
5. Quit SideStore and open LiveContainer again.
6. In LiveContainer's **Settings**, tap **Import Certificate From Built-in SideStore**, then **OK**.
7. Still in Settings, open **JIT-Less Mode Diagnose** and tap **Test JIT-Less Mode**. You want to see **JIT-Less Mode Test Passed**.

### Part 6: Add Spotify (phone)

1. Get your Spotify IPA into the **Files** app.
2. In LiveContainer, tap **+** at the top right and pick the IPA.
3. Hold down on Spotify and open its settings. If you see **Convert to Private App**, tap it. Tweak folders can only be changed on private apps.
4. Open Spotify once and log in **before** adding BlackGlass, so you know Spotify works by itself.

### Part 7: Add BlackGlass (phone)

1. **[Download BlackGlass](https://raw.githubusercontent.com/QuiveringMudflap/blackglass/main/builds/BlackGlass-latest.dylib)** in Safari. That link is always the newest version. Older ones are in the [`builds`](builds) folder.
2. In LiveContainer, open the **Tweaks** tab, tap **+** and choose **New folder**. Call it `BlackGlass`.
3. Open that folder, tap **+**, choose **Import Tweak** and pick the `.dylib` you downloaded.
4. Go back to **Apps**, hold down on Spotify, open its settings, tap **Tweak Folder** and choose `BlackGlass`.
5. Close Spotify if it's open, then open it from LiveContainer.

That's it. BlackGlass settings are behind the **sliders button at the right end of the filter row on Home**. You can also hold **three fingers** on the screen anywhere.

**Optional:** hold down on Spotify in LiveContainer and choose **Add to Home Screen** to get a normal icon for it.

### If you get stuck

| Problem | Try this |
| --- | --- |
| iloader says **No devices found** | Unlock the phone, tap Trust, try another cable. On Windows, check iTunes is installed. |
| **Untrusted Developer** when opening LiveContainer | Part 4, step 1. |
| No Developer Mode switch | Finish Part 3 first, then look again. |
| **Refresh All** fails | Check LocalDevVPN is connected. If it still fails, plug into the computer, open iloader, go to **Manage Pairing File** and place it for LiveContainer again. |
| **Certificate not found. Did you log into built-in SideStore?** | In the built-in SideStore's Settings, scroll down and tap **Export Signing Certificate**. Choose a password and save the file. Then in LiveContainer's Settings tap **Import Certificate** and pick that file. |
| Spotify opens but looks normal | Check the Tweak Folder is set to `BlackGlass`, then close Spotify and open it again. |
| **Tweak Folder** can't be changed | Convert Spotify to a private app first (Part 6, step 3). |

---

## Updates

You never have to download BlackGlass again.

- About 6 seconds after Spotify opens, BlackGlass checks this repo for a newer version, downloads it and checks it isn't damaged.
- When it's ready it tells you. Close Spotify and open it again from LiveContainer, which signs the new version on that launch.
- You can also check yourself: **BlackGlass settings > Updates > Check for updates**. Switch off **Update by itself** if you'd rather do it by hand.
- The version before is kept on the phone. If a new one keeps crashing, BlackGlass puts the old one back by itself. You can also do it yourself with **Go back to the last version**.

---

## Why iloader + LiveContainer, and not other loaders

**Auto updates only work in LiveContainer.** BlackGlass updates by swapping its own file inside LiveContainer's tweak folder. LiveContainer re-signs tweaks whenever they change, so the new version just works on the next launch. Tools that bake the tweak into the IPA (Sideloadly, Impactor's tweak injection, and so on) sign the app once, so an update would mean redoing the whole app on your computer every time.

**No computer after the first setup.** LiveContainer + SideStore refreshes itself on the phone, and it only uses one of your three free app slots, however many apps you put inside it.

**iloader gets the setup right in one go.** LiveContainer's own docs list iloader as a way to install LiveContainer + SideStore. It also handles the certificate and pairing file, which is where most setups break. Other tools can install LiveContainer, but they're more likely to leave something half done.

**Skip certificate signing apps and "free signing" sites** (shared or enterprise certificates). Those certificates get revoked all the time and take your apps down with them. They also inject tweaks into the IPA, so you lose auto updates again.

---

## Keeping it running

With a free Apple Account, LiveContainer stops opening after **7 days** unless you refresh it. So every few days:

1. Open **LocalDevVPN** and tap **Connect**.
2. Open LiveContainer and tap the **SideStore** button at the top left.
3. Go to **My Apps** and tap **Refresh All**.

That covers Spotify and BlackGlass too, since they live inside LiveContainer. If you forget and it expires, plug into your computer and install it again with iloader, the same way as Part 3. **Don't delete LiveContainer first**, or Spotify and everything else inside goes with it. A paid developer account lasts a year.

---

## If something looks wrong

1. Go to the screen that looks off.
2. Hold three fingers on it, open **Help** and tap **Send screen report to Claude**. You can also just copy it or send it as a file.
3. Open an issue on this repo with the report file and a screenshot.

The report lists the shapes and sizes of what's on screen. It never includes your music, account or listening history.

**Spotify won't open after an update:** open it two or three more times and BlackGlass will roll itself back. If it still won't open, go to LiveContainer's Tweaks tab, open the `BlackGlass` folder and delete the newest `.dylib`.

---

## Privacy

BlackGlass only talks to three places:

- **GitHub** (raw.githubusercontent.com), to check this repo for updates and for newer codes for asking Spotify about play counts.
- **lrclib.net**, only when mini player lyrics are on. It sends the song name and artist to get the lyrics.
- **Spotify itself** (spotify.com, and its picture servers scdn.co and spotifycdn.com). It loads your playlists so you can add songs to them, what your friends are playing, every song on artist pages, how often songs have been played, and covers, including those of the songs coming up next. If you add a song to a playlist, it sends that change.

To ask Spotify for those, BlackGlass uses the sign-in the Spotify app already has. That sign-in is kept in memory only. It's never saved, never shown, and never sent anywhere but spotify.com.

Crash, stutter and screen reports stay on your phone until you choose to copy or share one. They hold technical details such as code addresses, memory use and the names of screens.

There's no tracking, no analytics and no BlackGlass server. Your listening minutes and skipped songs are stored on your phone only.

---

## Credits

- **[SpotC++](https://github.com/SpotCompiled/SpotC-Plus-Plus)** by SpotCompiled. The Spotify build BlackGlass is developed on: SpotC++ 2.6.3, with Spotify 9.0.98. It bundles EeveeSpotify 6.2.2 and Sposify.
- **[EeveeSpotify](https://github.com/whoeevee/EeveeSpotifyReborn)** by whoeevee. The tweak inside SpotC++ that BlackGlass runs alongside.
- **[Vitrine](https://github.com/My-Name-Is-Jeff/vitrine)**, another Spotify mod. Its notes say how Spotify's own bar opens the player. No code from it is used.
- **[KIF](https://github.com/kif-framework/KIF)**, a testing library. BlackGlass's backup way of opening the player makes a tap the way KIF does.

These are separate projects. BlackGlass isn't affiliated with them.

## Letters and pictures in Fever Dream

Sedgwick Ave Display (Copyright Google Inc.) and Pirata One (Copyright Rodrigo Fuenzalida) are used as they are, under the [SIL Open Font License 1.1](https://openfontlicense.org). The chrome letters, the eye, the metal and the tags were made for this. The small writing in the pictures is set in Pinyon Script, Monsieur La Doulaise, Imperial Script, Playfair Display SC, Shippori Mincho, Share Tech Mono and Dela Gothic One, all under the same license. The people were made with an image generator: none of them exist.

## Letters and pictures in Night Drive

DotGothic16 (Copyright 2020 The DotGothic16 Project Authors) and Tilt Neon (Copyright 2019 The Tilt Project Authors) are in it with fewer characters than the originals, under the [SIL Open Font License 1.1](https://openfontlicense.org). The marker handwriting on the tapes, notes and labels was drawn for this, stroke by stroke, three times over for every letter. The clicks were made from scratch too. The rest of the writing in the pictures is set in DotGothic16, Tilt Neon, Barlow Condensed, Dela Gothic One, Reggae One, Neonderthaw and Share Tech Mono, all under the Open Font License, and in Yellowtail, under the [Apache License 2.0](https://www.apache.org/licenses/LICENSE-2.0). The car, the street and everything lying around in there were built and lit in Blender for this. Every shop, sign and brand in it is made up.
