/**
 * Testes de comportamento de DOM para validacao.js:
 * formatação automática de CPF/telefone e submissão do formulário.
 */

function setupForm() {
    document.body.innerHTML = `
        <form id="form-contato">
            <input type="text" id="cpf" />
            <div id="cpf-error" style="display:none"></div>
            <input type="tel" id="telefone" />
            <div id="telefone-error" style="display:none"></div>
            <div id="form-success" style="display:none"></div>
            <button type="submit">Enviar</button>
        </form>
    `;
}

function loadAndFireReady() {
    // Captura o callback de DOMContentLoaded para evitar acúmulo de listeners
    // no document (que persiste entre testes) a cada require.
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
        require('../validacao');
    });
    document.addEventListener = original;
    if (readyCallback) readyCallback();
}

function typeInto(el, value) {
    el.value = value;
    el.dispatchEvent(new Event('input'));
}

describe('validacao.js - formatação e submissão', () => {
    beforeEach(() => {
        jest.resetModules();
        setupForm();
        loadAndFireReady();
    });

    test('formata CPF automaticamente ao digitar', () => {
        const cpf = document.getElementById('cpf');
        typeInto(cpf, '52998224725');
        expect(cpf.value).toBe('529.982.247-25');
    });

    test('formata telefone celular automaticamente ao digitar', () => {
        const tel = document.getElementById('telefone');
        typeInto(tel, '11987654321');
        expect(tel.value).toBe('(11) 98765-4321');
    });

    test('submissão com dados válidos mostra mensagem de sucesso', () => {
        jest.useFakeTimers();
        const form = document.getElementById('form-contato');
        document.getElementById('cpf').value = '529.982.247-25';
        document.getElementById('telefone').value = '(11) 98765-4321';

        form.dispatchEvent(new Event('submit'));

        expect(document.getElementById('cpf-error').style.display).toBe('none');
        expect(document.getElementById('telefone-error').style.display).toBe('none');
        expect(document.getElementById('form-success').style.display).toBe('block');

        jest.runAllTimers();
        expect(document.getElementById('form-success').style.display).toBe('none');
        jest.useRealTimers();
    });

    test('submissão com CPF inválido exibe erro de CPF', () => {
        const form = document.getElementById('form-contato');
        document.getElementById('cpf').value = '111.111.111-11';
        document.getElementById('telefone').value = '(11) 98765-4321';

        form.dispatchEvent(new Event('submit'));

        expect(document.getElementById('cpf-error').style.display).toBe('block');
        expect(document.getElementById('form-success').style.display).toBe('none');
    });

    test('submissão com telefone inválido exibe erro de telefone', () => {
        const form = document.getElementById('form-contato');
        document.getElementById('cpf').value = '529.982.247-25';
        document.getElementById('telefone').value = '123';

        form.dispatchEvent(new Event('submit'));

        expect(document.getElementById('telefone-error').style.display).toBe('block');
        expect(document.getElementById('form-success').style.display).toBe('none');
    });
});
