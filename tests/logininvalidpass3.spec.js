import {LoginWithInvalidPassword} from "../Pages/Loginwithcred"
import logincred from "../utils/logincred.json"
import {test,expect} from '@playwright/test'

test ('Demo Project Login Test', async ({page}) => {

    const loginwithinvalidpassword = new LoginWithInvalidPassword(page)
    await loginwithinvalidpassword.goto()
    await loginwithinvalidpassword.login(logincred[4].username,logincred[4].password)

})