const markdown = document.getElementById('markdown');
const preview = document.getElementById('preview');
const themeToggle = document.getElementById('themeToggle');
const clearBtn = document.getElementById('clearBtn');
const copyBtn = document.getElementById('copyBtn');

// Configure marked.js options
marked.setOptions({
    breaks: true,
    gfm: true
});

// Load saved content and theme
const savedContent = localStorage.getItem('markdownContent');
const savedTheme = localStorage.getItem('theme');

if (savedContent) {
    markdown.value = savedContent;
} else {
    markdown.value = `# Welcome to Markdown Editor

## Features
- **Real-time preview** as you type
- Support for *all* common Markdown syntax
- Light and dark themes
- Auto-save to localStorage

## Try it out!

### Code Example
\`\`\`javascript
function greet(name) {
    return \`Hello, \${name}!\`;
}
\`\`\`

### Lists
1. First item
2. Second item
3. Third item

- Unordered item
- Another item

### Links and Images
[Visit GitHub](https://github.com)

![Placeholder](https://via.placeholder.com/400x200)

> This is a blockquote. Start editing to see the magic! ✨
`;
}

if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
}

// Render markdown
function renderMarkdown() {
    const html = marked.parse(markdown.value);
    preview.innerHTML = html;
    localStorage.setItem('markdownContent', markdown.value);
}

// Initial render
renderMarkdown();

// Real-time rendering
markdown.addEventListener('input', renderMarkdown);

// Theme toggle
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
});

// Clear editor
clearBtn.addEventListener('click', () => {
    if (confirm('Are you sure you want to clear the editor?')) {
        markdown.value = '';
        renderMarkdown();
    }
});

// Copy HTML
copyBtn.addEventListener('click', () => {
    const html = preview.innerHTML;
    navigator.clipboard.writeText(html).then(() => {
        const originalText = copyBtn.textContent;
        copyBtn.textContent = '✓';
        setTimeout(() => {
            copyBtn.textContent = originalText;
        }, 1500);
    }).catch(err => {
        alert('Failed to copy HTML');
    });
});
