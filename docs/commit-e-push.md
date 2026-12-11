# Como enviar alterações para o GitHub

Este guia descreve o fluxo deste projeto para salvar alterações localmente e
publicá-las no repositório
[`jjizel/playwright-pom-mcp`](https://github.com/jjizel/playwright-pom-mcp).

## Pastas e repositório

Use a pasta clonada, que contém a pasta oculta `.git`:

```powershell
Set-Location "C:\workspace\playwright-pom-mcp"
```

`C:\workspace\automate-playwright` foi a pasta de trabalho original e não é
um repositório Git. Os comandos de commit e push devem ser executados na pasta
`playwright-pom-mcp`.

O repositório usa a branch `main` e o remoto `origin`. Confira com:

```powershell
git status
git branch --show-current
git remote -v
```

## Fluxo normal

1. **Confira o estado antes de começar.** Se já houver alterações locais,
   entenda-as antes de atualizar ou editar arquivos.

   ```powershell
   git status
   ```

2. **Atualize a branch antes de trabalhar**, quando outras alterações puderem
   ter sido publicadas no GitHub:

   ```powershell
   git pull --rebase origin main
   ```

3. **Edite e valide os arquivos.** Para este projeto, por exemplo:

   ```powershell
   npm run typecheck
   npm test
   ```

4. **Revise o que mudou.**

   ```powershell
   git status --short
   git diff
   ```

5. **Selecione os arquivos para o commit.** Prefira adicionar arquivos
   específicos:

   ```powershell
   git add docs/commit-e-push.md
   ```

   Para incluir todas as alterações intencionais da pasta:

   ```powershell
   git add .
   ```

   O `.gitignore` exclui `node_modules`, resultados de teste e relatórios
   gerados. Ainda assim, confira a seleção antes de continuar:

   ```powershell
   git diff --cached
   git status --short
   ```

6. **Crie o commit local.** O commit é um registro das alterações no seu
   computador; ele ainda não foi enviado ao GitHub.

   ```powershell
   git commit -m "docs: explain commit and push workflow"
   ```

7. **Envie a branch para o GitHub.**

   ```powershell
   git push origin main
   ```

   Depois, confira o commit no repositório e verifique se a pasta de trabalho
   está limpa:

   ```powershell
   git status
   git log -1 --oneline
   ```

## Primeira configuração do Git neste computador

Se o Git pedir sua identidade ao criar um commit, configure o nome e o e-mail
que deseja associar aos commits:

```powershell
git config --global user.name "Seu nome"
git config --global user.email "seu-email-configurado-no-GitHub"
```

Esses valores identificam a autoria dos commits; não são a senha da conta.
Para autenticação no push, use o navegador/Git Credential Manager ou o login do
GitHub CLI:

```powershell
gh auth login
```

Nunca salve senhas ou tokens em arquivos do projeto, no histórico do shell ou
em commits.

## Problemas comuns

- **`not a git repository`:** navegue até
  `C:\workspace\playwright-pom-mcp`, não até a pasta original
  `automate-playwright`.
- **`nothing to commit`:** confirme se salvou alterações e se adicionou os
  arquivos com `git add`.
- **O push foi rejeitado porque o remoto tem commits novos:** atualize com
  `git pull --rebase origin main`, resolva conflitos se houver, execute
  `git add <arquivo-resolvido>` e `git rebase --continue`; depois tente o
  `git push origin main` novamente. Para cancelar um rebase em andamento,
  use `git rebase --abort`.
- **Falha de autenticação:** entre novamente pelo Git Credential Manager ou
  execute `gh auth login`. Não use `git push --force` para contornar o erro.
