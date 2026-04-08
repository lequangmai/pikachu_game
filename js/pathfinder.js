const DIRS = [
    {dr: -1, dc: 0}, // UP
    {dr: 1, dc: 0},  // DOWN
    {dr: 0, dc: -1}, // LEFT
    {dr: 0, dc: 1}   // RIGHT
];

class Pathfinder {
    constructor(board) {
        this.board = board;
    }

    findPath(r1, c1, r2, c2) {
        if (r1 === r2 && c1 === c2) return null;
        
        const queue = [];
        const visited = new Map();
        
        const maxR = this.board.rows + 1;
        const maxC = this.board.cols + 1;

        const getStateStr = (r, c, dir) => `${r},${c},${dir}`;

        for (let i = 0; i < 4; i++) {
            const startNode = {
                r: r1,
                c: c1,
                path: [{r: r1, c: c1}],
                dir: i,
                turns: 0
            };
            queue.push(startNode);
            visited.set(getStateStr(r1, c1, i), 0);
        }

        while (queue.length > 0) {
            const current = queue.shift();

            if (current.turns > 2) continue;

            const {r, c, path, dir, turns} = current;

            let nr = r + DIRS[dir].dr;
            let nc = c + DIRS[dir].dc;

            while (nr >= 0 && nr <= maxR && nc >= 0 && nc <= maxC) {
                const targetHit = (nr === r2 && nc === c2);
                const val = this.board.get(nr, nc);

                if (!targetHit && val !== 0) {
                    break;
                }

                const newPath = [...path, {r: nr, c: nc}];

                if (targetHit) {
                    return newPath;
                }

                if (turns < 2) {
                    for (let i = 0; i < 4; i++) {
                        const isCurrentVert = DIRS[dir].dr !== 0;
                        const isNextVert = DIRS[i].dr !== 0;
                        
                        if (isCurrentVert !== isNextVert) {
                            const stateStr = getStateStr(nr, nc, i);
                            const prevTurns = visited.has(stateStr) ? visited.get(stateStr) : Infinity;
                            if (turns + 1 < prevTurns) {
                                visited.set(stateStr, turns + 1);
                                queue.push({
                                    r: nr,
                                    c: nc,
                                    path: newPath,
                                    dir: i,
                                    turns: turns + 1
                                });
                            }
                        }
                    }
                }

                nr += DIRS[dir].dr;
                nc += DIRS[dir].dc;
            }
        }

        return null;
    }
}
