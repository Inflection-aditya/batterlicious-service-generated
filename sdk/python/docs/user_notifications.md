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
```python
new_data = { "UserId": "{{USER_ID}}",
"NotificationType": "promotion",
"Title": faker.Lorem.Sentence(3),
"Message": faker.Lorem.Sentence(3),
"IsRead": faker.Random.Bool(),
"IsPushSent": faker.Random.Bool(),
 }
response = await sdk.user_notifications.create(new_data)
print(f"Created: {response.data}")


```
### Getting a user notifications by ID
Use `getById` to retrieve a user notifications by its ID.
**Example:**
```python
response = await sdk.user_notifications.get_by_id(user_notifications_id)
print(f"user_notifications Details: {response.data}")


```
### Searching for user notifications
Use `search` to find user notifications using filters.
**Example:**
```python
query_params = { "UserId": "{{USER_ID}}",
"NotificationType": "subscription",
"Title": faker.Lorem.Sentence(3),
"Message": faker.Lorem.Sentence(3),
"IsRead": faker.Random.Bool(),
"IsPushSent": faker.Random.Bool(),
 }
response = await sdk.user_notifications.search(query_params)
print(f"Search Results: {response.data}")


```
### Updating a user notifications
Use `update` to modify an existing user_notifications.
**Example:**
```python
updated_data = { "UserId": "{{USER_ID}}",
"NotificationType": "promotion",
"Title": faker.Lorem.Sentence(3),
"Message": faker.Lorem.Sentence(3),
"IsRead": faker.Random.Bool(),
"IsPushSent": faker.Random.Bool(),
 }
response = await sdk.user_notifications.update(user_notifications_id, updated_data)
print(f"Updated: {response.data}")


```
### Deleting a user notifications
Use `delete` to remove a user notifications by its ID.
**Example:**
```python
response = await sdk.user_notifications.delete(user_notifications_id)
print(f"user_notifications Deleted: {response}")


```
