let livrosFiltrados1 = [];
let livrosFiltrados2 = [];
let livrosOriginais1 = [];
let livrosOriginais2 = [];

function obterFiltro() {
    const pagina = window.location.pathname.toLowerCase();
    if (pagina.includes("indisponivel")) return "indisponivel";
    if (pagina.includes("disponivel")) return "disponivel";
    if (pagina.includes("emprestado")) return "emprestado";
    return "todos";
}

function renderizarLivros(livros1, livros2) {
    const filtro = obterFiltro();

    livrosFiltrados1 = filtro === "todos" ? livros1 : livros1.filter(l => l.status === filtro);
    livrosFiltrados2 = filtro === "todos" ? livros2 : livros2.filter(l => l.status === filtro);

    livrosOriginais1 = [...livrosFiltrados1];
    livrosOriginais2 = [...livrosFiltrados2];

    exibir(livrosFiltrados1, livrosFiltrados2);
}

function criarCard(livro) {
    const li = document.createElement("li");
    li.className = "card-livro";

    const imagemHtml = livro.imagem
        ? `<img src="${livro.imagem}" alt="${livro.nome}" class="livro-imagem">`
        : `<div class="livro-sem-capa">Sem capa</div>`;

    const corStatus = {
        "disponivel": "imagens/verde.png",
        "emprestado": "imagens/amarelo.png",
        "indisponivel": "imagens/vermelho.png"
    };
    const icone = corStatus[livro.status] ?? "imagens/nulo.png";

    li.innerHTML = `
        <div class="livro-capa-wrapper">
            ${imagemHtml}
            <img src="${icone}" class="badge-status" alt="${livro.status}">
        </div>
        <span class="livro-nome">${livro.nome}</span>
        <span class="livro-autor">${livro.autor}</span>
        <span class="livro-editora">${livro.editora}</span>
        <span class="livro-data">${livro.data ?? "Sem data"}</span>
    `;

    return li;
}

function exibir(lista1, lista2) {
    const ul1 = document.getElementById("lista-livros-1");
    const ul2 = document.getElementById("lista-livros-2");
    if (!ul1 || !ul2) return;

    ul1.innerHTML = "";
    ul2.innerHTML = "";

    lista1.forEach(livro => ul1.appendChild(criarCard(livro)));
    lista2.forEach(livro => ul2.appendChild(criarCard(livro)));
}

function ordenar(direcao) {
    if (direcao === "padrao") {
        exibir(livrosOriginais1, livrosOriginais2);
        return;
    }
    const ordenaData = (a, b) => {
        const dataA = a.data ?? 0;
        const dataB = b.data ?? 0;
        return direcao === "asc" ? dataA - dataB : dataB - dataA;
    };

    const ordenados1 = [...livrosFiltrados1].sort(ordenaData);
    const ordenados2 = [...livrosFiltrados2].sort(ordenaData);
    exibir(ordenados1, ordenados2);
}

document.addEventListener("DOMContentLoaded", () => {
    Promise.all([
        fetch("P4.json").then(res => res.json()),
        fetch("P1.json").then(res => res.json())
    ])
    .then(([P4, P1]) => renderizarLivros(P4, P1))
    .catch(err => {
        console.error("Erro ao carregar os arquivos JSON:", err);
        renderizarLivros([], []);
    });
});
//livros1 é a prateleira 4(programação) e livros2 era a prateleira 1(literatura)