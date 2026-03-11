/**
 * Main Application
 * Mengintegrasikan semua komponen
 */

class TebakBudayaApp {
    constructor() {
        if (!GAME_DATA || !GAME_DATA.questions) {
            console.error("GAME_DATA tidak ditemukan");
            return;
        }
        console.log('🚀 Initializing TebakBudayaApp...');
        console.log('📊 GAME_DATA:', GAME_DATA);
        console.log('📊 Total questions:', GAME_DATA.questions.length);
        
        // Initialize components
        this.data = GAME_DATA;
        this.storage = highscoreStorage;
        this.game = new GameEngine(this.data, this.storage);
        
        // Cache DOM elements
        this.cacheElements();
        
        // Check if all elements exist
        this.validateElements();
        
        // Setup event listeners
        this.setupEventListeners();
        
        // Setup game callbacks
        this.setupGameCallbacks();
        
        // Initialize UI
        this.initializeUI();
        
        console.log('✅ TebakBudayaApp initialized successfully');
    }
    
    cacheElements() {
        console.log('🔍 Caching DOM elements...');
        
        this.elements = {
            // Screens
            welcomeScreen: document.getElementById('welcomeScreen'),
            gameScreen: document.getElementById('gameScreen'),
            gameOverScreen: document.getElementById('gameOverScreen'),
            highscoreScreen: document.getElementById('highscoreScreen'),
            
            // Buttons
            startGameBtn: document.getElementById('startGameBtn'),
            highscoreBtn: document.getElementById('highscoreBtn'),
            saveScoreBtn: document.getElementById('saveScoreBtn'),
            playAgainBtn: document.getElementById('playAgainBtn'),
            backToMenuBtn: document.getElementById('backToMenuBtn'),
            
            // Game elements
            score: document.getElementById('score'),
            currentQuestion: document.getElementById('currentQuestion'),
            totalQuestions: document.getElementById('totalQuestions'),
            timerDisplay: document.getElementById('timerDisplay'),
            timerBar: document.getElementById('timerBar'),
            questionImage: document.getElementById('questionImage'),
            clueText: document.getElementById('clueText'),
            optionsContainer: document.getElementById('optionsContainer'),
            currentClue: document.getElementById('currentClue'),
            
            // Game over
            gameOverIcon: document.getElementById('gameOverIcon'),
            gameOverMessage: document.getElementById('gameOverMessage'),
            finalScore: document.getElementById('finalScore'),
            playerName: document.getElementById('playerName'),
            
            // Highscore
            highscoreList: document.getElementById('highscoreList')
        };
        
        // Log which elements are found/missing
        for (let [key, element] of Object.entries(this.elements)) {
            if (element) {
                console.log(`  ✅ ${key} found`);
            } else {
                console.warn(`  ⚠️ ${key} NOT found`);
            }
        }
    }
    
    validateElements() {
        const requiredElements = [
            'welcomeScreen', 'gameScreen', 'gameOverScreen', 'highscoreScreen',
            'startGameBtn', 'highscoreBtn', 'score', 'currentQuestion', 
            'totalQuestions', 'timerDisplay', 'timerBar', 'clueText',
            'optionsContainer', 'currentClue', 'finalScore', 'playerName'
        ];
        
        const missing = requiredElements.filter(key => !this.elements[key]);
        
        if (missing.length > 0) {
            console.error('❌ Missing required elements:', missing);
        } else {
            console.log('✅ All required elements present');
        }
    }
    
    setupEventListeners() {
        console.log('🔗 Setting up event listeners...');
        
        if (this.elements.startGameBtn) {
            this.elements.startGameBtn.addEventListener('click', () => this.startGame());
            console.log('  ✅ startGameBtn listener added');
        }
        
        if (this.elements.highscoreBtn) {
            this.elements.highscoreBtn.addEventListener('click', () => this.showHighscores());
            console.log('  ✅ highscoreBtn listener added');
        }
        
        if (this.elements.saveScoreBtn) {
            this.elements.saveScoreBtn.addEventListener('click', () => this.saveScore());
            console.log('  ✅ saveScoreBtn listener added');
        }
        
        if (this.elements.playAgainBtn) {
            this.elements.playAgainBtn.addEventListener('click', () => this.playAgain());
            console.log('  ✅ playAgainBtn listener added');
        }
        
        if (this.elements.backToMenuBtn) {
            this.elements.backToMenuBtn.addEventListener('click', () => this.showWelcome());
            console.log('  ✅ backToMenuBtn listener added');
        }
        
        if (this.elements.playerName) {
            this.elements.playerName.addEventListener('input', (e) => {
                e.target.value = e.target.value.replace(/[<>{}]/g, '');
            });
            console.log('  ✅ playerName input listener added');
        }
    }
    
    setupGameCallbacks() {
        console.log('🎯 Setting up game callbacks...');
        
        this.game.onGameOver = (result) => {
            console.log('Game over event:', result);
            this.showGameOver(result);
        };
        
        this.game.onScoreUpdate = (score) => {
            if (this.elements.score) {
                this.elements.score.textContent = score;
            }
        };
        
        this.game.onTimeUpdate = (timeLeft) => {
            this.updateTimer(timeLeft);
        };
        
        console.log('  ✅ Game callbacks set');
    }
    
    initializeUI() {
        console.log('🎨 Initializing UI...');
        this.showWelcome();
        
        if (this.elements.totalQuestions) {
            this.elements.totalQuestions.textContent = this.data.metadata.totalQuestions;
        }
        
        // Load highscores from storage
        this.storage.getAll();
        
        console.log('  ✅ UI initialized');
    }
    
    showWelcome() {
        console.log('🏠 Showing welcome screen');
        this.hideAllScreens();
        if (this.elements.welcomeScreen) {
            this.elements.welcomeScreen.classList.add('active');
        }
    }
    
    startGame() {
        console.log('🎮 Starting game...');
        
        // Reset game state
        this.game.init();
        
        // Show game screen
        this.hideAllScreens();
        if (this.elements.gameScreen) {
            this.elements.gameScreen.classList.add('active');
        }
        
        // Load first question
        this.loadQuestion();
        
        console.log('  ✅ Game started');
    }
    
    loadQuestion() {
        console.log('📖 Loading question...');
        
        this.game.clearTimers();
        const question = this.game.loadQuestion();
        
        if (!question) {
            console.error('❌ No question loaded');
            return;
        }
        
        console.log('  Current question:', question);
        
        // Update UI with question data
        if (this.elements.currentQuestion) {
            this.elements.currentQuestion.textContent = this.game.currentQuestionIndex + 1;
        }
        
        if (this.elements.clueText) {
            this.elements.clueText.textContent = question.clues[0];
        }
        
        if (this.elements.currentClue) {
            this.elements.currentClue.textContent = '1';
        }
        
        // Update image (placeholder for now)
        if (this.elements.questionImage) {
            this.elements.questionImage.innerHTML = `
                <img src="${question.image}" 
                    class="img-fluid rounded shadow"
                    style="max-height:220px">
            `;
        }
        
        // Render options
        this.renderOptions(question.options);
        
        // Reset and start timer
        this.resetTimer();
        this.game.startTimer();
        
        // Setup clue rotation
        this.setupClueRotation(question.clues);
        
        console.log('  ✅ Question loaded');
    }
    
    renderOptions(options) {
    console.log('🎯 Rendering options:', options);

        if (!this.elements.optionsContainer) {
            console.error('❌ optionsContainer not found');
            return;
        }

        // ACak urutan jawaban
        const shuffledOptions = [...options].sort(() => Math.random() - 0.5);

        // Clear container
        this.elements.optionsContainer.innerHTML = '';

        // Render options
        shuffledOptions.forEach((option, index) => {
            const button = document.createElement('button');
            button.className = 'btn btn-outline-primary option-btn w-100 mb-2';
            button.textContent = option;
            button.setAttribute('data-option', option);
            button.setAttribute('data-index', index);

            button.addEventListener('click', (e) => this.handleOptionClick(e));

            this.elements.optionsContainer.appendChild(button);
        });

        console.log(`✅ ${shuffledOptions.length} options rendered`);
    }
    handleOptionClick(event) {
        const button = event.target;
        const selectedOption = button.getAttribute('data-option');
        
        console.log('👆 Option clicked:', selectedOption);
        
        // Disable all options
        this.disableOptions();
        
        // Check answer
        const result = this.game.checkAnswer(selectedOption);
        
        console.log('  Result:', result);
        
        if (result) {
            // Visual feedback
            if (result.isCorrect) {
                button.classList.add('correct');
                this.showFeedback(`✅ ${result.message}`, 'success');
            } else {
                button.classList.add('incorrect');
                this.showFeedback(`❌ ${result.message}`, 'danger');
                
                // Highlight correct answer
                this.highlightCorrectAnswer(result.correct);
            }
            
            // Move to next question after delay
            setTimeout(() => {
                if (this.game.gameActive) {
                    const nextQuestion = this.game.nextQuestion();
                    if (nextQuestion) {
                        this.loadQuestion();
                    } else {
                        // Game ended
                        console.log('Game ended - no more questions');
                    }
                }
            }, 1500);
        }
    }
    
    highlightCorrectAnswer(correctAnswer) {
        const buttons = this.elements.optionsContainer.children;
        for (let button of buttons) {
            if (button.getAttribute('data-option') === correctAnswer) {
                button.classList.add('correct');
                break;
            }
        }
    }
    
    disableOptions() {
        const buttons = this.elements.optionsContainer.children;
        for (let button of buttons) {
            button.disabled = true;
        }
    }
    
    enableOptions() {
        const buttons = this.elements.optionsContainer.children;
        for (let button of buttons) {
            button.disabled = false;
            button.classList.remove('correct', 'incorrect');
        }
    }
    
    setupClueRotation(clues) {
        console.log('⏰ Setting up clue rotation...');
        
        // Clear existing interval
        if (this.game.clueInterval) {
            clearInterval(this.game.clueInterval);
        }
        
        // Set new interval
        this.game.clueInterval = setInterval(() => {
            if (this.game.clueIndex < clues.length - 1 && this.game.gameActive) {
                const newIndex = this.game.nextClue();
                
                if (this.elements.clueText) {
                    this.elements.clueText.textContent = clues[newIndex];
                }
                
                if (this.elements.currentClue) {
                    this.elements.currentClue.textContent = newIndex + 1;
                }
                
                console.log(`  Clue ${newIndex + 1}: ${clues[newIndex]}`);
            } else {
                clearInterval(this.game.clueInterval);
            }
        }, 3000);
        
        console.log('  ✅ Clue rotation set');
    }
    
    resetTimer() {
        if (this.elements.timerBar) {
            this.elements.timerBar.style.width = '100%';
            this.elements.timerBar.className = 'progress-bar bg-success';
        }
        
        if (this.elements.timerDisplay) {
            this.elements.timerDisplay.textContent = `${this.game.timeLeft}s`;
        }
    }
    
    updateTimer(timeLeft) {
        const percentage = Math.max(
            0,
            (timeLeft / this.data.metadata.timePerQuestion) * 100
        );
        
        if (this.elements.timerBar) {
            this.elements.timerBar.style.width = percentage + '%';
            
            // Change color based on time left
            if (percentage <= 25) {
                this.elements.timerBar.className = 'progress-bar bg-danger';
            } else if (percentage <= 50) {
                this.elements.timerBar.className = 'progress-bar bg-warning';
            }
        }
        
        if (this.elements.timerDisplay) {
            this.elements.timerDisplay.textContent = timeLeft + 's';
        }
    }
    
    showGameOver(result) {
        console.log('🎯 Game over:', result);
        
        this.hideAllScreens();
        
        if (this.elements.gameOverScreen) {
            this.elements.gameOverScreen.classList.add('active');
        }
        
        if (this.elements.finalScore) {
            this.elements.finalScore.textContent = result.score;
        }
        
        if (result.isWin) {
            if (this.elements.gameOverIcon) {
                this.elements.gameOverIcon.className = 'fas fa-trophy fa-4x text-warning';
            }
            if (this.elements.gameOverMessage) {
                this.elements.gameOverMessage.textContent = 'Selamat! Kamu Menang! 🏆';
            }
        } else {
            if (this.elements.gameOverIcon) {
                this.elements.gameOverIcon.className = 'fas fa-times-circle fa-4x text-danger';
            }
            if (this.elements.gameOverMessage) {
                this.elements.gameOverMessage.textContent = 'Game Over!';
            }
        }
        
        if (this.elements.playerName) {
            this.elements.playerName.value = '';
        }
    }
    
    saveScore() {
        const name = this.elements.playerName ? this.elements.playerName.value.trim() : '';
        
        if (!name) {
            this.showFeedback('⚠️ Masukkan nama kamu!', 'warning');
            return;
        }
        
        const success = this.storage.save(name, this.game.score);
        
        if (success) {
            this.showFeedback('✅ Skor berhasil disimpan!', 'success');
            setTimeout(() => {
                this.showHighscores();
            }, 1500);
        } else {
            this.showFeedback('❌ Gagal menyimpan skor', 'danger');
        }
    }
    
    showHighscores() {
        console.log('🏆 Showing highscores');
        
        this.hideAllScreens();
        
        if (this.elements.highscoreScreen) {
            this.elements.highscoreScreen.classList.add('active');
        }
        
        const highscores = this.storage.getAll();
        this.renderHighscores(highscores);
    }
    
    renderHighscores(highscores) {
        if (!this.elements.highscoreList) return;
        
        if (highscores.length === 0) {
            this.elements.highscoreList.innerHTML = `
                <div class="text-center p-4">
                    <i class="fas fa-trophy fa-3x text-muted mb-3"></i>
                    <p class="text-muted">Belum ada skor tersimpan</p>
                </div>
            `;
            return;
        }
        
        this.elements.highscoreList.innerHTML = highscores.map((score, index) => {
            const badgeClass = index === 0 ? 'bg-warning' : 
                              index === 1 ? 'bg-secondary' : 
                              index === 2 ? 'bg-danger' : 'bg-info';
            
            return `
                <div class="list-group-item">
                    <div>
                        <span class="badge ${badgeClass} me-2">${index + 1}</span>
                        <span class="fw-bold">${score.name}</span>
                    </div>
                    <div>
                        <span class="badge bg-primary">${score.score} poin</span>
                        <small class="text-muted ms-2">${score.formattedDate || ''}</small>
                    </div>
                </div>
            `;
        }).join('');
    }
    
    playAgain() {
        console.log('🔄 Playing again');
        this.game.reset();
        this.startGame();
    }
    
    hideAllScreens() {
        const screens = [
            this.elements.welcomeScreen,
            this.elements.gameScreen,
            this.elements.gameOverScreen,
            this.elements.highscoreScreen
        ];
        
        screens.forEach(screen => {
            if (screen) {
                screen.classList.remove('active');
            }
        });
    }
    
    showFeedback(message, type = 'info') {
        console.log(`📢 Feedback: ${message} (${type})`);
        
        // Create toast element
        const toast = document.createElement('div');
        toast.className = `toast align-items-center text-white bg-${type} border-0`;
        toast.setAttribute('role', 'alert');
        toast.setAttribute('aria-live', 'assertive');
        toast.setAttribute('aria-atomic', 'true');
        
        toast.innerHTML = `
            <div class="d-flex">
                <div class="toast-body">
                    ${message}
                </div>
                <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
            </div>
        `;
        
        // Add to container
        const container = document.getElementById('toastContainer') || document.body;
        if (container) {
            container.appendChild(toast);
            
            // Initialize and show
            const bsToast = new bootstrap.Toast(toast, { delay: 3000 });
            bsToast.show();
            
            // Remove after hide
            toast.addEventListener('hidden.bs.toast', () => {
                toast.remove();
            });
        } else {
            // Fallback to alert if toast container not found
            alert(message);
        }
    }
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    console.log('📄 DOM Content Loaded');
    
    // Small delay to ensure everything is ready
    setTimeout(() => {
        console.log('🚀 Creating TebakBudayaApp instance...');
        window.app = new TebakBudayaApp();
    }, 100);
});

console.log('📁 app.js loaded');