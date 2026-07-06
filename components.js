// components.js - Shared header and footer components
// Eliminates duplicated navigation and footer markup across pages.

function getCurrentPage() {
    const path = window.location.pathname;
    const filename = path.substring(path.lastIndexOf('/') + 1) || 'index.html';
    return filename;
}

function renderHeader() {
    const currentPage = getCurrentPage();

    const navItems = [
        { href: 'index.html', label: 'Inicio' },
        { href: 'destinos.html', label: 'Destinos' },
        { href: 'sobre.html', label: 'Sobre' },
        { href: 'contato.html', label: 'Contato' }
    ];

    const links = navItems.map(item => {
        const isActive = currentPage === item.href;
        const activeStyle = isActive
            ? ' style="background: rgba(255,255,255,0.2); padding: 5px 15px; border-radius: 5px;"'
            : '';
        return `<li><a href="${item.href}"${activeStyle}>${item.label}</a></li>`;
    }).join('\n                    ');

    return `<header>
        <div class="container">
            <nav class="nav">
                <div class="logo">Turismo Brasil</div>
                <ul class="nav-links">
                    ${links}
                </ul>
                <button class="mobile-menu">\u2630</button>
            </nav>
        </div>
    </header>`;
}

function renderFooter() {
    return `<footer>
        <div class="container">
            <div class="footer-content">
                <div class="footer-col">
                    <h3>Turismo Brasil</h3>
                    <p>Descubra as belezas do nosso pais.</p>
                </div>
                <div class="footer-col">
                    <h3>Links</h3>
                    <ul class="footer-links">
                        <li><a href="https://www.embratur.gov.br" target="_blank">Embratur</a></li>
                        <li><a href="sobre.html">Sobre o Brasil</a></li>
                        <li><a href="contato.html">Contato</a></li>
                    </ul>
                </div>
            </div>
            <div class="copyright">
                <p>&copy; 2025 Turismo Brasil. Todos os direitos reservados.</p>
            </div>
        </div>
    </footer>`;
}

function injectComponents() {
    const headerPlaceholder = document.getElementById('shared-header');
    const footerPlaceholder = document.getElementById('shared-footer');

    if (headerPlaceholder) {
        headerPlaceholder.outerHTML = renderHeader();
    }
    if (footerPlaceholder) {
        footerPlaceholder.outerHTML = renderFooter();
    }
}

document.addEventListener('DOMContentLoaded', injectComponents);
