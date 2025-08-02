#include <stdio.h>

void adicionarPorValor(int p)
{
    p = p + 50;
    // será +50, porem apenas nesse scopo, pois e uma copia de p
}

void adicionarPorReferencia(int *p_ptr)
{
    *p_ptr = *p_ptr + 50;
    // o valor irá mudar pois temos sua referencia direta
}

int main()
{
    int pontos = 100;

    adicionarPorValor(pontos);
    // valor não mudara

    adicionarPorReferencia(&pontos);
    // valor mudara

    return 0;
}