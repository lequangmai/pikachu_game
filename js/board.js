const TILE_TYPES = ['🍎','🍊','🍇','🍉','🍓','🍒','🍍','🥝','🥑','🌽','🥕','🥦','🍔','🍕','🍩','🍦','🍭','🍬','🍪','🎂'];

class Board {
    constructor(rows, cols, level) {
        this.rows = rows;
        this.cols = cols;
        this.grid = [];
        this.tilesLeft = rows * cols;
        this.pathfinder = new Pathfinder(this);
        this.generate(level);
    }

    get(r, c) {
        if (r < 0 || r > this.rows + 1 || c < 0 || c > this.cols + 1) return 1; 
        return this.grid[r][c];
    }

    set(r, c, val) {
        if (r >= 0 && r <= this.rows + 1 && c >= 0 && c <= this.cols + 1) {
            this.grid[r][c] = val;
        }
    }

    generate(level) {
        for(let r = 0; r <= this.rows + 1; r++) {
            this.grid[r] = new Array(this.cols + 2).fill(0);
        }

        const maxTypes = Math.min(TILE_TYPES.length, Math.floor((this.rows * this.cols) / 4) + Math.min(level, 10));
        const typesToUse = TILE_TYPES.slice(0, maxTypes);

        let pool = [];
        const totalTiles = this.rows * this.cols;
        for (let i = 0; i < totalTiles; i += 2) {
            const type = typesToUse[(i / 2) % typesToUse.length];
            pool.push(type, type);
        }

        pool.sort(() => Math.random() - 0.5);

        let idx = 0;
        for (let r = 1; r <= this.rows; r++) {
            for (let c = 1; c <= this.cols; c++) {
                this.grid[r][c] = pool[idx++];
            }
        }

        if (!this.checkPlayable()) {
            this.shuffle(false);
        }
    }

    removePair(r1, c1, r2, c2) {
        this.set(r1, c1, 0);
        this.set(r2, c2, 0);
        this.tilesLeft -= 2;
    }

    findPath(r1, c1, r2, c2) {
        if (this.get(r1, c1) !== this.get(r2, c2)) return null;
        if (this.get(r1, c1) === 0) return null;
        return this.pathfinder.findPath(r1, c1, r2, c2);
    }

    getAllPairs() {
        const types = new Map();
        for (let r = 1; r <= this.rows; r++) {
            for (let c = 1; c <= this.cols; c++) {
                const val = this.get(r, c);
                if (val !== 0) {
                    if (!types.has(val)) types.set(val, []);
                    types.get(val).push({r, c});
                }
            }
        }
        return types;
    }

    getAPlayablePair() {
        const types = this.getAllPairs();

        for (const [val, coords] of types.entries()) {
            for (let i = 0; i < coords.length; i++) {
                for (let j = i + 1; j < coords.length; j++) {
                    const p1 = coords[i];
                    const p2 = coords[j];
                    const path = this.pathfinder.findPath(p1.r, p1.c, p2.r, p2.c);
                    if (path) {
                        return {p1, p2, path};
                    }
                }
            }
        }
        return null;
    }

    checkPlayable() {
        return this.getAPlayablePair() !== null;
    }

    shuffle(ensurePlayable = true) {
        const tiles = [];
        for (let r = 1; r <= this.rows; r++) {
            for (let c = 1; c <= this.cols; c++) {
                const val = this.get(r, c);
                if (val !== 0) {
                    tiles.push(val);
                }
            }
        }

        if (tiles.length === 0) return true;

        let attempts = 0;
        let success = false;

        while (!success && attempts < 100) {
            tiles.sort(() => Math.random() - 0.5);
            let idx = 0;
            for (let r = 1; r <= this.rows; r++) {
                for (let c = 1; c <= this.cols; c++) {
                    if (this.get(r, c) !== 0) {
                        this.set(r, c, tiles[idx++]);
                    }
                }
            }
            if (!ensurePlayable || this.checkPlayable()) {
                success = true;
            }
            attempts++;
        }
        return success;
    }
}
