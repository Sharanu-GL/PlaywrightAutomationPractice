
class LoginPage{

    constructor(page){
        this.page=page
        this.txtusernametextfield=page.locator("//input[@name='username']")
        this.txtpasswordtextfield=page.locator("//input[@name='password']")
        this.btnsigninbutton=page.locator("//button[normalize-space()='Sign In']")
    }

    async setUsernameTextField(username){
        await this.txtusernametextfield.fill(username)
    }

    async setPasswordTextField(password){
        await this.txtpasswordtextfield.fill(password)
    }

    async clickSignInbutton(){
        await this.btnsigninbutton.click()
    }
}
module.exports = {LoginPage}