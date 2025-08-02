const carrinho = [
    { nome: 'Queijo Coalho (peça)', tipo: 'item', preco: 25.00 },
    { nome: 'Tomate (kg)', tipo: 'item', preco: 7.00 },
    {
        nome: 'Cesta de Café da Manhã',
        tipo: 'cesta',
        itens: [
            { nome: 'Café em Pó (500g)', tipo: 'item', preco: 18.00 },
            { nome: 'Bolo de Milho', tipo: 'item', preco: 15.00 }
        ]
    }
];


// Função recursiva para calcular o preço total de uma lista de itens.
const calcularTotal = (listaDeItens) => {
    // Caso Base: Se a lista está vazia, o total é 0.
    if (listaDeItens.length === 0) {
        return 0;
    }
    // Passo Recursivo:
    const [primeiro, ...resto] = listaDeItens;

    // Se o primeiro item for uma cesta, calcula o total dela recursivamente.
    // Se for um item normal, apenas pega seu preço.
    const precoDoPrimeiro = (primeiro.tipo === 'cesta')
        ? calcularTotal(primeiro.itens)
        : primeiro.preco;

    return precoDoPrimeiro + calcularTotal(resto);
};


// Exemplo 

console.log("--- Iniciando cálculo do carrinho ---");

// 1. FUNÇÃO DE ALTA ORDEM (map) para aplicar descontos.
// 'map' cria uma nova lista, aplicando uma função a cada item.
const carrinhoComDesconto = carrinho.map(item => {
    if (item.tipo === 'item' && item.preco > 20) {
        // Retorna um NOVO objeto com o preço atualizado.
        return { ...item, preco: item.preco * 0.90 };
    }
    return item;
});

console.log("\nCarrinho original:", carrinho);
console.log("Carrinho com desconto aplicado:", carrinhoComDesconto);


// 2. RECURSÃO para o cálculo final.
const precoFinal = calcularTotal(carrinhoComDesconto);

console.log(`\n---------------------------------`);
console.log(`O PREÇO TOTAL DO CARRINHO É: R$ ${precoFinal.toFixed(2)}`);
console.log(`---------------------------------`);