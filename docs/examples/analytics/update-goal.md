```javascript
const sdk = require('node-appwrite');

const client = new sdk.Client()
    .setEndpoint('https://<REGION>.cloud.appwrite.io/v1') // Your API Endpoint
    .setProject('<YOUR_PROJECT_ID>') // Your project ID
    .setKey('<YOUR_API_KEY>'); // Your secret API key

const analytics = new sdk.Analytics(client);

const result = await analytics.updateGoal({
    propertyId: '<PROPERTY_ID>',
    goalId: '<GOAL_ID>',
    name: '<NAME>', // optional
    type: sdk.AnalyticsGoalType.Event, // optional
    eventName: '<EVENT_NAME>', // optional
    pagePath: '<PAGE_PATH>', // optional
    queries: [], // optional
});
```
