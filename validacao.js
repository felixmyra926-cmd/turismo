// validacao.js - REQUISITO 12: Validação de CPF e Telefone

function validarCPF(cpf) {
    cpf = cpf.replace(/[^\d]+/g, '');
    
    if (cpf.length !== 11 || /^(\d)\1{10}$/.test(cpf)) {
        return false;
    }
    
    let soma = 0;
    for (let i = 0; i < 9; i++) {
        soma += parseInt(cpf.charAt(i)) * (10 - i);
    }
    
    let resto = (soma * 10) % 11;
    if (resto === 10 || resto === 11) resto = 0;
    if (resto !== parseInt(cpf.charAt(9))) {
        return false;
    }
    
    soma = 0;
    for (let i = 0; i < 10; i++) {
        soma += parseInt(cpf.charAt(i)) * (11 - i);
    }
    
    resto = (soma * 10) % 11;
    if (resto === 10 || resto === 11) resto = 0;
    if (resto !== parseInt(cpf.charAt(10))) {
        return false;
    }
    
    return true;
}

function validarTelefone(telefone) {
    const numeroLimpo = telefone.replace(/\D/g, '');
    
    if (numeroLimpo.length < 10 || numeroLimpo.length > 11) {
        return false;
    }
    
    const ddd = numeroLimpo.substring(0, 2);
    if (ddd < '11' || ddd > '99') {
        return false;
    }
    
    const numero = numeroLimpo.substring(2);
    if (numero.length === 8) {
        return /^[2-5]\d{7}$/.test(numero);
    } else if (numero.length === 9) {
        return /^[6-9]\d{8}$/.test(numero);
    }
    
    return false;
}

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('form-contato');
    const cpfInput = document.getElementById('cpf');
    const telefoneInput = document.getElementById('telefone');

    if (!form) return;

    // Alterna a exibição de um elemento sem quebrar caso ele não exista no DOM
    function toggleDisplay(id, visible) {
        const el = document.getElementById(id);
        if (!el) {
            console.warn(`Elemento "#${id}" não encontrado; ignorando atualização de exibição.`);
            return;
        }
        el.style.display = visible ? 'block' : 'none';
    }

    // Formatação automática do CPF
    if (cpfInput) {
        cpfInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length <= 11) {
                value = value.replace(/(\d{3})(\d)/, '$1.$2');
                value = value.replace(/(\d{3})\.(\d{3})(\d)/, '$1.$2.$3');
                value = value.replace(/(\d{3})\.(\d{3})\.(\d{3})(\d)/, '$1.$2.$3-$4');
                e.target.value = value;
            }
        });
    }

    // Formatação automática do Telefone
    if (telefoneInput) {
        telefoneInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            
            if (value.length <= 11) {
                if (value.length <= 2) {
                    value = value.replace(/(\d{0,2})/, '($1');
                } else if (value.length <= 7) {
                    value = value.replace(/(\d{2})(\d{0,5})/, '($1) $2');
                } else if (value.length <= 11) {
                    value = value.replace(/(\d{2})(\d{5})(\d{0,4})/, '($1) $2-$3');
                }
                e.target.value = value;
            }
        });
    }

    // Validação do formulário
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        let isValid = true;

        // Valida CPF
        if (cpfInput && !validarCPF(cpfInput.value)) {
            toggleDisplay('cpf-error', true);
            isValid = false;
        } else {
            toggleDisplay('cpf-error', false);
        }
        
        // Valida Telefone
        if (telefoneInput && !validarTelefone(telefoneInput.value)) {
            toggleDisplay('telefone-error', true);
            isValid = false;
        } else {
            toggleDisplay('telefone-error', false);
        }
        
        if (isValid) {
            toggleDisplay('form-success', true);
            setTimeout(() => {
                form.reset();
                toggleDisplay('form-success', false);
            }, 3000);
        }
        
        return false;
    });
});