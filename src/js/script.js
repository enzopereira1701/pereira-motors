const produtos = [
    {
        id: 1,
        nome: "Switch Urban",
        categoria: "Urban",
        descricao: "Café racer elétrico com motor exposto e acabamento em cobre. Autonomia de 120km.",
        preco: 18900.00,
        imagem: "/src/assets/images/switch_urban.jpg",
    },
    {
        id: 2,
        nome: "Voltz EVS",
        categoria: "Sport",
        descricao: "Café racer elétrico em azul claro com garfo dourado e design aerodinâmico. 0 a 60km/h em 3.5s.",
        preco: 32500.00,
        imagem: "/src/assets/images/voltz_evs.jpg",
    },
    {
        id: 3,
        nome: "Voltz Street",
        categoria: "Premium",
        descricao: "Naked futurista com rodas laranja e chassi escuro. Motor de alto torque e 150km de autonomia.",
        preco: 89900.00,
        imagem: "/src/assets/images/voltz_street.jpg",
    },
    {
        id: 4,
        nome: "Energica Ego",
        categoria: "Superbike",
        descricao: "Naked musculosa com escapamento duplo e posição agressiva. Bateria de longa duração.",
        preco: 124000.00,
        imagem: "/src/assets/images/energica_ego.jpg",
    },
    {
        id: 5,
        nome: "Horwin CR6",
        categoria: "Naked",
        descricao: "Café racer minimalista branco e amarelo com suspensão premium e bateria removível.",
        preco: 24800.00,
        imagem: "/src/assets/images/horwin_cr6.jpg",
    },
];
 
// Carrinho começa vazio — itens são salvos no localStorage
let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];
let descontoAplicado = false;
 
/* ─── UTILITÁRIOS ─────────────────────────────────────── */
 
function formatarMoeda(valor) {
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}
 
function salvarCarrinho() {
    localStorage.setItem('carrinho', JSON.stringify(carrinho));
}
 
function calcularTotal(itens) {
    return itens.reduce((acumulador, item) => acumulador + (item.preco * item.qtd), 0);
}
 
/* ─── ADICIONAR AO CARRINHO ───────────────────────────── */
 
function adicionarCarrinho(id) {
    const produto = produtos.find(p => p.id === id);
    if (!produto) return;
 
    const itemExistente = carrinho.find(item => item.id === id);
 
    if (itemExistente) {
        itemExistente.qtd += 1;
    } else {
        carrinho.push({
            id: produto.id,
            nome: produto.nome,
            preco: produto.preco,
            imagem: produto.imagem,
            qtd: 1,
        });
    }
 
    salvarCarrinho();
    alert(`✅ "${produto.nome}" adicionado ao carrinho!`);
}
 
/* ─── REMOVER DO CARRINHO ─────────────────────────────── */
 
function removerDoCarrinho(id) {
    carrinho = carrinho.filter(item => item.id !== id);
    descontoAplicado = false;
    salvarCarrinho();
    renderizarCarrinho();
}

function removerDoCarrinho(id) {
    const item = carrinho.find(item => item.id === id);
    carrinho = carrinho.filter(item => item.id !== id);
    descontoAplicado = false;
    salvarCarrinho();
    renderizarCarrinho();
    if (item) alert(`🗑️ "${item.nome}" removido do carrinho.`);}
 
/* ─── RENDERIZAR PRODUTOS (index.html) ────────────────── */
 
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
                    <button class="btn btn-primary" onclick="adicionarCarrinho(${produto.id})">
                        🛒 Adicionar ao Carrinho
                    </button>
                </div>
            </div>
        `;
 
        grade.appendChild(card);
    });
}
 
/* ─── ATUALIZAR TOTAIS (loja.html) ────────────────────── */
 
function atualizarExibicaoTotal(valor) {
    const spanTotal = document.getElementById('total-compra');
    if (spanTotal) spanTotal.textContent = formatarMoeda(valor);
 
    const spanSubtotal = document.getElementById('subtotal');
    if (spanSubtotal) spanSubtotal.textContent = formatarMoeda(calcularTotal(carrinho));
}
 
/* ─── RENDERIZAR CARRINHO (loja.html) ─────────────────── */
 
function renderizarCarrinho() {
    const lista = document.getElementById('lista-carrinho');
    if (!lista) return;
 
    lista.innerHTML = '';
 
    if (carrinho.length === 0) {
        lista.innerHTML = `
            <li class="carrinho-vazio">
                <p>Seu carrinho está vazio.</p>
                <a href="/index.html" class="btn btn-primary">Ver motos</a>
            </li>
        `;
        atualizarExibicaoTotal(0);
        return;
    }
 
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
            <button class="btn-remover" onclick="removerDoCarrinho(${item.id})" title="Remover item">
                🗑
            </button>
        `;
 
        lista.appendChild(li);
    });
 
    // Reseta desconto ao re-renderizar
    const btnDesconto = document.getElementById('btn-desconto');
    if (btnDesconto && !descontoAplicado) {
        btnDesconto.disabled = false;
        btnDesconto.textContent = '🏷 Aplicar desconto de 10%';
    }
 
    const linhaDesconto = document.getElementById('linha-desconto');
    if (linhaDesconto && !descontoAplicado) {
        linhaDesconto.style.display = 'none';
    }
 
    atualizarExibicaoTotal(calcularTotal(carrinho));
}
 
/* ─── DESCONTO ────────────────────────────────────────── */
 
function aplicarDesconto() {
    if (descontoAplicado || carrinho.length === 0) return;
 
    const totalComDesconto = carrinho.reduce((acumulador, item) => {
        return acumulador + (item.preco * item.qtd * 0.9);
    }, 0);
 
    descontoAplicado = true;
    alert(`🏷️ Desconto de 10% aplicado com sucesso!`);
 
    atualizarExibicaoTotal(totalComDesconto);
 
    const btn = document.getElementById('btn-desconto');
    if (btn) {
        btn.disabled = true;
        btn.textContent = '✓ Desconto de 10% aplicado!';
    }
 
    const linhaDesconto = document.getElementById('linha-desconto');
    if (linhaDesconto) {
        const valorDesconto = calcularTotal(carrinho) - totalComDesconto;
        linhaDesconto.style.display = 'flex';
        document.getElementById('valor-desconto').textContent = `- ${formatarMoeda(valorDesconto)}`;
    }
}
 
/* ─── INIT ────────────────────────────────────────────── */
 
document.addEventListener('DOMContentLoaded', () => {
    renderizarProdutos();
    renderizarCarrinho();
 
    const btnDesconto = document.getElementById('btn-desconto');
    if (btnDesconto) btnDesconto.addEventListener('click', aplicarDesconto);
});