const site = '-urlToken-';
const siteURL = site + 'ghost/#/';
const siteUser = "vargaspintoadriana@gmail.com";
const sitePassword = "Avargas1392*";

beforeEach(() => {
    cy.visit(siteURL + 'signin');
});

describe('Login failures', function() {
    it('Login failed with wrong inputs', function() {
        cy.get('#ember8').click().type("asd");
        cy.get('#ember10').click().type("asd");
        cy.get('#ember12').contains("Sign in");
        cy.get('#ember12').click();
        cy.get('#ember12').contains("Retry");
        cy.get('.main-error').contains("Please fill out the form to sign in.")
    });
    it('Login failed with invalid inputs', function() {
        cy.get('#ember8').click().type("asd@as.asd");
        cy.get('#ember10').click().type("asd");
        cy.get('#ember12').contains("Sign in");
        cy.get('#ember12').click();
        cy.get('#ember12').contains("Sign in");
        cy.get('.main-error').contains("Access denied.")
    });
});

describe('Login success', function() {
    it('Login success with correct inputs', function() {
        cy.get('#ember8').click().type(siteUser);
        cy.get('#ember10').click().type(sitePassword);
        cy.get('#ember12').contains("Sign in");
        cy.get('#ember12').click();
        cy.get('.gh-nav-menu-details-blog').contains("miblog");
    });
});