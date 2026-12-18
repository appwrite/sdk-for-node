```javascript
const sdk = require('node-appwrite');

const client = new sdk.Client()
    .setEndpoint('https://<REGION>.cloud.appwrite.io/v1') // Your API Endpoint
    .setProject('<YOUR_PROJECT_ID>') // Your project ID
    .setKey('<YOUR_API_KEY>'); // Your secret API key

const sandboxes = new sdk.Sandboxes(client);

const result = await sandboxes.create({
    sandboxId: '<SANDBOX_ID>',
    specification: undefined, // optional
    timeout: 0, // optional
    idleTimeout: 60, // optional
    variables: {}, // optional
});
```
