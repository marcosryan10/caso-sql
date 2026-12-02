# Caso SQL — O desaparecimento no campus

Um jogo de investigação para praticar SQL. Descubra o paradeiro de um estudante consultando os registros do campus e reúna as evidências de um desvio de equipamentos.

[Jogar online](https://marcosryan10.github.io/caso-sql/)

## Como jogar

Leia a missão, consulte as tabelas em **Explorar banco** e escreva um comando no terminal. São três níveis com quatro desafios cada. As dicas explicam o caminho e, em uma segunda consulta, mostram uma solução. Tentativas incorretas podem ser refeitas. O manual completo está no jogo.

O nome do estudante é sorteado entre 12 opções em cada nova partida. Ele acompanha a história, o cadastro no banco, as pistas e o relatório final. Recarregar mantém a partida; reiniciar neste navegador evita repetir o nome anterior. Jogadores diferentes fazem sorteios independentes, então podem receber o mesmo nome.

## Executar localmente

É necessário Node.js para instalar o motor do banco e um servidor HTTP para servir os arquivos.

1. Clone este repositório.
2. Execute `npm install`. O script de instalação copia sql.js e WebAssembly para `dist/vendor`.
3. Sirva a pasta `dist` por HTTP. Com Python instalado: `python -m http.server 8080 --directory dist`.
4. Acesse `http://localhost:8080`.

Não abra o HTML com duplo clique: Web Worker e WebAssembly precisam de HTTP. Para os jogadores da versão online, não há instalação.

## Organização do código

| Arquivo | Responsabilidade |
| --- | --- |
| dist/index.html | Interface e manual |
| dist/style.css | Estilos e adaptação a telas menores |
| dist/app.js | Controles, progresso e sorteio do personagem |
| dist/case-data.js | Banco inicial, nomes, história e missões |
| dist/engine.js | Execução e validação de SQL |
| dist/worker.js | Banco separado da interface |
| scripts/copy-sqlite.cjs | Preparação dos arquivos do SQLite |
| test.cjs | Testes das missões e variações |

## Banco de dados

SQLite real, executado no navegador com sql.js 1.13.0. São seis tabelas: pessoas, locais, acessos, equipamentos, emprestimos e evidencias. Os relacionamentos usam chaves estrangeiras; evidencias possui uma restrição CHECK para o campo confirmada.

Cada navegador mantém seu próprio banco. O localStorage salva o progresso confirmado, sem sincronização entre dispositivos. Não há servidor compartilhando dados dos jogadores.

## Conteúdos

- Nível 1: SELECT, FROM, projeção, WHERE, AND, comparação, ORDER BY, DESC e DISTINCT.
- Nível 2: JOIN, ON, relacionamentos, aliases, COUNT, GROUP BY e HAVING.
- Nível 3: subconsulta, MAX, INSERT, VALUES, UPDATE, SET, DELETE e integridade referencial.

## Validação

Consultas são avaliadas pelos valores retornados; soluções equivalentes são aceitas. Duplicatas são consideradas. A ordem das colunas deve corresponder ao pedido, e a ordem das linhas só é exigida quando solicitada. As alterações são executadas em uma cópia e comparadas com todo o estado esperado. Tentativas incorretas são descartadas. O terminal executa um comando por vez e interrompe consultas demoradas.

As soluções estão no código e nas dicas: o projeto é um jogo didático. Personagens e acontecimentos são fictícios.

## Testes

Execute `npm test`. A suíte verifica as 12 opções de personagem nos 12 desafios, nomes no banco e nas evidências, restauração, consultas equivalentes, ordenação, comandos inválidos, descarte de alterações incorretas e integridade referencial.

## Dependências

sql.js usa licença MIT, preservada em dist/vendor/LICENSE-sql.js.txt. As fontes externas são opcionais e possuem alternativas do sistema.

## Publicação no GitHub Pages

O workflow `.github/workflows/pages.yml` instala o SQLite, executa os testes e publica o conteúdo de `dist`. Atualizações na branch `main` são publicadas automaticamente após os testes passarem. O Pages está configurado para usar GitHub Actions.
