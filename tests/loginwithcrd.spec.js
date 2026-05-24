// Login to the page with valid credentials
// Login with invalid username and valid password
// Login with valid username and invalid password 
// Login with invalid username and invalid password


import {LoginWithCorrectData} from "../Pages/Loginwithvalid"
import {LoginWithInvalidUsername} from "../Pages/Loginwithinvalidusername"
import {LoginWithInvalidPassword} from "../Pages/Loginwithinvalidpassword"
import {LoginWithInvalidUserandInvalidPass} from "../Pages/Invalidusernameandinvalidpass"
import logincred from "../utils/logincred.json"
import {test,expect} from '@playwright/test'

test.setTimeout(60000)
test ('Demo Project Login Test', async ({page}) => {

    const login = new LoginWithCorrectData(page)
    await login.goto()
    await login.login(logincred[2].username,logincred[2].password)

    const loginwithinvalidusername = new LoginWithInvalidUsername(page)
    await loginwithinvalidusername.goto()
    await loginwithinvalidusername.login(logincred[3].username,logincred[3].password)

    const loginwithinvalidpassword = new LoginWithInvalidPassword(page)
    await loginwithinvalidpassword.goto()
    await loginwithinvalidpassword.login(logincred[4].username,logincred[4].password)

    const loginwithinvaliduserandinvalidpass = new LoginWithInvalidUserandInvalidPass(page)
    await loginwithinvaliduserandinvalidpass.goto()
    await loginwithinvaliduserandinvalidpass.login(logincred[5].username,logincred[5].password)

})