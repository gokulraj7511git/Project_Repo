import {LoginWithInvalidUserandInvalidPass} from "../Pages/Loginwithcred"
import logincred from "../utils/logincred.json"
import {test,expect} from '@playwright/test'

test ('Demo Project Login Test', async ({page}) => { 

    const loginwithinvaliduserandinvalidpass = new LoginWithInvalidUserandInvalidPass(page)
    await loginwithinvaliduserandinvalidpass.goto()
    await loginwithinvaliduserandinvalidpass.login(logincred[5].username,logincred[5].password)

})