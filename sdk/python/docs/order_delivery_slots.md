# OrderDeliverySlots Documentation
## Overview


### OrderDeliverySlots Creation Fields
| Field | Type | Description |
|---|---|---|
| `BookedAt` | `DateTime, required` |  |


### OrderDeliverySlots Update Fields
_No fields available_


### OrderDeliverySlots Search Parameters Fields
| Field | Type | Description |
|---|---|---|
| `BookedAt` | `DateTime, optional` |  |


## How to Use order delivery slots Methods
### Creating a order delivery slots
Use `create` to add a new order delivery slots.
**Example:**
```python
new_data = { "BookedAt": faker.Date.Past().ToString("yyyy-MM-ddTHH:mm:ss"),
 }
response = await sdk.order_delivery_slots.create(new_data)
print(f"Created: {response.data}")


```
### Getting a order delivery slots by ID
Use `getById` to retrieve a order delivery slots by its ID.
**Example:**
```python
response = await sdk.order_delivery_slots.get_by_id(order_delivery_slots_id)
print(f"order_delivery_slots Details: {response.data}")


```
### Searching for order delivery slots
Use `search` to find order delivery slots using filters.
**Example:**
```python
query_params = { "BookedAt": faker.Date.Past().ToString("yyyy-MM-ddTHH:mm:ss"),
 }
response = await sdk.order_delivery_slots.search(query_params)
print(f"Search Results: {response.data}")


```
### Updating a order delivery slots
Use `update` to modify an existing order_delivery_slots.
**Example:**
```python
updated_data = { "BookedAt": faker.Date.Past().ToString("yyyy-MM-ddTHH:mm:ss"),
 }
response = await sdk.order_delivery_slots.update(order_delivery_slots_id, updated_data)
print(f"Updated: {response.data}")


```
### Deleting a order delivery slots
Use `delete` to remove a order delivery slots by its ID.
**Example:**
```python
response = await sdk.order_delivery_slots.delete(order_delivery_slots_id)
print(f"order_delivery_slots Deleted: {response}")


```
