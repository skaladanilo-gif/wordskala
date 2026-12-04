# Skala Games

Jogos de palavra da Skala+ para jogar com a turma no mesmo lugar, cada um no próprio celular (2 a 5 jogadores). Também dá para jogar todo mundo num aparelho só.

- `/` — hub Skala Games, com os jogos e o campo para entrar numa sala pelo código.
- `/wordskala/` — trava letras com aparelho 3D (three.js). Sai um tema, cada um digita uma palavra e trava a letra inicial. Vai até as 20 letras e ganha quem fizer mais pontos.
- `/conecta/` — corrente de palavras: cada palavra começa com o final da anterior; a partir da 6ª palavra a ligação vira duas letras e na 14ª o tempo cai. Quem deixa o tempo acabar perde uma vida.

## Como funciona

- `shared/core.js` tem o que os jogos dividem: salas online, relógio do servidor, som, avisos e o dicionário.
- As salas ficam no Supabase (projeto `quadro-producao-skala`), na tabela `wordskala_rooms`. Quem joga só lê a tabela; toda gravação passa pelas funções `wordskala_create_room`, `wordskala_get_room` e `wordskala_update_room`, com controle de versão para dois aparelhos não gravarem por cima um do outro. Salas paradas há mais de um dia são apagadas quando alguém cria uma nova.
- `dict/pt.txt` e `dict/en.txt` são listas ordenadas, sem acento, usadas para conferir as palavras no próprio navegador.
  - Português: formas do dicionário Hunspell pt-BR (pacote `dictionary-pt`, LGPL-3.0 ou MPL-2.0) — palavras-base, plurais e femininos, mais as formas que aparecem na lista de frequência pt-BR do projeto FrequencyWords (MIT).
  - Inglês: palavras do `dwyl/english-words` (Unlicense) que aparecem na lista de frequência em inglês do FrequencyWords.

## Publicação

Site estático na Vercel, publicado sozinho a cada push na branch `main`. Não precisa de build nem de variáveis de ambiente: a chave do Supabase em `shared/core.js` é a chave pública (publishable).
