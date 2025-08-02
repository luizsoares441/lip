% --- Fatos Básicos (O que existe no nosso mundo) ---

pessoa(ana).
pessoa(beto).
pessoa(clara).

banca(1).
banca(2).
banca(3).

produto(flores).
produto(tomates).
produto(queijo).

% --- Regras (Como as coisas se relacionam) ---

% Definição de "ao lado"
ao_lado(Banca1, Banca2) :- (Banca1 is Banca2 - 1) ; (Banca1 is Banca2 + 1).

% A Regra Principal: O que define uma SOLUÇÃO VÁLIDA?
% Uma solução é uma lista de 3 feirantes onde todas as pistas são verdadeiras.
solucao(Feirantes) :-
    
    % Pista 1: A pessoa com flores está na banca 1.
    member(vende(Pessoa1, flores, 1), Feirantes),

    % Pista 2: Beto está ao lado de quem vende tomates.
    member(vende(beto, _, BancaBeto), Feirantes),
    member(vende(_, tomates, BancaTomates), Feirantes),
    ao_lado(BancaBeto, BancaTomates),

    % Pista 3: Clara não está na banca 3.
    member(vende(clara, _, BancaClara), Feirantes),
    BancaClara \= 3, % O operador para "diferente"

    % Regra implícita: Cada pessoa, produto e banca são únicos.
    % (Prolog faria isso com mais lógica, mas a ideia é essa).
    ...