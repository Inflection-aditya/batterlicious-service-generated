# Inventory Documentation
## Overview


### Inventory Creation Fields
| Field | Type | Description |
|---|---|---|
| `ChangeType` | `Enum, required` |  |
| `QuantityChange` | `Integer, required` |  |
| `QuantityBefore` | `Integer, required` |  |
| `QuantityAfter` | `Integer, required` |  |
| `ReferenceType` | `Enum, required` |  |
| `Notes` | `String, required` |  |


### Inventory Update Fields
_No fields available_


### Inventory Search Parameters Fields
| Field | Type | Description |
|---|---|---|
| `ChangeType` | `Enum, optional` |  |
| `QuantityChange` | `Integer, optional` |  |
| `QuantityBefore` | `Integer, optional` |  |
| `QuantityAfter` | `Integer, optional` |  |
| `ReferenceType` | `Enum, optional` |  |
| `Notes` | `String, optional` |  |


## How to Use inventories Methods
### Creating a inventories
Use `create` to add a new inventories.
**Example:**
```python
new_data = { "ChangeType": "Damage",
"QuantityChange": faker.Random.Int(1, 10000),
"QuantityBefore": faker.Random.Int(1, 10000),
"QuantityAfter": faker.Random.Int(1, 10000),
"ReferenceType": "Manual",
"Notes": faker.Lorem.Sentence(3),
 }
response = await sdk.inventories.create(new_data)
print(f"Created: {response.data}")


```
### Getting a inventories by ID
Use `getById` to retrieve a inventories by its ID.
**Example:**
```python
response = await sdk.inventories.get_by_id(inventories_id)
print(f"inventories Details: {response.data}")


```
### Searching for inventories
Use `search` to find inventories using filters.
**Example:**
```python
query_params = { "ChangeType": "StockIn",
"QuantityChange": faker.Random.Int(1, 10000),
"QuantityBefore": faker.Random.Int(1, 10000),
"QuantityAfter": faker.Random.Int(1, 10000),
"ReferenceType": "Purchase",
"Notes": faker.Lorem.Sentence(3),
 }
response = await sdk.inventories.search(query_params)
print(f"Search Results: {response.data}")


```
### Updating a inventories
Use `update` to modify an existing inventories.
**Example:**
```python
updated_data = { "ChangeType": "Damage",
"QuantityChange": faker.Random.Int(1, 10000),
"QuantityBefore": faker.Random.Int(1, 10000),
"QuantityAfter": faker.Random.Int(1, 10000),
"ReferenceType": "Manual",
"Notes": faker.Lorem.Sentence(3),
 }
response = await sdk.inventories.update(inventories_id, updated_data)
print(f"Updated: {response.data}")


```
### Deleting a inventories
Use `delete` to remove a inventories by its ID.
**Example:**
```python
response = await sdk.inventories.delete(inventories_id)
print(f"inventories Deleted: {response}")


```
