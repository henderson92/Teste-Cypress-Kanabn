#Testes End-to-End Cypress – Kanban Board Kukac

### Desenvolvido por: Paulo Henderson Miranda da Silva
Graduado em Ciência da Computação (UNEMAT), pós-graduando em Ciência de Dados e IA, Tech em Gestão Pública.


#Sobre o Projeto
Este repositório contém a suíte de testes Cypress criada para o sistema Kanban Board, como solicitado no desafio Kukac – Tester 08/2025. O objetivo é automatizar e validar os fluxos principais do frontend, documentar falhas e evidenciar a qualidade do sistema.

#Estrutura do Projeto
<img src="cypress/assets/Estrutura.png" alt="Estrutura do Projeto">


#Como Executar os Testes
##Instale dependências

- npm install - Abra a interface Cypress GUI (recomendado)

- npx cypress open - Selecione "E2E Testing", clique em kanban.cy.js.
Ou execute tudo via terminal


- npx cypress run

- Obs - execute tudo via terminal

#Fluxos Testados (kanban.cy.js)

- Exibição das colunas principais: To Do, In Progress, Done

- Botão "Adicionar outra lista" visível e funcional

- Cadastro de tarefa na coluna To Do

- Restrição à criação de tarefas vazias

- Alternância entre tema escuro/claro

- Criação e exclusão de listas extras

- Visualização adaptada em mobile (iPhone 6)

- Checagem de persistência de tarefas (após reload)

- Exibição de tags padrão nos cards

- Nota: Drag-and-drop está como teste pendente (.skip), pois a função não é suportada no frontend analisado


#Resultado dos Testes Automáticos

<img src="cypress/assets/resultado.png" alt="Resultado dos Testes Automáticos">

## Limitações, Falhas e Pontos de Melhoria
 - Persistência de dados: Não persiste tarefas/listas após atualizar.

- Feedback de erro: Ao tentar criar tarefa vazia, ausência de mensagem.

- Exclusão: Não há confirmação de remoção de listas/tarefas.

- Tags: Não editáveis/removíveis, apenas fixas.

- Campo de observações: Tarefas sem área para detalhes/comentários.

- Drag-and-drop: Não existente, recurso fundamental para um Kanban real.

- UX Mobile: Layout funciona, mas botões ficam pequenos e espaço limitado.

- Acessibilidade: Pontos que beneficiariam navegação por teclado/alt text.

## Recomendações para Evolução
- Implementar persistência (localStorage/API)

- Adicionar mensagens de erro e confirmações visuais

- Incluir drag-and-drop entre colunas

- Permitir edição/remoção de tags e adicionar campo de observação nas tarefas

- Melhorar experiência mobile, acessibilidade e visual feedback do modo escuro/claro

#Sobre o Autor
### Paulo Henderson Miranda da Silva
Graduado em Ciência da Computação – UNEMAT
Pós-graduação em Ciência de Dados & IA, Gestão Pública
Experiência em QA, projetos front-end, saúde e sustentabilidade