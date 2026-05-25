import { LoginWithCorrectData,Logout } from "../Pages/Loginwithcred"
import { MonitorCartAdd,MonitorCheckOut } from "../Pages/Loginandcartadd"
import logincred from "../utils/logincred.json"
import purchase from "../utils/purchase.json"
import {test,expect} from '@playwright/test'
 
test ('Login to page buy product', async ({page}) => {

    const login = new LoginWithCorrectData(page)
    await login.goto()
    const cart = await login.login(logincred[2].username,logincred[2].password)  


    const final = new Logout (page)
    await final.goto()
    await final.logout()





})