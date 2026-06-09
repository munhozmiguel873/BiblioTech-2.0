const usuarioLogado = JSON.parse(
    sessionStorage.getItem("usuarioLogado") || 'null'
);

if (!usuarioLogado || usuarioLogado.tipo !== "cliente") {
    window.location.href = "index.html";
}

const busca = document.getElementById("busca");
const listaLivros = document.getElementById("lista-livros");

let livros = [];

async function carregarLivros() {
    try {
        const resposta = await fetch("https://api.example.com/livros");

        if (!resposta.ok) {
            throw new Error("Erro ao buscar livros");
        }

        livros = await resposta.json();
    } catch (erro) {
        console.warn("API de livros indisponível, usando dados locais.", erro);
        livros = [
            { id: 1, titulo: "O Pequeno Príncipe", autor: "Antoine de Saint-Exupéry", foto: "https://via.placeholder.com/80x110?text=Principe" },
            { id: 2, titulo: "Dom Casmurro", autor: "Machado de Assis", foto: "https://via.placeholder.com/80x110?text=Casmurro" },
            { id: 3, titulo: "1984", autor: "George Orwell", foto: "https://via.placeholder.com/80x110?text=1984" }
        ];
    }

    renderizarLivros(livros);
}

function renderizarLivros(lista) {

    listaLivros.innerHTML = "";

    if (lista.length === 0) {
        listaLivros.innerHTML =
            "<p>Nenhum livro encontrado.</p>";
        return;
    }

    lista.forEach(livro => {

        const card = document.createElement("div");

        card.classList.add("livro");

        card.innerHTML = `
            <h3>${livro.titulo}</h3>
            <p><strong>Autor:</strong> ${livro.autor}</p>
            <button onclick="fazerEmprestimo(${livro.id})">
                Pegar Empréstimo
            </button>
        `;

        listaLivros.appendChild(card);
    });
}

if (busca) {
    busca.addEventListener("input", () => {

        const termo = busca.value.toLowerCase();

        const filtrados = livros.filter(livro =>
            livro.titulo.toLowerCase().includes(termo)
        );

        renderizarLivros(filtrados);
    });
}

async function fazerEmprestimo(livroId) {

    const livro = livros.find(l => l.id === livroId);

    if (!livro) {
        alert("Livro não encontrado para empréstimo.");
        return;
    }

    const emprestimos = JSON.parse(localStorage.getItem('emprestimos') || '[]');
    const dataDevolucao = new Date();
    dataDevolucao.setDate(dataDevolucao.getDate() + 7);

    emprestimos.push({
        id: Date.now(),
        titulo: livro.titulo,
        usuario: usuarioLogado.nome,
        dataDevolucao: dataDevolucao.toISOString(),
        foto: livro.foto || 'https://via.placeholder.com/80x110?text=Capa'
    });

    localStorage.setItem('emprestimos', JSON.stringify(emprestimos));
    alert('Empréstimo realizado com sucesso!');
}

carregarLivros();