/* snippets content retrieval */
const { ipcRenderer } = require('electron');
const fs = require('fs');
const path = require('path');
const dataPath = path.join(__dirname, 'data/snippets.json');
// BUG: this path points to the file packaged within the exe, which will not update with changes. Under construction.
// quick fix: const dataPath = 'path\\to\\your\\snippet\\file';
let snippets = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));

/* snippet selection and rendering to work nicely */
let selectedIndex = 0;
let visibleStart = 0;
const MAX_VISIBLE = 4;
let escPressedOnce = false;
let escTimeout = null;

const content = document.querySelector('.content');

fs.watchFile(dataPath, () => {
    snippets = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));
    renderList(snippets);
});

function renderList(items) {
    content.innerHTML = '';

    const visibleItems = items.slice(visibleStart, visibleStart + MAX_VISIBLE);

    visibleItems.forEach((item, i) => {
        const realIndex = visibleStart + i;

        const div = document.createElement('div');
        div.classList.add('snippet');

        if (realIndex === selectedIndex) {
            div.classList.add('active');
        }

        div.innerHTML = `
            <div class="title">${item.title}</div>
            <div class="content-text">${item.content}</div>
        `;

        content.appendChild(div);
    });
}

// initial render
renderList(snippets);

// search
const input = document.querySelector('.searchbar input');

input.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase();

    filteredSnippets = snippets.filter(
        (s) =>
            s.title.toLowerCase().includes(query) ||
            s.content.toLowerCase().includes(query),
    );

    selectedIndex = 0;
    visibleStart = 0;

    renderList(filteredSnippets);
});

let filteredSnippets = [...snippets];

function updateSelection(direction) {
    const max = filteredSnippets.length - 1;

    selectedIndex += direction;

    if (selectedIndex < 0) selectedIndex = 0;
    if (selectedIndex > max) selectedIndex = max;

    // adjust visible window
    if (selectedIndex < visibleStart) {
        visibleStart = selectedIndex;
    }

    if (selectedIndex >= visibleStart + MAX_VISIBLE) {
        visibleStart = selectedIndex - MAX_VISIBLE + 1;
    }

    renderList(filteredSnippets);
}

// movement along list

function resetUI() {
    input.value = '';
    filteredSnippets = snippets;
    selectedIndex = 0;
    visibleStart = 0;
    renderList(filteredSnippets);
    input.focus();
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') {
        updateSelection(1);
    }

    if (e.key === 'ArrowUp') {
        updateSelection(-1);
    }

    if (e.key === 'Enter') {
        const item = filteredSnippets[selectedIndex];
        if (item) {
            navigator.clipboard.writeText(item.content);
        }
    }

    if (e.key === 'Escape') {
        e.preventDefault();

        if (escPressedOnce) {
            ipcRenderer.send('hide-window');
            escPressedOnce = false;
            if (escTimeout) {
                clearTimeout(escTimeout);
                escTimeout = null;
            }
            return;
        }

        resetUI();

        escPressedOnce = true;
        if (escTimeout) clearTimeout(escTimeout);
        escTimeout = setTimeout(() => {
            escPressedOnce = false;
            escTimeout = null;
        }, 1500);
    }
});

/* auto focus on search bar upon startup */
window.addEventListener('DOMContentLoaded', () => {
    input.focus();
});
