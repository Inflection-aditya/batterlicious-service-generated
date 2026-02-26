# UserSubscription Documentation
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
```dotnet
var newData = { /* "UserId": "{{USER_ID}}",
"DeliveryTime": faker.Date.Past(),
"Status": "paused",
"StartDate": faker.Date.Soon(10),
"EndDate": faker.Date.Soon(30),
"SubscriptionName": faker.Name.FullName(),
"TotalAmount": faker.Random.Float(1, 100),
 */ };
var response = await sdk.user_subscriptions.Create(newData);
Console.WriteLine($"Created: response.Data");

```
### Getting a user subscriptions by ID
Use `getById` to retrieve a user subscriptions by its ID.
**Example:**
```dotnet
var response = await sdk.user_subscriptions.GetById(user_subscriptionsId);
Console.WriteLine($"user_subscriptions Details: response.Data");

```
### Searching for user subscriptions
Use `search` to find user subscriptions using filters.
**Example:**
```dotnet
var queryParams = { /* "UserId": "{{USER_ID}}",
"DeliveryTime": faker.Date.Past(),
"Status": "cancelled",
"StartDate": faker.Date.Soon(10),
"EndDate": faker.Date.Soon(30),
"SubscriptionName": faker.Name.FullName(),
"TotalAmount": faker.Random.Float(1, 100),
 */ };
var response = await sdk.user_subscriptions.Search(queryParams);
Console.WriteLine($"Search Results: response.Data");

```
### Updating a user subscriptions
Use `update` to modify an existing user_subscriptions.
**Example:**
```dotnet
var updatedData = { /* "UserId": "{{USER_ID}}",
"DeliveryTime": faker.Date.Past(),
"Status": "paused",
"StartDate": faker.Date.Soon(10),
"EndDate": faker.Date.Soon(30),
"SubscriptionName": faker.Name.FullName(),
"TotalAmount": faker.Random.Float(1, 100),
 */ };
var response = await sdk.user_subscriptions.Update(user_subscriptionsId, updatedData);
Console.WriteLine($"Updated: response.Data");

```
### Deleting a user subscriptions
Use `delete` to remove a user subscriptions by its ID.
**Example:**
```dotnet
var response = await sdk.user_subscriptions.Delete(user_subscriptionsId);
Console.WriteLine($"user_subscriptions Deleted: response");

```
