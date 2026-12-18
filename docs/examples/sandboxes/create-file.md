```javascript
const sdk = require('node-appwrite');
const { InputFile } = require('node-appwrite/file');

const client = new sdk.Client()
    .setEndpoint('https://<REGION>.cloud.appwrite.io/v1') // Your API Endpoint
    .setProject('<YOUR_PROJECT_ID>') // Your project ID
    .setKey('<YOUR_API_KEY>'); // Your secret API key

const sandboxes = new sdk.Sandboxes(client);

const result = await sandboxes.createFile({
    sandboxId: '<SANDBOX_ID>',
    xpath: '<PATH>',
    file: InputFile.fromPath('/path/to/file', 'filename'),
});
```
