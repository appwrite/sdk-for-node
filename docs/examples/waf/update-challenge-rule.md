```javascript
const sdk = require('node-appwrite');

const client = new sdk.Client()
    .setEndpoint('https://<REGION>.cloud.appwrite.io/v1') // Your API Endpoint
    .setProject('<YOUR_PROJECT_ID>') // Your project ID
    .setKey('<YOUR_API_KEY>'); // Your secret API key

const waf = new sdk.Waf(client);

const result = await waf.updateChallengeRule({
    ruleId: '<RULE_ID>',
    resourceType: 'api', // optional
    resourceId: '<RESOURCE_ID>', // optional
    name: '<NAME>', // optional
    description: '<DESCRIPTION>', // optional
    challengeType: 'compute', // optional
    priority: -100000, // optional
    enabled: false, // optional
    conditions: [], // optional
    difficulty: 1, // optional
    ttl: 900, // optional
    password: 'password', // optional
    attempts: 1, // optional
    attemptsInterval: 60, // optional
    schedule: {}, // optional
});
```
