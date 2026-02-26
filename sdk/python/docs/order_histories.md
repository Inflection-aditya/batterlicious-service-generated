# OrderHistory Documentation
## Overview


### OrderHistory Creation Fields
| Field | Type | Description |
|---|---|---|
| `Status` | `String, required` |  |
| `PreviousStatus` | `String, required` |  |
| `StatusNote` | `String, required` |  |
| `UpdatedBy` | `String, required` |  |


### OrderHistory Update Fields
_No fields available_


### OrderHistory Search Parameters Fields
| Field | Type | Description |
|---|---|---|
| `Status` | `String, optional` |  |
| `PreviousStatus` | `String, optional` |  |
| `StatusNote` | `String, optional` |  |
| `UpdatedBy` | `String, optional` |  |


## How to Use order histories Methods
### Creating a order histories
Use `create` to add a new order histories.
**Example:**
```python
new_data = { "Status": faker.Lorem.Sentence(3),
"PreviousStatus": faker.Lorem.Sentence(3),
"StatusNote": faker.Lorem.Sentence(3),
"UpdatedBy": faker.Lorem.Sentence(3),
 }
response = await sdk.order_histories.create(new_data)
print(f"Created: {response.data}")


```
### Getting a order histories by ID
Use `getById` to retrieve a order histories by its ID.
**Example:**
```python
response = await sdk.order_histories.get_by_id(order_histories_id)
print(f"order_histories Details: {response.data}")


```
### Searching for order histories
Use `search` to find order histories using filters.
**Example:**
```python
query_params = { "Status": faker.Lorem.Sentence(3),
"PreviousStatus": faker.Lorem.Sentence(3),
"StatusNote": faker.Lorem.Sentence(3),
"UpdatedBy": faker.Lorem.Sentence(3),
 }
response = await sdk.order_histories.search(query_params)
print(f"Search Results: {response.data}")


```
### Updating a order histories
Use `update` to modify an existing order_histories.
**Example:**
```python
updated_data = { "Status": faker.Lorem.Sentence(3),
"PreviousStatus": faker.Lorem.Sentence(3),
"StatusNote": faker.Lorem.Sentence(3),
"UpdatedBy": faker.Lorem.Sentence(3),
 }
response = await sdk.order_histories.update(order_histories_id, updated_data)
print(f"Updated: {response.data}")


```
### Deleting a order histories
Use `delete` to remove a order histories by its ID.
**Example:**
```python
response = await sdk.order_histories.delete(order_histories_id)
print(f"order_histories Deleted: {response}")


```
