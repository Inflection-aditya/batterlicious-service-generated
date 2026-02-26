# ProductCategories Documentation
## Overview


### ProductCategories Creation Fields
| Field | Type | Description |
|---|---|---|
| `CategoryName` | `LongString, required` |  |
| `CategoryImage` | `LongString, required` |  |
| `IsActive` | `Boolean, required` |  |


### ProductCategories Update Fields
_No fields available_


### ProductCategories Search Parameters Fields
| Field | Type | Description |
|---|---|---|
| `CategoryName` | `LongString, optional` |  |
| `CategoryImage` | `LongString, optional` |  |
| `IsActive` | `Boolean, optional` |  |


## How to Use product categories Methods
### Creating a product categories
Use `create` to add a new product categories.
**Example:**
```python
new_data = { "CategoryName": faker.Person.FullName(),
"CategoryImage": faker.Lorem.Paragraph(),
"IsActive": faker.Random.Bool(),
 }
response = await sdk.product_categories.create(new_data)
print(f"Created: {response.data}")


```
### Getting a product categories by ID
Use `getById` to retrieve a product categories by its ID.
**Example:**
```python
response = await sdk.product_categories.get_by_id(product_categories_id)
print(f"product_categories Details: {response.data}")


```
### Searching for product categories
Use `search` to find product categories using filters.
**Example:**
```python
query_params = { "CategoryName": faker.Person.FullName(),
"CategoryImage": faker.Lorem.Paragraph(),
"IsActive": faker.Random.Bool(),
 }
response = await sdk.product_categories.search(query_params)
print(f"Search Results: {response.data}")


```
### Updating a product categories
Use `update` to modify an existing product_categories.
**Example:**
```python
updated_data = { "CategoryName": faker.Person.FullName(),
"CategoryImage": faker.Lorem.Paragraph(),
"IsActive": faker.Random.Bool(),
 }
response = await sdk.product_categories.update(product_categories_id, updated_data)
print(f"Updated: {response.data}")


```
### Deleting a product categories
Use `delete` to remove a product categories by its ID.
**Example:**
```python
response = await sdk.product_categories.delete(product_categories_id)
print(f"product_categories Deleted: {response}")


```
