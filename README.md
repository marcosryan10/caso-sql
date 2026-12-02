# Caso SQL — O desaparecimento no campus

Jogo educativo em português com SQLite real (sql.js 1.13.0), 3 níveis sequenciais e 12 desafios. História e personagens fictícios.

Jogar online: https://caso-sql-campus-0212.magicrowan8.chatgpt.site/

## Executar

Após clonar, execute `npm install` para instalar sql.js e preparar o motor SQLite em `dist/vendor`. Depois, sirva a pasta `dist` em um servidor HTTP estático. Exemplo, com Python instalado: `python -m http.server 8080 --directory dist`. Acesse `http://localhost:8080`. Não abra o HTML com duplo clique: o Worker e o WebAssembly precisam de HTTP. A hospedagem online elimina a necessidade de instalação para jogadores.

## Arquivos

- `dist/index.html`: interface e manual dentro do jogo.
- `dist/style.css`: visual responsivo.
- `dist/app.js`: interface, progresso local e comunicação com Worker.
- `dist/case-data.js`: história, banco inicial e desafios com soluções de referência.
- `dist/engine.js`: execução e validação das consultas e alterações.
- `dist/worker.js`: SQLite em processo de navegador separado, com limite de tempo aplicado pela interface.
- `dist/vendor/`: sql.js e WebAssembly com licença MIT preservada.
- `test.cjs`: teste das missões, consultas equivalentes e recuperação de erros.

## Regras e implementação

Um jogador ou dupla. Cada nível exige quatro desafios concluídos. Tentativas ilimitadas; dicas progressivas; sem perda de vidas. Soluções podem variar: a validação compara os valores retornados, preservando duplicatas e exigindo ordem apenas quando solicitada. Para alterações, compara todo o estado das tabelas com o estado esperado. Uma tentativa acontece em uma cópia e só é confirmada quando correta. Isso impede que erros quebrem desafios futuros. SQLite aplica chaves estrangeiras nas tentativas. Há um comando por execução e timeout para consultas demoradas.

O banco e a posição na história ficam no localStorage do navegador. Não há conta nem banco compartilhado entre jogadores. O JavaScript contém as soluções de referência: é um jogo didático, não uma prova com respostas secretas. As tabelas acessos, emprestimos e pessoas se relacionam por chaves; locais e equipamentos completam o modelo, e evidencias registra a investigação.

## Conteúdos propostos

1. SELECT, FROM, projeção, WHERE, AND, comparação, ORDER BY, DESC, DISTINCT.
2. JOIN, ON, chaves estrangeiras, aliases, COUNT, GROUP BY, HAVING.
3. Subconsulta, MAX, INSERT, VALUES, chave primária, CHECK, UPDATE, SET, DELETE e integridade referencial.

**Conferir a ordem com a tabela indicada pela professora, que não estava acessível.** A atividade menciona equipes de 4 a 5 pessoas; o grupo informou 3 integrantes. Confirmar a composição e eventual material físico com a professora.

## Entrega e apresentação

Publicar o conteúdo de `dist` em hospedagem estática para acesso por link. Subir este projeto em um repositório GitHub para a entrega de código documentado; a hospedagem Sites não substitui o repositório GitHub solicitado. Um integrante apresenta narrativa/regras, outro banco/conceitos e outro demonstra o fluxo. Todos devem conhecer o jogo. Uma validação humana final deve conferir a distribuição dos conceitos com o plano da disciplina.

Teste automatizado: `node test.cjs`. Os recursos SQLite são locais. As fontes Google são opcionais e têm fallback para fontes do sistema. Código do projeto disponível para uso e adaptação pelo grupo; sql.js mantém sua própria licença MIT em vendor.

## Personagens por partida

Cada partida nova sorteia um entre 12 nomes. O nome escolhido aparece no cadastro da pessoa 3, nos enunciados, nas pistas, nas soluções e no relatório final. Recarregar mantém a mesma identidade. Reiniciar evita repetir o nome da partida anterior neste navegador. Navegadores diferentes sorteiam de forma independente; duas pessoas podem receber o mesmo nome. Partidas antigas continuam com Lucas para preservar os dados já salvos.
