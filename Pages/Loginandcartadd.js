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
<<<<<<< HEAD
  
    async addtocart()
=======
    async addtocartphone()
>>>>>>> 2510c9e (Updated project from office laptop)
    {

        this.page.once('dialog', async dialog => {
            expect(dialog.message()).toBe('Product added.')
            await dialog.accept()
        })
        await this.addtocartt.click()
    }
}   

<<<<<<< HEAD
=======
export class MonitorCartAdd {
  constructor (page){
    this.page=page
    this.monitor1 = page.locator("//a[text()='Monitors']")
    this.montrslt = page.locator('//a[text()="Apple monitor 24"]')
    this.monitorcart = page.locator("//a[@onclick='addToCart(10)']")
  }
  async goto()
    {
        await this.page.goto("https://www.demoblaze.com/index.html")
        return this  
    }
  async addtocartmonitor()
    {
        await this.monitor1.click()
        await this.montrslt.click()

        this.page.once('dialog', async dialog => {
            expect(dialog.message()).toBe('Product added.')
            await dialog.accept()
        })

        await this.monitorcart.click()
    }
}

export class MonitorCheckOut {
       constructor (page){
         this.page=page
         this.cartlocate = page.locator('#cartur')
         this.orderplace = page.locator('//button[text()="Place Order"]')

         this.placeordername = page.locator('#name')
         this.placeordercountry = page.locator('#country')
         this.placeordercity = page.locator('#city')
         this.placeordercred = page.locator('#card')
         this.placeordermonth = page.locator('#month')
         this.placeorderyear = page.locator('#year')
         this.purchaseorder = page.locator("//button[@onclick='purchaseOrder()']")
         this.purchaseconfirmation = page.locator('.sweet-alert h2')
       }
    async goto()
    {
        await this.page.goto("https://www.demoblaze.com/prod.html?idp_=10")
        return this
    }

    async purchasemonitor ()
    {
       await this.cartlocate.click()
       await this.orderplace.click()
    }

    async checkout(name,country,city,card,month,year)
    {
       await expect(this.placeordername).toBeVisible()

       await this.placeordername.fill(name)
       await this.placeordercountry.fill(country)
       await this.placeordercity.fill(city)
       await this.placeordercred.fill(card)
       await this.placeordermonth.fill(month)
       await this.placeorderyear.fill(year)

       await this.purchaseorder.click()

       await expect(this.purchaseconfirmation).toHaveText("Thank you for your purchase!")
       const purchaseconfirmationtext = await this.purchaseconfirmation.textContent()
       console.log(purchaseconfirmationtext)
       return purchaseconfirmationtext
    }
}
>>>>>>> 2510c9e (Updated project from office laptop)
