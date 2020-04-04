const site = '-urlToken-';
const siteURL = site + 'ghost/#/';
const siteUser = "vargaspintoadriana@gmail.com";
const sitePassword = "Avargas1392*";

beforeEach(() => {
    cy.visit(siteURL + 'signin');
    cy.get('#ember8').click().type(siteUser);
    cy.get('#ember10').click().type(sitePassword);
    cy.get('#ember12').contains("Sign in");
    cy.get('#ember12').click();
    cy.get('#ember37').click();
    cy.url().should('eq', siteURL + 'settings/general');
});

afterEach(() => {
    cy.visit(siteURL + 'site');
    cy.get('#ember17').click();
    cy.get('.mt2 > .gh-setting-first > .gh-setting-action > .gh-btn > span').click({ force: true });
    cy.get('#ember117').click({ force: true }).clear().type('miblog');
    cy.get('#ember119').click({ force: true }).clear().type('Thoughts, stories and ideas.');
    cy.get('#ember70 > span').click();
});

describe('Settings feature', function() {
    it('Change title', function() {
        cy.get('.mt2 > .gh-setting-first > .gh-setting-action > .gh-btn > span').should('have.text', 'Expand').click({ force: true });
        cy.get('.mt2 > .gh-setting-first > .gh-setting-action > .gh-btn > span').should('have.text', 'Close')
        cy.get('#ember124').click({ force: true }).clear().type('testname');
        cy.get('#ember77 > span').click();
        cy.visit(site);
        cy.title().should('include', 'testname')
    });
    it('Change description', function() {
        cy.get('.mt2 > .gh-setting-first > .gh-setting-action > .gh-btn > span').should('have.text', 'Expand').click({ force: true });
        cy.get('.mt2 > .gh-setting-first > .gh-setting-action > .gh-btn > span').should('have.text', 'Close')
        cy.get('#ember126').click({ force: true }).clear().type('testfeature');
        cy.get('#ember77 > span').click();
        cy.visit(site);
        cy.get('.site-description').contains('testfeature')
    });
});