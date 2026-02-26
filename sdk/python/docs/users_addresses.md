# UsersAddress Documentation
## Overview


### UsersAddress Creation Fields
| Field | Type | Description |
|---|---|---|
| `UserId` | `UUID, required` |  |
| `AddressType` | `Enum, required` |  |
| `AddressLine1` | `LongString, required` |  |
| `City` | `String, required` |  |
| `PostalCode` | `String, required` |  |
| `IsDefault` | `Boolean, required` |  |
| `AddressLine2` | `LongString, required` |  |
| `State` | `String, required` |  |


### UsersAddress Update Fields
_No fields available_


### UsersAddress Search Parameters Fields
| Field | Type | Description |
|---|---|---|
| `UserId` | `UUID, optional` |  |
| `AddressType` | `Enum, optional` |  |
| `AddressLine1` | `LongString, optional` |  |
| `City` | `String, optional` |  |
| `PostalCode` | `String, optional` |  |
| `IsDefault` | `Boolean, optional` |  |
| `AddressLine2` | `LongString, optional` |  |
| `State` | `String, optional` |  |


## How to Use users addresses Methods
### Creating a users addresses
Use `create` to add a new users addresses.
**Example:**
```python
new_data = { "UserId": "{{USER_ID}}",
"AddressType": "work",
"AddressLine1": faker.Address.FullAddress(),
"City": faker.Address.City(),
"PostalCode": faker.Lorem.Sentence(3),
"IsDefault": faker.Random.Bool(),
"AddressLine2": faker.Address.FullAddress(),
"State": faker.Address.State(),
 }
response = await sdk.users_addresses.create(new_data)
print(f"Created: {response.data}")


```
### Getting a users addresses by ID
Use `getById` to retrieve a users addresses by its ID.
**Example:**
```python
response = await sdk.users_addresses.get_by_id(users_addresses_id)
print(f"users_addresses Details: {response.data}")


```
### Searching for users addresses
Use `search` to find users addresses using filters.
**Example:**
```python
query_params = { "UserId": "{{USER_ID}}",
"AddressType": "other",
"AddressLine1": faker.Address.FullAddress(),
"City": faker.Address.City(),
"PostalCode": faker.Lorem.Sentence(3),
"IsDefault": faker.Random.Bool(),
"AddressLine2": faker.Address.FullAddress(),
"State": faker.Address.State(),
 }
response = await sdk.users_addresses.search(query_params)
print(f"Search Results: {response.data}")


```
### Updating a users addresses
Use `update` to modify an existing users_addresses.
**Example:**
```python
updated_data = { "UserId": "{{USER_ID}}",
"AddressType": "work",
"AddressLine1": faker.Address.FullAddress(),
"City": faker.Address.City(),
"PostalCode": faker.Lorem.Sentence(3),
"IsDefault": faker.Random.Bool(),
"AddressLine2": faker.Address.FullAddress(),
"State": faker.Address.State(),
 }
response = await sdk.users_addresses.update(users_addresses_id, updated_data)
print(f"Updated: {response.data}")


```
### Deleting a users addresses
Use `delete` to remove a users addresses by its ID.
**Example:**
```python
response = await sdk.users_addresses.delete(users_addresses_id)
print(f"users_addresses Deleted: {response}")


```
