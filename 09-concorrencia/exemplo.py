import threading
import time

def regar_flores():
    print("Comecei a regar as flores...")
    time.sleep(2)
    print("Flores regadas!")

def colher_tomates():
    print("Comecei a colher os tomates...")
    time.sleep(3)
    print("Tomates colhidos!")


# Criamos as duas "equipes de trabalho" (threads)
thread_das_flores = threading.Thread(target=regar_flores)
thread_dos_tomates = threading.Thread(target=colher_tomates)

# Damos a ordem para as duas equipes começarem ao mesmo tempo
thread_das_flores.start()
thread_dos_tomates.start()

# O programa principal espera as duas equipes terminarem
thread_das_flores.join()
thread_dos_tomates.join()

print("Trabalho do dia finalizado!")