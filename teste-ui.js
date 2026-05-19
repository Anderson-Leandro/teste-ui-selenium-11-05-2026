const { Builder, By, until, Browser } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/firefox');
const { expect } = require('chai');

const options = new chrome.Options();
options.addArguments('--headless'); // executa sem abrir janela
options.addArguments('--no-sandbox');
options.addArguments('--disable-dev-shm-usage');
options.addArguments('--window-size=1920,1080');


async function testes() {

    let driver = await new Builder()
        .forBrowser(Browser.FIREFOX)
        // .setChromeOptions(options)
        .setFirefoxOptions(options)
        .build();

    console.log('Abrindo site...');
    //await driver.get('https://fatec.sp.gov.br/');
    //await driver.get('https://www.fatecsp.br/');
    // await driver.get('https://www.cps.sp.gov.br/');

    // const titulo = await driver.getTitle();
    // console.log('Título:', titulo);
    // expect(titulo).to.include('Centro Paula Souza');

    // const menu = await driver.findElement(By.css('nav'));
    // console.log("menu encontrado", await menu.getTagName())
    // const visivel = await menu.isDisplayed();
    // console.log('Menu visível?', visivel);
    // expect(visivel).to.be.true;


    // const campoBusca = await driver.findElement(By.css('input[type="search"], input[name*="s"]'));
    // await campoBusca.sendKeys('cursos\n');
    // console.log("Aguardando pesquisa")
    // await driver.wait(until.urlContains('curso'), 5000);
    // console.log('Redirecionamento OK');



    await driver.get('https://www.fatecmaua.com.br/');

    const titulo = await driver.getTitle();
    console.log('Título:', titulo);

    const screenshot = await driver.takeScreenshot()
    const fs = require("fs")
    fs.writeFileSync('resultado.png', screenshot, 'base64')
    expect(titulo).to.include('Fatec Mauá – Faculdade de Tecnologia de Mauá');

    const inputNome = await driver.findElement(By.css('input[type="text"], input[name="Nome"]'));
    console.log("inputNome", await inputNome.getTagName())
    const nomeVisivel = await inputNome.isDisplayed();
    console.log('Menu visível?', nomeVisivel);
    expect(nomeVisivel).to.be.true;

    inputNome.sendKeys("Carlos Alberto Vaz")

    const inputEmail = await driver.findElement(By.css('input[type="text"], input[name="email"]'));
    console.log("inputEmail", await inputEmail.getTagName())
    const emailVisivel = await inputEmail.isDisplayed();
    console.log('Menu visível?', emailVisivel);
    expect(emailVisivel).to.be.true;

    inputEmail.sendKeys("caVaz@mail.com")

    const inputAssunto = await driver.findElement(By.css('input[type="text"], input[name="Assunto"]'));
    console.log("inputAssunto", await inputAssunto.getTagName())
    const assuntoVisivel = await inputAssunto.isDisplayed();
    console.log('Menu visível?', assuntoVisivel);
    expect(assuntoVisivel).to.be.true;

    inputAssunto.sendKeys("Teste bot de apostas")

    const inputMensagem = await driver.findElement(By.css('textarea[name="msg"]'));
    console.log("inputMensagem", await inputMensagem.getTagName())
    const mensagemVisivel = await inputMensagem.isDisplayed();
    console.log('Menu visível?', mensagemVisivel);
    expect(mensagemVisivel).to.be.true;

    inputMensagem.sendKeys("Teste do bot 123")

    const btnEnviar = await driver.findElement(By.css('input[type="submit"], input[value="Enviar"]'));
    console.log("btnEnviar", await btnEnviar.getTagName())
    const btnVisivel = await btnEnviar.isDisplayed();
    console.log('Menu visível?', btnVisivel);
    expect(btnVisivel).to.be.true;


    await driver.quit();
 }

 testes()
