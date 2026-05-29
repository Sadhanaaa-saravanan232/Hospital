$lines = Get-Content 'c:\Users\Sadhana\Desktop\hospital\index.html'
$clean = $lines[0..817] + $lines[860..($lines.Length-1)]
$clean | Set-Content 'c:\Users\Sadhana\Desktop\hospital\index.html' -Encoding UTF8
Write-Host "Done. Total lines: $($clean.Count)"
