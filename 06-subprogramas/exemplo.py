
def adicionar_por_valor(pontos_copia):
  # dentro da função o valor será + 50
  pontos_copia = pontos_copia + 50

pontos = 100
adicionar_por_valor(pontos)
  # o valor não ira mudar



def adicionar_por_referencia(jogador_ref):
  
  # como e um dicionario o tipo mudara
  jogador_ref["pontos"] = jogador_ref["pontos"] + 50

jogador = {"nome": "Player1", "pontos": 100}
adicionar_por_referencia(jogador)
  # o valor ira mudar + 50