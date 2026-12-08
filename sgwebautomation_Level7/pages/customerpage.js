
class CustomerPage{
    constructor(page){
        this.page=page
        this.menuCustomersMenuField=page.locator("//a[normalize-space()='Customers']")
        this.btnAddCustomerButtonField=page.locator("//a[normalize-space()='Add Customer']")
        this.txtCustomerNameTextField=page.locator("input[placeholder='Enter Customer Name']")
        this.txtCustomerEmailTextField=page.locator("//input[@placeholder='Enter EmailId']")
        this.txtCustomerLocationTextField=page.locator("//input[@placeholder='Enter Location']")
        this.txtCustomerDescriptionTextField=page.locator("//input[@placeholder='Enter Description']")
        this.btnCustomerSavebuttonField=page.locator("//button[normalize-space()='Save']")
        this.btnDeleteCustomerButtonField=page.locator("//td[text()='auto_cust_01']/following-sibling::td[4]/button[2]")
    }

    async clickOnCustomersMenu(){
        await this.menuCustomersMenuField.click()
    }

    async clickOnAddCustomersButton(){
        await this.btnAddCustomerButtonField.click()
    }

    async setCustomerNameTextField(customername){
        await this.txtCustomerNameTextField.fill(customername)
    }

    async setCustomerEmailTextField(emailid){
        await this.txtCustomerEmailTextField.fill(emailid)
    }

    async setCustomerLocationTextField(location){
        await this.txtCustomerLocationTextField.fill(location)
    }

    async setCustomerDescriptionTextField(description){
        await this.txtCustomerDescriptionTextField.fill(description)
    }

    async clickOnCustomerSaveButton(){
        await this.btnCustomerSavebuttonField.click()
    }

    async clickOnDeleteCustomerButton(){
        await this.btnDeleteCustomerButtonField.click()
    }
}

module.exports = {CustomerPage}