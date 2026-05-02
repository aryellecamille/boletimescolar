let aluno = {
    nome: "Aryelle",
    idade: 22,
    notas: [7, 8, 9],

    calcularMedia() {
        return this.notas.reduce((soma, n) => soma + n, 0) / this.notas.length;
    }
};

const { nome, idade } = aluno;

function verificarSituacao(media) {
    return media >= 7 ? "Aprovado" : "Reprovado";
}

function render() {
    let media = aluno.calcularMedia();
    let situacao = verificarSituacao(media);

    console.log("=== DADOS DO ALUNO ===");
    console.log("Nome:", nome);
    console.log("Idade:", idade);

    console.log("Notas:");
    for (let nota of aluno.notas) {
        console.log(nota);
    }

    console.log("Média:", media.toFixed(2));
    console.log("Situação:", situacao);

    document.getElementById("info").innerHTML = `
        <div class="item"><strong>Nome:</strong> ${nome}</div>
        <div class="item"><strong>Idade:</strong> ${idade}</div>

        <div class="item">
            <strong>Notas:</strong>
            <div class="badges">
                ${aluno.notas.map(n => `<span class="badge">${n}</span>`).join("")}
            </div>
        </div>

        <div class="result">Média: ${media.toFixed(2)}</div>
        <div class="result">Situação: ${situacao}</div>
    `;
}

render();