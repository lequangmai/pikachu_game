class Game {
    constructor() {
        this.level = storage.get('level') || 1;
        this.score = storage.get('score') || 0;
        this.maxTimer = 100;
        this.timer = this.maxTimer;
        
        this.board = null;
        this.ui = new UIManager(this);
        
        this.selectedTile = null;
        this.isPlaying = false;
        
        this.comboMulti = 1;
        this.comboResetTimeout = null;
        
        this.lastFrameTime = 0;
        this.animationFrameId = null;

        this.onGameOver = () => {};
        this.onLevelComplete = () => {};
    }

    startLevel() {
        // Difficulty scaling
        const rows = Math.min(6 + Math.floor(this.level / 2), 12);
        const cols = Math.min(8 + Math.floor(this.level / 2), 16);
        this.maxTimer = Math.max(30, 100 - (this.level * 2));
        this.timer = this.maxTimer;

        this.board = new Board(rows, cols, this.level);
        this.ui.renderBoard(this.board);
        this.ui.updateHUD(this.score, this.level, this.maxTimer, this.timer);

        this.isPlaying = true;
        this.selectedTile = null;
        this.comboMulti = 1;
        
        this.lastFrameTime = performance.now();
        this.gameLoop(this.lastFrameTime);
    }

    gameLoop(currentTime) {
        if (!this.isPlaying) return;

        const deltaTime = (currentTime - this.lastFrameTime) / 1000;
        this.lastFrameTime = currentTime;

        this.timer -= deltaTime;
        
        this.ui.updateHUD(this.score, this.level, this.maxTimer, this.timer);

        if (this.timer <= 0) {
            this.handleGameOver();
            return;
        }

        this.animationFrameId = requestAnimationFrame((time) => this.gameLoop(time));
    }

    pause() {
        this.isPlaying = false;
        if (this.animationFrameId) {
            cancelAnimationFrame(this.animationFrameId);
        }
    }

    resume() {
        if (!this.isPlaying && this.timer > 0) {
            this.isPlaying = true;
            this.lastFrameTime = performance.now();
            this.animationFrameId = requestAnimationFrame((time) => this.gameLoop(time));
        }
    }

    handleTileClick(r, c, screenX, screenY) {
        if (!this.isPlaying) return;
        if (this.board.get(r, c) === 0) return;

        audio.playSelect();

        if (!this.selectedTile) {
            this.selectedTile = {r, c};
            this.ui.setActive(r, c, true);
        } else {
            const tr = this.selectedTile.r;
            const tc = this.selectedTile.c;
            
            if (tr === r && tc === c) {
                this.ui.setActive(r, c, false);
                this.selectedTile = null;
                return;
            }

            const path = this.board.findPath(tr, tc, r, c);
            
            if (path) {
                this.board.removePair(tr, tc, r, c);
                this.ui.drawPath(path);
                this.ui.updateBoard(this.board);
                this.ui.clearActive();
                this.selectedTile = null;
                audio.playMatch();

                const pts = Math.max(10, 50 - (path.length * 2)) * this.comboMulti;
                this.score += pts;
                
                this.ui.showFloatingText(`+${pts}`, screenX, screenY, this.comboMulti > 1);

                this.comboMulti++;
                if (this.comboMulti > 5) this.comboMulti = 5;
                if (this.comboResetTimeout) clearTimeout(this.comboResetTimeout);
                this.comboResetTimeout = setTimeout(() => { this.comboMulti = 1; }, 3000);

                this.timer = Math.min(this.maxTimer, this.timer + 2);

                this.ui.updateHUD(this.score, this.level, this.maxTimer, this.timer);

                this.checkWinCondition();
            } else {
                this.ui.setError(r, c);
                this.ui.setError(tr, tc);
                this.ui.setActive(tr, tc, false);
                this.selectedTile = null;
                audio.playError();
                
                this.comboMulti = 1;
            }
        }
    }

    checkWinCondition() {
        if (this.board.tilesLeft === 0) {
            this.pause();
            audio.playWin();
            this.level++;
            storage.set('level', this.level);
            storage.set('score', this.score);
            this.onLevelComplete(this.score);
        } else if (!this.board.checkPlayable()) {
            this.ui.showFloatingText("No moves! Shuffling...", window.innerWidth/2, window.innerHeight/2);
            this.board.shuffle();
            this.ui.updateBoard(this.board);
        }
    }

    handleGameOver() {
        this.pause();
        audio.playLose();
        storage.set('level', 1);
        storage.set('score', 0);
        this.onGameOver(this.score);
    }

    useHint() {
        if (!this.isPlaying) return;
        const pair = this.board.getAPlayablePair();
        if (pair) {
            this.ui.setHint(pair.p1, pair.p2);
            this.score = Math.max(0, this.score - 10);
            this.ui.updateHUD(this.score, this.level, this.maxTimer, this.timer);
        }
    }

    useShuffle() {
        if (!this.isPlaying) return;
        this.board.shuffle(true);
        this.ui.updateBoard(this.board);
        this.score = Math.max(0, this.score - 20);
        this.ui.updateHUD(this.score, this.level, this.maxTimer, this.timer);
    }
}
