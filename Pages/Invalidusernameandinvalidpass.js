import { expect } from '@playwright/test'
export class LoginWithInvalidUserandInvalidPass {
    constructor(page){
        this.page = page
        this.loginbutton = page.locator("//a[@data-target='#logInModal']")
        this.username = page.locator("//input[@id='loginusername']") 
        this.password = page.locator("//input[@id='loginpassword']")
        this.loginaction = page.locator("//button[@onclick='logIn()']")
    }   

    async goto()

    {
        await this.page.goto("https://www.demoblaze.com/index.html")
    }   

    async login(username,password)
    { 

        this.page.once('dialog', async dialog => { 
        expect(dialog.message()).toBe('User does not exist.')
        await dialog.accept()
        })

        await this.loginbutton.click()
        await this.username.fill(username)
        await this.password.fill(password)
        await this.loginaction.click()
        
    }       
}          