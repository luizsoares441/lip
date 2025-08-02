const canteiros = [
    { nome: 'Tomate', umidade: 20 },
    { nome: 'Coentro', umidade: 70 },
    { nome: 'Alface', status: 'manutencao' },
    { nome: 'Cebola', umidade: 40 }
];

const UMIDADE_MINIMA = 50;

console.log("--- Iniciando verificação dos canteiros ---");

for (const canteiro of canteiros) {

    if (canteiro.status === 'manutencao') {
        console.log(`- ${canteiro.nome}: EM MANUTENÇÃO (pulando).`);
        continue;
    }

    if (canteiro.umidade < UMIDADE_MINIMA) {
        console.log(`- ${canteiro.nome}: Umidade baixa (${canteiro.umidade}%). PRECISA IRRIGAR.`);
    } else {
        console.log(`- ${canteiro.nome}: Umidade OK (${canteiro.umidade}%). Não irrigar.`);
    }
}

console.log("\n--- Verificação finalizada. ---");