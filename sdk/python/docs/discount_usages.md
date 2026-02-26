# DiscountUsage Documentation
## Overview


### DiscountUsage Creation Fields
| Field | Type | Description |
|---|---|---|
| `DiscountAmount` | `Float, required` |  |
| `UsedAt` | `DateTime, required` |  |


### DiscountUsage Update Fields
_No fields available_


### DiscountUsage Search Parameters Fields
| Field | Type | Description |
|---|---|---|
| `DiscountAmount` | `Float, optional` |  |
| `UsedAt` | `DateTime, optional` |  |


## How to Use discount usages Methods
### Creating a discount usages
Use `create` to add a new discount usages.
**Example:**
```python
new_data = { "DiscountAmount": faker.Random.Float(1, 100),
"UsedAt": faker.Date.Past().ToString("yyyy-MM-ddTHH:mm:ss"),
 }
response = await sdk.discount_usages.create(new_data)
print(f"Created: {response.data}")


```
### Getting a discount usages by ID
Use `getById` to retrieve a discount usages by its ID.
**Example:**
```python
response = await sdk.discount_usages.get_by_id(discount_usages_id)
print(f"discount_usages Details: {response.data}")


```
### Searching for discount usages
Use `search` to find discount usages using filters.
**Example:**
```python
query_params = { "DiscountAmount": faker.Random.Float(1, 100),
"UsedAt": faker.Date.Past().ToString("yyyy-MM-ddTHH:mm:ss"),
 }
response = await sdk.discount_usages.search(query_params)
print(f"Search Results: {response.data}")


```
### Updating a discount usages
Use `update` to modify an existing discount_usages.
**Example:**
```python
updated_data = { "DiscountAmount": faker.Random.Float(1, 100),
"UsedAt": faker.Date.Past().ToString("yyyy-MM-ddTHH:mm:ss"),
 }
response = await sdk.discount_usages.update(discount_usages_id, updated_data)
print(f"Updated: {response.data}")


```
### Deleting a discount usages
Use `delete` to remove a discount usages by its ID.
**Example:**
```python
response = await sdk.discount_usages.delete(discount_usages_id)
print(f"discount_usages Deleted: {response}")


```
