import { Before, After } from '@qavajs/core';

const app = process.env.PROFILE === 'mobitruNativeIOS'
    ? 'com.epam.mobitru.demoapp'
    : 'com.epam.mobitru';

Before({name: 'Open App', tags: '@native'}, async function() {
    await this.wdio.driver.terminateApp(app);
    await this.wdio.driver.activateApp(app);
});

After({name: 'Close App', tags: '@native'}, async function() {
    await this.wdio.driver.terminateApp(app);
});