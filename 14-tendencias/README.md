# 14. Tendências em Linguagens de Programação

## Enunciado

➔ Escolha uma linguagem emergente, investigue e elabore uma apresentação textual
crítica sobre ela.

## Resposta

➔ Será escolhida a linguagem "Kotlin", pois Kotlin é uma linguagem de programação moderna criada pela JetBrains (a mesma empresa que faz o IntelliJ) e lançada oficialmente em 2016. Ela emergiu com um objetivo claro: ser tudo o que os desenvolvedores amavam em Java, mas sem as partes frustrantes. Em 2019, o Google a nomeou como a linguagem oficial para desenvolvimento Android, o que selou seu futuro e acelerou sua adoção massivamente.

### Pontos Fortes 

- Segurança Contra Nulos (Seu Superpoder): A característica mais famosa do Kotlin é seu sistema de tipos que, por padrão, não permite que uma variável seja nula (null). Isso elimina em tempo de compilação a causa nº 1 de crashes em apps Java: o NullPointerException. Para permitir um nulo, você precisa ser explícito (String?), forçando o programador a verificar se o valor existe antes de usá-lo. É como se a linguagem te obrigasse a checar se uma caixa está vazia antes de tentar tirar algo de dentro dela.

- Código Conciso e Legível: Kotlin foi projetado para reduzir drasticamente a quantidade de código repetitivo ("boilerplate") que é comum em Java. Com recursos como data classes (para criar classes de dados em uma linha), inferência de tipo e propriedades inteligentes, o código fica muito mais limpo, curto e fácil de entender.

- Interoperabilidade Total com Java: Este foi o segredo de seu sucesso. Você pode ter código Kotlin e Java no mesmo projeto, chamar um a partir do outro sem nenhum problema. Isso permitiu que empresas com enormes sistemas em Java adotassem Kotlin de forma gradual, sem precisar reescrever tudo do zero.

- Corrotinas (Asynchronia Simplificada): Kotlin oferece uma maneira muito mais simples e elegante de lidar com programação assíncrona (tarefas que rodam em segundo plano, como chamadas de rede). As corrotinas fazem código complexo e não-bloqueante parecer simples e sequencial, evitando o infame "callback hell" do passado.

### Pontos Fracos

elocidade de Compilação: Embora tenha melhorado muito, em projetos muito grandes, o tempo de compilação do Kotlin pode ser um pouco mais lento que o do Java puro. Para o desenvolvedor no dia a dia, isso pode significar esperar alguns segundos a mais para o app construir.

Curva de Aprendizagem para Novos Conceitos: Apesar de ser mais fácil em muitos aspectos, Kotlin introduz conceitos funcionais e de programação avançada (como corrotinas e extension functions) que exigem uma mudança de mentalidade para desenvolvedores que vêm de um fundo puramente tradicional de Java.

Ecossistema Fora do Android/JVM: A força esmagadora do Kotlin está no desenvolvimento para Android e para servidores que rodam na Máquina Virtual Java (JVM). Embora o projeto Kotlin Multiplatform (para rodar em iOS, Web e Desktop) seja promissor, seu ecossistema nessas áreas ainda é muito menos maduro que o de suas alternativas diretas, como Swift (para iOS) ou TypeScript (para a Web).

### Conclusão

Kotlin é uma evolução pragmática e inteligentemente projetada sobre as fundações do Java. Ela corrige com sucesso as maiores dores históricas da sua linguagem-mãe, resultando em um código mais seguro, limpo e prazeroso de escrever. Para o desenvolvimento Android, Kotlin já venceu e é o padrão indiscutível. Seu grande desafio para o futuro é provar que o sonho do Kotlin Multiplatform pode se tornar uma realidade robusta, para que ela possa transcender o ecossistema JVM e se tornar uma verdadeira potência em todas as áreas do desenvolvimento de software.