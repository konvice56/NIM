# NIM

Prezentační web pro Android hra NIM od vala software.

## Struktura

- `index.html` — obsah stránky
- `style.css` — responzivní vzhled
- `config.js` — jediný zdroj odkazu na APK
- `script.js` — zobrazení tlačítka a volitelného QR kódu
- `assets/` — budoucí ikona a screenshoty

## Nasazení na GitHub Pages

1. Otevřete **Settings > Pages**.
2. V části **Build and deployment** vyberte zdroj **Deploy from a branch**.
3. Vyberte větev `main` a složku `/ (root)` a uložte nastavení.
4. Po nasazení bude stránka dostupná pod adresou `https://konvice56.github.io/NIM/`.

Větev `presentation` je připravená změna určená k kontrole. Nejde o automatické nasazení webu.

## Přidání skutečného APK a QR kódu

Teprve po vytvoření vydání:

1. Vložte APK do **GitHub Releases**.
2. Zkopírujte přímou adresu souboru APK.
3. Tuto adresu nastavte do `downloadUrl` v `config.js`.
4. Vytvořte QR kód, který vede **přesně na stejnou adresu**.
5. QR kód uložte například jako `assets/nim-download-qr.png`.
6. Nastavte `qrImageUrl` v `config.js` na `./assets/nim-download-qr.png`.
7. Na skutečný soubor QR kódu a obrázek ověřte mobilní rozložení i adresu.

Dokud je `downloadUrl` prázdný, stránka zobrazí pouze stav „Ke stažení připravujeme“, bez nefunkčního tlačítka a bez QR kódu.

## Přidání ikon a screenshotů

Soubory vložte do složky `assets/`. Ikonu lze očekávat například jako `assets/nim-icon.png` a screenshoty jako `assets/screenshot-1.png` apod. Tento přehled nevyplňuje údaje, velikosti ani datum vydání bez skutečných souborů.

## Ověření před nasazením

- Ověřte českou diakritiku a texty.
- Ověřte stránku na úzkém mobilním i širším desktopovém rozměru.
- Ověřte GitHub Pages podcestu `/NIM/`; všechny vazby na soubory použijte relativně.
- Při vydání porovnejte adresu ve `downloadUrl`, adresu tlačítka a hodnotu zakódovanou v QR kódu.
