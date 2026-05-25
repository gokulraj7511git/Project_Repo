import { LoginWithCorrectData } from "../Pages/Loginwithcred"
import { MonitorCartAdd,MonitorCheckOut } from "../Pages/Loginandcartadd"
import logincred from "../utils/logincred.json"
import purchase from "../utils/purchase.json"
import {test,expect} from '@playwright/test'
 
test ('Login to page buy product', async ({page}) => {

    const login = new LoginWithCorrectData(page)
    await login.goto()
    const cart = await login.login(logincred[2].username,logincred[2].password)  

    const productbuy = new MonitorCartAdd (page)
    await productbuy.goto()
    await productbuy.addtocartmonitor()

    const mchkout = new MonitorCheckOut (page)
    await mchkout.goto()
    await mchkout.purchasemonitor()
    const checkout = await mchkout.checkout(purchase[0].name,purchase[1].country,purchase[2].city,purchase[3].credit,purchase[4].month,purchase[5].year)



}) 