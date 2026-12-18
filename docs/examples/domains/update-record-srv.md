```javascript
const sdk = require('node-appwrite');

const client = new sdk.Client()
    .setEndpoint('https://<REGION>.cloud.appwrite.io/v1') // Your API Endpoint
    .setProject('<YOUR_PROJECT_ID>') // Your project ID
    .setKey('<YOUR_API_KEY>'); // Your secret API key

const domains = new sdk.Domains(client);

const result = await domains.updateRecordSRV({
    domainId: '<DOMAIN_ID>',
    recordId: '<RECORD_ID>',
    name: '',
    value: '<VALUE>',
    ttl: 1, // optional
    priority: 0, // optional
    weight: 0, // optional
    port: 0, // optional
    comment: '<COMMENT>', // optional
});
```
