/**
 * Storage Manager untuk Highscore
 * Mengelola penyimpanan data di localStorage
 */

class HighscoreStorage {
    constructor() {
        this.STORAGE_KEY = 'tebakBudayaHighscores';
        this.MAX_ITEMS = 5;
    }
    
    /**
     * Mendapatkan semua highscore
     * @returns {Array} Array of highscore objects
     */
    getAll() {
        try {
            const data = localStorage.getItem(this.STORAGE_KEY);
            return data ? JSON.parse(data) : [];
        } catch (error) {
            console.error('Error reading from localStorage:', error);
            return [];
        }
    }
    
    /**
     * Menyimpan highscore baru
     * @param {string} name - Nama pemain
     * @param {number} score - Skor yang dicapai
     * @returns {boolean} Success status
     */
    save(name, score) {
        try {
            // Validasi input
            if (!name || typeof name !== 'string' || name.trim() === '') {
                throw new Error('Nama tidak valid');
            }
            
            if (typeof score !== 'number' || score < 0) {
                throw new Error('Skor tidak valid');
            }
            
            // Bersihkan nama
            const cleanName = this.sanitizeName(name);
            
            // Buat entry baru
            const newEntry = {
                id: this.generateId(),
                name: cleanName,
                score: score,
                date: new Date().toISOString(),
                formattedDate: this.formatDate(new Date())
            };
            
            // Ambil data existing
            let highscores = this.getAll();
            
            // Tambahkan entry baru
            highscores.push(newEntry);
            
            // Urutkan berdasarkan skor (descending)
            highscores.sort((a, b) => b.score - a.score);
            
            // Ambil hanya top MAX_ITEMS
            highscores = highscores.slice(0, this.MAX_ITEMS);
            
            // Simpan kembali
            localStorage.setItem(this.STORAGE_KEY, JSON.stringify(highscores));
            
            return true;
        } catch (error) {
            console.error('Error saving to localStorage:', error);
            return false;
        }
    }
    
    /**
     * Menghapus semua highscore
     */
    clear() {
        localStorage.removeItem(this.STORAGE_KEY);
    }
    
    /**
     * Mendapatkan skor tertinggi
     * @returns {number} Skor tertinggi
     */
    getTopScore() {
        const highscores = this.getAll();
        return highscores.length > 0 ? highscores[0].score : 0;
    }
    
    /**
     * Cek apakah skor masuk top 5
     * @param {number} score - Skor yang dicek
     * @returns {boolean}
     */
    isTopScore(score) {
        const highscores = this.getAll();
        
        // Jika kurang dari 5, pasti masuk
        if (highscores.length < this.MAX_ITEMS) {
            return true;
        }
        
        // Cek apakah lebih besar dari skor terendah di top 5
        const lowestTopScore = highscores[highscores.length - 1].score;
        return score > lowestTopScore;
    }
    
    /**
     * Generate unique ID
     * @returns {string} Unique ID
     */
    generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    }
    
    /**
     * Membersihkan nama dari karakter berbahaya
     * @param {string} name - Nama asli
     * @returns {string} Name yang sudah dibersihkan
     */
    sanitizeName(name) {
        return name
            .trim()
            .replace(/[<>{}]/g, '') // Hapus karakter HTML
            .substring(0, 20); // Batasi panjang
    }
    
    /**
     * Format tanggal ke format lokal
     * @param {Date} date - Date object
     * @returns {string} Formatted date
     */
    formatDate(date) {
        return date.toLocaleDateString('id-ID', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    }
    
    /**
     * Export highscores ke JSON
     * @returns {string} JSON string
     */
    exportToJSON() {
        return JSON.stringify(this.getAll(), null, 2);
    }
    
    /**
     * Mendapatkan statistik
     * @returns {Object} Statistik
     */
    getStats() {
        const highscores = this.getAll();
        
        if (highscores.length === 0) {
            return {
                total: 0,
                average: 0,
                highest: 0,
                lowest: 0
            };
        }
        
        const scores = highscores.map(h => h.score);
        
        return {
            total: highscores.length,
            average: Math.round(scores.reduce((a, b) => a + b, 0) / scores.length),
            highest: Math.max(...scores),
            lowest: Math.min(...scores)
        };
    }
}

// Singleton instance
const highscoreStorage = new HighscoreStorage();