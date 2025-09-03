/// <reference types="cypress" />
describe("Приложение TODO", () => {
  beforeEach(() => {
    cy.visit("http://localhost:60891");
    cy.get("input").type("Новое дело");
    cy.contains("Добавить дело").click();
    cy.get("ul li:first-child").should("contain.text", "Новое дело");
  });

  it("Дело успешно удаляется", () => {
    cy.get("ul li:first-child").contains("Удалить").click();
    cy.get("ul").should("be.empty");
  });

  it("Статус дела меняется", () => {
    cy.get("ul li:first-child").contains("Готово").click();
    cy.get("ul li:first-child").should("have.class", "list-group-item-success");
    cy.get("ul li:first-child").contains("Готово").click();
    cy.get("ul li:first-child").should(
      "not.have.class",
      "list-group-item-success"
    );
  });
});
