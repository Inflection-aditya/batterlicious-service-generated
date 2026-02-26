# UserSubscription SDK Documentation

## Overview



### UserSubscription Creation Fields
| Field | Type | Description |
|---|---|---|
| `UserId` | `UUID, required` |  |
| `DeliveryTime` | `DateTime, required` |  |
| `Status` | `Enum, required` |  |
| `StartDate` | `DateTime, required` |  |
| `EndDate` | `String, required` |  |
| `SubscriptionName` | `String, required` |  |
| `TotalAmount` | `Float, required` |  |


### UserSubscription Update Fields
_No fields available_


### UserSubscription Search Parameters Fields
| Field | Type | Description |
|---|---|---|
| `UserId` | `UUID, optional` |  |
| `DeliveryTime` | `DateTime, optional` |  |
| `Status` | `Enum, optional` |  |
| `StartDate` | `DateTime, optional` |  |
| `EndDate` | `String, optional` |  |
| `SubscriptionName` | `String, optional` |  |
| `TotalAmount` | `Float, optional` |  |



## How to Use user subscriptions Methods

### Creating a user subscriptions
Use `create` to add a new user subscriptions.

**Example:**
```typescript
const newData = { /* "UserId": "{{USER_ID}}",
"DeliveryTime": faker.date.recent().toISOString(),
"Status": "paused",
"StartDate": faker.date.soon({ days: 10 }).toISOString().split('T')[0],
"EndDate": faker.date.soon({ days: 30 }).toISOString().split('T')[0],
"SubscriptionName": faker.person.fullName(),
"TotalAmount": faker.number.float({ min: 1, max: 100 }),
 */ };
const response = await sdk.user_subscriptions.create(newData);
console.log('Created:', response.data);
```

### Getting a user subscriptions by ID
Use `getById` to retrieve a user subscriptions by its ID.

**Example:**
```typescript
const response = await sdk.user_subscriptions.getById(user_subscriptionsId);
console.log('user_subscriptions Details:', response.data);
```

### Searching for user subscriptions
Use `search` to find user subscriptions using filters.

**Example:**
```typescript
const queryParams = { /* "UserId": "{{USER_ID}}",
"DeliveryTime": faker.date.recent().toISOString(),
"Status": "cancelled",
"StartDate": faker.date.soon({ days: 10 }).toISOString().split('T')[0],
"EndDate": faker.date.soon({ days: 30 }).toISOString().split('T')[0],
"SubscriptionName": faker.person.fullName(),
"TotalAmount": faker.number.float({ min: 1, max: 100 }),
 */ };
const response = await sdk.user_subscriptions.search(queryParams);
console.log('Search Results:', response.data);
```

### Updating a user subscriptions
Use `update` to modify an existing user_subscriptions.

**Example:**
```typescript
const updatedData = { /* "UserId": "{{USER_ID}}",
"DeliveryTime": faker.date.recent().toISOString(),
"Status": "paused",
"StartDate": faker.date.soon({ days: 10 }).toISOString().split('T')[0],
"EndDate": faker.date.soon({ days: 30 }).toISOString().split('T')[0],
"SubscriptionName": faker.person.fullName(),
"TotalAmount": faker.number.float({ min: 1, max: 100 }),
 */ };
const response = await sdk.user_subscriptions.update(user_subscriptionsId, updatedData);
console.log('Updated:', response.data);
```

### Deleting a user subscriptions
Use `delete` to remove a user subscriptions by its ID.

**Example:**
```typescript
const response = await sdk.user_subscriptions.delete(user_subscriptionsId);
console.log('user_subscriptions Deleted:', response);
```
