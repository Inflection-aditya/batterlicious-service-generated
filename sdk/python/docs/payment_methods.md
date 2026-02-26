# PaymentMethods Documentation
## Overview


### PaymentMethods Creation Fields
| Field | Type | Description |
|---|---|---|
| `UserId` | `UUID, required` |  |
| `MethodType` | `Enum, required` |  |
| `MethodName` | `String, required` |  |
| `IsDefualt` | `Boolean, required` |  |
| `IsActive` | `Boolean, required` |  |


### PaymentMethods Update Fields
_No fields available_


### PaymentMethods Search Parameters Fields
| Field | Type | Description |
|---|---|---|
| `UserId` | `UUID, optional` |  |
| `MethodType` | `Enum, optional` |  |
| `MethodName` | `String, optional` |  |
| `IsDefualt` | `Boolean, optional` |  |
| `IsActive` | `Boolean, optional` |  |


## How to Use payment methods Methods
### Creating a payment methods
Use `create` to add a new payment methods.
**Example:**
```python
new_data = { "UserId": "{{USER_ID}}",
"MethodType": "wallet",
"MethodName": faker.Person.FullName(),
"IsDefualt": faker.Random.Bool(),
"IsActive": faker.Random.Bool(),
 }
response = await sdk.payment_methods.create(new_data)
print(f"Created: {response.data}")


```
### Getting a payment methods by ID
Use `getById` to retrieve a payment methods by its ID.
**Example:**
```python
response = await sdk.payment_methods.get_by_id(payment_methods_id)
print(f"payment_methods Details: {response.data}")


```
### Searching for payment methods
Use `search` to find payment methods using filters.
**Example:**
```python
query_params = { "UserId": "{{USER_ID}}",
"MethodType": "cash",
"MethodName": faker.Person.FullName(),
"IsDefualt": faker.Random.Bool(),
"IsActive": faker.Random.Bool(),
 }
response = await sdk.payment_methods.search(query_params)
print(f"Search Results: {response.data}")


```
### Updating a payment methods
Use `update` to modify an existing payment_methods.
**Example:**
```python
updated_data = { "UserId": "{{USER_ID}}",
"MethodType": "wallet",
"MethodName": faker.Person.FullName(),
"IsDefualt": faker.Random.Bool(),
"IsActive": faker.Random.Bool(),
 }
response = await sdk.payment_methods.update(payment_methods_id, updated_data)
print(f"Updated: {response.data}")


```
### Deleting a payment methods
Use `delete` to remove a payment methods by its ID.
**Example:**
```python
response = await sdk.payment_methods.delete(payment_methods_id)
print(f"payment_methods Deleted: {response}")


```
