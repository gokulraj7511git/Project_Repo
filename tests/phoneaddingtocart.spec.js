import { LoginWithCorrectData } from "../Pages/Loginwithcred"
import {LoginAndCartAddPhone} from "../Pages/Loginandcartadd"
import logincred from "../utils/logincred.json"
import {test,expect} from '@playwright/test'
 
test ('Login to page and adding product to cart', async ({page}) => {

    const login = new LoginWithCorrectData(page)
    await login.goto()
    const cart = await login.login(logincred[2].username,logincred[2].password)  

    const addtocart = new LoginAndCartAddPhone(page)
    await addtocart.goto()
<<<<<<< HEAD
    await addtocart.addtocart()
=======
    await addtocart.addtocartphone()
>>>>>>> 2510c9e (Updated project from office laptop)

}) 