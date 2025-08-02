# 2. Ambientes de Programação

## Enunciado

➔ Elabore um diagrama próprio que explique compiladores, interpretadores e
máquinas virtuais com exemplos de sua escolha.

## Resposta

➔ Fazer a elaboração de um diagrama para cada um dos itens listados, junto ao um resumo que liste os principais pontos que ocorrem ao decorrer do processo.

---
### Compiladores

➔ O compilador ler o seu código-fonte inteiro de uma vez e o traduz para um arquivo escrito em linguagem de máquina (ou outro código de baixo nível). Esse novo arquivo, chamado de "executável", pode ser rodado diretamente pelo sistema operacional.

[Diagrama de compilador](diagrama_compilador.png)
---
### Interpretadores

➔ O interpretador lê e executa o seu código-fonte linha por linha, em tempo real. Ele age como um intermediário que lê uma instrução, a traduz para o computador, a executa, e só então passa para a próxima.

[Diagrama de interpretador](diagrama_interpretador.png)
---

### Máquinas Virtuais

➔  Máquina Virtual é uma abordagem híbrida. O processo tem duas fases: primeiro, um compilador traduz o código-fonte para um código intermediário chamado bytecode. Esse bytecode não é código de máquina, mas um código genérico e otimizado. Depois, um programa chamado Máquina Virtual (instalado no computador do usuário) executa esse bytecode.

[Diagrama de máquina virtual](diagrama_vm.png)