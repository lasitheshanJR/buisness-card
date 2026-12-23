# Family Photos Folder

Drop your own birthday & family photos right into this folder (`assets/photos/`)!

## Default Starter Images
- `hero.png` — Main full-screen opening birthday banner
- `chapter-mom.png` — Mom's chapter main portrait
- `chapter-father.png` — Father's chapter main portrait
- `chapter-sister.png` — Sister's chapter main portrait
- `chapter-brother.png` — Brother's chapter main portrait
- `gallery-1.png` to `gallery-4.png` — Starter memory album photos

## How to Add Many Photos (10, 30, 100+)
1. Copy your photos into `assets/photos/` (e.g., `mom-2.jpg`, `dad-beach.jpg`, `sis-wedding.jpg`, `bro-trip.jpg`).
2. Open `js/data/story.js` and add them to:
   - Any chapter's `photos: [...]` list (Mom, Father, Sister, or Brother)
   - The `gallery: [...]` list for the full Memory Album (supports category filtering + Polaroid table view + fullscreen lightbox!)
3. **Quick preview without coding:** Open `index.html`, click **"+ Add Photos"** in the Memory Album (or drag & drop photos onto the album box), or click **"Personalize"** in the top bar to edit names, dates, and wishes live — then click **"Download story.js"** to save your updated file into `js/data/story.js`!
