describe('Kanban Board - Testes End-to-End', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  // Elementos principais do Kanban
  it('Deve exibir colunas padrão (To Do, In Progress, Done)', () => {
    cy.contains('To Do').should('exist');
    cy.contains('In Progress').should('exist');
    cy.contains('Done').should('exist');
  });

  it('Botão de adicionar lista deve estar visível', () => {
    cy.contains('+ Adicionar outra lista').should('exist');
  });

  // Adição de tarefa
  it('Deve adicionar uma nova tarefa em To Do', () => {
    cy.contains('To Do').parent().contains('+ Adicionar Tarefa').click();
    cy.get('input').type('Tarefa Cypress');
    // Não existe botão "Salvar" visível no frontend atual, então o campo de entrada pode sumir ao pressionar enter ou clicar fora
    cy.get('input').type('{enter}');
    cy.contains('To Do').parent().should('contain', 'Tarefa Cypress');
  });

  // Não permite adicionar tarefa vazia
  it('Não deve permitir adicionar tarefa sem nome (comportamento esperado no ideal)', () => {
    cy.contains('To Do').parent().contains('+ Adicionar Tarefa').click();
    cy.get('input').focus().type('{enter}');
    // Como não retorna erro visível, pode-se verificar se não criou card vazio
    cy.contains('To Do').parent().within(() => {
      cy.get('.card').each(($el) => {
        cy.wrap($el).should('not.have.text', '');
      });
    });
  });

  // Alternância de tema
  it('Alterna entre modo claro e escuro sem falhar', () => {
    // Pega último botão (é o switch de tema no layout atual)
    cy.get('button').last().click();
    // Checa que corpo mudou de cor ou por classe, se possível
    // Ajuste conforme seu CSS, aqui exemplo simplificado
    cy.get('body').invoke('attr', 'style').should('not.exist');
  });

  // Adicionar nova lista
  it('Cria nova lista e verifica presença', () => {
    cy.contains('+ Adicionar outra lista').click();
    cy.get('input').last().type('Nova Lista Cypress{enter}');
    cy.contains('Nova Lista Cypress').should('exist');
  });

  // Tentativa de remover lista (caso o ícone/lixeira esteja funcional)
  it('Tenta remover uma lista e confirma remoção', () => {
    // Adiciona lista para remover, se necessário:
    cy.contains('+ Adicionar outra lista').click();
    cy.get('input').last().type('Para Remover{enter}');
    // Procura a lista criada e clica na lixeira
    cy.contains('Para Remover').parent().find('button').filter((i, btn) => {
      // Procura por ícones de lixeira (pode adaptar para seletor real)
      return btn.innerHTML.includes('svg');
    }).click({force: true});
    // Confirma que lista sumiu
    cy.contains('Para Remover').should('not.exist');
  });

  // Responsividade básica (apenas um dispositivo como exemplo, pode expandir)
  it('Renderiza interface corretamente em mobile', () => {
    cy.viewport('iphone-6');
    cy.contains('To Do').should('be.visible');
    cy.contains('In Progress').should('be.visible');
    cy.contains('Done').should('be.visible');
  });

  // Drag and drop (placeholder -- só será possível implementar se o Kanban suportar DnD)
  it.skip('Move tarefa entre listas (drag and drop, implementar quando presente)', () => {
    // Exemplo: precise usar plug-in cypress-real-events ou comandos custom se DnD existir
    // cy.get('[data-testid="card-Tarefa Cypress"]').realDrag('[data-testid="In Progress"]');
  });

  // Teste de permanência do card após reload
  it('Mantém tarefa após atualizar página (se persistência implementada)', () => {
    cy.contains('To Do').parent().contains('+ Adicionar Tarefa').click();
    cy.get('input').type('Permanente Cypress{enter}');
    cy.reload();
    cy.contains('Permanente Cypress').should('exist');
  });

  // Tags (apenas verifica presença, pois frontend atual não permite editar/remover)
  it('Exibe tags padrões nas tarefas criadas', () => {
    cy.contains('To Do').parent().within(() => {
      cy.get('.card').each(($el) => {
        cy.wrap($el).find('button, span').contains(/Tag \d/);
      });
    });
  });
});
