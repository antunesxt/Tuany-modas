# Tuany Modas — relatório da prévia local (não oficial)

> **Escopo:** prévia local. Nada foi publicado, hospedado, registrado ou automatizado; nenhum domínio foi configurado; nenhuma mensagem foi enviada. Os arquivos estão em `tuany-modas/` e não alteram o projeto existente.

> **Atualização após auditoria (27/12/2026):** o site foi movido para `site/` e recebeu `netlify.toml` (`publish = "site"`) e `README.md`. Correções aplicadas: `telephone` do JSON-LD para `+55 31 99319-1401`; textos "confirmados pela loja" substituídos por "confirme com a loja pelo WhatsApp"; `--sticky-header-h` sincronizado com a altura real do cabeçalho no mobile; `html:has(:target)` protegido por `prefers-reduced-motion: no-preference`; validação de caminho em `serve.mjs`; cor do ponto do favicon alinhada à paleta. A classificação dos 11 critérios da skill `design-profissional` está no `README.md` e na revisão enviada ao usuário — este relatório mantém o registro original da geração.

---

## 1. Arquivos entregues

| Arquivo | Função |
|---|---|
| `tuany-modas/index.html` | Página única (cabeçalho, hero, categorias, atendimento, loja, rodapé) + SEO/OG/JSON-LD |
| `tuany-modas/css/styles.css` | Tokens de cor/espaçamento, escala fluida, mobile-first, acessibilidade |
| `tuany-modas/js/main.js` | JS progressivo mínimo: link ativo no menu e foco ao navegar por âncora |
| `tuany-modas/assets/favicon.svg` | Favicon tipográfico próprio (T em vinho + ponto pêssego) |
| `tuany-modas/serve.mjs` | Servidor local só para inspeção: `node tuany-modas/serve.mjs 4180` |
| `tuany-modas/RELATORIO.md` | Este relatório |

---

## 2. Decisões de design ligadas à tarefa

- **Tarefa do visitante = entender a oferta e abrir o WhatsApp.** O CTA verde de WhatsApp (`wa.me/553193191401`) aparece no cabeçalho, no hero, ao fim do fluxo de atendimento e no rodapé, sempre com a mensagem pré-preenchida fornecida. Nenhum outro caminho compete com ele (sem carrinho, sem formulário, sem checkout).
- **Paleta quente própria**, diferente da referência Sjons: vinho (`#5B1B27`/`#35070F`), creme (`#FFF9F3`/`#FBEFE4`), pêssego (`#F3C9AE`), terracota (`#A85226`/`#8A3F1C`) e oliva (`#4E3A2A`). Verde fica reservado para o WhatsApp, criando um único ponto de ação.
- **Logotipo tipográfico intencional** (sem imitar logo oficial): marca "T" em bloco vinho com ponto pêssego + nome em serifa itálica. O mesmo motivo vira favicon.
- **Vitrine por categorias (Adulto, Infantil, Vestidos, Conjuntos)** com **slots tipográficos** (sem fotos genéricas que pareçam produto real), tag visível "Foto a confirmar pela loja" e `aria-label` equivalente. Textos neutros, sem preços, tamanhos ou estoque.
- **Hero assimétrico** (mobile empilhado; a partir de 768px, coluna de texto larga + cartão de endereço em vinho como âncora), com espaço negativo intencional e título editorial em três linhas.
- **Proximidade e consistência:** cada bloco tem largura de leitura controlada (`~38rem`), títulos em serifa, corpo em sem serifa de sistema (sem fontes externas), cartões de categoria idênticos em estrutura e espaçamento da escala `--space-*` (múltiplos de 4px).
- **Atendimento em 3 passos simples** (escolher nas redes/vitrine → chamar no WhatsApp → combinar com a loja). Nenhum prazo, frete ou tempo de resposta prometido.
- **Loja:** endereço completo, horário com ressalva visível ("Confirme a vigência do horário com a loja antes de ir"), "Como chegar" apontando ao Google Maps com o endereço exato, links de Instagram, Facebook e TikTok. A representação de mapa é ilustrativa e rotulada como tal (`role="img"`), não simula mapa real.
- **Estrutura sem invenções:** sem depoimentos, sem nota do Google, sem selos de plataforma, sem emojis, sem numeração decorativa, sem métricas.
- **SEO:** `title`, `description`, viewport, Open Graph **sem imagem** (nenhuma foto oficial confirmada), `noindex` coerente com prévia local. JSON-LD `ClothingStore` só com nome, descrição, telefone, endereço, área atendida e `sameAs`; **sem `aggregateRating` e sem `openingHours`** (vigência do horário precisa ser confirmada).

---

## 3. Inspeção em mobile e desktop

Ferramenta: navegador headless (Chromium 1248, via automação local), servidor `tuany-modas/serve.mjs` em `http://127.0.0.1:4180/`. Estado: página carregada, CSS/JS/favicon servidos (HTTP 200), **0 erros de console, 0 requisições falhas**.

| Viewport | Resolução | `scrollWidth`/`clientWidth` | Overflow horizontal | Alvos < 44px | Altura da página |
|---|---|---|---|---|---|
| Mobile | 360 × 800 | 360 / 360 | não | 0 | 6.697px |
| Tablet | 768 × 1024 | 768 / 768 | não | 0 | 4.552px |
| Desktop | 1440 × 900 | 1440 / 1440 | não | 0 | 4.669px |

- **Telas verificadas visualmente** (capturas lidas): topo em 360, 768 e 1440; página inteira em 360 e 768; seções de categorias, atendimento, loja e rodapé em 1440; foco visível em 360.
- **Teclado:** ordem de foco confirmada — skip link → logo → Categorias → Atendimento → Loja → WhatsApp (cabeçalho) → Falar no WhatsApp (hero) → Ver categorias. Skip link move o foco para `#conteudo`; clique no menu move o foco para a seção (`#categorias` com topo visível abaixo do cabeçalho fixo).
- **Contraste (WCAG AA) medido no CSS final:** corpo 16,09:1; texto secundário 9,39:1; sobretítulo/terracota 7,16:1; botão WhatsApp branco/verde 5,78:1; texto sobre cartão vinho 12,32:1; slots (adulto 12,32:1, infantil 11,59:1, vestidos 7,16:1, conjuntos 9,46:1); nota do horário 5,70:1; rodapé 13,9:1. Todos ≥ 4,5:1.
- **`prefers-reduced-motion: reduce`:** `scroll-behavior` computado como `auto`; transições reduzidas a 0,01ms. Nenhuma informação depende de hover ou animação.

---

## 4. Classificação nos 11 critérios de qualidade comercial

Conforme = atende nesta prévia · Problema = precisa de correção antes de publicar · NV = não verificável neste ambiente · NA = não se aplica a esta versão.

| # | Critério | Classificação | Observação |
|---|---|---|---|
| 1 | Clareza da proposta (o que a loja oferece) | **Conforme** | Título, subtítulo e 4 categorias explicam roupas adulto e infantil em Betim. |
| 2 | Caminho principal de conversão (WhatsApp) | **Conforme** | CTA repetido em 4 pontos, todos com `wa.me` e texto pré-preenchido; nenhuma ação concorrente. |
| 3 | Consistência de informações confirmadas | **Conforme** | Só dados fornecidos; horário com ressalva; nenhuma peça com preço atribuído. |
| 4 | Responsividade e leitura em celular | **Conforme** | 360/768/1440 sem overflow, alvos ≥44px, recomposição real (não só redução). |
| 5 | Acessibilidade (semântica, foco, contraste, movimento) | **Conforme** | H1 único, hierarquia de títulos, skip link, foco visível, contraste AA medido, reduced-motion. |
| 6 | Hierarquia visual e direção de arte | **Conforme** | Serifa editorial + sem serifa, escala fluida, paleta quente própria, contraste de pesos. |
| 7 | Confiança e conteúdo real (fotos, logo, preços) | **Problema** | Slots marcados como "foto a confirmar"; logotipo tipográfico provisório. **Bloqueia publicação**, não a prévia. |
| 8 | Atendimento e canais oficiais atualizados | **NV** | Links usam os endereços confirmados; não foi possível abrir Instagram/TikTok/Facebook/WhatsApp para conferir vigência. Horário precisa de confirmação. |
| 9 | SEO técnico e dados estruturados | **Conforme** | Title, description, OG sem imagem inventada, JSON-LD sem `aggregateRating`. `canonical`/`og:url` omitidos por falta de domínio. |
| 10 | Conformidade legal/privacidade | **NA** | Sem formulário, cookie, analytics ou coleta de dados; não há política a inventar. Reavaliar se surgir coleta. |
| 11 | Publicação e operação em produção | **NV** | Prévia local apenas; domínio, hospedagem, HTTPS e teste em dispositivos reais não executados. |

> **Não há aprovação global.** O critério 7 é um bloqueio conhecido de publicação; os critérios 8 e 11 são não verificados.

### Itens não verificados (NV) explicitamente
- Teste de toque e **teclado virtual em Android e iOS** (apenas emulação de viewport no Chromium headless).
- Comportamento dos links externos em navegadores reais (abertura do app do WhatsApp, Instagram, TikTok, Facebook e Google Maps).
- Domínio publicado, HTTPS, `canonical`, `og:url` e pré-visualização de link.
- Leitor de tela real (NVDA, VoiceOver, TalkBack) e zoom 200%/400% do navegador.
- Vigência dos perfis oficiais e do horário informado.

---

## 5. O que confirmar com a Tuany antes de publicar

1. **Fotos autorizadas** por categoria (Adulto, Infantil, Vestidos, Conjuntos) — substituir os slots "foto a confirmar pela loja".
2. **Logotipo oficial** (para trocar a marca tipográfica provisória e o favicon).
3. **Peças, tamanhos e preços vigentes** por categoria — inclusive se "vestido mídi com bojo" e "últimos vestidos" ainda estão no estoque.
4. **Horário real** de funcionamento (hoje: segunda a sábado, 9h30 às 19h, informado no perfil público, vigência a confirmar) — se confirmado, também pode entrar no JSON-LD.
5. **Política de trocas e devoluções** e forma de pagamento/entrega, caso queiram divulgá-las.
6. **Domínio e hospedagem** — depois, inserir `canonical`, `og:url` e remover `noindex`.
7. **Links oficiais** — conferir se Instagram, TikTok, Facebook e o número de WhatsApp continuam ativos.
8. **Revisão de privacidade** — nesta versão não há coleta de dados; se forem adicionados formulário, analytics ou mapa incorporado, será necessário texto de privacidade conforme a LGPD.
