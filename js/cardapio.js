const CSV_URL = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQOfpLa3-1Vi-o-D9CnF_e-2q8gRLUpM9vy9E6yc9yMeURRd0k8FLiZiF--LDd8SO3vtYFCx-tBXjFg/pub?output=csv';

let dadosCompletos = []; // Guarda os dados do CSV

async function buscarDados() {
    const res = await fetch(CSV_URL); // Busca os dados do CSV
    const texto = await res.text(); // Converte os dados para Strings
    const linhas = texto.split('\n').slice(1); // Remove o cabeçalho (1 linha do EXCEL)
    
    dadosCompletos = linhas.map(linha => {
        const [imagem, nome, descricao, valor, categoria] = linha.split(','); // Separador dos itens
        return { imagem, nome, descricao, valor, categoria: categoria?.trim() }; // Remove espaços em branco
    });

    filtrar('Salgados'); // Salgados se torna o padrao ao entrar no site
}

window.filtrar = filtrar; 

function filtrar(categoriaAlvo) {
    const container = document.getElementById('cardapio-geral'); // Pega o container p/ add no html
    container.innerHTML = ''; // Limpa o container

    const itensFiltrados = dadosCompletos.filter(item => 
        item.categoria === categoriaAlvo); // Filtra os itens pela categoria

    itensFiltrados.forEach(item => {
        if (!item.nome) return;
        // Cria o card no html
        const html = ` 
            <div class="card-item">
                <img src="${item.imagem}" alt="${item.nome}">
                <div class="textosCard">
                    <h5>${item.nome}</h5>
                    <p>${item.descricao}</p>
                    <span class="preco">R$ ${item.valor}</span>
                </div>
            </div>
        `;
        container.innerHTML += html; // Adiciona o card 
    });
}

buscarDados();