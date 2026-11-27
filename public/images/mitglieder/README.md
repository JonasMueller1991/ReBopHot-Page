# Mitglieder-Bilder

Porträt-Bilder der Bandmitglieder, Band-Shooting 2027. Breite je
400 px, Höhe 1200 px (Anette 1204 px) — Ganzkörper-Porträts im
Hochformat, ausreichend für den 112-px-breiten Bildbereich auf der
linken Kartenseite der Band-Seite, auch auf Retina-Displays. Als
WebP-Variante `<name>-400.webp` wird zur Build-Zeit generiert
(`npm run images`, siehe `scripts/generate-image-variants.mjs`).

| Datei | Größe | Mitglied |
|---|---|---|
| `ilse.jpeg` | 400×1200 | Ilse (Gesang) |
| `jakob.jpeg` | 400×1200 | Jakob (Gesang + Gitarre) |
| `sounida.jpeg` | 400×1200 | Sounida (Gesang) |
| `martin.jpeg` | 400×1200 | Martin (Tenor Sax.) |
| `elisabeth.jpeg` | 400×1200 | Elisabeth (Klavier) |
| `jonas.jpeg` | 400×1200 | Jonas (Es Alt Sax.) |
| `anette.jpeg` | 400×1204 | Anette (Bariton Sax.) |
| `mathias.jpeg` | 400×1200 | Mathias (Posaune) |
| `hans.jpeg` | 400×1200 | Hans (Bass) |
| `heiko.jpeg` | 400×1200 | Heiko (Drums) |

## Bildausschnitt in der Karte konfigurieren

Die Karten auf der Band-Seite zeigen das Bild als randlosen
Bildbereich auf der **vollständigen linken Kartenhälfte** (112 px
breit, volle Kartenhöhe, `object-cover` — die Ecken werden von der
Karte abgeschnitten). Da die Porträts drei mal so hoch wie breit
sind, schneidet `object-cover` standardmäßig das **Zentrum** des
Bildes aus — dabei kann das Gesicht abgeschnitten werden. Der
sichtbare Ausschnitt lässt sich pro Mitglied über das optionale
`position`-Feld in `src/data.ts` steuern (wird als CSS
`object-position` gerendert):

```ts
photo: {
  src: '/images/mitglieder/ilse.jpeg',
  alt: 'Porträt von Ilse (Gesang)',
  width: 400,
  height: 1200,
  position: '50% 12%', // X% Y% — Y=0% oberer Rand, Y=50% Mitte, Y=100% unterer Rand
},
```

- `Y = 0%` zeigt den obersten Bildrand (Gesicht bei diesen
  Ganzkörper-Porträts meist im oberen Drittel → guter Startwert).
- `Y = 50%` wäre die Mitte (CSS-Standard, wenn `position` fehlt).
- `Y = 100%` zeigt den untersten Bildrand.
- X analog horizontal (bei diesen Porträts fast immer `50%`).

Feinjustierung: Im Browser DevTools am `<img>` der Karte
`object-position` verschieben, bis der Kopf gut im Fenster sitzt,
und den gefundenen Wert in `src/data.ts` übernehmen.
