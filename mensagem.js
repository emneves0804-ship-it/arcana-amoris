
document.addEventListener("DOMContentLoaded", () => {
    const dados = JSON.parse(
        sessionStorage.getItem("arcanaMensagem") || "null"
    );

    if (!dados) {
        document.getElementById("nome-arcano").textContent =
            "Mensagem não encontrada";

        document.getElementById("mensagem-personalizada").textContent =
            "Volte à mesa dos Arcanos e escolha sua carta novamente.";

        return;
    }

    document.getElementById("nome-arcano").textContent =
        dados.nomeArcano;

    document.getElementById("nome-convidado").textContent =
        dados.nomeConvidado;

    document.getElementById("mensagem-personalizada").textContent =
        dados.mensagem;

    const imagem = document.getElementById("imagem-personalizada");
    imagem.src = "imagens/" + dados.imagem;
    imagem.alt = dados.nomeArcano;
});

document.addEventListener("DOMContentLoaded", () => {
    const dados = JSON.parse(
        sessionStorage.getItem("arcanaMensagem") || "null"
    );

    if (!dados) {
        document.getElementById("nome-arcano").textContent =
            "Mensagem não encontrada";

        document.getElementById("mensagem-personalizada").textContent =
            "Volte à mesa dos Arcanos e escolha sua carta novamente.";

        return;
    }

    document.getElementById("nome-arcano").textContent =
        dados.nomeArcano;

    document.getElementById("nome-convidado").textContent =
        dados.nomeConvidado;

    document.getElementById("mensagem-personalizada").textContent =
        dados.mensagem;

    const imagem = document.getElementById("imagem-personalizada");
    imagem.src = "imagens/" + dados.imagem;
    imagem.alt = dados.nomeArcano;
});