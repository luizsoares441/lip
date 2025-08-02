# 13. Linguagens para Scripts e Web

## Enunciado

➔ Crie um pequeno roteiro ou script usando uma linguagem de script para
automação ou manipulação de dados, com contexto próprio.

## Resposta

➔ Este script em Python resolve o problema comum de uma pasta de downloads bagunçada. Ele automatiza a organização de arquivos de forma simples: primeiro, ele define categorias como "Imagens" e "Documentos" e as extensões de arquivo correspondentes (como .jpg e .pdf). Em seguida, ele percorre todos os arquivos na pasta especificada, verifica a extensão de cada um e o move para a subpasta da categoria correta. Se um arquivo não pertencer a nenhuma categoria conhecida, ele é movido para uma pasta "Outros", garantindo que a pasta principal fique limpa. É um exemplo prático de como poucas linhas de código podem automatizar uma tarefa manual e repetitiva.

[Programa](exemplo.py)