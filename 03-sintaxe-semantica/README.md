# 3. Descrições Sintáticas e Semânticas

## Enunciado

➔ Crie uma mini-gramática fictícia para uma linguagem que você mesmo inventar,
com exemplos de análise léxica

## Resposta

➔ Criar uma gramatica ficticia, e um padrão para escrever receitas em arquivos de texto de forma limpa, organizada e fácil de ler. O objetivo é que qualquer pessoa (ou até um programa de computador) possa entender os ingredientes e os passos sem confusão.

### Sintaxe

Nome do arquivo: ex: coxinha.receita
Seções: Ex: Massa, Recheio
ingredientes: Inicialmente com "-", com estrutura de "- quantidade e unidade: "nome ingrediente"
preparo: Inicialmente com "-", e seguido da instrução

### Analise

Token: SECAO: "Massa", "Preparo",
Token: QUANTIDADE: "2 xicaras, 500ml", 
Token: INGREDIENTE: "Frango desfiado", 
Token: INSTRUCAO: "Misturar tudo",
Token: MARCADOR: "-',
Token: SEPARADOR: ":"

### Exemplo

MASSA:
- 2 xicaras: "Farinha de Trigo"
- 500ml: "Caldo de Galinha"

Preparo:
- Misturar tudo

### Como computador lê

Massa -> SECAO
- -> MARCADOR
2 xicaras -> QUANTIDADE
: -> SEPARADOR
"Farinha de Trigo" -> INGREDIENTE
- -> MARCADOR
500ml -> QUANTIDADE
: -> SEPARADOR
"Caldo de Galinha" -> INGREDIENTE

Preparo -> SECAO
- -> MARCADOR
Misturar tudo -> INSTRUCAO