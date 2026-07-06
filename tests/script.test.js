/**
 * Testes de comportamento de DOM para script.js.
 * O script registra toda a lógica dentro de um listener de DOMContentLoaded,
 * então montamos o DOM, carregamos o script e disparamos o evento.
 */

function setupDom() {
    document.body.innerHTML = `
        <button class="mobile-menu">☰</button>
        <ul class="nav-links">
            <li><a href="#destinos">Destinos</a></li>
            <li><a href="#top">Topo</a></li>
        </ul>
        <a href="#destinos" id="anchor-scroll">Ir para destinos</a>
        <a href="#" id="anchor-hash">Hash vazio</a>
        <section id="destinos" class="destino-card">Conteúdo</section>
    `;
}

function loadScriptAndFireReady() {
    // Captura o callback de DOMContentLoaded em vez de despachar o evento no
    // document (que persiste entre testes e acumularia listeners a cada require).
    const original = document.addEventListener.bind(document);
    let readyCallback = null;
    document.addEventListener = (type, cb, opts) => {
        if (type === 'DOMContentLoaded') {
            readyCallback = cb;
        } else {
            original(type, cb, opts);
        }
    };
    jest.isolateModules(() => {
        require('../script');
    });
    document.addEventListener = original;
    if (readyCallback) readyCallback();
}

describe('script.js', () => {
    beforeEach(() => {
        jest.resetModules();
        setupDom();
        window.scrollTo = jest.fn();
        loadScriptAndFireReady();
    });

    test('cria botão de modo escuro e botão voltar ao topo', () => {
        const buttons = Array.from(document.body.querySelectorAll('button'));
        const darkModeBtn = buttons.find((b) => b.innerHTML === '🌙');
        const backToTop = buttons.find((b) => b.innerHTML === '↑');
        expect(darkModeBtn).toBeTruthy();
        expect(backToTop).toBeTruthy();
    });

    test('menu hamburger alterna a classe active e o ícone', () => {
        const mobileMenu = document.querySelector('.mobile-menu');
        const navLinks = document.querySelector('.nav-links');

        expect(navLinks.classList.contains('active')).toBe(false);

        mobileMenu.click();
        expect(navLinks.classList.contains('active')).toBe(true);
        expect(mobileMenu.textContent).toBe('✕');

        mobileMenu.click();
        expect(navLinks.classList.contains('active')).toBe(false);
        expect(mobileMenu.textContent).toBe('☰');
    });

    test('modo escuro alterna a classe dark-theme no body', () => {
        const darkModeBtn = Array.from(document.body.querySelectorAll('button'))
            .find((b) => b.innerHTML === '🌙');

        darkModeBtn.click();
        expect(document.body.classList.contains('dark-theme')).toBe(true);
        expect(darkModeBtn.innerHTML).toBe('☀️');

        darkModeBtn.click();
        expect(document.body.classList.contains('dark-theme')).toBe(false);
        expect(darkModeBtn.innerHTML).toBe('🌙');
    });

    test('smooth scroll é acionado para âncora válida', () => {
        const anchor = document.getElementById('anchor-scroll');
        anchor.click();
        expect(window.scrollTo).toHaveBeenCalled();
        const arg = window.scrollTo.mock.calls[0][0];
        expect(arg.behavior).toBe('smooth');
    });

    test('âncora com href="#" não dispara scrollTo', () => {
        const anchor = document.getElementById('anchor-hash');
        anchor.click();
        expect(window.scrollTo).not.toHaveBeenCalled();
    });

    test('hover no card aplica e remove a transformação', () => {
        const card = document.querySelector('.destino-card');

        card.dispatchEvent(new Event('mouseenter'));
        expect(card.style.transform).toContain('scale(1.05)');

        card.dispatchEvent(new Event('mouseleave'));
        expect(card.style.transform).toContain('scale(1)');
    });

    test('botão voltar ao topo aparece após rolar mais de 500px', () => {
        const backToTop = Array.from(document.body.querySelectorAll('button'))
            .find((b) => b.innerHTML === '↑');

        expect(backToTop.style.display).toBe('none');

        Object.defineProperty(window, 'scrollY', { value: 600, configurable: true });
        window.dispatchEvent(new Event('scroll'));
        expect(backToTop.style.display).toBe('block');

        Object.defineProperty(window, 'scrollY', { value: 100, configurable: true });
        window.dispatchEvent(new Event('scroll'));
        expect(backToTop.style.display).toBe('none');
    });

    test('botão voltar ao topo chama scrollTo para o topo', () => {
        const backToTop = Array.from(document.body.querySelectorAll('button'))
            .find((b) => b.innerHTML === '↑');
        backToTop.click();
        expect(window.scrollTo).toHaveBeenCalledWith({ top: 0, behavior: 'smooth' });
    });

    test('clicar em link do menu fecha o menu mobile', () => {
        const mobileMenu = document.querySelector('.mobile-menu');
        const navLinks = document.querySelector('.nav-links');

        mobileMenu.click();
        expect(navLinks.classList.contains('active')).toBe(true);

        navLinks.querySelector('a').click();
        expect(navLinks.classList.contains('active')).toBe(false);
        expect(mobileMenu.textContent).toBe('☰');
    });
});
