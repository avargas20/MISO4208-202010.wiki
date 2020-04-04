const site = '-urlToken-';
const siteURL = site + 'ghost/#/';
const siteUser = "vargaspintoadriana@gmail.com";
const sitePassword = "Avargas1392*";

beforeEach(() => {
    cy.visit(siteURL);
    cy.get('#ember8').click().type(siteUser);
    cy.get('#ember10').click().type(sitePassword);
    cy.get('#ember12').contains("Sign in");
    cy.get('#ember12').click();
});

describe('UI Manage links', function() {
    it('Goes to site when its link is clicked', function() {
        cy.get('#ember27').click();
        cy.url().should('eq', siteURL + 'site');
    });
    it('Goes to posts when its link is clicked', function() {
        cy.get('#ember28').click();
        cy.url().should('eq', siteURL + 'posts');
    });
    it('Goes to pages when its link is clicked', function() {
        cy.get('#ember34').click();
        cy.url().should('eq', siteURL + 'pages');
    });
    it('Goes to tags when its link is clicked', function() {
        cy.get('#ember35').click();
        cy.url().should('eq', siteURL + 'tags');
    });
    it('Goes to staff when its link is clicked', function() {
        cy.get('#ember36').click();
        cy.url().should('eq', siteURL + 'staff');
    });
});

describe('UI Settings links', function() {
    it('Goes to general when its link is clicked', function() {
        cy.get('#ember37').click();
        cy.url().should('eq', siteURL + 'settings/general');
    });
    it('Goes to design when its link is clicked', function() {
        cy.get('#ember38').click();
        cy.url().should('eq', siteURL + 'settings/design');
    });
    it('Goes to code injection when its link is clicked', function() {
        cy.get('#ember39').click();
        cy.url().should('eq', siteURL + 'settings/code-injection');
    });
    it('Goes to integrations when its link is clicked', function() {
        cy.get('#ember40').click();
        cy.url().should('eq', siteURL + 'settings/integrations');
    });
    it('Goes to labs when its link is clicked', function() {
        cy.get('#ember42').click();
        cy.url().should('eq', siteURL + 'settings/labs');
    });
});