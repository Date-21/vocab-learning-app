// Oişbiting - Configuration

const CONFIG = {
    // Supabase Configuration
    SUPABASE_URL: 'https://qcirfsxvdotvylvsphpj.supabase.co',
    SUPABASE_ANON_KEY: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFjaXJmc3h2ZG90dnlsdnNwaHBqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njk2MDIxMjgsImV4cCI6MjA4NTE3ODEyOH0.EtvN0mEvA9-Rcu11PuqcsGuPtikUi60jD5Cu4wIUzj4',

    // App Settings
    APP_NAME: 'Oişbiting',
    APP_VERSION: '1.0.0',

    // Flashcard Settings
    WORDS_PER_LEVEL: 50,
    CARD_FLIP_DURATION: 400,
    SWIPE_THRESHOLD: 100,

    // Test Settings
    TEST_QUESTION_TIME: 15, // seconds
    COMPETITION_QUESTION_TIME: 15, // seconds

    // Points System
    POINTS: {
        WORD_LEARNED: 10,
        TEST_CORRECT: 10,
        TEST_INCORRECT: -5,
        TRANSLATION_EASY: 10,
        TRANSLATION_MEDIUM: 15,
        TRANSLATION_HARD: 20,
        COMPETITION_1ST: 10,
        COMPETITION_2ND: 8,
        COMPETITION_3RD: 6,
        COMPETITION_4TH: 4,
        COMPETITION_OTHER: 2
    },

    // Spaced Repetition Intervals (days)
    SPACED_REPETITION: [1, 3, 7, 14, 30, 60],

    // Session Settings
    IDLE_TIMEOUT: 5 * 60 * 1000, // 5 minutes in ms
    ROOM_TIMEOUT: 5 * 60 * 1000, // 5 minutes in ms
    ROOM_TIMEOUT_WARNING: 30 * 1000, // 30 seconds in ms

    // Validation
    USERNAME_MIN: 3,
    USERNAME_MAX: 20,
    PASSWORD_MIN: 8,
    USERNAME_CHANGE_DAYS: 30,

    // File Upload
    MAX_IMAGE_SIZE: 2 * 1024 * 1024, // 2MB
    ALLOWED_IMAGE_TYPES: ['image/jpeg', 'image/png'],

    // Room Settings
    MIN_PARTICIPANTS: 2,
    MAX_PARTICIPANTS: 10,
    ROOM_CODE_LENGTH: 5,

    // Leaderboard
    LEADERBOARD_LIMIT: 10,

    // Forum
    COMMENTS_PER_PAGE: 20,

    // Toast Settings
    TOAST_DURATION: 4000, // ms

    // Local Storage Keys
    STORAGE_KEYS: {
        THEME: 'vocabmaster_theme',
        CARD_SIZE: 'vocabmaster_card_size',
        ACCENT_COLOR: 'vocabmaster_accent',
        SOUND_EFFECTS: 'vocabmaster_sound',
        SESSION_ID: 'vocabmaster_session',
        STUDY_START_TIME: 'vocabmaster_study_start'
    },

    // Routes
    ROUTES: {
        HOME: 'home',
        FLASHCARDS: 'flashcards',
        STUDY: 'study',
        COMPETITION: 'competition',
        REPORTS: 'reports',
        FORUM: 'forum',
        PROFILE: 'profile',
        ADMIN: 'admin',
        AUTH: 'auth'
    },

    // Badges (Celestial Cartography Theme)
    BADGES: {
        // Word Badges
        BEGINNER: { id: 'beginner', name: 'Yıldız Tozu', icon: '✨', condition: 'words', value: 1 },
        STUDENT: { id: 'student', name: 'Gökbilimci', icon: '🔭', condition: 'words', value: 100 },
        EXPERT: { id: 'expert', name: 'Kılavuz', icon: '🧭', condition: 'words', value: 500 },
        MASTER: { id: 'master', name: 'Kozmik Üstat', icon: '🌌', condition: 'words', value: 1000 },

        // Streak Badges
        WARMING_UP: { id: 'warming_up', name: 'Yakın Yıldız', icon: '☀️', condition: 'streak', value: 3 },
        ON_FIRE: { id: 'on_fire', name: 'Güneş Rüzgarı', icon: '☄️', condition: 'streak', value: 7 },
        BLAZING: { id: 'blazing', name: 'Süpernova', icon: '💫', condition: 'streak', value: 30 },
        SUN: { id: 'sun', name: 'Galaksi', icon: '🌀', condition: 'streak', value: 100 },

        // Test Badges
        ACCURATE: { id: 'accurate', name: 'Kesin Yörünge', icon: '🪐', condition: 'perfect_test', value: 1 },
        SHARPSHOOTER: { id: 'sharpshooter', name: 'Gök Gözlemcisi', icon: '👁️', condition: 'correct_streak', value: 10 },
        PERFECTIONIST: { id: 'perfectionist', name: 'Kusursuz Hizalanma', icon: '🌖', condition: 'perfect_tests', value: 10 },

        // Competition Badges
        PARTICIPANT: { id: 'participant', name: 'Yıldız Gezgini', icon: '🚀', condition: 'competitions', value: 1 },
        CHAMPION: { id: 'champion', name: 'Nova', icon: '🌠', condition: 'competition_wins', value: 1 },
        KING: { id: 'king', name: 'Kutup Yıldızı', icon: '⭐', condition: 'competition_wins', value: 10 }
    }
};

// Freeze config to prevent accidental modifications
Object.freeze(CONFIG);
Object.freeze(CONFIG.POINTS);
Object.freeze(CONFIG.SPACED_REPETITION);
Object.freeze(CONFIG.STORAGE_KEYS);
Object.freeze(CONFIG.ROUTES);
Object.freeze(CONFIG.BADGES);

// Programa özel rozet SVG ikonları (frozen değil, dinamik render için)
const BADGE_ICONS = {
    // Yıldız Tozu - Tek parlak yıldız
    beginner: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>',
    // Gökbilimci - Teleskop
    student: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14 8l6-6M9 13l-6 6M21 3l-6 6M3 21l6-6"/><circle cx="12" cy="12" r="3"/><line x1="8" y1="8" x2="16" y2="16"/></svg>',
    // Kılavuz - Astrolab/Pusula
    expert: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="2"/><line x1="12" y1="2" x2="12" y2="4"/><line x1="12" y1="20" x2="12" y2="22"/><line x1="2" y1="12" x2="4" y2="12"/><line x1="20" y1="12" x2="22" y2="12"/><path d="M12 4l3 11-3-2-3 2 3-11z"/></svg>',
    // Kozmik Üstat - Takımyıldız
    master: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="5" cy="19" r="2"/><circle cx="19" cy="19" r="2"/><circle cx="12" cy="5" r="2"/><circle cx="8" cy="12" r="2"/><circle cx="16" cy="12" r="2"/><line x1="12" y1="7" x2="8" y2="10"/><line x1="12" y1="7" x2="16" y2="10"/><line x1="8" y1="14" x2="5" y2="17"/><line x1="16" y1="14" x2="19" y2="17"/></svg>',

    // Yakın Yıldız - Küçük Güneş ışınları
    warming_up: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="M4.93 4.93l1.41 1.41"/><path d="M17.66 17.66l1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="M6.34 17.66l-1.41 1.41"/><path d="M19.07 4.93l-1.41 1.41"/></svg>',
    // Güneş Rüzgarı - Dalgalı yörünge izleri
    on_fire: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(30 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-30 12 12)"/><circle cx="12" cy="12" r="3"/></svg>',
    // Süpernova - Güçlü Işınım
    blazing: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><path d="M12 1v4"/><path d="M12 19v4"/><path d="M1 12h4"/><path d="M19 12h4"/><path d="M4.22 4.22l2.83 2.83"/><path d="M16.95 16.95l2.83 2.83"/><path d="M4.22 19.78l2.83-2.83"/><path d="M16.95 7.05l2.83-2.83"/></svg>',
    // Galaksi - Sarmal/Spiral
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 12c-2.76 0-5-2.24-5-5s2.24-5 5-5m0 10c2.76 0 5 2.24 5 5s-2.24 5-5 5m5-5H2m20 0H12"/></svg>',

    // Kesin Yörünge - Yörünge gezegeni
    accurate: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8"/><path d="M21 12A9 9 0 0 0 3 12"/><circle cx="12" cy="3" r="2"/></svg>',
    // Gök Gözlemcisi - Göz benzeri nebula şekli
    sharpshooter: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>',
    // Kusursuz Hizalanma - 3 hizalanmış gökcismi
    perfectionist: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><circle cx="4" cy="4" r="2"/><circle cx="20" cy="20" r="2"/><line x1="6" y1="6" x2="20" y2="20"/><line x1="4" y1="4" x2="8" y2="8"/></svg>',

    // Yıldız Gezgini - Uzay mekiği
    participant: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 2L18 5.5l-2.5 8.5L22 16h-5.5L12 22l-4.5-5.5H2l2-2.5 8.5-2.5z"/><path d="M13 5.5L18.5 11"/></svg>',
    // Nova Şampiyonu - Çift sarmal/Halka
    champion: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/><path d="M2 12a15.3 15.3 0 0 1 10-4 15.3 15.3 0 0 1 10 4 15.3 15.3 0 0 1-10 4 15.3 15.3 0 0 1-10-4z"/></svg>',
    // Kutup Yıldızı - Sekizgen yıldız
    king: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15 9 22 12 15 15 12 22 9 15 2 12 9 9"/></svg>'
};
window.BADGE_ICONS = BADGE_ICONS;
