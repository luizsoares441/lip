# 7. Implementação de Subprogramas

## Enunciado

➔ Desenhe e explique a pilha de chamadas de um exemplo recursivo definido por
você.

## Resposta

➔ Será usado o fatorial recursivo para exemplificar uma pilha de chamadas, pois em sua logica o programa chama dentro de si mesmo a função, a empilhando até um determinada condição de parada. Após isso ela ira desempilha com o resultado 

### Exemplo

Iremos usar fatorial passando 3.

Tarefa 1: Calcular fatorial(3). (Para isso, preciso do fatorial(2)).
Tarefa 2 (no topo): Calcular fatorial(2). (Para isso, preciso do fatorial(1)).
Tarefa 3 (no topo): Calcular fatorial(1).

Chegamos na nossa condição de parada.

Agora o programa resolve a pilha, de cima para baixo.

Resolvendo fatorial(1): A resposta é 1. Tarefa concluída, sai da pilha.
Resolvendo fatorial(2): Ele pega o 1 da tarefa anterior, calcula 2 * 1 = 2. Tarefa concluída, sai da pilha.
Resolvendo fatorial(3): Ele pega o 2 da tarefa anterior, calcula 3 * 2 = 6. Tarefa concluída, sai da pilha.
Resultado final: 6. A pilha de tarefas está vazia.

[Desenho](fatorial.png)