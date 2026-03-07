// Oişbiting — App Initialization
// Celestial Cartography DNA — Yıldız haritası başlatma

const App = {
    _studyInterval: null,

    async init() {
        try {
            Router.init();
            await Auth.init();

            if (Auth.isLoggedIn()) {
                await this.onAuthenticated();
            } else {
                Router.navigate(CONFIG.ROUTES.AUTH, {}, false);
            }

            this.hideLoadingScreen();
            this.setupAuthListener();
            this.setupThemeToggle();
        } catch (error) {
            console.error('Uygulama başlatma hatası:', error);
            this.hideLoadingScreen();
            Router.navigate(CONFIG.ROUTES.AUTH, {}, false);
        }
    },

    async onAuthenticated() {
        try {
            await Auth.checkAndUpdateStreak();
        } catch (e) {
            console.error('Seri kontrolü başarısız:', e);
        }

        Storage.startStudySession();

        const hash = window.location.hash.replace('#', '');
        // Default to flashcards if ROUTES object is not fully available, but it should be.
        const validRoutes = typeof CONFIG !== 'undefined' && CONFIG.ROUTES ? Object.values(CONFIG.ROUTES) : ['home', 'flashcards', 'study', 'competition', 'forum', 'reports', 'profile', 'admin'];

        // Try to restore navigation context from before page refresh
        const savedContext = Storage.getNavigationContext();

        let targetRoute = 'flashcards'; // Default fallback
        let targetParams = {};

        if (hash && validRoutes.includes(hash) && hash !== 'auth') {
            targetRoute = hash;
            // If the hash matches the saved context, restore its parameters
            if (savedContext && savedContext.page === hash && Date.now() - savedContext.timestamp < 3600000) {
                targetParams = savedContext.params || {};
            }
        } else if (savedContext && Date.now() - savedContext.timestamp < 3600000) {
            // No valid hash, but context is fresh - restore it
            targetRoute = savedContext.page;
            targetParams = savedContext.params || {};
        }

        Router.navigate(targetRoute, targetParams, false);
    },

    setupAuthListener() {
        window.addEventListener('storage', (e) => {
            if (e.key === 'sb-auth-token' && !e.newValue) {
                Router.navigate(CONFIG.ROUTES.AUTH, {}, false);
            }
        });

        window.addEventListener('beforeunload', async () => {
            const duration = Storage.endStudySession();
            if (duration > 0 && Auth.user) {
                try { await Auth.updateStudyTime(duration); } catch (e) { }
            }
        });

        // Save study time every 5 minutes (store ID for cleanup)
        if (this._studyInterval) clearInterval(this._studyInterval);
        this._studyInterval = setInterval(async () => {
            if (Auth.user && !Router.studyTimerPaused) {
                const duration = Storage.endStudySession();
                if (duration > 0) {
                    try { await Auth.updateStudyTime(duration); } catch (e) { }
                    Storage.startStudySession();
                }
            }
        }, 5 * 60 * 1000);
    },

    onAuthChange(isLoggedIn) {
        if (isLoggedIn) {
            this.onAuthenticated();
        } else {
            Router.navigate(CONFIG.ROUTES.AUTH, {}, false);
        }
    },

    setupThemeToggle() {
        const themeBtn = document.getElementById('theme-toggle');
        if (themeBtn) {
            const moonIcon = document.getElementById('theme-icon-moon');
            const sunIcon = document.getElementById('theme-icon-sun');

            const updateIcon = (theme) => {
                if (theme === 'light') {
                    if (moonIcon) moonIcon.style.display = 'none';
                    if (sunIcon) sunIcon.style.display = 'block';
                } else {
                    if (moonIcon) moonIcon.style.display = 'block';
                    if (sunIcon) sunIcon.style.display = 'none';
                }
            };

            // Init State
            const currentTheme = Storage.getTheme();
            Storage.setTheme(currentTheme);
            updateIcon(currentTheme);

            themeBtn.addEventListener('click', () => {
                const current = Storage.getTheme();
                const newTheme = current === 'dark' ? 'light' : 'dark';

                if (window.gsap) {
                    gsap.fromTo(themeBtn,
                        { rotation: 0, scale: 0.8 },
                        { rotation: 180, scale: 1, duration: 0.5, ease: "back.out(1.5)" }
                    );
                }

                Storage.setTheme(newTheme);
                updateIcon(newTheme);
                if (window.CanvasBg && window.CanvasBg.updateTheme) {
                    window.CanvasBg.updateTheme();
                }
            });
        }

        const refreshBtn = document.getElementById('refresh-toggle');
        if (refreshBtn) {
            refreshBtn.addEventListener('click', () => {
                const icon = refreshBtn.querySelector('svg');
                if (icon) {
                    icon.style.transition = 'transform 0.4s ease';
                    icon.style.transform = 'rotate(360deg)';
                    setTimeout(() => { icon.style.transform = ''; icon.style.transition = ''; }, 400);
                }
                Router.refresh();
            });
        }
    },

    async setupNotifications() {
        if (!Auth.user) return;
        const badge = document.getElementById('notification-badge');
        const updateBadge = async () => {
            try {
                const count = await DB.messages.getUnreadCount(Auth.user.id);
                if (badge) {
                    if (count > 0) {
                        badge.classList.remove('hidden');
                        badge.textContent = count > 9 ? '9+' : count;
                        badge.style.width = '16px';
                        badge.style.height = '16px';
                        badge.style.fontSize = '10px';
                        badge.style.display = 'flex';
                        badge.style.alignItems = 'center';
                        badge.style.justifyContent = 'center';
                    } else {
                        badge.classList.add('hidden');
                    }
                }
            } catch (e) {
                console.error(e);
            }
        };
        window.updateNotificationBadge = updateBadge;

        await updateBadge();

        const btn = document.getElementById('notification-toggle');
        if (btn && !btn.hasAttribute('data-initialized')) {
            btn.setAttribute('data-initialized', 'true');
            btn.addEventListener('click', async () => {
                Modal.create({
                    title: 'Gelen Kutusu',
                    content: '<div id="messages-container" style="min-height: 200px;"><div class="loading-spinner"></div></div>',
                    actions: [
                        { id: 'close', label: 'Kapat', class: 'btn-ghost', handler: m => Modal.close(m) }
                    ]
                });

                const container = document.getElementById('messages-container');
                try {
                    const messages = await DB.messages.getForUser(Auth.user.id);
                    if (messages.length === 0) {
                        container.innerHTML = '<p style="text-align: center; color: var(--text-muted); padding: var(--space-xl);">Mesajınız yok</p>';
                    } else {
                        container.innerHTML = messages.map(m => `
                            <div class="card" style="padding: var(--space-md); margin-bottom: var(--space-sm); ${!m.is_read ? 'border-left: 3px solid var(--accent-1);' : 'opacity: 0.8;'}">
                                <h4 style="font-family: var(--font-display); font-size: var(--text-base); margin-bottom: var(--space-xs);">${Helpers.escapeHtml(m.title)}</h4>
                                <span style="font-size: var(--text-xs); color: var(--text-muted); display: block; margin-bottom: var(--space-sm);">${Helpers.formatRelativeTime(m.created_at)}</span>
                                <p style="font-size: var(--text-sm); line-height: 1.5; white-space: pre-wrap;">${Helpers.escapeHtml(m.content)}</p>
                                <div style="display: flex; gap: var(--space-sm); margin-top: var(--space-sm);">
                                    ${!m.is_read ? `<button class="btn btn-ghost mark-read-btn" data-id="${m.id}" style="font-size: var(--text-xs); padding: 4px 8px;">Okundu İşaretle</button>` : ''}
                                    <button class="btn btn-ghost delete-msg-btn" data-id="${m.id}" style="font-size: var(--text-xs); padding: 4px 8px; color: var(--error);">Sil</button>
                                </div>
                            </div>
                        `).join('');

                        container.querySelectorAll('.mark-read-btn').forEach(b => {
                            b.addEventListener('click', async () => {
                                const btnEl = b;
                                btnEl.disabled = true;
                                await DB.messages.markAsRead(btnEl.dataset.id, Auth.user.id);
                                btnEl.parentElement.parentElement.style.opacity = '0.8';
                                btnEl.parentElement.parentElement.style.borderLeft = 'none';
                                btnEl.remove();
                                updateBadge();
                            });
                        });

                        container.querySelectorAll('.delete-msg-btn').forEach(b => {
                            b.addEventListener('click', async () => {
                                const btnEl = b;
                                btnEl.disabled = true;
                                try {
                                    await DB.messages.delete(btnEl.dataset.id, Auth.user.id);
                                    btnEl.parentElement.parentElement.remove();
                                    updateBadge();
                                } catch (error) {
                                    Toast.error('Mesaj silinemedi');
                                    btnEl.disabled = false;
                                }
                            });
                        });
                    }
                } catch (e) {
                    container.innerHTML = '<p style="text-align: center; color: var(--error); padding: var(--space-xl);">Mesajlar yüklenemedi</p>';
                }
            });
        }
    },

    hideLoadingScreen() {
        const loading = document.getElementById('loading-screen');
        if (loading) {
            loading.classList.add('fade-out');
            setTimeout(() => { loading.style.display = 'none'; }, 500);
        }
    }
};

document.addEventListener('DOMContentLoaded', () => {
    App.init();
});

window.App = App;
