# Desafio Técnico TT-2

## Instruções para abrir ou rodar o projeto

1. Baixe ou clone o repositório do GitHub no o seu computador.
2. Entre na pasta do projeto no explorador de arquivos.
3. Abra o arquivo `index.html` utilizando um navegador.

---

1. No repositório do projeto no GitHub, vá em Deployments na direita da tela.
2. Clique em "github-pages" e será redirecionado para outra aba.
3. Nessa outra aba, acesse esse link: https://rafaelmcalunoifsp.github.io/Desafio-Tecnico-TT-2/

---

## Decisões tomadas

* **Arquitetura em Single Page Application**
* **Responsividade em computador e celular**
* **Integridade com o mockup**
* **Títulos alternativos em imagens e ícones**
* **Rótulos e regiões identificadas nos elementos**
* **Navegação por teclado na tela de Quiz**

## Melhorias de acessibilidade (Parte 2);

## Relatório de testes (Parte 3);

**Defeito 1**: Calculo estimado errado

**Passo a passo**: Primeiro adicione o nome "Fone de Ouvido" à meta, em seguida adicione "200" como valor da meta, então ponha "30"
como a quantidade de dinheiro que guarda por semana, por fim, clique em "Calcular".

**Resultado esperado**: Guardando R$ 30,00 por semana, você atinge a meta "Fone de Ouvido" em 7 semanas.

**Resultado obtido**: Guardando R$ 30,00 por semana, você atinge a meta "Fone de Ouvido" em 6 semanas.

**Gravidade**: Alta

**Dispositivo/Navegador usado**: Computador/Google Chrome

---

**Defeito 2**: Semanas Infinitas

**Passo a passo**: Adicione um nome à meta, coloque qualquer valor maior que 0 como meta, adicione "0" como valor guardado por semana
e aperte em "Calcular".

**Resultado esperado**: Guardando R$ 0,00 por semana, você não será capaz de atingir a meta.

**Resultado obtido**: Guardando R$ 0,00 por semana, você atinge a meta "Fone de Ouvido" em Infinity semanas.

**Gravidade**: Baixa (TALVEZ)

**Dispositivo/Navegador usado**: Computador/Google Chrome

---

**Defeito 3**: Responsividade Falha

**Passo a passo**: Só de acessar o site no celular já é possível notar os defeitos.

**Resultado esperado**: Header com tamanho completo, informações visíveis em qualquer resolução e containeres centralizado

**Resultado obtido**: Header não chega até o fim horizontalmente, informações cortadas pela metade na resolução padrão e containeres
descentralizados.

**Gravidade**: Média (TALVEZ)

**Dispositivo/Navegador usado**: Celular/Google Chrome

---

**Defeito 4**: 

**Passo a passo**: 

**Resultado esperado**: 

**Resultado obtido**: 

**Gravidade**: 

**Dispositivo/Navegador usado**: 

---

**Defeito 5**: 

**Passo a passo**: 

**Resultado esperado**: 

**Resultado obtido**: 

**Gravidade**: 

**Dispositivo/Navegador usado**: 

---

## Declaração de uso de inteligência artificial
Usei IA neste desafio? (X) Sim ( ) Não

| Parte 1 | Gemini 4 Hydrogen | Ajustar lógica de exibir resultados | Mudei a lógica do código para algo mais limpo e funcional e conferi se não havia mais nada desnecessário. |

| Parte 1 | Gemini 4 Hydrogen | Ajustar responsividade no celular | Adicionei configurações `@media` no CSS e conferi se de fato funcionava e não haviam erros de responsividade. |

| Parte 1 | Gemini 4 Hydrogen | Ideia de seções com classe "escondida" no JavaScript | Conferi como se usava a propriedade `display: none` no CSS e JS para não criar mais arquivos HTML. |

| Parte 1 | Gemini 4 Hydrogen | Otimização da lógica de guardar dados de respostas | Mudei a lógica de armazenamento das respostas para evitar um código poluído. |

| Parte 2 | Gemini 4 Hydrogen | Entender títulos alternativos nos elementos | Conferi o que eram títulos alternativos, como se aplicava no HTML e como se alterava com dados existentes no JS |

| Parte 2 | Gemini 4 Hydrogen | Adicionar navegação por teclado | Por mais que já fosse possível anteriormente apenas usando **Tab**, conferi se era possível deixar ainda mais acessível de outra forma, ou seja, com as setinhas do teclado. |

Prompts principais (opcional): [cole aqui ou indique um link]
