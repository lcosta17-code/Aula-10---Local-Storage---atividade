// --- PASSO 1: Captura do DOM e Inicialização de Variáveis ---
const form = document.getElementById('cadastroForm');
const inputNome = document.getElementById('nome');
const inputURL = document.getElementById('URL');
const listaFavoritos = document.getElementById('listaFavoritos');

const CHAVE_STORAGE = 'meusFavoritos';

// Lógica de Inicialização: Busca do localStorage ou inicia array vazio
let favoritos = JSON.parse(localStorage.getItem(CHAVE_STORAGE)) || [];

// --- PASSO 2: Função de Renderização (Atualização da Tela) ---
function renderizarFavoritos() {
    // 1. Limpa completamente o conteúdo interno para evitar duplicados
    listaFavoritos.innerHTML = '';

    // 2. Percorre cada elemento do array de dados usando um loop (forEach)
    favoritos.forEach((item, index) => {
        // 3. Gera dinamicamente uma nova tag de linha de lista (<li>)
        const li = document.createElement('li');

        // 4. Preenche o elemento com o nome, link externo e botão de exclusão com o índice correspondente
        li.innerHTML = `
            <a href="${item.url}" target="_blank">${item.nome}</a>
            <button class="btn-excluir" onclick="excluirFavorito(${index})">Excluir</button>
        `;

        // 5. Acrescentar este elemento filho ao contêiner principal da lista
        listaFavoritos.appendChild(li);
    });
}

// Garantia de Persistência: Chamada na raiz para carregar ao abrir a página
renderizarFavoritos();

// --- PASSO 3: Interceptação e Validação do Formulário ---
form.addEventListener('submit', function(e) {
    // Interrupção Padrão
    e.preventDefault();

    // Captura e Limpeza com .trim()
    const valorNome = inputNome.value.trim();
    const valorURL = inputURL.value.trim();

    // Validação básica (o HTML5 'required' ajuda, mas o JS valida o conteúdo limpo)
    if (valorNome === '' || valorURL === '') {
        alert('Por favor, preencha todos os campos corretamente.');
        return; // Interrompe o fluxo se houver campos vazios
    }

    // --- PASSO 4: Armazenamento e Atualização ---
    // Agrupa as variáveis em uma estrutura de Objeto
    const novoFavorito = {
        nome: valorNome,
        url: valorURL
    };

    // Insira este objeto no final do array de controle
    favoritos.push(novoFavorito);

    // Gravação no Storage: Converte o array para string de texto corrido
    localStorage.setItem(CHAVE_STORAGE, JSON.stringify(favoritos));

    // Fluxo de Finalização: Atualiza a tela e limpa o formulário
    renderizarFavoritos();
    form.reset();
});

// --- PASSO 5: Mecanismo de Exclusão Individual ---
// Função global para ser acessada pelo atributo 'onclick' gerado na renderização
window.excluirFavorito = function(index) {
    // Remove o item correspondente do array pelo índice numérico
    favoritos.splice(index, 1);

    // Atualiza o localStorage com a nova versão reduzida
    localStorage.setItem(CHAVE_STORAGE, JSON.stringify(favoritos));

    // Redesenha a tela sem o item removido
    renderizarFavoritos();
};
