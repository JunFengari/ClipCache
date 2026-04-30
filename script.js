/* temporary snippets content for testing */
const snippets = [
    { title: 'git force push', content: 'git push --force-with-lease' },
    { title: 'git command', content: 'git push --force-with-lease' },
    { title: 'git basic', content: 'git push --force-with-lease' },
    { title: 'git something', content: 'git push --force-with-lease' },
    { title: 'git pull request', content: 'git push --force-with-lease' },
    { title: 'git update', content: 'git push --force-with-lease' },
    { title: 'start dev server', content: 'npm run dev' },
    { title: 'aws thing', content: 'aws cmd' },
    { title: 'list docker containers', content: 'docker ps -a' },
    { title: 'kill port 3000', content: 'npx kill-port 3000' },
];

let selectedIndex = 0;
let visibleStart = 0;
const MAX_VISIBLE = 4;
let escPressedOnce = false;

const content = document.querySelector('.content');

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

    filteredSnippets = snippets.filter((s) =>
        s.title.toLowerCase().includes(query),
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
        input.value = '';

        filteredSnippets = snippets;

        selectedIndex = 0;
        visibleStart = 0;

        renderList(filteredSnippets);

        input.focus();
    }
});
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        if (escPressedOnce) {
            // second press → close app (or hide UI later)
            window.close(); // Electron window close
            return;
        }

        // first press → reset UI
        input.value = '';

        filteredSnippets = snippets;

        selectedIndex = 0;
        visibleStart = 0;

        renderList(filteredSnippets);

        input.focus();

        escPressedOnce = true;

        // reset flag after short window
        setTimeout(() => {
            escPressedOnce = false;
        }, 1000);
    }
});

/* auto focus on search bar upon startup */
window.addEventListener('DOMContentLoaded', () => {
    input.focus();
});
