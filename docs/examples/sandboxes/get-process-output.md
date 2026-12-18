```javascript
const sdk = require('node-appwrite');

const client = new sdk.Client()
    .setEndpoint('https://<REGION>.cloud.appwrite.io/v1') // Your API Endpoint
    .setProject('<YOUR_PROJECT_ID>') // Your project ID
    .setKey('<YOUR_API_KEY>'); // Your secret API key

const sandboxes = new sdk.Sandboxes(client);

const result = await sandboxes.getProcessOutput({
    sandboxId: '<SANDBOX_ID>',
    processId: '<PROCESS_ID>',
    offset: 0, // optional
    wait: 0, // optional
});
```
