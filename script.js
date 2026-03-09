const pizzas = [
    { nome: "Mussarela", preco: 40, img: "img/mussarela.jpg", quantidade: 0 },
    { nome: "Calabresa", preco: 45, img: "img/calabresa.jpg", quantidade: 0 },
    { nome: "Portuguesa", preco: 50, img: "img/portuguesa.jpg", quantidade: 0 },
    { nome: "Frango Catupiry", preco: 48, img: "img/frango.jpg", quantidade: 0 },
    { nome: "Chocolate", preco: 42, img: "img/chocolate.jpg", quantidade: 0 },
    { nome: "4 Queijos", preco: 52, img: "img/4queijos.jpg", quantidade: 0 },
    { nome: "Pepperoni", preco: 55, img: "img/pepperoni.jpg", quantidade: 0 },
    { nome: "Camarão", preco: 65, img: "img/camarao.jpg", quantidade: 0 }
];

const grid = document.getElementById("pizzaGrid");

pizzas.forEach((pizza, index) => {
    const card = document.createElement("div");
    card.classList.add("pizza-card");

    card.innerHTML = `
        <img src="${pizza.img}" class="pizza-img">
        <div class="pizza-info">
            <div class="pizza-name">${pizza.nome}</div>
            <div class="pizza-price">R$ ${pizza.preco.toFixed(2)}</div>

            <div class="quantity-control">
                <button onclick="alterarQuantidade(${index}, -1)">-</button>
                <span id="qtd-${index}" class="quantity-number">0</span>
                <button onclick="alterarQuantidade(${index}, 1)">+</button>
            </div>
        </div>
    `;

    grid.appendChild(card);
});

function alterarQuantidade(index, valor) {
    pizzas[index].quantidade += valor;

    if (pizzas[index].quantidade < 0) {
        pizzas[index].quantidade = 0;
    }

    document.getElementById(`qtd-${index}`).innerText = pizzas[index].quantidade;
}

function calcularTotal() {

    const pessoas = parseInt(document.getElementById("people").value);

    if (pessoas <= 0 || isNaN(pessoas)) {
        alert("Informe um número válido de pessoas!");
        return;
    }

    let total = 0;
    let totalItens = 0;

    pizzas.forEach(pizza => {
        total += pizza.preco * pizza.quantidade;
        totalItens += pizza.quantidade;
    });

    if (totalItens === 0) {
        alert("Adicione pelo menos uma pizza!");
        return;
    }

    const porPessoa = total / pessoas;

    document.getElementById("total").innerText =
        total.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

    document.getElementById("perPerson").innerText =
        porPessoa.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}