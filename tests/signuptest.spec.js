// Enter valid data and Signup
// Enter data and close the Signup form


import { SignupCaseFirst } from "../Pages/Signuptest1"
import { SignupAndClose } from "../Pages/Signupandcancel"
import logincred from "../utils/logincred.json"
import {test,expect} from '@playwright/test'

test ('Demo Project Signup Test', async ({page}) => {
    
    const signup = new SignupCaseFirst(page)
    await signup.goto()
    await signup.signup(logincred[0].username,logincred[0].password) 
    
    const signupandclose = new SignupAndClose(page)
    await signupandclose.goto()
    await signupandclose.signup(logincred[1].username,logincred[1].password)
})