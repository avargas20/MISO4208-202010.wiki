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

  test("Nueva página (borrador)", async () => {
    
    await page.waitForSelector('nav[class="gh-mobile-nav-bar ember-view"]')
    await page.click('div[class="gh-mobile-nav-bar-more"]', element => element.click());
    await page.waitFor(10000);
    await page.screenshot({path: 'pagina_borrador_1.png'});
    await page.waitForSelector('section[class="gh-nav-body"]')
    await page.click('a[href="#/pages/"]', element => element.click());
    await page.waitFor(10000);
    await page.screenshot({path: 'pagina_borrador_2.png'});
    await page.click('a[class="ember-view gh-btn gh-btn-green"]', element => element.click());

    var titulo = await page.waitForSelector('textarea[class="gh-editor-title ember-text-area gh-input ember-view"]')
    
    await titulo.type('Nueva página');

    var desc = await page.waitForSelector('div[class="koenig-editor__editor __mobiledoc-editor __has-no-content"]')
    
    await desc.type("Descripción de mi página - Descripción de mi página  - Descripción de mi página  - Descripción de mi página  - Descripción de mi página  - Descripción de mi página ");
    await page.waitFor(20000);

    var mensaje = await page.$('div[class="ember-view"]');
    var text = await page.evaluate(mensaje => mensaje.textContent, mensaje);

    await page.screenshot({path: 'pagina_borrador_3.png'});
    expect(text).toContain('    Draft');
  }, timeout);

  test("Nueva página (publicada)", async () => {
    
    await page.waitFor(10000);
    await page.$eval('div[class="ember-view ember-basic-dropdown-trigger  gh-btn gh-btn-outline gh-publishmenu-trigger"]', element => element.click());
    await page.click('button[class="gh-btn gh-btn-blue gh-publishmenu-button gh-btn-icon ember-view"]', element => element.click());
    await page.waitFor(20000);

    var mensaje = await page.$('div[class="ember-view"]');
    var text = await page.evaluate(mensaje => mensaje.textContent, mensaje);

    await page.screenshot({path: 'pagina_publicada_1.png'});
    expect(text).toContain('    Published');
  }, timeout);

  test("Nueva página sin tÃ­tulo (publicada)", async () => {
    
    await page.click('a[class="blue link fw4 flex items-center ember-view"]', element => element.click());
    await page.click('a[class="ember-view gh-btn gh-btn-green"]', element => element.click());

    var desc = await page.waitForSelector('div[class="koenig-editor__editor __mobiledoc-editor __has-no-content"]')
    
    await desc.type("Descripción de mi página - Descripción de mi página  - Descripción de mi página  - Descripción de mi página  - Descripción de mi página  - Descripción de mi página ");
    await page.waitFor(20000);
    await page.$eval('div[class="ember-view ember-basic-dropdown-trigger  gh-btn gh-btn-outline gh-publishmenu-trigger"]', element => element.click());
    await page.click('button[class="gh-btn gh-btn-blue gh-publishmenu-button gh-btn-icon ember-view"]', element => element.click());
    await page.waitFor(20000);

    var mensaje = await page.$('div[class="ember-view"]');
    var text = await page.evaluate(mensaje => mensaje.textContent, mensaje);

    await page.screenshot({path: 'pagina_sin_titulo_1.png'});
    expect(text).toContain('    Published');
  }, timeout);

  test("Ordenar páginas", async () => {

    await page.click('a[class="blue link fw4 flex items-center ember-view"]', element => element.click());
    await page.waitFor(10000);
    await page.click('div[class="gh-contentfilter-menu gh-contentfilter-sort ember-view"]', element => element.click());
    await page.screenshot({path: 'pagina_ordenar_1.png'});
    await page.click('li[data-option-index="2"]', element => element.click());
    await page.waitFor(20000);
    await page.screenshot({path: 'pagina_ordenar_2.png'});

  }, timeout);

  test("Borrar página", async () => {

    await page.click('a[class="ember-view permalink gh-list-data gh-post-list-title"]', element => element.click());
    await page.waitFor(20000);
    await page.click('button[class="post-settings"]', element => element.click());
    await page.waitFor(20000);

    const scrollable_section = 'div[class="settings-menu-pane-in settings-menu settings-menu-pane"]';

    await page.waitForSelector('div[class="settings-menu-pane-in settings-menu settings-menu-pane"]');
    await page.evaluate(selector => {
      const scrollableSection = document.querySelector(selector);

      scrollableSection.scrollTop = scrollableSection.offsetHeight;
    }, scrollable_section);

    await page.waitFor(10000);
    await page.click('button[class="gh-btn gh-btn-hover-red gh-btn-icon settings-menu-delete-button"]', element => element.click());
    await page.screenshot({path: 'pagina_borrar_1.png'});
    await page.waitFor(10000);
    await page.click('button[class="gh-btn gh-btn-red gh-btn-icon ember-view"]', element => element.click());
    await page.waitFor(10000);
    await page.screenshot({path: 'pagina_borrar_2.png'});
  }, timeout);
});