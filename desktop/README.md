# BlackGlass for the computer

The same idea as on the phone, for Spotify on Windows: living backgrounds behind the whole app, clear glass, goodness rings, your own plays, your streak, and a big player with lyrics. It needs the Spotify from spotify.com. If you have the one from the Microsoft Store, the installer asks first and then swaps it.

**Put it on:** open PowerShell from the Start menu, paste this line and press Enter.

```
iwr -useb https://raw.githubusercontent.com/QuiveringMudflap/blackglass/main/desktop/install.ps1 | iex
```

It gets Spotify if you don't have it, then [Spicetify](https://github.com/spicetify/cli), then BlackGlass. After that BlackGlass keeps itself up to date. If a big Spotify update takes it away, paste the same line again.

**Take it off:**

```
iwr -useb https://raw.githubusercontent.com/QuiveringMudflap/blackglass/main/desktop/remove.ps1 | iex
```

**Your numbers from the phone:** on the phone, Settings > Back up settings > Include my stats > Export. On the computer, click the drop at the top of Spotify > Settings > Your phone > Pick the file. The file is only read on your own computer.
