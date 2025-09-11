import { locator } from '@qavajs/steps-wdio/po';

const UiAutomator2 = (selector: string) => `android=new UiSelector().${selector}`;

export default class App {
    SignInWithCorrectUser = locator('//*[contains(@content-desc, "Sign in with correct user")]');
}