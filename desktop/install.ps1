# BlackGlass for the computer. Puts Spotify on if it isn't there, then Spicetify, then BlackGlass on top.
# To take it all off again: the line in the README, or run remove.ps1.
$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
$from = 'https://raw.githubusercontent.com/QuiveringMudflap/blackglass/main/desktop'
$spotify = Join-Path $env:APPDATA 'Spotify\Spotify.exe'
$tool = Join-Path $env:LOCALAPPDATA 'spicetify'
$home2 = Join-Path $env:APPDATA 'spicetify'
function Say($t) { Write-Host "  $t" -ForegroundColor Cyan }
function Run-Tool {
  # Its messages also come over the error channel, which isn't the same as something going wrong.
  $ErrorActionPreference = 'Continue'
  & (Join-Path $tool 'spicetify.exe') @args 2>&1 | ForEach-Object { Write-Host "    $_" -ForegroundColor DarkGray }
  return
}
try {
  Write-Host ''
  Write-Host '  BlackGlass' -ForegroundColor White
  $me = New-Object Security.Principal.WindowsPrincipal([Security.Principal.WindowsIdentity]::GetCurrent())
  if ($me.IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)) { throw 'This window runs as administrator, and Spotify does not like that. Open a normal PowerShell window and paste the line again.' }

  if (-not (Test-Path $spotify)) {
    if (Get-AppxPackage -Name 'SpotifyAB.SpotifyMusic' -ErrorAction SilentlyContinue) {
      Write-Host ''
      Write-Host '  You have the Spotify from the Microsoft Store. Nothing can be put into that one, so it has to go, and the normal Spotify comes in its place.'
      Write-Host '  Your playlists and likes are in your account and stay. Only songs you downloaded on this computer are lost.'
      if ((Read-Host '  Take the Store one off? (y/n)') -notmatch '^\s*y') { throw 'Nothing was changed, the Store one is still there. Paste the line again if you change your mind.' }
      Say 'Taking the Store one off...'
      Get-Process Spotify -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue
      Start-Sleep 1
      Get-AppxPackage -Name 'SpotifyAB.SpotifyMusic' | Remove-AppxPackage
      if (Get-AppxPackage -Name 'SpotifyAB.SpotifyMusic' -ErrorAction SilentlyContinue) { throw 'Windows did not let go of the Store one. Uninstall Spotify under Settings > Apps > Installed apps, then paste the line again.' }
    }
    Say 'Getting Spotify from Spotify itself...'
    $setup = Join-Path $env:TEMP 'SpotifySetup.exe'
    Invoke-WebRequest -UseBasicParsing 'https://download.scdn.co/SpotifySetup.exe' -OutFile $setup
    $sig = Get-AuthenticodeSignature $setup
    if ($sig.Status -ne 'Valid' -or $sig.SignerCertificate.Subject -notmatch 'Spotify') { Remove-Item $setup -Force; throw 'The Spotify download is not signed by Spotify, so it was thrown away. Try again later.' }
    Start-Process $setup
    for ($i = 0; $i -lt 180 -and -not (Test-Path $spotify); $i++) { Start-Sleep 2 }
    if (-not (Test-Path $spotify)) { throw 'Spotify did not finish installing. Install it from spotify.com/download, then paste the line again.' }
    Start-Sleep 6
  }
  $prefs = Join-Path $env:APPDATA 'Spotify\prefs'
  if (-not (Test-Path $prefs)) {
    Say 'Opening Spotify once so it can set itself up...'
    Start-Process $spotify
    for ($i = 0; $i -lt 60 -and -not (Test-Path $prefs); $i++) { Start-Sleep 2 }
  }
  if (-not (Select-String -Path $prefs -Pattern 'autologin.username|canonical_username' -Quiet -ErrorAction SilentlyContinue)) {
    if (-not (Get-Process Spotify -ErrorAction SilentlyContinue)) { Start-Process $spotify }
    Write-Host ''
    Read-Host '  Log in to Spotify in the window that opened. When you see your music, come back here and press Enter'
  }
  Say 'Closing Spotify...'
  Get-Process Spotify -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue
  Start-Sleep 2

  if (-not (Test-Path (Join-Path $tool 'spicetify.exe'))) {
    Say 'Getting Spicetify...'
    $v = (Invoke-RestMethod 'https://api.github.com/repos/spicetify/cli/releases/latest').tag_name.TrimStart('v')
    $arch = if ($env:PROCESSOR_ARCHITECTURE -eq 'ARM64') { 'arm64' } else { 'x64' }
    $zip = Join-Path $env:TEMP 'spicetify.zip'
    Invoke-WebRequest -UseBasicParsing "https://github.com/spicetify/cli/releases/download/v$v/spicetify-$v-windows-$arch.zip" -OutFile $zip
    Expand-Archive -Path $zip -DestinationPath $tool -Force
    Remove-Item $zip -Force
    $path = [Environment]::GetEnvironmentVariable('PATH', 'User')
    if ($path -notlike "*$tool*") { [Environment]::SetEnvironmentVariable('PATH', "$path;$tool", 'User') }
  } else { Say 'Checking Spicetify is the newest...'; Run-Tool upgrade }
  Run-Tool config

  Say 'Putting BlackGlass in...'
  $theme = Join-Path $home2 'Themes\BlackGlass'; $ext = Join-Path $home2 'Extensions'
  New-Item -ItemType Directory -Force $theme, $ext | Out-Null
  Invoke-WebRequest -UseBasicParsing "$from/BlackGlass/color.ini" -OutFile (Join-Path $theme 'color.ini')
  Invoke-WebRequest -UseBasicParsing "$from/BlackGlass/user.css" -OutFile (Join-Path $theme 'user.css')
  Invoke-WebRequest -UseBasicParsing "$from/blackglass.js" -OutFile (Join-Path $ext 'blackglass.js')
  Run-Tool config current_theme BlackGlass color_scheme Base extensions blackglass.js inject_css 1 replace_colors 1 overwrite_assets 0
  $ini = Join-Path $home2 'config-xpui.ini'
  if (Select-String -Path $ini -Pattern '^with\s*=\s*\S' -Quiet) { Run-Tool restore backup apply } else { Run-Tool backup apply }
  Start-Sleep 2
  if (-not (Test-Path (Join-Path $env:APPDATA 'Spotify\Apps\xpui\extensions\blackglass.js'))) { throw 'Spicetify could not get into this version of Spotify. Copy everything in this window and send it to Claude.' }
  if (-not (Get-Process Spotify -ErrorAction SilentlyContinue)) { Start-Process $spotify }
  Write-Host ''
  Write-Host '  Done. BlackGlass is in Spotify now, and keeps itself up to date.' -ForegroundColor Green
  Write-Host '  If a big Spotify update ever takes it away, paste the same line again.'
} catch {
  Write-Host ''
  Write-Host "  That didn't work: $($_.Exception.Message)" -ForegroundColor Red
}
Write-Host ''
