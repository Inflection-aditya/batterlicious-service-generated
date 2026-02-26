# Discounts Documentation
## Overview


### Discounts Creation Fields
| Field | Type | Description |
|---|---|---|
| `DiscountName` | `String, required` |  |
| `DiscountType` | `Enum, required` |  |
| `DiscountValue` | `Integer, required` |  |
| `MaxDiscountAmount` | `Float, required` |  |
| `MinPurchaseAmount` | `Float, required` |  |
| `ApplicableTo` | `String, required` |  |
| `CounponCode` | `String, required` |  |
| `UsageLimit` | `Integer, required` |  |
| `ValidFrom` | `DateTime, required` |  |
| `ValidTo` | `String, required` |  |


### Discounts Update Fields
_No fields available_


### Discounts Search Parameters Fields
| Field | Type | Description |
|---|---|---|
| `DiscountName` | `String, optional` |  |
| `DiscountType` | `Enum, optional` |  |
| `DiscountValue` | `Integer, optional` |  |
| `MaxDiscountAmount` | `Float, optional` |  |
| `MinPurchaseAmount` | `Float, optional` |  |
| `ApplicableTo` | `String, optional` |  |
| `CounponCode` | `String, optional` |  |
| `UsageLimit` | `Integer, optional` |  |
| `ValidFrom` | `DateTime, optional` |  |
| `ValidTo` | `String, optional` |  |


## How to Use discounts Methods
### Creating a discounts
Use `create` to add a new discounts.
**Example:**
```python
new_data = { "DiscountName": faker.Person.FullName(),
"DiscountType": "Percentage",
"DiscountValue": faker.Random.Int(1, 10000),
"MaxDiscountAmount": faker.Random.Float(1, 100),
"MinPurchaseAmount": faker.Random.Float(1, 100),
"ApplicableTo": faker.Lorem.Sentence(3),
"CounponCode": faker.Lorem.Sentence(3),
"UsageLimit": faker.Random.Int(1, 10000),
"ValidFrom": faker.Date.Past().ToString("yyyy-MM-ddTHH:mm:ss"),
"ValidTo": faker.Lorem.Sentence(3),
 }
response = await sdk.discounts.create(new_data)
print(f"Created: {response.data}")


```
### Getting a discounts by ID
Use `getById` to retrieve a discounts by its ID.
**Example:**
```python
response = await sdk.discounts.get_by_id(discounts_id)
print(f"discounts Details: {response.data}")


```
### Searching for discounts
Use `search` to find discounts using filters.
**Example:**
```python
query_params = { "DiscountName": faker.Person.FullName(),
"DiscountType": "FlatAmount",
"DiscountValue": faker.Random.Int(1, 10000),
"MaxDiscountAmount": faker.Random.Float(1, 100),
"MinPurchaseAmount": faker.Random.Float(1, 100),
"ApplicableTo": faker.Lorem.Sentence(3),
"CounponCode": faker.Lorem.Sentence(3),
"UsageLimit": faker.Random.Int(1, 10000),
"ValidFrom": faker.Date.Past().ToString("yyyy-MM-ddTHH:mm:ss"),
"ValidTo": faker.Lorem.Sentence(3),
 }
response = await sdk.discounts.search(query_params)
print(f"Search Results: {response.data}")


```
### Updating a discounts
Use `update` to modify an existing discounts.
**Example:**
```python
updated_data = { "DiscountName": faker.Person.FullName(),
"DiscountType": "Percentage",
"DiscountValue": faker.Random.Int(1, 10000),
"MaxDiscountAmount": faker.Random.Float(1, 100),
"MinPurchaseAmount": faker.Random.Float(1, 100),
"ApplicableTo": faker.Lorem.Sentence(3),
"CounponCode": faker.Lorem.Sentence(3),
"UsageLimit": faker.Random.Int(1, 10000),
"ValidFrom": faker.Date.Past().ToString("yyyy-MM-ddTHH:mm:ss"),
"ValidTo": faker.Lorem.Sentence(3),
 }
response = await sdk.discounts.update(discounts_id, updated_data)
print(f"Updated: {response.data}")


```
### Deleting a discounts
Use `delete` to remove a discounts by its ID.
**Example:**
```python
response = await sdk.discounts.delete(discounts_id)
print(f"discounts Deleted: {response}")


```
