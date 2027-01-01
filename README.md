# NIM

Prezentační web pro Android hru NIM od vala software.

## Struktura

- `index.html` — obsah stránky
- `style.css` — responzivní vzhled
- `config.js` — jediný zdroj odkazu na APK
- `script.js` — zobrazení tlačítka a volitelného QR kódu
- `assets/` — dodaná ikona, screenshoty a lokální generátor QR kódu

## Nasazení na GitHub Pages

1. Otevřete **Settings > Pages**.
2. V části **Build and deployment** vyberte zdroj **Deploy from a branch**.
3. Vyberte větev `main` a složku `/ (root)` a uložte nastavení.
4. Po nasazení bude stránka dostupná pod adresou `https://konvice56.github.io/NIM/`.

Větev `presentation` je připravená změna určená k kontrole. Nejde o automatické nasazení webu.

## APK a QR kód

Ověřovací vydání **v1.0.2-preview.1** je dostupné v GitHub Releases. Adresa souboru APK se nastavuje pouze v `downloadUrl` v `config.js`. Tlačítka i QR kód používají stejnou adresu; QR generuje lokální knihovna, jejíž původní MIT licenci zachovává `assets/qrcode.min.js`.

Při vydání nové verze:

1. Vložte APK do **GitHub Releases**.
2. Zkopírujte přímou adresu souboru APK.
3. Tuto adresu nastavte pouze do `downloadUrl` v `config.js`.
4. Stránka QR kód generuje lokálně z této jediné adresy.
5. Není potřeba samostatný soubor ani druhé nastavení cíle QR kódu.
6. Ověřte mobilní rozložení a dekódujte QR kód; jeho cíl se musí shodovat s adresou tlačítka.

Dokud je `downloadUrl` prázdný, stránka zobrazí pouze stav „Ke stažení připravujeme“, bez nefunkčního tlačítka a bez QR kódu.

## Přidání ikon a screenshotů

Aktuální soubory jsou uložené v `assets/`:

- `GummyBearIcon.png` — ikona
- `NIM-hra-menu.png` — původní screenshot menu a hrací plochy
- `NIM-dvojhra.png` — původní screenshot místní dvojhry
- `qrcode.min.js` — lokální generátor QR kódu

## Ověření před nasazením

- Ověřte českou diakritiku a texty.
- Ověřte stránku na úzkém mobilním i širším desktopovém rozměru.
- Ověřte GitHub Pages podcestu `/NIM/`; všechny vazby na soubory použijte relativně.
- Při vydání porovnejte adresu ve `downloadUrl`, adresu tlačítka a hodnotu zakódovanou v QR kódu.
