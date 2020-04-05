const timeout = 200000;

describe("Login", () => {
  test("Login - email inválido", async () => {
    
    await page.goto("-urlToken-" + "ghost/#/signin");

    var email = await page.waitForSelector('input[type="email"]')
    await email.type('Â·$&%"$"Â·%Â·Rd!?');

    var pass = await page.waitForSelector('input[type="password"]')
    await pass.type('Avargas1392*');
 
    await page.click('button[type="submit"]');

    const mensaje = await page.$('p[class="main-error"]');
    const text = await page.evaluate(mensaje => mensaje.textContent, mensaje);

    await page.screenshot({path: 'email_invalido_1.png'});

    expect(text).toContain('Please fill out the form to sign in.');
  }, timeout);

  test("Login - contraseña inválida", async () => {

    await page.reload();
    await page.waitForResponse(response => response.ok())

    var email = await page.waitForSelector('input[type="email"]')
    await email.type('vargaspintoadriana@gmail.com');

    var pass = await page.waitForSelector('input[type="password"]')
    await pass.type('12345');
    
    await page.click('button[type="submit"]');
    await page.waitFor(20000);
    await page.screenshot({path: 'contrasena_invalida_1.png'});
  }, timeout);

  test("Login - sin un dato", async () => {
  
    await page.reload();
    await page.waitForResponse(response => response.ok())

    var email = await page.waitForSelector('input[type="email"]')
    await email.type('vargaspintoadriana@gmail.com');

    var pass = await page.waitForSelector('input[type="password"]')
    await pass.type('');
    
    await page.click('button[type="submit"]');

    const mensaje = await page.$('p[class="main-error"]');
    const text = await page.evaluate(mensaje => mensaje.textContent, mensaje);

    await page.screenshot({path: 'sin_datos_1.png'});

    expect(text).toContain('Please fill out the form to sign in.');
  }, timeout);

  test("Login válido", async () => {
    
    await page.reload();
    await page.waitForResponse(response => response.ok())

    var email = await page.waitForSelector('input[type="email"]')
    await email.type('vargaspintoadriana@gmail.com');

    var pass = await page.waitForSelector('input[type="password"]')
    await pass.type('Avargas1392*');

    await page.click('button[type="submit"]');

    await page.waitForSelector('div[class="gh-nav-menu-details-blog"]')
    
    var mensaje = await page.$('div[class="gh-nav-menu-details-blog"]');
    var text = await page.evaluate(mensaje => mensaje.textContent, mensaje);

    await page.waitFor(20000);
    await page.screenshot({path: 'login_valido_1.png'});
    
    expect(text).toContain('miblog');
  }, timeout);

});