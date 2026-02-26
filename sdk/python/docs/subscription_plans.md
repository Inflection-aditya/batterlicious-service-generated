# SubscriptionPlan Documentation
## Overview


### SubscriptionPlan Creation Fields
| Field | Type | Description |
|---|---|---|
| `PlanName` | `String, required` |  |
| `Description` | `String, required` |  |
| `Duration` | `Integer, required` |  |
| `PricePerDay` | `Float, required` |  |
| `TotalPrice` | `Float, required` |  |


### SubscriptionPlan Update Fields
_No fields available_


### SubscriptionPlan Search Parameters Fields
| Field | Type | Description |
|---|---|---|
| `PlanName` | `String, optional` |  |
| `Description` | `String, optional` |  |
| `Duration` | `Integer, optional` |  |
| `PricePerDay` | `Float, optional` |  |
| `TotalPrice` | `Float, optional` |  |


## How to Use subscription plans Methods
### Creating a subscription plans
Use `create` to add a new subscription plans.
**Example:**
```python
new_data = { "PlanName": faker.Person.FullName(),
"Description": faker.Lorem.Words(2, 10),
"Duration": faker.Random.Int(1, 10000),
"PricePerDay": faker.Random.Float(1, 100),
"TotalPrice": faker.Random.Float(1, 100),
 }
response = await sdk.subscription_plans.create(new_data)
print(f"Created: {response.data}")


```
### Getting a subscription plans by ID
Use `getById` to retrieve a subscription plans by its ID.
**Example:**
```python
response = await sdk.subscription_plans.get_by_id(subscription_plans_id)
print(f"subscription_plans Details: {response.data}")


```
### Searching for subscription plans
Use `search` to find subscription plans using filters.
**Example:**
```python
query_params = { "PlanName": faker.Person.FullName(),
"Description": faker.Lorem.Words(2, 10),
"Duration": faker.Random.Int(1, 10000),
"PricePerDay": faker.Random.Float(1, 100),
"TotalPrice": faker.Random.Float(1, 100),
 }
response = await sdk.subscription_plans.search(query_params)
print(f"Search Results: {response.data}")


```
### Updating a subscription plans
Use `update` to modify an existing subscription_plans.
**Example:**
```python
updated_data = { "PlanName": faker.Person.FullName(),
"Description": faker.Lorem.Words(2, 10),
"Duration": faker.Random.Int(1, 10000),
"PricePerDay": faker.Random.Float(1, 100),
"TotalPrice": faker.Random.Float(1, 100),
 }
response = await sdk.subscription_plans.update(subscription_plans_id, updated_data)
print(f"Updated: {response.data}")


```
### Deleting a subscription plans
Use `delete` to remove a subscription plans by its ID.
**Example:**
```python
response = await sdk.subscription_plans.delete(subscription_plans_id)
print(f"subscription_plans Deleted: {response}")


```
