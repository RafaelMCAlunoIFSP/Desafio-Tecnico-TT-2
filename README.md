# Desafio Técnico TT-2

## Instruções para abrir ou rodar o projeto

1. Acesse esse link do Github Pages: https://rafaelmcalunoifsp.github.io/Desafio-Tecnico-TT-2/

OU

1. Baixe ou clone o repositório do GitHub no seu computador.
2. Entre na pasta do projeto no explorador de arquivos.
3. Abra o arquivo `index.html` utilizando um navegador.

## Decisões tomadas

* **Arquitetura em Single Page Application**
* **Estrutura de dados baseada em uma Array de dicionários**
* **Responsividade em computador e celular**
* **Integridade com o mockup**

## Melhorias de acessibilidade (Parte 2)

* **Idioma de página definida para pt-BR**
* **Títulos alternativos em imagens e ícones**
* **Rótulos e regiões identificadas nos elementos**
* **Navegação por teclado na tela de Quiz**
* **Feedback visual e contraste na resposta**

## Relatório de testes (Parte 3)

**Defeito 1**: Calculo estimado errado

**Passo a passo**: Primeiro adicione o nome "Fone de Ouvido" à meta, em seguida adicione "200" como valor da meta, então ponha "30"
como a quantidade de dinheiro que guarda por semana, por fim, clique em "Calcular".

**Resultado esperado**: Guardando R$ 30,00 por semana, você atinge a meta "Fone de Ouvido" em 7 semanas.

**Resultado obtido**: Guardando R$ 30,00 por semana, você atinge a meta "Fone de Ouvido" em 6 semanas.

**Gravidade**: Alta

**Dispositivo/Navegador usado**: Computador/Google Chrome

---

**Defeito 2**: Semanas Infinitas

**Passo a passo**: Adicione "Fone de Ouvido" como nome à meta, coloque qualquer valor maior que 0 como meta, adicione "0" como valor guardado por semana
e aperte em "Calcular".

**Resultado esperado**: Guardando R$ 0,00 por semana, você não será capaz de atingir a meta.

**Resultado obtido**: Guardando R$ 0,00 por semana, você atinge a meta "Fone de Ouvido" em Infinity semanas.

**Gravidade**: Média

**Dispositivo/Navegador usado**: Computador/Google Chrome

---

**Defeito 3**: Responsividade Falha

**Passo a passo**: Só de acessar o arquivo no navegador do celular já é possível notar o defeito.

**Resultado esperado**: Informações visíveis em qualquer resolução e dispositivo.

**Resultado obtido**: Informações cortadas pela metade em dispositivos com telas menores, sendo necessário arrastar para o lado.

**Gravidade**: Média

**Dispositivo/Navegador usado**: Celular/Google Chrome

---

**Defeito 4**: Header Limitado

**Passo a passo**: Abra o arquivo num celular, e então arraste a tela para os lados.

**Resultado esperado**: Header estar completo do começo até o fim horizontalmente.

**Resultado obtido**: Header está incompleto em dispositivos com telas menores.

**Gravidade**: Baixa

**Dispositivo/Navegador usado**: Celular/Google Chrome

---

**Defeito 5**: Limpar pela metade

**Passo a passo**: Coloque qualquer nome na área do "Nome da meta", qualquer valor em "Valor da meta", qualquer valor em "Quanto você guarda por semana", aperte em "Calcular" e depois em "Limpar".

**Resultado esperado**: Limpar apaga todos os valores dos `inputs` e o resultado.

**Resultado obtido**: Limpar apaga todos os valores dos `inputs` mas não apaga o resultado anterior.

**Gravidade**: Baixa

**Dispositivo/Navegador usado**: Computador/Google Chrome

## Declaração de uso de inteligência artificial
Usei IA neste desafio? (X) Sim ( ) Não

| Parte 1 | Gemini 4 Hydrogen | Ajustar lógica de exibir resultados | Mudei a lógica do código para algo mais limpo e funcional e conferi se não havia mais nada desnecessário. |

| Parte 1 | Gemini 4 Hydrogen | Ajustar responsividade no celular | Adicionei configurações `@media` no CSS e conferi se de fato funcionava e não haviam erros de responsividade. |

| Parte 1 | Gemini 4 Hydrogen | Ideia de seções com classe "escondida" no JavaScript | Conferi como se usava a propriedade `display: none` no CSS e JS para não criar mais arquivos HTML. |

| Parte 1 | Gemini 4 Hydrogen | Otimização da lógica de guardar dados de respostas | Mudei a lógica de armazenamento das respostas para evitar um código poluído. |

| Parte 1 | Gemini 4 Hydrogen | Adicionar barra de progresso no Header | Conferi como era feito uma barra de progresso em tempo real e adicionei nas telas. |

| Parte 2 | Gemini 4 Hydrogen | Entender títulos alternativos nos elementos | Conferi o que eram títulos alternativos, como se aplicava no HTML e como se alterava com dados existentes no JS |

| Parte 2 | Gemini 4 Hydrogen | Adicionar navegação por teclado | Por mais que já fosse possível anteriormente apenas usando **Tab**, conferi se era possível deixar ainda mais acessível de outra forma, ou seja, com as setinhas do teclado. |
