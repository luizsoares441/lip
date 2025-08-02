# 9. Concorrência

## Enunciado

➔ Explique a diferença entre threads e processos e implemente um exemplo de
concorrência personalizado

## Resposta

➔ Um processo é um programa com seu próprio espaço de memória, tornando-o isolado e pesado. Threads são unidades de execução mais leves que rodam dentro de um processo, compartilhando sua memória. Essa partilha permite comunicação rápida para concorrência, mas exige sincronização para evitar conflitos. O exemplo em Python demonstra esta concorrência, que, devido ao Global Interpreter Lock (GIL), intercala tarefas eficientemente em operações de espera (I/O), mas não executa código Python em paralelo real em múltiplos núcleos de CPU.

[Exemplo de concorrencia](exemplo.py)