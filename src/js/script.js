const produtos = [
    {
        id: 1,
        nome: "Switch Urban",
        categoria: "Urban",
        descricao: "Moto elétrica compacta ideal para o dia a dia na cidade. Autonomia de 120km.",
        preco: 18900.00,
        imagem: "../src/assets/images/switch_urban.jpg",
    },

    {
    id: 2,
    nome: "Voltz EVS",
    categoria: "Sport",
    descricao: "Design esportivo com motor de alto torque. 0 a 60km/h em 3.5 segundos.",
    preco: 32500.00,
    imagem: "../src/assets/images/voltz_evs.jpg",
},
{
    id: 3,
    nome: "Voltz Street",
    categoria: "Premium",
    descricao: "Scooter elétrico premium com painel digital e autonomia de 130km.",
    preco: 89900.00,
    imagem: "../src/assets/images/voltz_street.jpg",
},
{
    id: 4,
    nome: "Energica Ego",
    categoria: "Superbike",
    descricao: "Superbike elétrica italiana com 145cv e autonomia de 200km.",
    preco: 124000.00,
    imagem: "../src/assets/images/energica_ego.jpg",
},
{
    id: 5,
    nome: "Horwin CR6",
    categoria: "Naked",
    descricao: "Naked elétrica com visual agressivo e bateria removível de longa duração.",
    preco: 24800.00,
    imagem: "../src/assets/images/horwin_cr6.jpg",
},
]

function formatarMoeda(valor) {
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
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
                    <button class="btn btn-primary">Comprar</button>
                </div>
            </div>
        `;

        grade.appendChild(card);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    renderizarProdutos();
});