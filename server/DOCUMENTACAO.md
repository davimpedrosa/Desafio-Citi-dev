DOCUMENTAÇÃO – Sistema de Gerenciamento de Calçados
1. Visão Geral

O objetivo do projeto foi desenvolver uma solução para gerenciar o estoque de uma loja de calçados, substituindo o controle manual por um sistema digital.

realizar as operações básicas de um CRUD (criação, leitura, atualização e exclusão), além de algumas funcionalidades extras para facilitar consultas no estoque.

2. Estrutura do Projeto

O projeto foi organizado em algumas partes principais:

Controllers: responsáveis por receber as requisições e retornar as respostas
Repositories: responsáveis por acessar o banco de dados (no caso das funções extras)
Routes: definem os endpoints da API
Prisma: responsável pela modelagem e comunicação com o banco de dados

3. Funcionalidades Implementadas
3.1 Create (Criar calçado)

Rota:

POST /calcados

Permite cadastrar um novo calçado no sistema.

Os dados são recebidos pelo req.body e enviados ao banco através do Prisma.

3.2 Read (Listar calçados)

Rota:

GET /calcados

Retorna todos os calçados cadastrados no banco de dados.

3.3 Update (Atualizar calçado)

Rota:

PATCH /calcados/:id

Permite atualizar um calçado existente a partir do seu ID.

A atualização foi feita de forma dinâmica, utilizando os dados enviados no body da requisição.

3.4 Delete (Remover calçado)

Rota:

DELETE /calcados/:id

Remove um calçado do banco de dados com base no ID informado.

4. Funcionalidades Extras

Além do CRUD básico, foram implementadas funcionalidades adicionais:

Buscar por tamanho
GET /calcados/tamanho/:tamanho (Exemplo: /calcados/tamanho/41)

Retorna todos os calçados de um tamanho específico.

Filtrar por marca
GET /calcados/marca/:marca (Exemplo: /calcados/marca/Nike)

Retorna os calçados de uma determinada marca.

Contagem total de pares
GET /calcados/total/pares

Retorna a soma total de pares disponíveis no estoque.

5. Decisões de Implementação

Separei a funcionalidade extra em um repository para deixar o controller mais organizado.
Separei cada operação (create, read, update, delete) em funções diferentes para facilitar a organização e entendimento do código.
Utilizei req.body diretamente nas operações para manter o código mais simples e funcional.
Implementei filtros por tamanho e marca para facilitar a consulta dos dados no estoque, simulando uma necessidade real de um sistema.
Adicionei a função de contagem total para fornecer uma visão geral do estoque de forma rápida.

6. Testes

Os testes foram realizados utilizando a extensão Thunder Client no VS Code.

Foram testadas todas as rotas:

Criação de calçados (POST)
Listagem (GET)
Atualização (PATCH)
Exclusão (DELETE)
Funcionalidades extras

Também foram testados alguns casos de erro, como:

envio de dados incompletos
IDs inexistentes
7. Uso de Inteligência Artificial

Durante o desenvolvimento, utilizei ferramentas de IA como apoio no processo.

A IA foi utilizada principalmente para:

me ensinar a instalar o docker e configurar no VScode
me dar uma visão geral de como funcionaria o CRUD e como funcionam as rotas em uma API
revisar partes do código
auxiliar na organização das funções e sugerir alterações
tirar dúvidas durante o desenvolvimento, principalmente quando surgiam erros no terminal ou problemas de execução
verificar se as ferramentas estavam funcionando corretamente
ensinar a usar o ThunderClient

Apesar disso, a implementação foi construída passo a passo por mim, entendendo cada parte do processo e realizando testes para garantir o funcionamento correto da aplicação.

8. Conclusão

O projeto atende aos requisitos propostos, com todas as operações de CRUD funcionando corretamente, além da implementação das funcionalidades extras sugeridas.

Durante o desenvolvimento, consegui aprender bastante na prática, principalmente em:

configuração de ambiente com Node.js e Docker
criação de rotas e estruturação de uma API
integração com banco de dados utilizando Prisma
entendimento do fluxo de uma aplicação backend 
realização de testes de API utilizando Thunder Client

Além disso, enfrentei alguns erros durante o processo e precisei investigar e corrigir cada um deles, o que contribuiu bastante para o aprendizado.

De forma geral, foi uma experiência muito importante para mim pois consegui aprender ainda mais conceitos de desenvolvimento backend e entender como um sistema real funciona. Acredito que esse projeto foi importante para consolidar esses conhecimentos e me preparar melhor para aplicar esses conceitos na prática dentro do Citi.