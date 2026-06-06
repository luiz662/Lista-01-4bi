# pop — Exercícios ReactJS: Componentes e Props

Três projetos React independentes, cada um com 10 exercícios resolvidos.

---

## Estrutura

```
pop/
├── lista01/   → Exercícios 01 a 10
├── lista02/   → Exercícios 11 a 20
└── lista03/   → Exercícios 21 a 30
```

---

## Como rodar cada projeto

Entre na pasta desejada e execute:

```bash
npm install
npm start
```

A aplicação abrirá em `http://localhost:3000`.

---

## Resumo dos exercícios

### Lista 01 (1–10)
1. `Titulo` — prop `texto` em `<h1>`
2. `Paragrafo` — prop `conteudo` em `<p>`
3. `Imagem` — props `src` e `alt` em `<img>`
4. `Botao` — prop `label` em `<button>`
5. `Usuario` — props `nome` e `idade`
6. `Produto` — props `nome` e `preco`
7. `Saudacao` — prop `nome`
8. `CardSimples` — props `titulo` e `descricao`
9. `Rodape` — prop `ano`
10. `Status` — prop `mensagem` em `<span>`

### Lista 02 (11–20)
11. `Perfil` — props `nome`, `email`, `foto`
12. `CardProduto` — props `nome`, `preco`, `descricao`
13. `ListaUsuarios` — lista de `Usuario` com props variadas
14. `Post` — props `titulo`, `autor`, `conteudo`
15. `Comentario` + `ListaComentarios` — props `autor` e `mensagem`
16. `CardComImagem` — props `imagem`, `titulo`, `texto`
17. `TabelaSimples` — lista de dados via props
18. `Aluno` — props `nome` e `nota` (condicional Aprovado/Reprovado)
19. `Menu` — lista de itens via props
20. `Layout` — `<Header />`, `<Main />`, `<Footer />` com props

### Lista 03 (21–30)
21. `Card` com `children`
22. `ListaProdutos` — usa `CardProduto` via props
23. `BotaoCustomizado` — props `texto`, `cor`, `tamanho`
24. `Alerta` — prop `tipo` (sucesso, erro, aviso)
25. `TabelaGenerica` — props `colunas` e `dados`
26. `Modal` — props `titulo`, `conteudo`, `rodape`
27. `Dashboard` — vários componentes com props
28. `Formulario` — prop `campos` (array dinâmico)
29. `ListaFiltrada` — props `lista` e `criterio`
30. `PaginaDinamica` — página completa via props
