# 10. Gerenciamento de Memória

## Enunciado

➔ Pesquise como ocorre a gestão de memória em duas linguagens distintas e monte
um quadro comparativo de sua autoria.

## Resposta

➔ A gestão de memória em C é um processo manual onde o programador tem controle e responsabilidade total, usando malloc() para alocar e free() para liberar memória, o que oferece alta performance ao custo de um alto risco de erros como vazamentos de memória. Em contraste, Python utiliza um sistema automático baseado em contagem de referências e um Coletor de Lixo (Garbage Collector), onde o interpretador gerencia toda a alocação e liberação. Isso torna o desenvolvimento muito mais simples e seguro para o programador, eliminando a maioria dos riscos de vazamento, mas introduz um pequeno overhead de performance e abstrai o controle de baixo nível sobre a memória.

[Exemplo em c](exemplo.c)
[Exemplo em python](exemplo.py)