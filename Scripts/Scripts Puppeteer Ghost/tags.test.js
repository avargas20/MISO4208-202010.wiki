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

  test("Nuevo tag (nombre extra largo)", async () => {
    
    await page.waitForSelector('nav[class="gh-mobile-nav-bar ember-view"]')
    await page.click('div[class="gh-mobile-nav-bar-more"]', element => element.click());
    await page.waitFor(10000);
    await page.screenshot({path: 'tag_nombre_largo_1.png'});
    await page.waitForSelector('section[class="gh-nav-body"]')
    await page.click('a[href="#/tags/"]', element => element.click());
    await page.waitFor(10000);
    await page.screenshot({path: 'tag_nombre_largo_2.png'});
    await page.click('a[class="ember-view gh-btn gh-btn-green"]', element => element.click());
   
    var nombre_tag = await page.waitForSelector('input[class="ember-text-field gh-input ember-view"]')
    
    await nombre_tag.type('hjkh54jkhewjklrh345jkl34hrjk3h5jk345hm,r5jklh345jk3h5jk34h534jk5h34jkl534hjkl34h6jkl34h6jk34lh634hj634kl6346hkl456h45k6jh456lkj45h6lk45jh6l45khj645hjkl6j45h67lkhjkl45h754jklh7jk45h745jkh745jk7h45jkh457jk54h7kl5jh75kljh75ljkh754jkh45jkh457jkh457jkl5h7jk547hjkh54jkhewjklrh345jkl34hrjk3h5jk345hm,r5jklh345jk3h5jk34h534jk5h34jkl534hjkl34h6jkl34h6jk34lh634hj634kl6346hkl456h45k6jh456lkj45h6lk45jh6l45khj645hjkl6j45h67lkhjkl45h754jklh7jk45h745jkh745jk7h45jkh457jk54h7kl5jh75kljh75ljkh754jkh45jkh457jkh457jkl5h7jk547');
    await page.click('button[class="gh-btn gh-btn-blue gh-btn-icon ember-view"]', element => element.click());

    var mensaje = await page.$('div[class="form-group error ember-view"]');
    var text = await page.evaluate(mensaje => mensaje.textContent, mensaje);

    await page.screenshot({path: 'tag_nombre_largo_3.png'});
    expect(text).toContain('Tag names cannot be longer than 191 characters.');
  }, timeout);

  test("Nuevo tag (Sólo titulo)", async () => {
    
    await page.reload();
    await page.waitForResponse(response => response.ok())
    await page.waitForSelector('nav[class="gh-mobile-nav-bar ember-view"]')
    await page.click('div[class="gh-mobile-nav-bar-more"]', element => element.click());
    await page.waitFor(10000);
    await page.waitForSelector('section[class="gh-nav-body"]')
    await page.click('a[href="#/tags/"]', element => element.click());
    await page.waitFor(10000);
    await page.click('a[class="ember-view gh-btn gh-btn-green"]', element => element.click());

    var nombre_tag = await page.waitForSelector('input[class="ember-text-field gh-input ember-view"]')
    
    await nombre_tag.type('Mi tag');
    await page.click('button[class="gh-btn gh-btn-blue gh-btn-icon ember-view"]', element => element.click());
    await page.waitFor(10000);

    var mensaje = await page.$('button[class="gh-btn gh-btn-blue gh-btn-icon gh-btn-green ember-view"]');
    var text = await page.evaluate(mensaje => mensaje.textContent, mensaje);

    await page.screenshot({path: 'tag_sin_titulo_1.png'});
    expect(text).toContain('Saved');
  }, timeout);

  test("Eliminar tag", async () => {
    
    const scrollable_section = 'main[class="gh-main "]';

    await page.evaluate(selector => {
      const scrollableSection = document.querySelector(selector);

      scrollableSection.scrollTop = scrollableSection.offsetHeight;
    }, scrollable_section);

    await page.click('button[class="gh-btn gh-btn-red gh-btn-icon mb15"]', element => element.click());
    await page.waitFor(10000);
    await page.screenshot({path: 'tag_eliminar_1.png'});
    await page.click('button[class="gh-btn gh-btn-red gh-btn-icon ember-view"]', element => element.click());
    await page.waitFor(10000);
    await page.screenshot({path: 'tag_eliminar_2.png'});
  }, timeout);

  test("Editar tag (con imagen png)", async () => {
    
    await page.click('a[class="ember-view gh-list-data gh-tag-list-title gh-list-cellwidth-70"]', element => element.click());
    await page.screenshot({path: 'tag_editar_1.png'});

    var desc = await page.waitForSelector('textarea[class="gh-tag-details-textarea ember-text-area gh-input ember-view"]')
    
    await desc.type('Tag de prueba ');
    
    try{
      await page.$('div[class="gh-tag-image-uploader ember-view"]');
      await page.click('div[class="gh-image-uploader-unsplash"]', element => element.click());
      await page.waitFor(10000);
      await page.$('div[class="gh-unsplash-photo-overlay"]');
      await page.click('a[class="gh-unsplash-button"]', element => element.click());
    } catch(e) {
      await page.click('a[class="image-cancel"]', element => element.click());
      await page.screenshot({path: 'tag_editar_2.png'});
      await page.$('div[class="gh-tag-image-uploader ember-view"]');
      await page.click('div[class="gh-image-uploader-unsplash"]', element => element.click());
      await page.waitFor(10000);
      await page.$('div[class="gh-unsplash-photo-overlay"]');
      await page.click('a[class="gh-unsplash-button"]', element => element.click());
    }

    await page.waitFor(10000);
    await page.screenshot({path: 'tag_editar_3.png'});
    await page.click('button[class="gh-btn gh-btn-blue gh-btn-icon ember-view"]', element => element.click());
    await page.waitFor(10000);
    
    var mensaje = await page.$('button[class="gh-btn gh-btn-blue gh-btn-icon gh-btn-green ember-view"]');

    await page.screenshot({path: 'tag_editar_4.png'});

    var text = await page.evaluate(mensaje => mensaje.textContent, mensaje);

    expect(text).toContain('Saved');
  }, timeout);
});