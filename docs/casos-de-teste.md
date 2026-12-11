# Casos de teste automatizados

**Aplicação:** Automation Testing Practice  
**URL:** <https://testautomationpractice.blogspot.com/>  
**Automação:** Playwright Test + TypeScript + Page Object Model

Os cenários abaixo descrevem os comportamentos observados no site. Cada identificador corresponde ao prefixo do teste automatizado. Os testes são independentes, usam dados fictícios e verificam resultados observáveis, sem esperas fixas. Nos controles sem rótulos acessíveis, os seletores usam IDs estáveis do próprio exemplo. Arquivos de teste são criados em memória e não enviados ao servidor; links externos são validados sem navegar para eles.

## Página, formulário e tabelas

### HOME-001 — Exibe as áreas de prática

```gherkin
Cenário: Carregar a página inicial com as áreas de prática
  Dado que acesso a página de prática
  Quando a página inicial termina de carregar
  Então o título deve ser "Automation Testing Practice"
  E os títulos das áreas observadas devem estar visíveis
```

### TABLE-001 — Exibe os registros da tabela estática de livros

```gherkin
Cenário: Conferir cabeçalhos e um registro conhecido
  Dado que acesso a página de prática
  Quando visualizo a tabela estática de livros
  Então ela deve apresentar os cabeçalhos BookName, Author, Subject e Price
  E deve exibir o registro Learn Selenium, Amit, Selenium, 300
```

### FORM-001 — Aceita valores nos controles do formulário de entrada

```gherkin
Cenário: Preencher os controles de entrada
  Dado que acesso o formulário de entrada
  Quando preencho os campos de texto e endereço
  E seleciono gênero, dia, país, cores e animal
  Então cada controle deve manter o valor selecionado
```

### DATE-001 — Seleciona datas nos calendários e envia um intervalo

```gherkin
Cenário: Selecionar datas
  Dado que acesso os três seletores de data
  Quando seleciono o dia 15 nos dois calendários
  E informo um intervalo de dez dias no seletor de período
  E envio o intervalo
  Então os calendários devem exibir as datas selecionadas
  E a página deve informar que o intervalo contém dez dias
```

### UPLOAD-001 — Seleciona arquivos únicos e múltiplos

```gherkin
Cenário: Selecionar arquivos de teste
  Dado que acesso os controles de upload
  Quando seleciono um arquivo no controle individual
  E seleciono dois arquivos no controle múltiplo
  Então os nomes selecionados devem aparecer nos respectivos controles
```

### TABLE-002 — Exibe cabeçalhos e linhas na tabela dinâmica

```gherkin
Cenário: Conferir a tabela dinâmica
  Dado que acesso a página de prática
  Quando visualizo a tabela dinâmica
  Então os cinco cabeçalhos de recursos devem estar presentes
  E deve haver pelo menos uma linha de dados
```

### TABLE-003 — Atualiza os produtos ao mudar a página

```gherkin
Cenário: Navegar para a segunda página da tabela de produtos
  Dado que a primeira página exibe o produto Smartphone
  Quando seleciono a página 2
  Então a tabela deve exibir o produto Bluetooth Speaker com ID 6
```

## Navegação e widgets

### NAV-001 — Expõe o destino de prática na navegação principal

```gherkin
Cenário: Conferir o link de navegação da prática
  Dado que acesso a página inicial
  Quando visualizo a navegação principal
  Então o link PlaywrightPractice deve apontar para a página de prática
```

### TAB-001 — Exibe o campo de busca na seção intitulada Tabs

```gherkin
Cenário: Conferir o conteúdo renderizado na seção Tabs
  Dado que acesso a página de prática
  Quando visualizo a seção intitulada Tabs
  Então o campo de busca do widget deve estar visível
```

**Observação:** apesar do título “Tabs”, o conteúdo observado nessa seção é um campo de busca da Wikipédia; não foi observado um painel com alternância de abas.

### DYNAMIC-001 — Alterna o botão dinâmico

```gherkin
Cenário: Alternar entre START e STOP
  Dado que o botão dinâmico exibe START
  Quando clico no botão
  Então ele deve exibir STOP
  Quando clico novamente
  Então ele deve voltar a exibir START
```

### ALERT-001 — Exibe a mensagem do alerta simples

```gherkin
Cenário: Abrir o alerta simples
  Dado que acesso a seção de alertas
  Quando aciono Simple Alert
  Então o alerta deve exibir "I am an alert box!"
```

### ALERT-002 — Registra a confirmação positiva

```gherkin
Cenário: Aceitar a confirmação
  Dado que acesso a seção de alertas
  Quando aciono Confirmation Alert e aceito o diálogo
  Então a página deve exibir "You pressed OK!"
```

### ALERT-003 — Registra o cancelamento da confirmação

```gherkin
Cenário: Cancelar a confirmação
  Dado que acesso a seção de alertas
  Quando aciono Confirmation Alert e dispenso o diálogo
  Então a página deve exibir "You pressed Cancel!"
```

### ALERT-004 — Exibe a saudação do valor informado no prompt

```gherkin
Cenário: Responder ao prompt
  Dado que acesso a seção de alertas
  Quando aciono Prompt Alert e informo Taylor
  Então a página deve exibir "Hello Taylor! How are you today?"
```

### POPUP-001 — Abre o destino do botão New Tab

```gherkin
Cenário: Abrir o destino em uma nova aba
  Dado que acesso a seção Alerts & Popups
  Quando aciono New Tab
  Então uma nova página deve abrir no domínio www.pavantestingtools.com
```

### POPUP-002 — Abre o destino do botão Popup Windows

```gherkin
Cenário: Abrir o destino da janela popup
  Dado que acesso a seção Alerts & Popups
  Quando aciono Popup Windows
  Então uma nova página deve abrir no domínio playwright.dev
```

### HOVER-001 — Revela as opções do menu ao passar o mouse

```gherkin
Cenário: Abrir o menu suspenso por hover
  Dado que acesso a seção Mouse Hover
  Quando posiciono o mouse sobre Point Me
  Então as opções Mobiles e Laptops devem ficar visíveis
```

### DBL-001 — Copia o campo de origem com duplo clique

```gherkin
Cenário: Copiar texto entre campos
  Dado que preencho Field1 com "Copy this text"
  Quando dou duplo clique em Copy Text
  Então Field2 deve conter "Copy this text"
```

### DND-001 — Atualiza o destino após arrastar e soltar

```gherkin
Cenário: Soltar o elemento na área de destino
  Dado que acesso a seção Drag and Drop
  Quando arrasto Drag me to my target até Drop here
  Então o destino deve exibir "Dropped!"
```

### SLIDER-001 — Atualiza o limite inferior da faixa de preço

```gherkin
Cenário: Mover o limite inferior do slider
  Dado que a faixa de preço inicial é "$75 - $300"
  Quando movo o primeiro controle uma unidade para a direita
  Então a faixa deve ser "$76 - $300"
```

### SVG-001 — Renderiza as três formas SVG

```gherkin
Cenário: Verificar as formas vetoriais
  Dado que acesso a seção SVG Elements
  Quando visualizo os elementos gráficos
  Então devem estar visíveis um círculo, um retângulo e um polígono
```

### DROPDOWN-001 — Carrega mais opções ao rolar a lista

```gherkin
Cenário: Carregar e selecionar opções adicionais
  Dado que abro o scrolling dropdown com cem opções
  Quando rolo até o fim da lista
  Então mais vinte opções devem ser carregadas
  Quando seleciono Item 120
  Então o campo deve conter Item 120 e a lista deve fechar
```

### LABEL-001 — Exibe rótulos de celulares e links de notebooks

```gherkin
Cenário: Conferir rótulos e destino do link
  Dado que acesso a seção Labels And Links
  Quando visualizo os rótulos de celulares e os links de notebooks
  Então Samsung, Real Me e Moto devem estar visíveis
  E o link Apple deve apontar para https://www.apple.com/
```

### FORM-002 — Aceita entrada nas três seções do formulário

```gherkin
Cenário: Preencher as três seções do formulário
  Dado que acesso a seção Form
  Quando preencho e envio o campo de cada seção
  Então cada seção deve manter o valor informado
```

### FOOTER-001 — Expõe os destinos observados no rodapé

```gherkin
Cenário: Conferir os links do rodapé
  Dado que acesso a seção Footer Links
  Quando visualizo os links disponíveis
  Então Home, Hidden Elements & AJAX e Download Files devem apontar para seus destinos observados
```

### SHADOW-001 — Interage com controles em shadow roots

```gherkin
Cenário: Preencher controles em shadow DOM aninhado
  Dado que acesso a seção ShadowDOM
  Quando preencho o campo, marco a caixa e seleciono um arquivo de teste
  Então os três controles devem refletir os valores selecionados
  E o shadow root aninhado deve exibir Laptops
```

## Limitações observadas

- O gráfico/contador da seção Visitors depende de carregamento externo e seus valores variam; os testes confirmam a seção, mas não fixam nem comparam essas métricas.
- O título Tabs não corresponde a um componente de abas no conteúdo atual; a seção apresenta um campo de busca.
- Os testes de popup verificam o destino aberto, mas não dependem do carregamento completo de sites externos.
- Os links externos e de erro são verificados pelo destino declarado, sem acessá-los.
