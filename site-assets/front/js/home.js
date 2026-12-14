/**
 * ============================================
 * MAIN APP INIT
 * ============================================
 */
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initMobileMenu();
    initFAQ();
    initMarketFilters();
});

/**
 * ============================================
 * THEME TOGGLE (LIGHT / DARK)
 * ============================================
 */
function initTheme() {
    const themeToggle = document.getElementById('themeToggle');

    // Apply saved or system theme
    const saved = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const useDark = saved ? saved === 'dark' : prefersDark;

    document.body.classList.toggle('dark', useDark);
    updateThemeIcon(themeToggle);

    // Toggle click
    themeToggle ? .addEventListener('click', () => {
        const isDark = document.body.classList.toggle('dark');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
        updateThemeIcon(themeToggle);
    });
}

// Update icon
function updateThemeIcon(button) {
    if (!button) return;

    const icon = button.querySelector('i');
    if (!icon) return;

    icon.className = document.body.classList.contains('dark') ?
        'fa-solid fa-sun' :
        'fa-solid fa-moon';
}

/**
 * ============================================
 * MOBILE MENU
 * ============================================
 */
function initMobileMenu() {
    const mobileToggle = document.getElementById('mobileToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileClose = document.getElementById('mobileClose');

    if (!mobileMenu) return;

    // Open menu
    mobileToggle ? .addEventListener('click', () => {
        mobileMenu.style.display = 'block';
        document.body.classList.add('no-scroll');
    });

    // Close menu
    mobileClose ? .addEventListener('click', closeMenu);

    // Close when clicking links
    mobileMenu.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', closeMenu);
    });

    function closeMenu() {
        mobileMenu.style.display = 'none';
        document.body.classList.remove('no-scroll');
    }
}

/**
 * ============================================
 * FAQ ACCORDION
 * ============================================
 */
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');

    if (!faqItems.length) return;

    faqItems.forEach((faqItem) => {
        const question = faqItem.querySelector('.faq-question');
        const icon = question ? .querySelector('i');

        if (!question) return;

        question.addEventListener('click', () => {
            const isActive = faqItem.classList.contains('active');

            // Close all FAQ items first
            faqItems.forEach((item) => {
                item.classList.remove('active');

                const itemIcon = item.querySelector('.faq-question i');
                if (itemIcon) {
                    itemIcon.className = 'fa-solid fa-plus';
                }
            });

            // Re-open current item only if it was not active before
            if (!isActive) {
                faqItem.classList.add('active');

                if (icon) {
                    icon.className = 'fa-solid fa-minus';
                }
            }
        });
    });
}

/**
 * ============================================
 * MARKET FILTERS
 * ============================================
 */
function initMarketFilters() {
    const filters = document.querySelectorAll('.market-filter');
    const rows = document.querySelectorAll('.market-table tbody tr');

    if (!filters.length) return;

    filters.forEach((filter) => {
        filter.addEventListener('click', () => {
            const category = filter.dataset.filter;

            // active state
            filters.forEach((btn) => {
                btn.classList.remove('active');
            });

            filter.classList.add('active');

            // filter rows
            rows.forEach((row) => {
                const rowCategory = row.dataset.category;

                if (category === 'all' || rowCategory === category) {
                    row.style.display = '';
                } else {
                    row.style.display = 'none';
                }
            });
        });
    });
}