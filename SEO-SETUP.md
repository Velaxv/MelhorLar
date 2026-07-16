# MelhorLar — Setup SEO e Analytics (Semana 1)

Guia passo a passo para o site em:

**https://velaxv.github.io/MelhorLar/**

Arquivos já no repositório:

| Arquivo | Função |
|---------|--------|
| `robots.txt` | Diz aos buscadores o que indexar + aponta o sitemap |
| `sitemap.xml` | Lista de páginas para o Google |
| `js/config.js` | Cole aqui o ID do Google Analytics |
| `js/analytics.js` | Carrega o GA4 e registra cliques Amazon |
| Este guia | Search Console + checklist |

---

## 1. Google Analytics 4 (5 minutos)

1. Acesse [https://analytics.google.com](https://analytics.google.com) e faça login com sua conta Google.
2. **Admin** (engrenagem) → **Criar propriedade** (se ainda não tiver).
   - Nome: `MelhorLar`
   - Fuso: Brasil
   - Moeda: BRL
3. Crie um **fluxo de dados → Web**:
   - URL: `https://velaxv.github.io/MelhorLar`
   - Nome do fluxo: `MelhorLar Pages`
4. Copie o **ID de medição** (formato `G-XXXXXXXXXX`).
5. Abra o arquivo `js/config.js` no projeto e cole o ID:

```js
gaMeasurementId: 'G-XXXXXXXXXX',
```

6. Faça commit e push (ou peça para o assistente publicar).
7. Abra o site, clique em um botão “Ver na Amazon” e confira em Analytics:
   - **Relatórios → Tempo real** (deve mostrar 1 usuário)
   - Eventos: `page_view` e, ao clicar Amazon, `affiliate_click`

> Enquanto `gaMeasurementId` estiver vazio (`''`), **nenhum script do Google é carregado** (privacidade ok em desenvolvimento).

---

## 2. Google Search Console (10 minutos)

1. Acesse [https://search.google.com/search-console](https://search.google.com/search-console).
2. Clique em **Adicionar propriedade**.
3. Escolha **Prefixo do URL** (recomendado para GitHub Pages):
   ```
   https://velaxv.github.io/MelhorLar/
   ```
   (inclua a barra no final se o Console pedir; o importante é bater com a URL real do site)

### Verificar a propriedade

**Opção A — Meta tag (mais simples no Pages)**

1. No Search Console, escolha verificação por **Tag HTML**.
2. Você receberá algo assim:

```html
<meta name="google-site-verification" content="abc123xyz..." />
```

3. Cole essa linha no `<head>` do arquivo **`index.html`**, logo após o charset (há um comentário `<!-- SEARCH CONSOLE -->` marcando o lugar).
4. Commit + push e aguarde 1–2 minutos.
5. Volte ao Console e clique em **Verificar**.

**Opção B — Arquivo HTML**

1. Baixe o arquivo `googleXXXX.html` que o Console gera.
2. Coloque na raiz do repositório (junto com `index.html`).
3. Push → abra `https://velaxv.github.io/MelhorLar/googleXXXX.html` no navegador.
4. Clique em **Verificar**.

---

## 3. Enviar o sitemap

Depois de verificado:

1. No Search Console → **Sitemaps**.
2. Adicione:
   ```
   sitemap.xml
   ```
   (URL completa: `https://velaxv.github.io/MelhorLar/sitemap.xml`)
3. Enviar.

Confira se o arquivo abre no navegador:

- https://velaxv.github.io/MelhorLar/sitemap.xml  
- https://velaxv.github.io/MelhorLar/robots.txt  

---

## 4. Pedir indexação das páginas principais

Em **Inspeção de URL**, cole uma por uma e use **Solicitar indexação**:

1. `https://velaxv.github.io/MelhorLar/`
2. `https://velaxv.github.io/MelhorLar/philips-walita-airfryer-serie-1000-xl.html`
3. `https://velaxv.github.io/MelhorLar/brinox-panelas-ceramic-life-5-pecas.html`
4. `https://velaxv.github.io/MelhorLar/categorias.html`
5. `https://velaxv.github.io/MelhorLar/sobre.html`

Limite diário de solicitações: use com calma (as 5 principais bastam no início).

---

## 5. Checklist da semana 1

- [ ] Analytics criado e `gaMeasurementId` preenchido em `js/config.js`
- [ ] Push publicado no GitHub Pages
- [ ] Tempo real do GA mostrando visita
- [ ] Search Console verificado
- [ ] Sitemap enviado e sem erros
- [ ] Home + 2 reviews com “Solicitar indexação”
- [ ] Após alguns dias: **Desempenho** no Console mostra impressões (mesmo que poucas)

---

## 6. Quando publicar nova review

1. Criar o HTML da review.
2. Ativar o produto em `js/posts.js`.
3. Adicionar a URL em **`sitemap.xml`** com `<lastmod>` de hoje.
4. Push.
5. No Search Console: inspecionar a nova URL e solicitar indexação.

---

## 7. O que medir (semanal)

| Ferramenta | Métrica | Meta inicial |
|------------|---------|--------------|
| Search Console | Páginas indexadas | Todas as publicadas |
| Search Console | Impressões / cliques | Qualquer crescimento |
| Analytics | Usuários / páginas vistas | Tráfego recorrente |
| Analytics | Evento `affiliate_click` | Cliques saindo para Amazon |
| Amazon Associates | Cliques / pedidos | 1ª venda de validação |

---

## Problemas comuns

**Sitemap “não encontrado”**  
Espere o deploy do Pages (1–5 min) e confira se a branch `main` é a fonte do Pages em  
GitHub → Settings → Pages.

**Search Console não verifica**  
- Meta tag no `index.html` correto e já no ar  
- URL da propriedade idêntica (com `/MelhorLar/`)  
- Cache: abra o código-fonte da home (`Ctrl+U`) e busque `google-site-verification`

**GA sem dados**  
- ID começa com `G-`  
- Bloqueador de anúncios desligado no teste  
- Aguardar 1 min no relatório de Tempo real
