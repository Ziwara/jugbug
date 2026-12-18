export function changeTo_projectTab() {
    window.location.href = 'main_page.html?tab=projects#projects';
}

window.changeTo_projectTab = changeTo_projectTab;

function activateTabFromUrl() {
    const params = new URLSearchParams(window.location.search);
    const tab = (params.get('tab') || window.location.hash.replace(/^#/, '')).toLowerCase();

    if (tab === 'projects') {
        const projectRadio = document.getElementById('tab_projects');
        if (projectRadio) {
            projectRadio.checked = true;
            projectRadio.dispatchEvent(new Event('change', { bubbles: true }));
        }
    }
}

function initJugBugUi() {
    const indexProjectsBtn = document.getElementById('btn_projects');
    if (indexProjectsBtn && !indexProjectsBtn.dataset.bound) {
        indexProjectsBtn.dataset.bound = '1';
        indexProjectsBtn.addEventListener('click', (e) => {
            e.preventDefault();
            changeTo_projectTab();
        });
    }

    activateTabFromUrl();

    const filterBar = document.querySelector('.filter_bar');
    const filterBtns = Array.from(document.querySelectorAll('.filter_btn'));
    const categories = Array.from(document.querySelectorAll('.project_category'));

    function applyFilter(filter) {
        const normalized = (filter || 'all').toLowerCase();

        filterBtns.forEach((btn) => {
            const match = (btn.dataset.filter || '').toLowerCase() === normalized;
            btn.classList.toggle('is-active', match);
            btn.setAttribute('aria-selected', String(match));
        });

        categories.forEach((section) => {
            const cat = (section.dataset.category || '').toLowerCase();
            const show = normalized === 'all' || cat === normalized;
            section.hidden = !show;
            section.style.display = show ? '' : 'none';
        });
    }

    if (filterBar && !filterBar.dataset.bound) {
        filterBar.dataset.bound = '1';
        filterBar.addEventListener('click', (e) => {
            const btn = e.target.closest('.filter_btn');
            if (!btn) return;
            applyFilter(btn.dataset.filter);
        });
    }

    if (filterBtns.length > 0) {
        const activeBtn = filterBtns.find((b) => b.classList.contains('is-active'));
        applyFilter(activeBtn?.dataset.filter || 'all');
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initJugBugUi, { once: true });
} else {
    initJugBugUi();
}

window.addEventListener('hashchange', activateTabFromUrl);