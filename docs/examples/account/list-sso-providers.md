```javascript
const sdk = require('node-appwrite');

const client = new sdk.Client().setEndpoint(
    'https://<REGION>.cloud.appwrite.io/v1',
); // Your API Endpoint

const account = new sdk.Account(client);

const result = await account.listSSOProviders({
    email: 'email@example.com',
});
```
