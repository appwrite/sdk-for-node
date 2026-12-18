```javascript
const sdk = require('node-appwrite');

const client = new sdk.Client()
    .setEndpoint('https://<REGION>.cloud.appwrite.io/v1') // Your API Endpoint
    .setProject('<YOUR_PROJECT_ID>') // Your project ID
    .setKey('<YOUR_API_KEY>'); // Your secret API key

const teams = new sdk.Teams(client);

const result = await teams.updateOidcSsoProvider({
    teamId: '<TEAM_ID>',
    providerId: '<PROVIDER_ID>',
    name: '<NAME>',
    roles: [],
    clientId: '<CLIENT_ID>',
    clientSecret: '<CLIENT_SECRET>', // optional
    wellKnownURL: undefined, // optional
    authorizationURL: undefined, // optional
    tokenURL: undefined, // optional
    userInfoURL: undefined, // optional
    enabled: false, // optional
});
```
