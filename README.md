# WordSkala

O trava letras online da Skala+. Cada pessoa entra numa sala pelo próprio celular (2 a 5 jogadores), o jogo sorteia um tema e cada um trava uma letra por vez antes do tempo acabar. A partida vai até as 20 letras serem travadas e ganha quem fizer mais pontos. Também dá para jogar todo mundo num aparelho só.

## Como funciona

- `index.html` é o site inteiro: o aparelho em 3D (three.js), as telas e as regras.
- As salas ficam no Supabase (projeto `quadro-producao-skala`), na tabela `wordskala_rooms`. Quem joga só lê a tabela; toda gravação passa pelas funções `wordskala_create_room`, `wordskala_get_room` e `wordskala_update_room`, que usam controle de versão para dois aparelhos não gravarem por cima um do outro.
- O tempo de cada vez segue o relógio do servidor (`wordskala_now`), então todos veem o mesmo cronômetro.
- Salas sem movimento há mais de um dia são apagadas quando alguém cria uma sala nova.

## Publicação

Site estático, publicado na Vercel a partir deste repositório. Não precisa de build nem de variáveis de ambiente: a chave do Supabase no `index.html` é a chave pública (publishable).
