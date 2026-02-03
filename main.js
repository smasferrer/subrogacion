document.addEventListener('DOMContentLoaded', () => {
    initDropdown();
    initAccordion();
});

function initDropdown() {
    const dropdown = document.querySelector('[data-dropdown]');
    if (!dropdown) return;

    const toggle = dropdown.querySelector('[data-dropdown-toggle]');
    const menu = dropdown.querySelector('[data-dropdown-menu]');
    if (!toggle || !menu) return;

    const open = () => {
        dropdown.classList.add('is-open');
        toggle.setAttribute('aria-expanded', 'true');
    };

    const close = () => {
        dropdown.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
    };

    toggle.addEventListener('click', (event) => {
        event.stopPropagation();
        const isOpen = dropdown.classList.contains('is-open');
        if (isOpen) {
            close();
        } else {
            open();
        }
    });

    document.addEventListener('click', (event) => {
        if (!dropdown.contains(event.target)) {
            close();
        }
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            close();
            toggle.focus();
        }
    });
}

function initAccordion() {
    const accordion = document.querySelector('[data-accordion]');
    if (!accordion) return;

    const items = accordion.querySelectorAll('[data-accordion-item]');

    const closeItem = (item) => {
        const panel = item.querySelector('[data-accordion-panel]');
        const trigger = item.querySelector('[data-accordion-trigger]');
        if (!panel || !trigger) return;
        item.classList.remove('is-open');
        trigger.setAttribute('aria-expanded', 'false');
        panel.style.maxHeight = '0px';
    };

    const openItem = (item) => {
        const panel = item.querySelector('[data-accordion-panel]');
        const trigger = item.querySelector('[data-accordion-trigger]');
        if (!panel || !trigger) return;
        item.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
        panel.style.maxHeight = `${panel.scrollHeight}px`;
    };

    items.forEach((item) => {
        const trigger = item.querySelector('[data-accordion-trigger]');
        if (!trigger) return;

        trigger.setAttribute('aria-expanded', item.classList.contains('is-open') ? 'true' : 'false');

        const panel = item.querySelector('[data-accordion-panel]');
        if (item.classList.contains('is-open') && panel) {
            panel.style.maxHeight = `${panel.scrollHeight}px`;
        }

        trigger.addEventListener('click', () => {
            const isOpen = item.classList.contains('is-open');

            items.forEach((otherItem) => {
                if (otherItem !== item) {
                    closeItem(otherItem);
                }
            });

            if (isOpen) {
                closeItem(item);
            } else {
                openItem(item);
            }
        });
    });
}
