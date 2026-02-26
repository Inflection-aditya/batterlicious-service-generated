# Products Documentation
## Overview


### Products Creation Fields
| Field | Type | Description |
|---|---|---|
| `ProductName` | `String, required` |  |
| `ProductDescription` | `String, required` |  |
| `ProductImage` | `LongString, required` |  |
| `Price` | `Float, required` |  |
| `IsAvailable` | `Boolean, required` |  |
| `ProductType` | `String, required` |  |
| `Quantity` | `Integer, required` |  |
| `Weight` | `Float, required` |  |
| `FinalPrice` | `Float, required` |  |


### Products Update Fields
_No fields available_


### Products Search Parameters Fields
| Field | Type | Description |
|---|---|---|
| `ProductName` | `String, optional` |  |
| `ProductDescription` | `String, optional` |  |
| `ProductImage` | `LongString, optional` |  |
| `Price` | `Float, optional` |  |
| `IsAvailable` | `Boolean, optional` |  |
| `ProductType` | `String, optional` |  |
| `Quantity` | `Integer, optional` |  |
| `Weight` | `Float, optional` |  |
| `FinalPrice` | `Float, optional` |  |


## How to Use products Methods
### Creating a products
Use `create` to add a new products.
**Example:**
```python
new_data = { "ProductName": faker.Person.FullName(),
"ProductDescription": faker.Lorem.Words(2, 10),
"ProductImage": faker.Lorem.Paragraph(),
"Price": faker.Random.Float(1, 100),
"IsAvailable": faker.Random.Bool(),
"ProductType": faker.Lorem.Sentence(3),
"Quantity": faker.Random.Int(1, 10000),
"Weight": faker.Random.Float(1, 100),
"FinalPrice": faker.Random.Float(1, 100),
 }
response = await sdk.products.create(new_data)
print(f"Created: {response.data}")


```
### Getting a products by ID
Use `getById` to retrieve a products by its ID.
**Example:**
```python
response = await sdk.products.get_by_id(products_id)
print(f"products Details: {response.data}")


```
### Searching for products
Use `search` to find products using filters.
**Example:**
```python
query_params = { "ProductName": faker.Person.FullName(),
"ProductDescription": faker.Lorem.Words(2, 10),
"ProductImage": faker.Lorem.Paragraph(),
"Price": faker.Random.Float(1, 100),
"IsAvailable": faker.Random.Bool(),
"ProductType": faker.Lorem.Sentence(3),
"Quantity": faker.Random.Int(1, 10000),
"Weight": faker.Random.Float(1, 100),
"FinalPrice": faker.Random.Float(1, 100),
 }
response = await sdk.products.search(query_params)
print(f"Search Results: {response.data}")


```
### Updating a products
Use `update` to modify an existing products.
**Example:**
```python
updated_data = { "ProductName": faker.Person.FullName(),
"ProductDescription": faker.Lorem.Words(2, 10),
"ProductImage": faker.Lorem.Paragraph(),
"Price": faker.Random.Float(1, 100),
"IsAvailable": faker.Random.Bool(),
"ProductType": faker.Lorem.Sentence(3),
"Quantity": faker.Random.Int(1, 10000),
"Weight": faker.Random.Float(1, 100),
"FinalPrice": faker.Random.Float(1, 100),
 }
response = await sdk.products.update(products_id, updated_data)
print(f"Updated: {response.data}")


```
### Deleting a products
Use `delete` to remove a products by its ID.
**Example:**
```python
response = await sdk.products.delete(products_id)
print(f"products Deleted: {response}")


```
