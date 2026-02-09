Set-Location "C:\Users\Andrew\Desktop\Harp\PrefAero\localweb"
$env:FORCE_COLOR=0
$env:NO_COLOR=1
npm run dev 2>&1 | ForEach-Object { Write-Host $_ }
