# ProductVariants Documentation
## Overview


### ProductVariants Creation Fields
| Field | Type | Description |
|---|---|---|
| `VariantName` | `String, required` |  |
| `VariantType` | `String, required` |  |
| `PriceAdjustments` | `String, required` |  |
| `StockQuantity` | `Integer, required` |  |


### ProductVariants Update Fields
_No fields available_


### ProductVariants Search Parameters Fields
| Field | Type | Description |
|---|---|---|
| `VariantName` | `String, optional` |  |
| `VariantType` | `String, optional` |  |
| `PriceAdjustments` | `String, optional` |  |
| `StockQuantity` | `Integer, optional` |  |


## How to Use product variants Methods
### Creating a product variants
Use `create` to add a new product variants.
**Example:**
```python
new_data = { "VariantName": faker.Person.FullName(),
"VariantType": faker.Lorem.Sentence(3),
"PriceAdjustments": faker.Lorem.Sentence(3),
"StockQuantity": faker.Random.Int(1, 10000),
 }
response = await sdk.product_variants.create(new_data)
print(f"Created: {response.data}")


```
### Getting a product variants by ID
Use `getById` to retrieve a product variants by its ID.
**Example:**
```python
response = await sdk.product_variants.get_by_id(product_variants_id)
print(f"product_variants Details: {response.data}")


```
### Searching for product variants
Use `search` to find product variants using filters.
**Example:**
```python
query_params = { "VariantName": faker.Person.FullName(),
"VariantType": faker.Lorem.Sentence(3),
"PriceAdjustments": faker.Lorem.Sentence(3),
"StockQuantity": faker.Random.Int(1, 10000),
 }
response = await sdk.product_variants.search(query_params)
print(f"Search Results: {response.data}")


```
### Updating a product variants
Use `update` to modify an existing product_variants.
**Example:**
```python
updated_data = { "VariantName": faker.Person.FullName(),
"VariantType": faker.Lorem.Sentence(3),
"PriceAdjustments": faker.Lorem.Sentence(3),
"StockQuantity": faker.Random.Int(1, 10000),
 }
response = await sdk.product_variants.update(product_variants_id, updated_data)
print(f"Updated: {response.data}")


```
### Deleting a product variants
Use `delete` to remove a product variants by its ID.
**Example:**
```python
response = await sdk.product_variants.delete(product_variants_id)
print(f"product_variants Deleted: {response}")


```
