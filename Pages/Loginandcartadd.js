import { expect } from '@playwright/test'

export class LoginAndCartAddPhone {
    constructor(page){
        this.page = page
        this.product1 = page.locator("//a[text()='Samsung galaxy s6']")
        this.addtocartt = page.locator("//a[contains(@class,'btn-success')]")
    }
    async goto()
    {
        await this.page.goto("https://www.demoblaze.com/prod.html?idp_=1")
        return this  
    }
  
    async addtocart()
    {

        this.page.once('dialog', async dialog => {
            expect(dialog.message()).toBe('Product added.')
            await dialog.accept()
        })
        await this.addtocartt.click()
    }
}   

