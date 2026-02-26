# UserNotification Documentation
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
```dotnet
var newData = { /* "UserId": "{{USER_ID}}",
"NotificationType": "subscription",
"Title": faker.Lorem.Sentence(3),
"Message": faker.Lorem.Sentence(3),
"IsRead": faker.Random.Bool(),
"IsPushSent": faker.Random.Bool(),
 */ };
var response = await sdk.user_notifications.Create(newData);
Console.WriteLine($"Created: response.Data");

```
### Getting a user notifications by ID
Use `getById` to retrieve a user notifications by its ID.
**Example:**
```dotnet
var response = await sdk.user_notifications.GetById(user_notificationsId);
Console.WriteLine($"user_notifications Details: response.Data");

```
### Searching for user notifications
Use `search` to find user notifications using filters.
**Example:**
```dotnet
var queryParams = { /* "UserId": "{{USER_ID}}",
"NotificationType": "promotion",
"Title": faker.Lorem.Sentence(3),
"Message": faker.Lorem.Sentence(3),
"IsRead": faker.Random.Bool(),
"IsPushSent": faker.Random.Bool(),
 */ };
var response = await sdk.user_notifications.Search(queryParams);
Console.WriteLine($"Search Results: response.Data");

```
### Updating a user notifications
Use `update` to modify an existing user_notifications.
**Example:**
```dotnet
var updatedData = { /* "UserId": "{{USER_ID}}",
"NotificationType": "subscription",
"Title": faker.Lorem.Sentence(3),
"Message": faker.Lorem.Sentence(3),
"IsRead": faker.Random.Bool(),
"IsPushSent": faker.Random.Bool(),
 */ };
var response = await sdk.user_notifications.Update(user_notificationsId, updatedData);
Console.WriteLine($"Updated: response.Data");

```
### Deleting a user notifications
Use `delete` to remove a user notifications by its ID.
**Example:**
```dotnet
var response = await sdk.user_notifications.Delete(user_notificationsId);
Console.WriteLine($"user_notifications Deleted: response");

```
