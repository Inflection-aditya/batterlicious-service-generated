# DeliverySlots Documentation
## Overview


### DeliverySlots Creation Fields
| Field | Type | Description |
|---|---|---|
| `SlotDate` | `DateTime, required` |  |
| `StartTime` | `DateTime, required` |  |
| `EndTime` | `DateTime, required` |  |
| `MaxOrders` | `Integer, required` |  |
| `CurrentOrders` | `Integer, required` |  |
| `IsAvailable` | `Boolean, required` |  |
| `SlotName` | `String, required` |  |


### DeliverySlots Update Fields
_No fields available_


### DeliverySlots Search Parameters Fields
| Field | Type | Description |
|---|---|---|
| `SlotDate` | `DateTime, optional` |  |
| `StartTime` | `DateTime, optional` |  |
| `EndTime` | `DateTime, optional` |  |
| `MaxOrders` | `Integer, optional` |  |
| `CurrentOrders` | `Integer, optional` |  |
| `IsAvailable` | `Boolean, optional` |  |
| `SlotName` | `String, optional` |  |


## How to Use delivery slots Methods
### Creating a delivery slots
Use `create` to add a new delivery slots.
**Example:**
```python
new_data = { "SlotDate": faker.Date.Past().ToString("yyyy-MM-ddTHH:mm:ss"),
"StartTime": faker.Date.Past().ToString("yyyy-MM-ddTHH:mm:ss"),
"EndTime": faker.Date.Past().ToString("yyyy-MM-ddTHH:mm:ss"),
"MaxOrders": faker.Random.Int(1, 10000),
"CurrentOrders": faker.Random.Int(1, 10000),
"IsAvailable": faker.Random.Bool(),
"SlotName": faker.Person.FullName(),
 }
response = await sdk.delivery_slots.create(new_data)
print(f"Created: {response.data}")


```
### Getting a delivery slots by ID
Use `getById` to retrieve a delivery slots by its ID.
**Example:**
```python
response = await sdk.delivery_slots.get_by_id(delivery_slots_id)
print(f"delivery_slots Details: {response.data}")


```
### Searching for delivery slots
Use `search` to find delivery slots using filters.
**Example:**
```python
query_params = { "SlotDate": faker.Date.Past().ToString("yyyy-MM-ddTHH:mm:ss"),
"StartTime": faker.Date.Past().ToString("yyyy-MM-ddTHH:mm:ss"),
"EndTime": faker.Date.Past().ToString("yyyy-MM-ddTHH:mm:ss"),
"MaxOrders": faker.Random.Int(1, 10000),
"CurrentOrders": faker.Random.Int(1, 10000),
"IsAvailable": faker.Random.Bool(),
"SlotName": faker.Person.FullName(),
 }
response = await sdk.delivery_slots.search(query_params)
print(f"Search Results: {response.data}")


```
### Updating a delivery slots
Use `update` to modify an existing delivery_slots.
**Example:**
```python
updated_data = { "SlotDate": faker.Date.Past().ToString("yyyy-MM-ddTHH:mm:ss"),
"StartTime": faker.Date.Past().ToString("yyyy-MM-ddTHH:mm:ss"),
"EndTime": faker.Date.Past().ToString("yyyy-MM-ddTHH:mm:ss"),
"MaxOrders": faker.Random.Int(1, 10000),
"CurrentOrders": faker.Random.Int(1, 10000),
"IsAvailable": faker.Random.Bool(),
"SlotName": faker.Person.FullName(),
 }
response = await sdk.delivery_slots.update(delivery_slots_id, updated_data)
print(f"Updated: {response.data}")


```
### Deleting a delivery slots
Use `delete` to remove a delivery slots by its ID.
**Example:**
```python
response = await sdk.delivery_slots.delete(delivery_slots_id)
print(f"delivery_slots Deleted: {response}")


```
