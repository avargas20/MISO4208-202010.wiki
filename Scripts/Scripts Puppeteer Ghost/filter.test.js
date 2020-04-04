const timeout = 200000;

describe("Login", () => {
  test("Login válido", async () => {
    
    await page.goto("-urlToken-" + "ghost/#/signin");
    
    var email = await page.waitForSelector('input[type="email"]')

    await email.type('vargaspintoadriana@gmail.com');

    var pass = await page.waitForSelector('input[type="password"]')

    await pass.type('Avargas1392*');
    await page.click('button[type="submit"]');
    await page.waitForSelector('div[class="gh-nav-menu-details-blog"]')
    
    var mensaje = await page.$('div[class="gh-nav-menu-details-blog"]');
    var text = await page.evaluate(mensaje => mensaje.textContent, mensaje);

    expect(text).toContain('miblog');
  }, timeout);

  test("Filtrar post por autor", async () => {

    await page.waitForSelector('nav[class="gh-mobile-nav-bar ember-view"]')
    await page.click('div[class="gh-mobile-nav-bar-more"]', element => element.click());
    await page.waitFor(10000);
    await page.screenshot({path: 'filtro_post_autor_1.png'});
    await page.waitForSelector('section[class="gh-nav-body"]')
    await page.click('a[href="#/posts/"]', element => element.click());
    await page.waitFor(10000);
    await page.click('div[class="gh-contentfilter-menu gh-contentfilter-author  ember-view"]', element => element.click());
    await page.screenshot({path: 'filtro_post_autor_2.png'});
    await page.click('li[data-option-index="2"]', element => element.click());
    await page.waitFor(20000);

    var mensaje = await page.$('div[class="gh-contentfilter-menu gh-contentfilter-author gh-contentfilter-selected ember-view"]');
    var text = await page.evaluate(mensaje => mensaje.textContent, mensaje);

    await page.screenshot({path: 'filtro_post_autor_3.png'});
    expect(text).toContain('Ghost');
  }, timeout);

  test("Filtrar página por autor", async () => {

    await page.waitForSelector('nav[class="gh-mobile-nav-bar ember-view"]')
    await page.click('div[class="gh-mobile-nav-bar-more"]', element => element.click());
    await page.waitFor(10000);
    await page.screenshot({path: 'filtro_pagina_autor_1.png'});
    await page.waitForSelector('section[class="gh-nav-body"]')
    await page.click('a[href="#/pages/"]', element => element.click());
    await page.waitFor(10000);
    await page.click('div[class="gh-contentfilter-menu gh-contentfilter-author  ember-view"]', element => element.click());
    await page.screenshot({path: 'filtro_pagina_autor_2.png'});
    await page.click('li[data-option-index="1"]', element => element.click());
    await page.waitFor(20000);
   
    var mensaje = await page.$('div[class="gh-contentfilter-menu gh-contentfilter-author gh-contentfilter-selected ember-view"]');
    var text = await page.evaluate(mensaje => mensaje.textContent, mensaje);

    await page.screenshot({path: 'filtro_pagina_autor_3.png'});
    expect(text).toContain('Adriana Vargas Pinto');
  }, timeout);

});