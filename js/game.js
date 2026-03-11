/**
 * Game Engine untuk Tebak Budaya
 * Mengelola semua logika permainan
 */

class GameEngine {
    constructor(data, storage) {
        this.data = data;
        this.storage = storage;
        
        // Game state
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.clueIndex = 0;
        this.timeLeft = data.metadata.timePerQuestion;
        this.gameActive = false;
        this.questions = [];
        
        // Timer
        this.timer = null;
        this.clueInterval = null;
        
        // DOM Elements
        this.elements = {};
        
        // Callbacks
        this.onGameOver = null;
        this.onScoreUpdate = null;
        this.onTimeUpdate = null;
    }
    
    /**
     * Initialize game dengan questions
     */
    init(questions = null) {
        // Shuffle questions jika diperlukan
        this.questions = questions || this.data.shuffleQuestions();
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.clueIndex = 0;
        this.timeLeft = this.data.metadata.timePerQuestion;
        this.gameActive = true;
        
        this.updateScore();
    }
    
    /**
     * Load question berdasarkan index
     */
    loadQuestion() {
        if (!this.gameActive) return null;
        
        if (this.currentQuestionIndex >= this.questions.length) {
            this.endGame(true);
            return null;
        }
        
        const question = this.questions[this.currentQuestionIndex];
        this.clueIndex = 0;
        this.timeLeft = this.data.metadata.timePerQuestion;
        
        // Reset timers
        this.clearTimers();
        
        return question;
    }
    
    /**
     * Start timer untuk question saat ini
     */
    startTimer() {
        if (!this.gameActive) return;
        
        this.timer = setInterval(() => {
            this.timeLeft--;
            
            // Trigger callback
            if (this.onTimeUpdate) {
                this.onTimeUpdate(this.timeLeft);
            }
            
            if (this.timeLeft <= 0) {
                this.handleTimeout();
            }
        }, 1000);
    }
    
    /**
     * Handle ketika waktu habis
     */
    handleTimeout() {
        this.clearTimers();

        this.currentQuestionIndex++;

        if (this.currentQuestionIndex >= this.questions.length) {
            this.endGame();
        } else {
            if (this.onTimeUpdate) {
                this.onTimeUpdate(0);
            }
        }
    }
    
    /**
     * Check jawaban user
     * @param {string} selectedOption - Jawaban yang dipilih
     * @returns {Object} Result object
     */
    checkAnswer(selectedOption) {
        if (!this.gameActive) return null;
        
        const question = this.questions[this.currentQuestionIndex];
        const isCorrect = selectedOption === question.correct;
        
        let points = 0;
        let result = {
            isCorrect,
            selectedOption,
            correct: question.correct,
            points: 0,
            message: ''
        };
        
        if (isCorrect) {
            // Hitung poin berdasarkan clue index
            points = this.data.metadata.pointsPerClue[this.clueIndex];
            this.score += points;
            
            result.points = points;
            result.message = `Benar! +${points} poin`;
            
            // Update score
            this.updateScore();
        } else {
            result.message = 'Salah!';
        }
        
        // Stop timers
        this.clearTimers();
        
        return result;
    }
    
    /**
     * Move to next question
     */
    nextQuestion() {
        this.currentQuestionIndex++;
        
        if (this.currentQuestionIndex >= this.questions.length) {
            this.endGame(true);
            return null;
        }
        
        return this.loadQuestion();
    }
    
    /**
     * End the game
     * @param {boolean} isWin - Apakah player menang
     */
    endGame(isWin = false) {
        this.gameActive = false;
        this.clearTimers();
        
        if (this.onGameOver) {
            this.onGameOver({
                score: this.score,
                isWin,
                totalQuestions: this.questions.length,
                correctAnswers: this.getCorrectAnswers()
            });
        }
    }
    
    /**
     * Hitung jumlah jawaban benar
     */
    getCorrectAnswers() {
        // Implementasi sederhana, bisa dikembangkan
        return Math.floor(this.score / 30); // Asumsi maks 30 poin per soal
    }
    
    /**
     * Update clue ke index berikutnya
     */
    nextClue() {
        if (this.clueIndex < this.data.metadata.pointsPerClue.length - 1) {
            this.clueIndex++;
        }
        return this.clueIndex;
    }
    
    /**
     * Clear semua interval
     */
    clearTimers() {
        if (this.timer) {
            clearInterval(this.timer);
            this.timer = null;
        }
        
        if (this.clueInterval) {
            clearInterval(this.clueInterval);
            this.clueInterval = null;
        }
    }
    
    /**
     * Update score dan trigger callback
     */
    updateScore() {
        if (this.onScoreUpdate) {
            this.onScoreUpdate(this.score);
        }
    }
    
    /**
     * Reset game state
     */
    reset() {
        this.clearTimers();
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.clueIndex = 0;
        this.timeLeft = this.data.metadata.timePerQuestion;
        this.gameActive = false;
        this.questions = this.data.shuffleQuestions();
        
        this.updateScore();
    }
    
    /**
     * Pause game (untuk testing)
     */
    pause() {
        this.clearTimers();
    }
    
    /**
     * Resume game
     */
    resume() {
        if (this.gameActive) {
            this.startTimer();
        }
    }
    
    /**
     * Get current question
     */
    getCurrentQuestion() {
        if (this.currentQuestionIndex >= this.questions.length) {
            return null;
        }
        return this.questions[this.currentQuestionIndex];
    }
    
    /**
     * Get progress percentage
     */
    getProgress() {
        return ((this.currentQuestionIndex + 1) / this.questions.length) * 100;
    }
    
    /**
     * Get remaining time percentage
     */
    getTimePercentage() {
        return (this.timeLeft / this.data.metadata.timePerQuestion) * 100;
    }
}