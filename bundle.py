import os

with open('index.html', 'r', encoding='utf-8') as f:
    html = f.read()

with open('style.css', 'r', encoding='utf-8') as f:
    css = f.read()

with open('identity-verses.js', 'r', encoding='utf-8') as f:
    verses = f.read()

with open('wisdom-quotes.js', 'r', encoding='utf-8') as f:
    wisdom = f.read()

with open('script.js', 'r', encoding='utf-8') as f:
    js = f.read()

html = html.replace('<link rel="stylesheet" href="style.css"/>', f'<style>\n{css}\n</style>')
html = html.replace('<script src="identity-verses.js"></script>', f'<script>\n{verses}\n</script>')
html = html.replace('<script src="wisdom-quotes.js"></script>', f'<script>\n{wisdom}\n</script>')
html = html.replace('<script src="script.js"></script>', f'<script>\n{js}\n</script>')

with open('standalone.html', 'w', encoding='utf-8') as f:
    f.write(html)

print(f"standalone.html created successfully ({len(html)} bytes)")
