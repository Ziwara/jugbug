export function changeTo_projectTab() {
    window.location.href = 'main_page.html?tab=projects#projects';
}

window.changeTo_projectTab = changeTo_projectTab;

const SORT_STATES = ['none', 'desc', 'asc'];
const SORT_LABELS = {
    none: 'Year: Default',
    desc: 'Year: Newest',
    asc: 'Year: Oldest'
};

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

function captureOriginalOrder() {
    document.querySelectorAll('.project_list').forEach((list) => {
        Array.from(list.children).forEach((el, idx) => {
            if (!el.dataset.origIndex) {
                el.dataset.origIndex = String(idx);
            }
        });
    });
}

function applyFilter(filter) {
    const normalized = (filter || 'all').toLowerCase();
    const filterBtns = Array.from(document.querySelectorAll('.filter_btn'));
    const categories = Array.from(document.querySelectorAll('.project_category'));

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

function applyYearSort(mode) {
    captureOriginalOrder();

    document.querySelectorAll('.project_list').forEach((list) => {
        const items = Array.from(list.children);
        items.sort((a, b) => {
            if (mode === 'none') {
                return Number(a.dataset.origIndex) - Number(b.dataset.origIndex);
            }
            const ya = Number(a.dataset.year) || 0;
            const yb = Number(b.dataset.year) || 0;
            return mode === 'desc' ? yb - ya : ya - yb;
        });
        items.forEach((item) => list.appendChild(item));
    });

    const sortBtn = document.getElementById('sort_year_btn');
    if (sortBtn) {
        sortBtn.dataset.sort = mode;
        sortBtn.textContent = SORT_LABELS[mode] || SORT_LABELS.none;
        sortBtn.classList.toggle('is-active', mode !== 'none');
        sortBtn.setAttribute('aria-pressed', String(mode !== 'none'));
    }
}

function initJugBugUi() {
    captureOriginalOrder();
    activateTabFromUrl();

    const filterBtns = Array.from(document.querySelectorAll('.filter_btn'));
    if (filterBtns.length > 0) {
        const activeBtn = filterBtns.find((b) => b.classList.contains('is-active'));
        applyFilter(activeBtn?.dataset.filter || 'all');
    }

    const sortBtn = document.getElementById('sort_year_btn');
    if (sortBtn) {
        applyYearSort(sortBtn.dataset.sort || 'none');
    }
}

document.addEventListener('click', (e) => {
    const projectsBtn = e.target.closest('#btn_projects');
    if (projectsBtn) {
        e.preventDefault();
        changeTo_projectTab();
        return;
    }

    const filterBtn = e.target.closest('.filter_btn');
    if (filterBtn) {
        applyFilter(filterBtn.dataset.filter);
        return;
    }

    const sortBtn = e.target.closest('#sort_year_btn');
    if (sortBtn) {
        const current = sortBtn.dataset.sort || 'none';
        const next = SORT_STATES[(SORT_STATES.indexOf(current) + 1) % SORT_STATES.length];
        applyYearSort(next);
    }
});

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initJugBugUi, { once: true });
} else {
    initJugBugUi();
}

window.addEventListener('hashchange', activateTabFromUrl);
