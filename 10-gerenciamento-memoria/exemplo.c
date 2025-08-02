#include <stdio.h>
#include <stdlib.h>

int main()
{
    int *numero_ptr;

    // 1. Alocação Manual: Pede espaço na memória para guardar um número inteiro.
    numero_ptr = (int *)malloc(sizeof(int));

    // 2. Uso da Memória: Coloca um valor no espaço alocado.
    *numero_ptr = 42;
    printf("O número alocado é: %d\n", *numero_ptr);

    // 3. Liberação Manual: Devolve o espaço de memória para o sistema.
    // Se esta linha for esquecida, a memória vaza.
    free(numero_ptr);
}