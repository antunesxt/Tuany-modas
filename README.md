# Tuany Modas — prévia não oficial (pronta para Netlify)

Página única de vitrine para a **Tuany Modas** (roupas adulto e infantil, Rua Simonésia 361, São Luiz, Betim - MG). Mantém o WhatsApp `(31) 9 9319-1401` como único canal de atendimento; sem checkout, sem formulário e sem coleta de dados.

> **Importante:** é uma **prévia não oficial**. Fotos, logotipo, peças, tamanhos, preços, horário e políticas ainda não foram confirmados pela loja. Por isso `index.html` mantém `noindex, nofollow`. **Não remova o `noindex` nem divulgue a URL antes do aceite da empresa.**

## Estrutura

```text
.
├── netlify.toml      # configuração do Netlify (publish = "site")
├── README.md
├── RELATORIO.md      # relatório interno de auditoria (não é publicado)
├── serve.mjs         # servidor local opcional para inspeção
└── site/             # pasta publicada no Netlify
    ├── index.html
    ├── css/styles.css
    ├── js/main.js
    └── assets/favicon.svg
```

## Hospedar no Netlify

**Opção 1 — conectado ao GitHub (recomendado):**
1. Envie este repositório para `https://github.com/antunesxt/Tuany-modas` (branch `main`).
2. No Netlify: **Add new site → Import an existing project → GitHub → antunesxt/Tuany-modas**.
3. Build command: **deixe vazio** (site estático).
4. Publish directory: **`site`** (o `netlify.toml` já define isso).
5. **Deploy site**. O Netlify gera `https://<nome-aleatorio>.netlify.app`.

**Opção 2 — arrastar e soltar (sem Git):**
1. Comprima **o conteúdo da pasta `site/`** (ou a pasta `site/` inteira) em ZIP.
2. Acesse `https://app.netlify.com/drop` e arraste o ZIP.

## Antes de tornar público / apresentar à loja

1. Obter fotos autorizadas para substituir os slots "Foto a confirmar pela loja".
2. Trocar a marca tipográfica provisória pelo logotipo oficial, se existir.
3. Confirmar peças, tamanhos, preços vigentes e horário real de funcionamento.
4. Somente após aceite da Tuany: remover `<meta name="robots" content="noindex, nofollow">` e adicionar `canonical` e `og:url` com o domínio final.
5. Reavaliar documentos de privacidade caso sejam adicionados formulário, analytics ou mapa incorporado.

## Pré-visualização local (opcional)

Requer Node.js instalado:

```bash
node serve.mjs 4180
# abrir http://127.0.0.1:4180
```
