const form = document.getElementById('cadastroForm');
const cepInput = document.getElementById('cep');
const telefoneInput = document.getElementById('telefone');
const senhaInput = document.getElementById('senha');
const confirmarSenhaInput = document.getElementById('confirmarSenha');
const mensagemErro = document.getElementById('mensagemErro');
const dataNascimento = document.getElementById('dataNascimento');

// Máscara de CEP
cepInput.addEventListener('input', () => {
    let value = cepInput.value.replace(/\D/g, '');
    if (value.length > 5) {
        value = value.slice(0,5) + '-' + value.slice(5,8);
    }
    cepInput.value = value;
});

// Máscara de telefone
telefoneInput.addEventListener('input', () => {
    let value = telefoneInput.value.replace(/\D/g, '');
    if (value.length > 10) {
        value = value.replace(/^(\d{2})(\d{5})(\d{4}).*/, '($1) $2-$3');
    } else if (value.length > 5) {
        value = value.replace(/^(\d{2})(\d{4})(\d{0,4}).*/, '($1) $2-$3');
    } else if (value.length > 2) {
        value = value.replace(/^(\d{2})(\d{0,5})/, '($1) $2');
    }
    telefoneInput.value = value;
});

// Validação de data de nascimento
function validarDataNascimento(data) {
    const hoje = new Date();
    const nascimento = new Date(data);
    const idade = hoje.getFullYear() - nascimento.getFullYear();
    const mes = hoje.getMonth() - nascimento.getMonth();

    if (mes < 0 || (mes === 0 && hoje.getDate() < nascimento.getDate())) {
        return idade - 1;
    }
    return idade;
}

// Validação geral do formulário
form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Valida senha
    if (senhaInput.value !== confirmarSenhaInput.value) {
        mensagemErro.textContent = 'As senhas não coincidem!';
        return;
    }

    // Valida data de nascimento
    const idade = validarDataNascimento(dataNascimento.value);
    if (isNaN(idade) || idade < 12) {
        mensagemErro.textContent = 'Idade mínima de 12 anos para cadastro.';
        return;
    }

    mensagemErro.textContent = '';

    alert(
        `Cadastro realizado com sucesso!\n\n` +
        `Nome: ${document.getElementById('nome').value}\n` +
        `CPF: ${document.getElementById('cpf').value}\n` +
        `Data de Nascimento: ${dataNascimento.value}\n` +
        `Endereço: ${document.getElementById('endereco').value}\n` +
        `CEP: ${cepInput.value}\n` +
        `Telefone: ${telefoneInput.value}\n` +
        `E-mail: ${document.getElementById('email').value}`
    );

    form.reset();
});
