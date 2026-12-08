const {Before, After} = require("@cucumber/cucumber")
const { expect, chromium } = require("@playwright/test")

const {LoginPage} = require("./../../pages/loginpage")
const {HomePage} = require("./../../pages/homepage")
const {CustomerPage} = require("./../../pages/customerpage")

Before(async function(){
    const browser = await chromium.launch({
            headless: false
        })
        this.context = await browser.newContext()
        this.page = await this.context.newPage()
        this.login = new LoginPage(this.page)
        this.home = new HomePage(this.page)
        this.customer = new CustomerPage(this.page)
})

After(async function(){
    await this.page.close()
    await this.context.close()
})
