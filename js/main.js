document.addEventListener('DOMContentLoaded', () => {
    const game = new Game();

    const hud = document.getElementById('hud');
    const boardContainer = document.getElementById('board-container');
    
    const screenStart = document.getElementById('screen-start');
    const screenSettings = document.getElementById('screen-settings');
    const screenPause = document.getElementById('screen-pause');
    const screenGameOver = document.getElementById('screen-gameover');
    const screenLevelComplete = document.getElementById('screen-level-complete');

    const btnStart = document.getElementById('btn-start');
    const btnSettingsOpen = document.getElementById('btn-settings-open');
    const btnSettingsClose = document.getElementById('btn-settings-close');
    
    const btnPause = document.getElementById('btn-pause');
    const btnResume = document.getElementById('btn-resume');
    const btnQuit = document.getElementById('btn-quit');
    
    const btnRetry = document.getElementById('btn-retry');
    const btnMenu = document.getElementById('btn-menu');
    const btnNextLevel = document.getElementById('btn-next-level');

    const btnHint = document.getElementById('btn-hint');
    const btnShuffle = document.getElementById('btn-shuffle');

    const toggleSfx = document.getElementById('toggle-sfx');
    const toggleMusic = document.getElementById('toggle-music');
    const toggleTheme = document.getElementById('toggle-theme');

    toggleSfx.checked = storage.get('sfx');
    toggleMusic.checked = storage.get('music');
    toggleTheme.checked = storage.get('theme') === 'dark';

    const updateTheme = () => {
        document.documentElement.setAttribute('data-theme', storage.get('theme'));
    };
    updateTheme();

    toggleSfx.addEventListener('change', (e) => storage.set('sfx', e.target.checked));
    toggleMusic.addEventListener('change', (e) => storage.set('music', e.target.checked));
    toggleTheme.addEventListener('change', (e) => {
        storage.set('theme', e.target.checked ? 'dark' : 'light');
        updateTheme();
    });

    const showScreen = (screen) => {
        [screenStart, screenSettings, screenPause, screenGameOver, screenLevelComplete].forEach(s => {
            s.classList.add('hidden');
            s.classList.remove('visible');
        });
        if (screen) {
            screen.classList.remove('hidden');
            setTimeout(() => screen.classList.add('visible'), 10);
        }
    };

    const startGameMode = () => {
        hud.classList.remove('hidden');
        boardContainer.classList.remove('hidden');
        showScreen(null);
        audio.init();
        game.startLevel();
    };

    btnStart.addEventListener('click', () => {
        audio.init();
        audio.resume();
        game.level = storage.get('level') || 1;
        game.score = storage.get('score') || 0;
        startGameMode();
    });

    btnSettingsOpen.addEventListener('click', () => showScreen(screenSettings));
    btnSettingsClose.addEventListener('click', () => showScreen(screenStart));

    btnPause.addEventListener('click', () => {
        game.pause();
        showScreen(screenPause);
    });

    btnResume.addEventListener('click', () => {
        showScreen(null);
        game.resume();
    });

    btnQuit.addEventListener('click', () => {
        hud.classList.add('hidden');
        boardContainer.classList.add('hidden');
        showScreen(screenStart);
    });

    btnRetry.addEventListener('click', () => {
        game.score = 0;
        startGameMode();
    });

    btnMenu.addEventListener('click', () => {
        hud.classList.add('hidden');
        boardContainer.classList.add('hidden');
        showScreen(screenStart);
    });

    btnNextLevel.addEventListener('click', () => {
        startGameMode();
    });

    btnHint.addEventListener('click', () => {
        game.useHint();
    });

    btnShuffle.addEventListener('click', () => {
        game.useShuffle();
    });

    window.addEventListener('keydown', (e) => {
        if (!game.isPlaying) return;
        if (e.key.toLowerCase() === 'h') game.useHint();
        if (e.key.toLowerCase() === 's') game.useShuffle();
        if (e.key.toLowerCase() === 'p' || e.key === 'Escape') {
            game.pause();
            showScreen(screenPause);
        }
    });

    game.onGameOver = (score) => {
        document.getElementById('final-score').innerText = score;
        showScreen(screenGameOver);
        hud.classList.add('hidden');
    };

    game.onLevelComplete = (score) => {
        document.getElementById('level-score').innerText = score;
        showScreen(screenLevelComplete);
    };
});
