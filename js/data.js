/**
 * Data Soal Tebak Budaya Tulang Bawang
 * LKS Web Technology 2026
 */

const GAME_DATA = {
    // Metadata game
    metadata: {
        title: "Tebak Budaya Tulang Bawang",
        description: "Uji pengetahuanmu tentang kekayaan budaya Tulang Bawang",
        totalQuestions: 5,
        timePerQuestion: 15,
        pointsPerClue: [30, 20, 10] // Clue 1: 30 poin, Clue 2: 20 poin, Clue 3: 10 poin
    },
    
    // Array soal
    questions: [
        {
            id: 1,
            image: "./assets/images/radenintenii.png",
            name: "Raden Intan II",
            clues: [
                "Pahlawan nasional yang berasal dari Lampung",
                "Namanya diabadikan sebagai nama bandara di Lampung",
                "Beliau adalah Raden Intan II, pejuang melawan penjajah Belanda"
            ],
            options: [
                "Raden Intan II",
                "Sultan Agung", 
                "Pangeran Diponegoro",
                "Teuku Umar"
            ],
            correct: "Raden Intan II",
            category: "pahlawan",
            difficulty: "medium",
            funFact: "Bandara Raden Intan II adalah bandara utama di Lampung"
        },
        {
            id: 2,
            image: "./assets/images/tarisembah.png",
            name: "Tari Sembah",
            clues: [
                "Tarian tradisional khas Lampung",
                "Tarian ini menggunakan properti kipas sebagai simbol penyambutan",
                "Tarian ini bernama Tari Sembah, tarian selamat datang"
            ],
            options: [
                "Tari Sembah",
                "Tari Bedana",
                "Tari Melinting", 
                "Tari Cangget"
            ],
            correct: "Tari Sembah",
            category: "tarian",
            difficulty: "easy",
            funFact: "Tari Sembah melambangkan keramahan masyarakat Lampung"
        },
        {
            id: 3,
            image: "./assets/images/gambuslunik.jpg",
            name: "Gambus Lunik",
            clues: [
                "Alat musik tradisional Lampung",
                "Dimainkan dengan cara dipetik, mirip seperti gambus",
                "Alat musik ini bernama Gambus Lunik, biasanya dimainkan dalam acara adat"
            ],
            options: [
                "Gambus Lunik",
                "Kulintang",
                "Saluang", 
                "Sasando"
            ],
            correct: "Gambus Lunik",
            category: "alat_musik",
            difficulty: "hard",
            funFact: "Gambus Lunik terbuat dari kayu dan kulit kambing"
        },
        {
            id: 4,
            image: "./assets/images/sesatlampung.jpg",
            name: "Nuwo Sesat",
            clues: [
                "Rumah adat masyarakat Lampung",
                "Bentuknya panggung dengan atap yang unik",
                "Rumah adat ini disebut Nuwo Sesat atau Lamban Dalom"
            ],
            options: [
                "Nuwo Sesat",
                "Rumah Gadang",
                "Joglo",
                "Honai"
            ],
            correct: "Nuwo Sesat",
            category: "arsitektur",
            difficulty: "medium",
            funFact: "Nuwo Sesat memiliki 3 bagian utama: ruang depan, tengah, dan belakang"
        },
        {
            id: 5,
            image: "./assets/images/seruit.jpg",
            name: "Seruit",
            clues: [
                "Makanan khas Lampung yang terkenal",
                "Terbuat dari ikan yang dibakar dan dicampur dengan sambal terasi",
                "Makanan ini disebut Seruit, biasanya disantap bersama tempoyak"
            ],
            options: [
                "Seruit",
                "Pempek",
                "Tempoyak",
                "Gulai"
            ],
            correct: "Seruit",
            category: "kuliner",
            difficulty: "easy",
            funFact: "Seruit paling enak dimakan dengan nasi hangat dan lalapan"
        }
    ],
    
    // Data tambahan untuk pengembangan
    categories: [
        { id: "pahlawan", name: "Pahlawan", icon: "🦸" },
        { id: "tarian", name: "Tarian", icon: "💃" },
        { id: "alat_musik", name: "Alat Musik", icon: "🎵" },
        { id: "arsitektur", name: "Rumah Adat", icon: "🏠" },
        { id: "kuliner", name: "Makanan", icon: "🍜" }
    ],
    
    // Quotes motivasi
    quotes: [
        "Kenali budayamu, cintai Indonesia!",
        "Budaya adalah identitas bangsa",
        "Lestarikan warisan leluhur",
        "Bangga dengan budaya lokal"
    ],
    
    // Helper functions
    getQuestionById(id) {
        return this.questions.find(q => q.id === id);
    },
    
    getQuestionsByCategory(category) {
        return this.questions.filter(q => q.category === category);
    },
    
    shuffleQuestions() {
        return [...this.questions].sort(() => Math.random() - 0.5);
    }
};

// Export untuk digunakan di module
if (typeof module !== 'undefined' && module.exports) {
    module.exports = GAME_DATA;
}