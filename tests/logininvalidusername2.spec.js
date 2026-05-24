import {LoginWithInvalidUsername} from "../Pages/Loginwithcred"
import logincred from "../utils/logincred.json"
import {test,expect} from '@playwright/test'

test ('Demo Project Login Test', async ({page}) => {

    const loginwithinvalidusername = new LoginWithInvalidUsername(page)
    await loginwithinvalidusername.goto()
    await loginwithinvalidusername.login(logincred[3].username,logincred[3].password)

})