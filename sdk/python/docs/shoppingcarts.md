# Shoppingcart Documentation
## Overview


### Shoppingcart Creation Fields
| Field | Type | Description |
|---|---|---|
| `UserId` | `UUID, required` |  |
| `Quantity` | `Integer, required` |  |
| `UnitPrice` | `Float, required` |  |
| `SpecialInstructions` | `String, required` |  |
| `AddedAt` | `DateTime, required` |  |


### Shoppingcart Update Fields
_No fields available_


### Shoppingcart Search Parameters Fields
| Field | Type | Description |
|---|---|---|
| `UserId` | `UUID, optional` |  |
| `Quantity` | `Integer, optional` |  |
| `UnitPrice` | `Float, optional` |  |
| `SpecialInstructions` | `String, optional` |  |
| `AddedAt` | `DateTime, optional` |  |


## How to Use shoppingcarts Methods
### Creating a shoppingcarts
Use `create` to add a new shoppingcarts.
**Example:**
```python
new_data = { "UserId": "{{USER_ID}}",
"Quantity": faker.Random.Int(1, 10000),
"UnitPrice": faker.Random.Float(1, 100),
"SpecialInstructions": faker.Lorem.Sentence(3),
"AddedAt": faker.Date.Past().ToString("yyyy-MM-ddTHH:mm:ss"),
 }
response = await sdk.shoppingcarts.create(new_data)
print(f"Created: {response.data}")


```
### Getting a shoppingcarts by ID
Use `getById` to retrieve a shoppingcarts by its ID.
**Example:**
```python
response = await sdk.shoppingcarts.get_by_id(shoppingcarts_id)
print(f"shoppingcarts Details: {response.data}")


```
### Searching for shoppingcarts
Use `search` to find shoppingcarts using filters.
**Example:**
```python
query_params = { "UserId": "{{USER_ID}}",
"Quantity": faker.Random.Int(1, 10000),
"UnitPrice": faker.Random.Float(1, 100),
"SpecialInstructions": faker.Lorem.Sentence(3),
"AddedAt": faker.Date.Past().ToString("yyyy-MM-ddTHH:mm:ss"),
 }
response = await sdk.shoppingcarts.search(query_params)
print(f"Search Results: {response.data}")


```
### Updating a shoppingcarts
Use `update` to modify an existing shoppingcarts.
**Example:**
```python
updated_data = { "UserId": "{{USER_ID}}",
"Quantity": faker.Random.Int(1, 10000),
"UnitPrice": faker.Random.Float(1, 100),
"SpecialInstructions": faker.Lorem.Sentence(3),
"AddedAt": faker.Date.Past().ToString("yyyy-MM-ddTHH:mm:ss"),
 }
response = await sdk.shoppingcarts.update(shoppingcarts_id, updated_data)
print(f"Updated: {response.data}")


```
### Deleting a shoppingcarts
Use `delete` to remove a shoppingcarts by its ID.
**Example:**
```python
response = await sdk.shoppingcarts.delete(shoppingcarts_id)
print(f"shoppingcarts Deleted: {response}")


```
