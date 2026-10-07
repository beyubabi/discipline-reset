$html = Get-Content -Path "index.html" -Raw -Encoding utf8
$css = Get-Content -Path "style.css" -Raw -Encoding utf8
$verses = Get-Content -Path "identity-verses.js" -Raw -Encoding utf8
$wisdom = Get-Content -Path "wisdom-quotes.js" -Raw -Encoding utf8
$js = Get-Content -Path "script.js" -Raw -Encoding utf8

$html = $html.Replace('<link rel="stylesheet" href="style.css"/>', "<style>`n$css`n</style>")
$html = $html.Replace('<script src="identity-verses.js"></script>', "<script>`n$verses`n</script>")
$html = $html.Replace('<script src="wisdom-quotes.js"></script>', "<script>`n$wisdom`n</script>")
$html = $html.Replace('<script src="script.js"></script>', "<script>`n$js`n</script>")

[System.IO.File]::WriteAllText("$PWD\standalone.html", $html, [System.Text.Encoding]::UTF8)
Write-Output "standalone.html bundled successfully: $($html.Length) characters."
