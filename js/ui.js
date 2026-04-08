class UIManager {
    constructor(game) {
        this.game = game;
        this.bindElements();
        this.boardWidth = 0;
        this.boardHeight = 0;
    }

    bindElements() {
        this.boardEl = document.getElementById('game-board');
        this.linesSvg = document.getElementById('lines-svg');
        this.scoreEl = document.getElementById('score-display');
        this.levelEl = document.getElementById('level-display');
        this.timerFill = document.getElementById('timer-fill');
        this.feedbackLayer = document.getElementById('feedback-layer');
        this.tiles = [];
    }

    renderBoard(board) {
        this.boardEl.innerHTML = '';
        this.linesSvg.innerHTML = '';
        this.tiles = [];

        const maxW = this.boardEl.parentElement.clientWidth - 20;
        const maxH = this.boardEl.parentElement.clientHeight - 20;
        const tileSize = Math.min(Math.floor(maxW / (board.cols + 2)), Math.floor(maxH / (board.rows + 2)), 60);

        this.boardEl.style.gridTemplateRows = `repeat(${board.rows + 2}, ${tileSize}px)`;
        this.boardEl.style.gridTemplateColumns = `repeat(${board.cols + 2}, ${tileSize}px)`;

        for (let r = 0; r <= board.rows + 1; r++) {
            this.tiles[r] = [];
            for (let c = 0; c <= board.cols + 1; c++) {
                const val = board.get(r, c);
                const tile = document.createElement('div');
                tile.className = 'tile';
                
                if (val !== 0) {
                    tile.innerText = val;
                } else {
                    tile.classList.add('empty');
                }

                if (r === 0 || r === board.rows + 1 || c === 0 || c === board.cols + 1) {
                    tile.classList.add('empty');
                    tile.style.visibility = 'hidden';
                }

                tile.dataset.r = r;
                tile.dataset.c = c;

                tile.addEventListener('click', (e) => {
                    const rect = tile.getBoundingClientRect();
                    this.game.handleTileClick(r, c, rect.left + rect.width/2, rect.top + rect.height/2);
                });

                this.tiles[r][c] = tile;
                this.boardEl.appendChild(tile);
            }
        }
    }

    updateBoard(board) {
        for (let r = 1; r <= board.rows; r++) {
            for (let c = 1; c <= board.cols; c++) {
                const val = board.get(r, c);
                const tile = this.tiles[r][c];
                
                if (val === 0 && !tile.classList.contains('empty')) {
                    tile.classList.add('removing');
                    setTimeout(() => {
                        tile.innerText = '';
                        tile.classList.add('empty');
                        tile.classList.remove('removing', 'active', 'hinted');
                    }, 300);
                } else if (val !== 0) {
                    tile.innerText = val;
                    tile.classList.remove('empty', 'removing');
                }
            }
        }
    }

    setActive(r, c, isActive) {
        if (!this.tiles[r] || !this.tiles[r][c]) return;
        if (isActive) {
            this.tiles[r][c].classList.add('active');
        } else {
            this.tiles[r][c].classList.remove('active');
        }
    }

    setError(r, c) {
        if (!this.tiles[r] || !this.tiles[r][c]) return;
        const t = this.tiles[r][c];
        t.classList.add('error');
        setTimeout(() => t.classList.remove('error'), 400);
    }

    setHint(p1, p2) {
        if (!p1 || !p2) return;
        this.tiles[p1.r][p1.c].classList.add('hinted');
        this.tiles[p2.r][p2.c].classList.add('hinted');
        setTimeout(() => {
            if(this.tiles[p1.r] && this.tiles[p1.r][p1.c]) this.tiles[p1.r][p1.c].classList.remove('hinted');
            if(this.tiles[p2.r] && this.tiles[p2.r][p2.c]) this.tiles[p2.r][p2.c].classList.remove('hinted');
        }, 2000);
    }

    clearActive() {
        document.querySelectorAll('.tile.active').forEach(t => t.classList.remove('active'));
    }

    updateHUD(score, level, maxTime, currentTime) {
        this.scoreEl.innerText = score;
        this.levelEl.innerText = level;
        
        const perc = Math.max(0, (currentTime / maxTime) * 100);
        this.timerFill.style.width = perc + '%';
        if (perc < 20) {
            this.timerFill.classList.add('danger');
        } else {
            this.timerFill.classList.remove('danger');
        }
    }

    drawPath(path) {
        if (!path || path.length < 2) return;
        
        const svgRect = this.linesSvg.getBoundingClientRect();
        const ptStr = path.map(p => {
            const tile = this.tiles[p.r][p.c];
            const rect = tile.getBoundingClientRect();
            const x = rect.left + rect.width / 2 - svgRect.left;
            const y = rect.top + rect.height / 2 - svgRect.top;
            return `${x},${y}`;
        }).join(' L ');

        const pathEl = document.createElementNS("http://www.w3.org/2000/svg", "path");
        pathEl.setAttribute('d', 'M ' + ptStr);
        pathEl.setAttribute('class', 'match-line');
        this.linesSvg.appendChild(pathEl);

        setTimeout(() => {
            pathEl.remove();
        }, 400);
    }

    showFloatingText(text, x, y, isCombo = false) {
        const el = document.createElement('div');
        el.className = `floating-text ${isCombo ? 'combo' : ''}`;
        el.innerText = text;
        el.style.left = x + 'px';
        el.style.top = y + 'px';
        this.feedbackLayer.appendChild(el);
        setTimeout(() => el.remove(), 1000);
    }
}
