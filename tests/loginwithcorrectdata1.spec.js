import {LoginWithCorrectData,LoginWithInvalidUserandInvalidPass} from "../Pages/Loginwithcred"
import logincred from "../utils/logincred.json"
import {test,expect} from '@playwright/test'
 
test ('Demo Project Login Test', async ({page}) => {

    const login = new LoginWithCorrectData(page)
    await login.goto()
    await login.login(logincred[2].username,logincred[2].password)

    const loginwithinvaliduserandinvalidpass = new LoginWithInvalidUserandInvalidPass(page)
    await loginwithinvaliduserandinvalidpass.goto()
    await loginwithinvaliduserandinvalidpass.login(logincred[5].username,logincred[5].password)

})