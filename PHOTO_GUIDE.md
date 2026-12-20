# Replacing Couple Photos & Adding Background Music

To replace the placeholder artwork with **Vandip & Hiral's real photos**, simply drop your images into `src/assets/couple/` using the exact filenames below (keeping `.jpg` extension):

| Filename | Where It Appears | Recommended Aspect Ratio |
| :--- | :--- | :--- |
| `src/assets/couple/hero-arch.jpg` | Main arch portrait below "Vandip & Hiral" | `3:4` vertical portrait |
| `src/assets/couple/gallery-1.jpg` | Gallery card #1 | `3:4` or `4:5` vertical |
| `src/assets/couple/gallery-2.jpg` | Gallery card #2 | `3:4` or `4:5` vertical |
| `src/assets/couple/gallery-3.jpg` | Gallery card #3 (if added) | `3:4` or `4:5` vertical |

## Optional Background Music (Shehnai / Instrumental)
1. Place any royalty-free `.mp3` file at: `public/music/wedding.mp3`
2. The site detects it automatically — music begins softly when a guest taps the gold wax seal to open the invite, and shows a mute/unmute disc button in the corner.

## Editing Text, Dates, Venues & Phone Numbers
All invitation text, timings, venues, and WhatsApp RSVP phone number live in one clean file:
- `src/data/weddingData.js`
