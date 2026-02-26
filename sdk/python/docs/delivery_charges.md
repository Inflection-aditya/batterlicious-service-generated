# DeliveryCharges Documentation
## Overview


### DeliveryCharges Creation Fields
| Field | Type | Description |
|---|---|---|
| `ServiceType` | `String, required` |  |
| `MinDistance` | `Integer, required` |  |
| `MaxDistance` | `Integer, required` |  |
| `BaseCharge` | `Float, required` |  |
| `PerKmCharge` | `Float, required` |  |


### DeliveryCharges Update Fields
_No fields available_


### DeliveryCharges Search Parameters Fields
| Field | Type | Description |
|---|---|---|
| `ServiceType` | `String, optional` |  |
| `MinDistance` | `Integer, optional` |  |
| `MaxDistance` | `Integer, optional` |  |
| `BaseCharge` | `Float, optional` |  |
| `PerKmCharge` | `Float, optional` |  |


## How to Use delivery charges Methods
### Creating a delivery charges
Use `create` to add a new delivery charges.
**Example:**
```python
new_data = { "ServiceType": faker.Lorem.Sentence(3),
"MinDistance": faker.Random.Int(1, 10000),
"MaxDistance": faker.Random.Int(1, 10000),
"BaseCharge": faker.Random.Float(1, 100),
"PerKmCharge": faker.Random.Float(1, 100),
 }
response = await sdk.delivery_charges.create(new_data)
print(f"Created: {response.data}")


```
### Getting a delivery charges by ID
Use `getById` to retrieve a delivery charges by its ID.
**Example:**
```python
response = await sdk.delivery_charges.get_by_id(delivery_charges_id)
print(f"delivery_charges Details: {response.data}")


```
### Searching for delivery charges
Use `search` to find delivery charges using filters.
**Example:**
```python
query_params = { "ServiceType": faker.Lorem.Sentence(3),
"MinDistance": faker.Random.Int(1, 10000),
"MaxDistance": faker.Random.Int(1, 10000),
"BaseCharge": faker.Random.Float(1, 100),
"PerKmCharge": faker.Random.Float(1, 100),
 }
response = await sdk.delivery_charges.search(query_params)
print(f"Search Results: {response.data}")


```
### Updating a delivery charges
Use `update` to modify an existing delivery_charges.
**Example:**
```python
updated_data = { "ServiceType": faker.Lorem.Sentence(3),
"MinDistance": faker.Random.Int(1, 10000),
"MaxDistance": faker.Random.Int(1, 10000),
"BaseCharge": faker.Random.Float(1, 100),
"PerKmCharge": faker.Random.Float(1, 100),
 }
response = await sdk.delivery_charges.update(delivery_charges_id, updated_data)
print(f"Updated: {response.data}")


```
### Deleting a delivery charges
Use `delete` to remove a delivery charges by its ID.
**Example:**
```python
response = await sdk.delivery_charges.delete(delivery_charges_id)
print(f"delivery_charges Deleted: {response}")


```
