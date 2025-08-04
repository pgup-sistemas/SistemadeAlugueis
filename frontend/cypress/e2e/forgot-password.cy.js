describe('Fluxo de recuperação de senha', () => {
  const testEmail = 'usuario-teste@exemplo.com';
  const novaSenha = 'novaSenha123';

  it('Solicita recuperação de senha e redefine com sucesso', () => {
    cy.visit('/login');
    cy.contains('Esqueci minha senha?').click();
    cy.url().should('include', '/forgot-password');

    cy.get('input[type=email]').type(testEmail);
    cy.contains('Enviar link de recuperação').click();
    cy.contains(/um link foi enviado/i);

    cy.task('findResetToken', testEmail).then((token) => {
      expect(token).to.exist;
      cy.visit(`/reset-password?token=${token}`);
      cy.get('input[type=password]').type(novaSenha);
      cy.contains('Redefinir senha').click();
      cy.contains(/Senha redefinida/i);

      cy.visit('/login');
      cy.get('input[name=email]').type(testEmail);
      cy.get('input[name=senha]').type(novaSenha);
      cy.get('button[type=submit]').click();
      cy.contains(/Bem-vindo/i);
    });
  });
});
