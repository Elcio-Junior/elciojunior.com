# Plano 3: Conteúdo

**Objetivo:** dar profundidade ao site com páginas próprias, que trazem busca orgânica e provam experiência.

## Itens
1. **Página por projeto** (estudo de caso): `/projetos/[slug]` e `/en/projects/[slug]`, com problema, solução, stack e resultado. Os cards de `projects.ts` passam a ter "Ler estudo de caso →".
2. **Blog** com Content Collections (markdown em PT e EN), data, tempo de leitura e tags. Últimos 3 posts na home.
3. **RSS** por idioma (`@astrojs/rss`), com `<link rel="alternate">` no `<head>`.
4. **Página "Sobre"** mais longa (trajetória e, se houver, palestras).
5. **Seção de clientes e contribuições** na home (empresas, órgãos, projetos open source).

## Decisões pendentes
- [ ] Quais projetos ganham estudo de caso primeiro?
- [ ] Temas dos 2 ou 3 primeiros posts. Lançar o blog só com pelo menos 2 posts prontos.
- [ ] Quais clientes ou órgãos podem ser citados publicamente?

## Pronto quando
- As páginas novas entram no sitemap, com `hreflang` e OG próprios.
