# UserNotification SDK Documentation

## Overview



### UserNotification Creation Fields
| Field | Type | Description |
|---|---|---|
| `UserId` | `UUID, required` |  |
| `NotificationType` | `Enum, required` |  |
| `Title` | `String, required` |  |
| `Message` | `String, required` |  |
| `IsRead` | `Boolean, required` |  |
| `IsPushSent` | `Boolean, required` |  |


### UserNotification Update Fields
_No fields available_


### UserNotification Search Parameters Fields
| Field | Type | Description |
|---|---|---|
| `UserId` | `UUID, optional` |  |
| `NotificationType` | `Enum, optional` |  |
| `Title` | `String, optional` |  |
| `Message` | `String, optional` |  |
| `IsRead` | `Boolean, optional` |  |
| `IsPushSent` | `Boolean, optional` |  |



## How to Use user notifications Methods

### Creating a user notifications
Use `create` to add a new user notifications.

**Example:**
```typescript
const newData = { /* "UserId": "{{USER_ID}}",
"NotificationType": "subscription",
"Title": faker.lorem.sentence(3),
"Message": faker.lorem.sentence(3),
"IsRead": faker.datatype.boolean(),
"IsPushSent": faker.datatype.boolean(),
 */ };
const response = await sdk.user_notifications.create(newData);
console.log('Created:', response.data);
```

### Getting a user notifications by ID
Use `getById` to retrieve a user notifications by its ID.

**Example:**
```typescript
const response = await sdk.user_notifications.getById(user_notificationsId);
console.log('user_notifications Details:', response.data);
```

### Searching for user notifications
Use `search` to find user notifications using filters.

**Example:**
```typescript
const queryParams = { /* "UserId": "{{USER_ID}}",
"NotificationType": "promotion",
"Title": faker.lorem.sentence(3),
"Message": faker.lorem.sentence(3),
"IsRead": faker.datatype.boolean(),
"IsPushSent": faker.datatype.boolean(),
 */ };
const response = await sdk.user_notifications.search(queryParams);
console.log('Search Results:', response.data);
```

### Updating a user notifications
Use `update` to modify an existing user_notifications.

**Example:**
```typescript
const updatedData = { /* "UserId": "{{USER_ID}}",
"NotificationType": "subscription",
"Title": faker.lorem.sentence(3),
"Message": faker.lorem.sentence(3),
"IsRead": faker.datatype.boolean(),
"IsPushSent": faker.datatype.boolean(),
 */ };
const response = await sdk.user_notifications.update(user_notificationsId, updatedData);
console.log('Updated:', response.data);
```

### Deleting a user notifications
Use `delete` to remove a user notifications by its ID.

**Example:**
```typescript
const response = await sdk.user_notifications.delete(user_notificationsId);
console.log('user_notifications Deleted:', response);
```
