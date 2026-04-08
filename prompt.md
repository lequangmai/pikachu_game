You are a senior game engineer and UI/UX expert.

Build a production-quality Pikachu (Onet / connect-2) matching game with clean architecture, optimized performance, and polished UI.

---

## 1. Core Gameplay Logic (CRITICAL)
- Grid size: configurable (default 10x12).
- Tiles are placed in pairs and randomized.
- Player selects 2 identical tiles to match.

### Matching Rules:
- A valid match must satisfy:
  - Same tile type.
  - Can be connected via a path with:
    - Maximum 3 straight segments (2 turns).
    - No obstacles between path nodes.
- Implement a robust pathfinding algorithm:
  - Use BFS or DFS to validate paths.
  - Support edge wrapping paths (optional classic mode).

---

## 2. Game Engine Architecture
- Separate modules:
  - Game Logic (matching, pathfinding, win/lose)
  - Board State Management
  - UI Renderer
  - Input Controller
- Use clean, maintainable, scalable code structure.
- Avoid global variables.
- Use classes or modular functions.

---

## 3. UI/UX Design
- Modern, minimal, polished design.
- Smooth animations:
  - Tile selection
  - Tile removal
  - Line connection drawing
- Visual feedback:
  - Hover effect
  - Selected state
  - Invalid match feedback
- Responsive design (desktop + mobile).

---

## 4. Effects & Feedback
- Sound effects:
  - Match success
  - Error (invalid path)
  - Win / game over
- Optional background music with toggle.
- Subtle animation easing (not abrupt).

---

## 5. Game Systems
### Score System:
- Points per match
- Combo bonus for fast matches

### Timer:
- Countdown timer
- Bonus time on streaks

### Assist Features:
- Hint system (highlight possible pair)
- Shuffle system (rearrange board)
- Ensure shuffle always results in at least one valid move

---

## 6. Level System
- Multiple levels:
  - Increase grid size or complexity
  - Add obstacles (optional advanced mode)
- Difficulty scaling:
  - Reduce time
  - Increase tile variety

---

## 7. Edge Case Handling (IMPORTANT)
- Detect "no possible moves" state:
  - Auto shuffle or notify player
- Prevent selecting same tile twice
- Handle rapid user clicks gracefully
- Ensure no soft-lock state

---

## 8. Performance Optimization
- Efficient rendering (avoid full re-render)
- Use requestAnimationFrame where needed
- Optimize pathfinding (avoid unnecessary recalculation)

---

## 9. Persistence
- Save:
  - Current level
  - Score
  - Settings (sound, music)
- Use localStorage

---

## 10. Tech Stack
- HTML + CSS + Vanilla JavaScript (no heavy frameworks)
- Clean file structure:
  - index.html
  - style.css
  - game.js (or modular JS files)

---

## 11. Deliverables
- Fully working game
- Clean, readable, well-commented code
- Instructions to run locally
- Optional: lightweight assets (icons, sounds)

---

## 12. Visual Style
- Inspired by classic Pikachu PC game (2003)
- But upgraded with modern UI (rounded corners, soft shadows, smooth animation)

---

## 13. Bonus (if possible)
- Add dark mode toggle
- Add pause/resume
- Add simple start menu screen

---

Focus on correctness of matching logic, smooth UX, and clean code quality.
This should feel like a real shipped mini-game, not a prototype.