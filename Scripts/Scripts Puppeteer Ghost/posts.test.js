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

  test("Nuevo post (borrador)", async () => {
    
    await page.waitForSelector('section[class="gh-nav-body"]')
    await page.evaluate(()=>document.querySelector('a[title="New post"]').click())

    var titulo = await page.waitForSelector('textarea[class="gh-editor-title ember-text-area gh-input ember-view"]')
    
    await titulo.type('Nuevo post');

    var desc = await page.waitForSelector('div[class="koenig-editor__editor __mobiledoc-editor __has-no-content"]')
    
    await desc.type("Descripción de mi blog - Descripción de mi blog - Descripción de mi blog - Descripción de mi blog - Descripción de mi blog - Descripción de mi blog");
    await page.waitFor(20000);

    var mensaje = await page.$('div[class="ember-view"]');
    var text = await page.evaluate(mensaje => mensaje.textContent, mensaje);

    await page.screenshot({path: 'post_borrador_1.png'});
    expect(text).toContain('    Draft');
  }, timeout);

  test("Nuevo post (publicado)", async () => {
    
    await page.waitFor(10000);
    await page.$eval('div[class="ember-view ember-basic-dropdown-trigger  gh-btn gh-btn-outline gh-publishmenu-trigger"]', element => element.click());
    await page.click('button[class="gh-btn gh-btn-blue gh-publishmenu-button gh-btn-icon ember-view"]', element => element.click());
    await page.waitFor(20000);

    var mensaje = await page.$('div[class="ember-view"]');
    var text = await page.evaluate(mensaje => mensaje.textContent, mensaje);

    await page.screenshot({path: 'post_publicado_1.png'});
    expect(text).toContain('    Published');
  }, timeout);

  test("Ordenar post", async () => {

    await page.click('a[class="blue link fw4 flex items-center ember-view"]', element => element.click());
    await page.waitFor(10000);
    await page.click('div[class="gh-contentfilter-menu gh-contentfilter-sort ember-view"]', element => element.click());
    await page.screenshot({path: 'post_ordenar_1.png'});
    await page.click('li[data-option-index="2"]', element => element.click());
    await page.waitFor(20000);
    await page.screenshot({path: 'post_ordenar_2.png'});
  }, timeout);

  test("Borrar post", async () => {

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
    await page.screenshot({path: 'post_borrar_1.png'});
    await page.waitFor(10000);
    await page.click('button[class="gh-btn gh-btn-red gh-btn-icon ember-view"]', element => element.click());
    await page.waitFor(10000);
    await page.screenshot({path: 'post_borrar_2.png'});
  }, timeout);
});