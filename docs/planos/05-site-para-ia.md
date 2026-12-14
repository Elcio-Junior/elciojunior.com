# Plano 5: Site legível por IA (AEO)

**Objetivo:** facilitar que ChatGPT, Claude, Perplexity e agentes leiam e citem o site. Combina com o posicionamento de "IA aplicada". Tudo é gerado no build a partir de `src/data/*`, sem backend.

## Itens
1. **`/llms.txt`**: resumo do site e links principais (endpoint estático do Astro, `src/pages/llms.txt.ts`).
2. **`/resume.json`** (formato JSON Resume) e **`/resume.txt`**, gerados a partir de experiência, formação e stack.
3. **Currículo em PDF** para download, gerado a partir dos mesmos dados.
4. **Versão em markdown** de cada página (`/index.md`, `/en/index.md`) com `<link rel="alternate" type="text/markdown">`.
5. **`robots.txt`** citando explicitamente os robôs de IA permitidos.

## Decisões pendentes
- [ ] O PDF do currículo é gerado no build ou feito à mão?

## Pronto quando
- Os arquivos estão no `dist/`, com o mesmo conteúdo do HTML e nos dois idiomas.
