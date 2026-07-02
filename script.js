

function enviarFormulario() {
    let nome = document.getElementById("nome_inserir").value
    let resposta = confirm("Deseja realmente enviar o formulário?");
    event.preventDefault();

    if (resposta) {
        document.getElementById('confirmar_envio').innerText = (nome + ", seu formulário foi enviado com sucesso! Em breve entraremos em contato para novos negócios!");
    } else {
        document.getElementById('confirmar_envio').innerText = (nome + ", o envio do seu formulário foi cancelado...");
    }
}
