class StorageManager {
    constructor() {
        this.PREFIX = 'pikachu_';
        this.defaults = {
            sfx: true,
            music: true,
            theme: 'dark',
            level: 1,
            score: 0
        };
    }

    get(key) {
        const val = localStorage.getItem(this.PREFIX + key);
        if (val === null) return this.defaults[key];
        try {
            return JSON.parse(val);
        } catch (e) {
            return val;
        }
    }

    set(key, value) {
        localStorage.setItem(this.PREFIX + key, JSON.stringify(value));
    }
}

const storage = new StorageManager();
