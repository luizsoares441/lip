# 11. Programação Funcional

## Enunciado

➔ Implemente uma solução funcional com recursão e funções de alta ordem,
escolhendo um problema real ou fictício.

## Resposta

➔ Este programa resolve o problema prático de calcular o preço total de um carrinho de compras que contém tanto itens individuais quanto "cestas" com outros produtos dentro. A solução funciona em duas etapas: primeiro, uma função de alta ordem (map) percorre o carrinho e cria uma nova lista com um desconto de 10% aplicado aos itens mais caros. Em seguida, uma função recursiva (calcularTotal) soma os preços dessa nova lista; ela sabe como somar itens normais e, quando encontra uma cesta, "mergulha", chamando a si mesma para somar os itens que estão lá dentro, garantindo que o valor final seja o correto.

[Programa](exemplo.js)