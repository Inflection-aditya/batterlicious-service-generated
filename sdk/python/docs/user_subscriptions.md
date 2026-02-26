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
```python
new_data = { "UserId": "{{USER_ID}}",
"DeliveryTime": faker.Date.Past().ToString("yyyy-MM-ddTHH:mm:ss"),
"Status": "active",
"StartDate": faker.Date.Soon(10).ToString("yyyy-MM-dd"),
"EndDate": faker.Date.Soon(30).ToString("yyyy-MM-dd"),
"SubscriptionName": faker.Person.FullName(),
"TotalAmount": faker.Random.Float(1, 100),
 }
response = await sdk.user_subscriptions.create(new_data)
print(f"Created: {response.data}")


```
### Getting a user subscriptions by ID
Use `getById` to retrieve a user subscriptions by its ID.
**Example:**
```python
response = await sdk.user_subscriptions.get_by_id(user_subscriptions_id)
print(f"user_subscriptions Details: {response.data}")


```
### Searching for user subscriptions
Use `search` to find user subscriptions using filters.
**Example:**
```python
query_params = { "UserId": "{{USER_ID}}",
"DeliveryTime": faker.Date.Past().ToString("yyyy-MM-ddTHH:mm:ss"),
"Status": "active",
"StartDate": faker.Date.Soon(10).ToString("yyyy-MM-dd"),
"EndDate": faker.Date.Soon(30).ToString("yyyy-MM-dd"),
"SubscriptionName": faker.Person.FullName(),
"TotalAmount": faker.Random.Float(1, 100),
 }
response = await sdk.user_subscriptions.search(query_params)
print(f"Search Results: {response.data}")


```
### Updating a user subscriptions
Use `update` to modify an existing user_subscriptions.
**Example:**
```python
updated_data = { "UserId": "{{USER_ID}}",
"DeliveryTime": faker.Date.Past().ToString("yyyy-MM-ddTHH:mm:ss"),
"Status": "active",
"StartDate": faker.Date.Soon(10).ToString("yyyy-MM-dd"),
"EndDate": faker.Date.Soon(30).ToString("yyyy-MM-dd"),
"SubscriptionName": faker.Person.FullName(),
"TotalAmount": faker.Random.Float(1, 100),
 }
response = await sdk.user_subscriptions.update(user_subscriptions_id, updated_data)
print(f"Updated: {response.data}")


```
### Deleting a user subscriptions
Use `delete` to remove a user subscriptions by its ID.
**Example:**
```python
response = await sdk.user_subscriptions.delete(user_subscriptions_id)
print(f"user_subscriptions Deleted: {response}")


```
