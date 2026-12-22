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
- Jelly tab bar
- Playlist covers and headers cleaned up, nothing left floating over your songs when you scroll
- Tap the artist on a song with collaborators to pick which artist
- Hide short videos, no screenshot pop-up, quicker taps
- Rewind: counts your listening minutes on the phone

Everything can be switched on and off in BlackGlass settings.

---

## What you need

- An iPhone on **iOS 15 or later** (built and tested on iOS 27)
- A computer (Windows, Mac or Linux), **only for the first setup**
- A USB cable
- An Apple Account. A free one works.
- A decrypted **Spotify IPA**. BlackGlass is made for **Spotify 9.0.98**, the version inside SpotC++ 2.6.3 (see [Credits](#credits)). This repo doesn't host one.

---

## Setup

### 1. Put LiveContainer + SideStore on your phone with iloader

1. Download **iloader** from its official page: https://github.com/nab138/iloader/releases (or https://iloader.app). Those are the only official places to get it.
2. Plug your iPhone into your computer, open iloader and sign in with your Apple Account.
3. Unlock your phone and tap **Trust** if it asks.
4. Pick **LiveContainer + SideStore** (not plain SideStore) and let it install. iloader also sets up the certificate and pairing file for you, which is the part that usually goes wrong with other tools.
5. On your phone go to **Settings > General > VPN & Device Management**, tap your Apple Account and trust it.
6. If iOS asks you to turn on **Developer Mode** (Settings > Privacy & Security), turn it on and let the phone restart.
7. Open LiveContainer. In its SideStore part, sign in with the **same Apple Account** you used in iloader.

Use the newest iloader. Older versions can't sign LiveContainer properly.

### 2. Put Spotify in LiveContainer

1. Get your Spotify IPA onto the phone (Files app, AirDrop, whatever).
2. Open LiveContainer, tap **+** at the top right and pick the IPA.
3. Once it's in, long-press Spotify. If it's marked as a **shared** app, switch it to **private**. Tweaks only load into private apps.

### 3. Add BlackGlass

1. On your phone, **[download BlackGlass](https://raw.githubusercontent.com/QuiveringMudflap/blackglass/main/builds/BlackGlass-latest.dylib)**. That link is always the newest version. Older versions are in the [`builds`](builds) folder.
2. In LiveContainer go to the **Tweaks** tab, tap **+** and choose **Create new folder**. Call it `BlackGlass`.
3. Open that folder, tap **+**, choose **Import tweak** and pick the `.dylib` you downloaded.
4. Go back to your apps, long-press **Spotify > Settings > Tweak folder** and choose `BlackGlass`.
5. Open Spotify from LiveContainer.

That's it. BlackGlass settings are behind the **sliders button at the right end of the filter row on Home**. You can also hold **three fingers** on the screen anywhere.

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

With a free Apple Account, apps last **7 days**. Open LiveContainer every few days and let SideStore refresh it. A refresh also covers Spotify and BlackGlass, since they live inside LiveContainer. A paid developer account lasts a year.

---

## If something looks wrong

1. Go to the screen that looks off.
2. Hold three fingers on it, open **Help** and tap **Save screen report**.
3. Open an issue on this repo with the report file and a screenshot.

The report lists the shapes and sizes of what's on screen. It never includes your music, account or listening history.

**Spotify won't open after an update:** open it two or three more times and BlackGlass will roll itself back. If it still won't open, go to LiveContainer's Tweaks tab, open the `BlackGlass` folder and delete the newest `.dylib`.

---

## Privacy

BlackGlass only talks to three places:

- **GitHub** (raw.githubusercontent.com), to check this repo for updates.
- **lrclib.net**, only when mini player lyrics are on. It sends the song name and artist to get the lyrics.
- **Spotify itself** (spotify.com, and its picture servers scdn.co and spotifycdn.com). It loads your playlists so you can add songs to them, what your friends are playing, more songs on artist pages, and covers, including those of the songs coming up next. If you add a song to a playlist, it sends that change.

To ask Spotify for those, BlackGlass uses the sign-in the Spotify app already has. That sign-in is kept in memory only. It's never saved, never shown, and never sent anywhere but spotify.com.

Crash, stutter and screen reports stay on your phone until you choose to copy or share one. They hold technical details such as code addresses, memory use and the names of screens.

There's no tracking, no analytics and no BlackGlass server. Your listening minutes and skipped songs are stored on your phone only.

---

## Credits

- **[SpotC++](https://github.com/SpotCompiled/SpotC-Plus-Plus)** by SpotCompiled. The Spotify build BlackGlass is developed on: SpotC++ 2.6.3, with Spotify 9.0.98. It bundles EeveeSpotify 6.2.2 and Sposify.
- **[EeveeSpotify](https://github.com/whoeevee/EeveeSpotifyReborn)** by whoeevee. The tweak inside SpotC++ that BlackGlass runs alongside.

These are separate projects. BlackGlass isn't affiliated with them.
