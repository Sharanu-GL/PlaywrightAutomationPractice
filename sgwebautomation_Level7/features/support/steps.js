
const { When, Then, setDefaultTimeout } = require("@cucumber/cucumber")
const { expect } = require("@playwright/test")

const loginValid = require("./../../datafiles/login_valid.json")
const loginInvalid = require("./../../datafiles/login_invalid.json")

setDefaultTimeout(60000)

When('I launch browser and Navigate the URL', async function () {
    await this.page.goto("https://sgtestinginstituteapp.onrender.com/")
});

Then('I find the login page', async function () {
    await expect(this.page).toHaveTitle("S G Software Testing Institute")
});

When('I enter username in username text field', async function () {
    await this.login.setUsernameTextField(loginValid.username)
});

When('I enter password in password text field', async function () {
    await this.login.setPasswordTextField(loginValid.password)
});

When('I click on signin button', async function () {
    await this.login.clickSignInbutton()
});

Then('I find the home page', async function () {
    await expect(this.page.locator("//h2[normalize-space()='S G Software Testing Institute']")).toHaveText("S G Software Testing Institute")
});

When("I enter invalid username in username text field", async function(){
    await this.login.setUsernameTextField(loginInvalid.username)
})

When("I enter invalid password in password text field", async function(){
    await this.login.setPasswordTextField(loginInvalid.password)
})

Then("I find error message Invalid username or password", async function(){
    await expect(this.page.locator("//p[normalize-space()='Invalid username or password']")).toContainText("Invalid")
})

When("I click on logout button", async function(){
    await this.home.clickOnLogoutLink()
})

When("I enter {string} in username text field", async function(username){
    await this.login.setUsernameTextField(username)
})

When("I enter {string} in password text field", async function(password){
    await this.login.setPasswordTextField(password)
})

When('I click on customers menu', async function () {
  await this.customer.clickOnCustomersMenu()
});

Then('I find list customers page', async function () {
  await expect(this.page.locator("//h4[normalize-space()='Display Customers']")).toHaveText("Display Customers")
});

When('I click on add customer button', function () {
  this.customer.clickOnAddCustomersButton()
});

Then('I find add customer form', async function () {
  await expect(this.page.locator("//h3[normalize-space()='Add Customer']")).toBeVisible()
});

When('I enter customername in customername text field', async function () {
     await this.customer.setCustomerNameTextField("auto_cust_01")
});

When('I enter emailid in emailid text field', async function () {
  await this.customer.setCustomerEmailTextField("auto_customer_01@sg.com")
});

When('I enter location in location text field', async function () {
   await this.customer.setCustomerLocationTextField("New York")
});

When('I enter description in description text field', async function () {
  await this.customer.setCustomerDescriptionTextField("Testing Purpose")
});

When('I clcik on save button to create a customer', async function () {
  await this.customer.clickOnCustomerSaveButton()
});

Then('I find newly created customer in list customers page', async function () {
    await expect(this.page.locator("//td[normalize-space()='auto_cust_01']")).toHaveText("auto_cust_01")
});

When('I click on delete button on newly created customer to delete customer', async function () {
    await this.page.on("dialog",async function(dialog){
        const message=await dialog.message()
        console.log("Alert Message :"+message)
        await dialog.accept()
    })
    await this.customer.clickOnDeleteCustomerButton()
});

Then('I find that newly created customer is not available', async function () {
  await expect(this.page.locator("//td[normalize-space()='auto_cust_01']")).not.toBeVisible()
});