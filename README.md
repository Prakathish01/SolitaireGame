# 🔥 Fire & Blood Solitaire

A Game of Thrones–themed Klondike Solitaire, fully playable in any browser.  
No installation, no dependencies — just open `index.html`.

---

## 🃏 How to Play

Standard Klondike Solitaire rules:
- Build four foundation piles (♥ ♦ ♣ ♠) from Ace to King.
- In the tableau, stack cards in **alternating colours**, descending rank.
- Click the stock pile to draw cards (Turn 1 or Turn 3 mode).
- Drag cards between columns or to foundations.
- **Double-click** a card to auto-move it to the foundation if valid.

---

## 🎮 Controls

| Action | How |
|--------|-----|
| Draw from stock | Click the deck |
| Move card | Drag & drop |
| Auto-move to foundation | Double-click card |
| Undo | ↩ Undo button or **Ctrl+Z** |
| New game | ⚔ New button or **N** |
| Draw from stock | **Space bar** |
| Toggle music | 🎵 Music button |
| Switch Turn 1 / Turn 3 | T1 / T3 buttons (restarts game) |

---

## 📁 File Structure

```
solitaire/
├── index.html          ← Main game (open this)
└── assets/
    ├── king.svg        ← Replace with your King image
    ├── queen.svg       ← Replace with your Queen image
    └── jack.svg        ← Replace with your Jack image
```

---

## 🖼️ Custom Face Card Images

The game loads face card images from `assets/king.svg`, `assets/queen.svg`, and `assets/jack.svg`.

**To use your own images:**
1. Place your image files in the `assets/` folder.
2. Name them `king.svg` (or `.png`, `.jpg`, `.webp`).
3. Update the `FACE_SRC` object near the top of the `<script>` in `index.html`:

```js
const FACE_SRC = {
  J: 'assets/jack.png',
  Q: 'assets/queen.png',
  K: 'assets/king.png'
};
```

If an image fails to load, the game gracefully falls back to an emoji (⚔️ 👑 🐲).

---

## ✨ Features

- 🔥 **Fire-themed** animated background with rising ember particles  
- 🐉 **Game of Thrones aesthetic** — dragon card backs, Cinzel typography, gold & ember palette  
- ⏱️ **Live timer** and **score tracker**  
- ↩ **Unlimited undo** (up to 80 moves)  
- 🎵 **Ambient fire-drone music** via Web Audio API (no files needed)  
- 🎆 **Firecracker fireworks** on winning  
- 📱 **Responsive** — works on mobile with touch drag support  
- ⌨️ Keyboard shortcuts  
- Turn 1 & Turn 3 modes  

---

## 🔊 Scoring

| Action | Points |
|--------|--------|
| Card to foundation | +10 |
| Card to tableau | +5 per card |
| Flip face-down card | +5 |
| Deck reset (Turn 3) | −100 |

---

*"Fire and Blood"*
