# Takes BlackGlass and Spicetify off. Spotify itself stays, the way it came.
$tool = Join-Path $env:LOCALAPPDATA 'spicetify'
Get-Process Spotify -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue
Start-Sleep 2
if (Test-Path (Join-Path $tool 'spicetify.exe')) { & (Join-Path $tool 'spicetify.exe') restore }
Remove-Item -Recurse -Force (Join-Path $env:APPDATA 'spicetify\Themes\BlackGlass'), (Join-Path $env:APPDATA 'spicetify\Extensions\blackglass.js') -ErrorAction SilentlyContinue
if ((Read-Host 'Take Spicetify off as well? (y/n)') -eq 'y') {
  Remove-Item -Recurse -Force $tool, (Join-Path $env:APPDATA 'spicetify') -ErrorAction SilentlyContinue
  $path = [Environment]::GetEnvironmentVariable('PATH', 'User')
  [Environment]::SetEnvironmentVariable('PATH', (($path -split ';' | Where-Object { $_ -and $_ -ne $tool }) -join ';'), 'User')
}
Write-Host 'Done. Spotify is back to how it came.' -ForegroundColor Green
