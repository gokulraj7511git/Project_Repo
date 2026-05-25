import { expect } from '@playwright/test'

export class LoginWithCorrectData {
    constructor(page){
        this.page = page
        this.loginbutton = page.locator("//a[@data-target='#logInModal']")
        this.username = page.locator("//input[@id='loginusername']") 
        this.password = page.locator("//input[@id='loginpassword']")
        this.loginaction = page.locator("//button[@onclick='logIn()']")
        this.loginconfirmation = page.locator("//a[@id='nameofuser']")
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
    }       
}   

export class LoginWithInvalidUsername {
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

export class LoginWithInvalidPassword {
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
        expect(dialog.message()).toBe('Wrong password.')
        await dialog.accept()
        })

        await this.loginbutton.click()
        await this.username.fill(username)
        await this.password.fill(password)
        await this.loginaction.click()
        
    }       
}        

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
<<<<<<< HEAD
}          
=======
}          


export class Logout{
        constructor(page){
        this.page = page
        this.logoutt = page.locator("#logout2")
}

async goto ()
{
    await this.page.goto("https://www.demoblaze.com/index.html")
}

async logout()
{
  await this.logoutt.click()
}
}
>>>>>>> 2510c9e (Updated project from office laptop)
