# Plano 2: Ganhos rápidos

**Objetivo:** melhorias pequenas de SEO e descoberta, sem conteúdo novo grande.

## Itens
1. **JSON-LD ampliado** em `Base.astro`: somar `WebSite` e `WebPage` ao `Person` (num `@graph`), com `sameAs` dos perfis.
2. **FAQ** (3 a 5 perguntas: tipo de trabalho, disponibilidade, como começar) com JSON-LD `FAQPage`. Textos em `src/i18n/`.
3. **Meta `theme-color`** para o tema claro e o escuro.
4. **Revisar redes**: incluir outras que o Elcio use (X, Telegram, npm, etc.), se houver.

## Decisões pendentes
- [ ] Perguntas e respostas da FAQ.
- [ ] Há outras redes para listar?

## Pronto quando
- O JSON-LD passa no Rich Results Test do Google e o `npm run build` fica verde.
