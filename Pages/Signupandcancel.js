export class SignupAndClose {
    constructor(page){
        this.page = page
        this.signupbutton = page.locator("//a[@data-target='#signInModal']")
        this.username = page.locator("//input[@id='sign-username']")
        this.password = page.locator("//input[@id='sign-password']")
        this.closebutton = page.getByRole('button', { name: 'Close'}).nth(1)
    }
    async goto()
    {
        await this.page.goto("https://www.demoblaze.com/index.html")
    }

    async signup(username,password)
    { 
        await this.signupbutton.click()
        await this.username.fill(username)
        await this.password.fill(password)
        await this.closebutton.click()
    }
}