# OrderItems Documentation
## Overview


### OrderItems Creation Fields
| Field | Type | Description |
|---|---|---|
| `Quantity` | `Integer, required` |  |
| `UnitPrice` | `Float, required` |  |
| `TotalPrice` | `Float, required` |  |
| `ItemName` | `String, required` |  |


### OrderItems Update Fields
_No fields available_


### OrderItems Search Parameters Fields
| Field | Type | Description |
|---|---|---|
| `Quantity` | `Integer, optional` |  |
| `UnitPrice` | `Float, optional` |  |
| `TotalPrice` | `Float, optional` |  |
| `ItemName` | `String, optional` |  |


## How to Use order items Methods
### Creating a order items
Use `create` to add a new order items.
**Example:**
```python
new_data = { "Quantity": faker.Random.Int(1, 10000),
"UnitPrice": faker.Random.Float(1, 100),
"TotalPrice": faker.Random.Float(1, 100),
"ItemName": faker.Person.FullName(),
 }
response = await sdk.order_items.create(new_data)
print(f"Created: {response.data}")


```
### Getting a order items by ID
Use `getById` to retrieve a order items by its ID.
**Example:**
```python
response = await sdk.order_items.get_by_id(order_items_id)
print(f"order_items Details: {response.data}")


```
### Searching for order items
Use `search` to find order items using filters.
**Example:**
```python
query_params = { "Quantity": faker.Random.Int(1, 10000),
"UnitPrice": faker.Random.Float(1, 100),
"TotalPrice": faker.Random.Float(1, 100),
"ItemName": faker.Person.FullName(),
 }
response = await sdk.order_items.search(query_params)
print(f"Search Results: {response.data}")


```
### Updating a order items
Use `update` to modify an existing order_items.
**Example:**
```python
updated_data = { "Quantity": faker.Random.Int(1, 10000),
"UnitPrice": faker.Random.Float(1, 100),
"TotalPrice": faker.Random.Float(1, 100),
"ItemName": faker.Person.FullName(),
 }
response = await sdk.order_items.update(order_items_id, updated_data)
print(f"Updated: {response.data}")


```
### Deleting a order items
Use `delete` to remove a order items by its ID.
**Example:**
```python
response = await sdk.order_items.delete(order_items_id)
print(f"order_items Deleted: {response}")


```
