
import { SignupCaseFirst , SignupAndClose } from "../Pages/Signuptest1"
import logincred from "../utils/logincred.json"
import {test,expect} from '@playwright/test'

test ('Demo Project Signup Test', async ({page}) => {
    
    const signup = new SignupCaseFirst(page) 
    await signup.goto()
    await signup.signup(logincred[0].username,logincred[0].password) 
    
    const signupclose = new SignupAndClose (page)
    await signupclose.goto()
    await signupclose.signup(logincred[1].username,logincred[1].password) 
})