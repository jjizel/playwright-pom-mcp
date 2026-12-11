# Roteiro reutilizável para criar um framework de testes

Use este roteiro para planejar e implementar um framework de testes
automatizados para diferentes aplicações web. Preencha as informações abaixo
quando já forem conhecidas. Se algum campo ficar em branco, descubra o que for
possível no projeto e apresente dúvidas ou opções antes de assumir requisitos.

# Informações do projeto

- Projeto/aplicação: [nome ou descrição]
- Repositório ou pasta de trabalho: [caminho, se necessário]
- URL e ambiente de teste: [URL, instruções locais ou "descobrir"]
- Funcionalidades prioritárias: [lista ou "descobrir e propor"]
- Restrições conhecidas: [dados, contas, serviços, ambientes ou "nenhuma informada"]

# Objetivo

Criar um framework de testes automatizados adequado ao projeto informado,
reutilizando os padrões e ferramentas existentes sempre que possível. Os testes
devem validar comportamentos observáveis da aplicação sem alterá-la.

# Tecnologias e padrões

- Playwright Test com TypeScript, salvo se o projeto já usar uma solução
  equivalente aprovada
- Page Object Model, adaptado à arquitetura e ao tamanho da aplicação
- Seletores resilientes e acessíveis, priorizando role, label e texto; usar IDs
  ou atributos estáveis quando os controles não tiverem nomes acessíveis
- Testes independentes, legíveis e sem esperas fixas desnecessárias
- Dados de teste fictícios e não sensíveis
- Identificador único por cenário, ligado ao teste automatizado e à documentação

# Antes de implementar

Inspecione o repositório, suas instruções, dependências, scripts, estrutura de
testes e convenções existentes. Preserve arquivos e alterações do usuário.
Adapte a proposta ao projeto: não substitua configurações ou ferramentas já
funcionais sem necessidade.

Explore a aplicação com Playwright MCP, se disponível, ou com as ferramentas de
navegação disponíveis. Identifique páginas, fluxos, controles e resultados
observáveis antes de propor cenários. Se não for possível interagir com a
aplicação, separe o que foi confirmado por inspeção estática do que ainda
precisa de validação dinâmica.

Não deduza comportamentos apenas pelo nome de uma página, seção ou controle.
Considere carregamento assíncrono, dados variáveis, serviços externos e
diferenças entre ambientes. Registre limitações e proponha testes somente para
comportamentos confirmados ou explicitamente solicitados.

# Escopo

Analise as funcionalidades pertinentes ao projeto, que podem incluir:

- navegação, páginas, links e fluxos principais
- formulários, validações, seletores, datas, upload e download
- tabelas, filtros, ordenação e paginação
- menus, abas, modais, alertas, notificações e popups
- interações como hover, teclado, arrastar e soltar, sliders e rolagem
- conteúdo dinâmico, componentes gráficos, SVG e Shadow DOM
- integrações ou fluxos adicionais definidos pelo usuário

Esta lista é apenas um guia de descoberta, não uma afirmação de que a aplicação
possui todas essas funcionalidades. Se o escopo não estiver definido, descubra
as áreas visíveis e proponha uma cobertura priorizada; não amplie a
implementação além do escopo aprovado.

# Primeiro, entregue apenas

1. Um resumo do projeto, da aplicação e das funcionalidades observadas
2. Cenários priorizados, com passos, resultados esperados e indicação do que
   ainda não foi confirmado
3. Uma proposta adaptada de estrutura de pastas, Page Objects e organização dos
   testes
4. Dependências, comandos de execução, dúvidas, riscos e limitações

Aguarde minha aprovação antes de criar ou alterar arquivos ou instalar
dependências.

# Após aprovação

Implemente em etapas, seguindo o escopo aprovado. Use o gerenciador de pacotes
e os comandos adequados ao projeto. Se estiver criando um projeto novo, prepare
Playwright Test, TypeScript e as dependências necessárias; instale os
navegadores compatíveis com o ambiente de execução. Não presuma que npm,
Chromium ou Microsoft Edge sejam a única opção.

Crie Page Objects somente onde melhorarem clareza e reutilização. Organize os
testes por fluxos ou funcionalidades, mantenha cada teste independente e
valide os resultados observáveis com assertions do Playwright. Evite esperas
fixas e não dependa de detalhes internos da aplicação.

# Documentação dos casos

Crie `docs/casos-de-teste.md` (ou use a convenção equivalente já existente).
Para cada cenário automatizado, documente:

- identificador único e título objetivo
- cenário BDD/Gherkin no idioma adequado ao projeto, com Dado, Quando e Então
  ou equivalentes
- passos, resultados esperados e pré-condições relevantes
- referência ao teste automatizado correspondente

Mantenha uma intenção principal por cenário, dados determinísticos e asserts
que verifiquem resultados observáveis. Não fixe valores de métricas dinâmicas
nem dependa da disponibilidade de serviços externos quando isso não fizer
parte do escopo.

# Relatório Allure

Configure Allure com Playwright Test quando compatível com o projeto, junto
com o reporter de console. Grave os resultados brutos em `allure-results` e
gere o relatório HTML em `allure-report`. Inclua detalhes dos passos, status dos
testes e informações relevantes do ambiente, como navegador, versão do Node.js
e sistema operacional. Configure screenshots e traces para falhas, evitando
artefatos desnecessários em execuções aprovadas.

Instale o CLI Allure como dependência do projeto quando necessário. A geração
do relatório pode exigir Java 8 ou superior; confirme o requisito no ambiente
e registre qualquer bloqueio. Disponibilize comandos npm ou equivalentes para:

```text
executar a suíte
verificar tipos
gerar o relatório Allure
abrir o relatório Allure
```

Após executar os testes, gere o relatório HTML e confirme os totais de
aprovados, falhos e ignorados. Informe separadamente o resultado dos testes,
da verificação de tipos e da geração do relatório.

Se eu solicitar a visualização no VS Code, abra `allure-report/index.html` na
janela atual. Para renderizar o relatório dentro do editor, use uma extensão de
preview HTML disponível, como Microsoft Live Preview, e a ação de abrir
visualização. Abrir o arquivo como texto não equivale a mostrar o relatório
renderizado.

# Estrutura sugerida

Adapte os nomes e diretórios às convenções existentes. Para um projeto novo,
uma estrutura possível é:

```text
playwright.config.ts
pages/
tests/
docs/
  casos-de-teste.md
allure-results/   # gerado durante a execução
allure-report/    # relatório HTML gerado
```

Mantenha dependências instaladas, resultados temporários e relatórios gerados
fora do controle de versão, por meio do `.gitignore`, salvo se o projeto tiver
uma política diferente.

# Restrições e práticas seguras

- Não alterar a aplicação testada nem dados reais
- Não incluir credenciais ou dados sensíveis nos testes, relatórios ou fixtures
- Não criar cenários baseados em comportamentos não confirmados
- Usar dados sintéticos e arquivos locais de teste; não enviar dados a serviços
  externos sem aprovação explícita
- Verificar links pelo destino declarado sem navegar para sites externos,
  exceto quando isso fizer parte do escopo aprovado
- Registrar limitações causadas por serviços externos, carregamento assíncrono,
  dados variáveis ou indisponibilidade do ambiente

# Entrega final

Execute a suíte completa e as verificações pertinentes ao projeto. Gere o
relatório Allure e informe:

- total de testes aprovados, falhos e ignorados
- resultado da verificação de tipos e demais verificações executadas
- caminho do relatório HTML e comando para abri-lo
- limitações, dependências ou validações que não puderam ser concluídas
