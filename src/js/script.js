const produtos = [
    {
        id: 1,
        nome: "Switch Urban",
        categoria: "Urban",
        descricao: "Café racer elétrico com motor exposto e acabamento em cobre. Autonomia de 120km.",  // Switch Urban
        preco: 18900.00,
        imagem: "../src/assets/images/switch_urban.jpg",
    },

    {
    id: 2,
    nome: "Voltz EVS",
    categoria: "Sport",
    descricao: "Café racer elétrico em azul claro com garfo dourado e design aerodinâmico. 0 a 60km/h em 3.5s.", // Voltz EVS
    preco: 32500.00,
    imagem: "../src/assets/images/voltz_evs.jpg",
},
{
    id: 3,
    nome: "Voltz Street",
    categoria: "Premium",
    descricao: "Naked futurista com rodas laranja e chassi escuro. Motor de alto torque e 150km de autonomia.", // Voltz Street
    preco: 89900.00,
    imagem: "../src/assets/images/voltz_street.jpg",
},
{
    id: 4,
    nome: "Energica Ego",
    categoria: "Superbike",
    descricao: "Naked musculosa com escapamento duplo e posição agressiva. Bateria de longa duração.", // Energica Ego
    preco: 124000.00,
    imagem: "../src/assets/images/energica_ego.jpg",
},
{
    id: 5,
    nome: "Horwin CR6",
    categoria: "Naked",
    descricao: "Café racer minimalista branco e amarelo com suspensão premium e bateria removível.", // Horwin CR6
    preco: 24800.00,
    imagem: "../src/assets/images/horwin_cr6.jpg",
},
]

function formatarMoeda(valor) {
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function formatarMoeda(valor) {
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function adicionarCarrinho(nome) {
    alert(`✅ "${nome}" adicionado ao carrinho!`);
}

function renderizarProdutos() {
    const grade = document.getElementById('grade-produtos');
    if (!grade) return;

    grade.innerHTML = '';

    produtos.forEach(produto => {
        const card = document.createElement('article');
        card.classList.add('card-produto');

        card.innerHTML = `
            <img src="${produto.imagem}" alt="${produto.nome}" />
            <div class="card-info">
                <p class="card-categoria">${produto.categoria}</p>
                <h2 class="card-nome">${produto.nome}</h2>
                <p class="card-descricao">${produto.descricao}</p>
                <div class="card-rodape">
                    <span class="card-preco">${formatarMoeda(produto.preco)}</span>
                    <button class="btn btn-primary" onclick="adicionarCarrinho('${produto.nome}')">
                        🛒 Adicionar ao Carrinho
                    </button>
                </div>
            </div>
        `;

        grade.appendChild(card);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    renderizarProdutos();
    renderizarCarrinho();

    const btnDesconto = document.getElementById('btn-desconto');
    if (btnDesconto) btnDesconto.addEventListener('click', aplicarDesconto);
});

const carrinho = [
    { nome: "Switch Urban", qtd: 1, preco: 18900.00, imagem: "/src/assets/images/switch_urban.jpg" },
    { nome: "Voltz EVS", qtd: 2, preco: 32500.00, imagem: "/src/assets/images/voltz_evs.jpg" },
    { nome: "Voltz Street", qtd: 1, preco: 89900.00, imagem: "/src/assets/images/voltz_street.jpg" },
    { nome: "Energica Ego", qtd: 1, preco: 124000.00, imagem: "/src/assets/images/energica_ego.jpg" },
    { nome: "Horwin CR6", qtd: 3, preco: 24800.00, imagem: "/src/assets/images/horwin_cr6.jpg" },
];

let descontoAplicado = false;

function calcularTotal(itens) {
    return itens.reduce((acumulador, item) => {
        return acumulador + (item.preco * item.qtd);
    }, 0);
}

function atualizarExibicaoTotal(valor) {
    const spanTotal = document.getElementById('total-compra');
    if (spanTotal) spanTotal.textContent = formatarMoeda(valor);

    const spanSubtotal = document.getElementById('subtotal');
    if (spanSubtotal) spanSubtotal.textContent = formatarMoeda(calcularTotal(carrinho));
}

function renderizarCarrinho() {
    const lista = document.getElementById('lista-carrinho');
    if (!lista) return;

    lista.innerHTML = '';

    carrinho.forEach(item => {
        const li = document.createElement('li');
        li.classList.add('item-carrinho');

        li.innerHTML = `
            <img class="item-img" src="${item.imagem}" alt="${item.nome}" />
            <div>
                <p class="item-nome">${item.nome}</p>
                <p class="item-qtd">Qtd: ${item.qtd}</p>
            </div>
            <span class="item-preco">${formatarMoeda(item.preco * item.qtd)}</span>
        `;

        lista.appendChild(li);
    });

    totalAtual = calcularTotal(carrinho);
    atualizarExibicaoTotal(totalAtual);
}

function aplicarDesconto() {
    if (descontoAplicado) return;

    const totalComDesconto = carrinho.reduce((acumulador, item) => {
        return acumulador + (item.preco * item.qtd * 0.9);
    }, 0);

    totalAtual = totalComDesconto;
    descontoAplicado = true;

    atualizarExibicaoTotal(totalAtual);

    const btn = document.getElementById('btn-desconto');
    if (btn) {
        btn.disabled = true;
        btn.textContent = '✓ Desconto de 10% aplicado!';
    }

    const linhaDesconto = document.getElementById('linha-desconto');
    if (linhaDesconto) {
        const valorDesconto = calcularTotal(carrinho) - totalAtual;
        linhaDesconto.style.display = 'flex';
        document.getElementById('valor-desconto').textContent = `- ${formatarMoeda(valorDesconto)}`;
    }
}