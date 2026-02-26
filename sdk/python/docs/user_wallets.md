# UserWallets Documentation
## Overview


### UserWallets Creation Fields
| Field | Type | Description |
|---|---|---|
| `UserId` | `UUID, required` |  |
| `Balance` | `Float, required` |  |


### UserWallets Update Fields
_No fields available_


### UserWallets Search Parameters Fields
| Field | Type | Description |
|---|---|---|
| `UserId` | `UUID, optional` |  |
| `Balance` | `Float, optional` |  |


## How to Use user wallets Methods
### Creating a user wallets
Use `create` to add a new user wallets.
**Example:**
```python
new_data = { "UserId": "{{USER_ID}}",
"Balance": faker.Random.Float(1, 100),
 }
response = await sdk.user_wallets.create(new_data)
print(f"Created: {response.data}")


```
### Getting a user wallets by ID
Use `getById` to retrieve a user wallets by its ID.
**Example:**
```python
response = await sdk.user_wallets.get_by_id(user_wallets_id)
print(f"user_wallets Details: {response.data}")


```
### Searching for user wallets
Use `search` to find user wallets using filters.
**Example:**
```python
query_params = { "UserId": "{{USER_ID}}",
"Balance": faker.Random.Float(1, 100),
 }
response = await sdk.user_wallets.search(query_params)
print(f"Search Results: {response.data}")


```
### Updating a user wallets
Use `update` to modify an existing user_wallets.
**Example:**
```python
updated_data = { "UserId": "{{USER_ID}}",
"Balance": faker.Random.Float(1, 100),
 }
response = await sdk.user_wallets.update(user_wallets_id, updated_data)
print(f"Updated: {response.data}")


```
### Deleting a user wallets
Use `delete` to remove a user wallets by its ID.
**Example:**
```python
response = await sdk.user_wallets.delete(user_wallets_id)
print(f"user_wallets Deleted: {response}")


```
