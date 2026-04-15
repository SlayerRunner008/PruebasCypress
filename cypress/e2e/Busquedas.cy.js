
describe('Pruebas de youtube', () => {

    it('buscar un video de youtube', () => {
        //entrar a youtube 
        cy.visit('https://www.youtube.com/');

        cy.get('.ytSearchboxComponentSearchForm').click();
        cy.get('.ytSearchboxComponentSearchForm').type('Metal Gear AMV Linkin Park figure 09');
        cy.get('.ytSearchboxComponentSearchButton ').click();
    });


    it('buscar y dar click a un video de youtube', () => {
        //entrar a youtube 
        cy.visit('https://www.youtube.com/');

        cy.get('.ytSearchboxComponentSearchForm').click();
        cy.get('.ytSearchboxComponentSearchForm').type('Metal Gear AMV Linkin Park figure 09');
        cy.get('.ytSearchboxComponentSearchButton ').click();
        cy.get('a[title="Metal Gear Solid - Linkin Park - Figure 09"]').click()
    });

    it('buscar y entrar a un canal de youtube', () => {
        //entrar a youtube 
        cy.visit('https://www.youtube.com/');

        cy.get('.ytSearchboxComponentSearchForm').click();
        cy.get('.ytSearchboxComponentSearchForm').type('Meat Canyon');
        cy.get('.ytSearchboxComponentSearchButton ').click();
        cy.contains('a', 'MeatCanyon').click();    });

    
    it('buscar y entrar a un short', () => {
        //entrar a youtube 
        cy.visit('https://www.youtube.com/');

        cy.get('.ytSearchboxComponentSearchForm').click();
        cy.get('.ytSearchboxComponentSearchForm').type('Videogames');
        cy.get('.ytSearchboxComponentSearchButton ').click();
       cy.get('.ytThumbnailViewModelAspectRatio2By3').first().click(); 
    
    });

});
