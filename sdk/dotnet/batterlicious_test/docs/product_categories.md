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
```dotnet
var newData = { /* "CategoryName": faker.Name.FullName(),
"CategoryImage": faker.Lorem.Paragraph(),
"IsActive": faker.Random.Bool(),
 */ };
var response = await sdk.product_categories.Create(newData);
Console.WriteLine($"Created: response.Data");

```
### Getting a product categories by ID
Use `getById` to retrieve a product categories by its ID.
**Example:**
```dotnet
var response = await sdk.product_categories.GetById(product_categoriesId);
Console.WriteLine($"product_categories Details: response.Data");

```
### Searching for product categories
Use `search` to find product categories using filters.
**Example:**
```dotnet
var queryParams = { /* "CategoryName": faker.Name.FullName(),
"CategoryImage": faker.Lorem.Paragraph(),
"IsActive": faker.Random.Bool(),
 */ };
var response = await sdk.product_categories.Search(queryParams);
Console.WriteLine($"Search Results: response.Data");

```
### Updating a product categories
Use `update` to modify an existing product_categories.
**Example:**
```dotnet
var updatedData = { /* "CategoryName": faker.Name.FullName(),
"CategoryImage": faker.Lorem.Paragraph(),
"IsActive": faker.Random.Bool(),
 */ };
var response = await sdk.product_categories.Update(product_categoriesId, updatedData);
Console.WriteLine($"Updated: response.Data");

```
### Deleting a product categories
Use `delete` to remove a product categories by its ID.
**Example:**
```dotnet
var response = await sdk.product_categories.Delete(product_categoriesId);
Console.WriteLine($"product_categories Deleted: response");

```
