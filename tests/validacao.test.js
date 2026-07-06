const { validarCPF, validarTelefone } = require('../validacao');

describe('validarCPF', () => {
    test('aceita CPF válido formatado', () => {
        expect(validarCPF('529.982.247-25')).toBe(true);
    });

    test('aceita CPF válido sem formatação', () => {
        expect(validarCPF('52998224725')).toBe(true);
    });

    test('aceita outro CPF válido conhecido', () => {
        expect(validarCPF('111.444.777-35')).toBe(true);
    });

    test('rejeita CPF com dígitos verificadores incorretos', () => {
        expect(validarCPF('529.982.247-24')).toBe(false);
    });

    test('rejeita CPF com menos de 11 dígitos', () => {
        expect(validarCPF('123456789')).toBe(false);
    });

    test('rejeita CPF com mais de 11 dígitos', () => {
        expect(validarCPF('123456789012')).toBe(false);
    });

    test('rejeita CPF com todos os dígitos iguais', () => {
        expect(validarCPF('111.111.111-11')).toBe(false);
        expect(validarCPF('00000000000')).toBe(false);
        expect(validarCPF('99999999999')).toBe(false);
    });

    test('rejeita string vazia', () => {
        expect(validarCPF('')).toBe(false);
    });

    test('ignora caracteres não numéricos ao validar', () => {
        expect(validarCPF('529-982-247.25')).toBe(true);
    });

    test('rejeita CPF com segundo dígito verificador incorreto', () => {
        // primeiro dígito correto (2), segundo incorreto
        expect(validarCPF('529.982.247-20')).toBe(false);
    });
});

describe('validarTelefone', () => {
    test('aceita celular válido de 11 dígitos formatado', () => {
        expect(validarTelefone('(11) 98765-4321')).toBe(true);
    });

    test('aceita celular válido sem formatação', () => {
        expect(validarTelefone('11987654321')).toBe(true);
    });

    test('aceita telefone fixo válido de 10 dígitos', () => {
        expect(validarTelefone('(11) 3456-7890')).toBe(true);
    });

    test('rejeita número curto (menos de 10 dígitos)', () => {
        expect(validarTelefone('119876543')).toBe(false);
    });

    test('rejeita número longo (mais de 11 dígitos)', () => {
        expect(validarTelefone('119876543210')).toBe(false);
    });

    test('rejeita DDD inválido (menor que 11)', () => {
        expect(validarTelefone('(10) 98765-4321')).toBe(false);
    });

    test('rejeita celular de 9 dígitos que não começa com 6-9', () => {
        expect(validarTelefone('(11) 58765-4321')).toBe(false);
    });

    test('rejeita fixo de 8 dígitos que não começa com 2-5', () => {
        expect(validarTelefone('(11) 6456-7890')).toBe(false);
    });

    test('aceita fixo começando com 2', () => {
        expect(validarTelefone('(21) 2456-7890')).toBe(true);
    });

    test('rejeita string vazia', () => {
        expect(validarTelefone('')).toBe(false);
    });

    test('rejeita entrada apenas com letras', () => {
        expect(validarTelefone('abcdefghij')).toBe(false);
    });
});
