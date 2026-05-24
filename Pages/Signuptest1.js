import { expect } from '@playwright/test';

export class SignupCaseFirst {
    constructor(page) {
        this.page = page;
        this.signupbutton = page.locator("a[data-target='#signInModal']");
        this.username = page.locator("#sign-username");
        this.password = page.locator("#sign-password");
        this.signupaction = page.locator("button[onclick='register()']");
    }

    async goto() {
        await this.page.goto('https://www.demoblaze.com/index.html');
    }

    async signup(username, password) {

        this.page.once('dialog', async dialog => {
            expect(dialog.message()).toBe('Sign up successful.');
            await dialog.accept();
        }) 

        await this.signupbutton.click();
        await this.username.waitFor();
        await this.username.fill(username);
        await this.password.fill(password);
        await this.signupaction.click();
    }
}

export class SignupAndClose {

    constructor(page) {
        this.page = page;
        this.signupbutton = page.locator("a[data-target='#signInModal']");
        this.username = page.locator("#sign-username");
        this.password = page.locator("#sign-password");
        this.closebutton = page.getByRole('button', { name: 'Close' }).nth(1);
    }

    async goto() {
        await this.page.goto('https://www.demoblaze.com/index.html');
    }

    async signup(username, password) {

        await this.signupbutton.click();
        await this.username.waitFor();
        await this.username.fill(username);
        await this.password.fill(password);
        await this.closebutton.click();
    }
}