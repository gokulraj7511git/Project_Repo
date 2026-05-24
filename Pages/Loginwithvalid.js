import { expect } from '@playwright/test'

export class LoginWithCorrectData {
    constructor(page){
        this.page = page
        this.loginbutton = page.locator("//a[@data-target='#logInModal']")
        this.username = page.locator("//input[@id='loginusername']") 
        this.password = page.locator("//input[@id='loginpassword']")
        this.loginaction = page.locator("//button[@onclick='logIn()']")
        this.loginconfirmation = page.locator("//a[@id='nameofuser']")
        this.logoutbutton = page.locator("//a[@id='logout2']")
    }   

    async goto()
    {
        await this.page.goto("https://www.demoblaze.com/index.html")
    }   

    async login(username,password)
    { 
        await this.loginbutton.click()
        await this.username.fill(username)
        await this.password.fill(password)
        await this.loginaction.click()
        
        await expect(this.loginconfirmation).toHaveText("Welcome GokulRaj896")
        const loginconfirmationtext = await this.loginconfirmation.textContent()
        console.log(loginconfirmationtext)

        await this.logoutbutton.click()
    }       
}          