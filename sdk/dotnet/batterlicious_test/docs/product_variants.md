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
```dotnet
var newData = { /* "VariantName": faker.Name.FullName(),
"VariantType": faker.Lorem.Sentence(3),
"PriceAdjustments": faker.Lorem.Sentence(3),
"StockQuantity": faker.Random.Int(1, 10000),
 */ };
var response = await sdk.product_variants.Create(newData);
Console.WriteLine($"Created: response.Data");

```
### Getting a product variants by ID
Use `getById` to retrieve a product variants by its ID.
**Example:**
```dotnet
var response = await sdk.product_variants.GetById(product_variantsId);
Console.WriteLine($"product_variants Details: response.Data");

```
### Searching for product variants
Use `search` to find product variants using filters.
**Example:**
```dotnet
var queryParams = { /* "VariantName": faker.Name.FullName(),
"VariantType": faker.Lorem.Sentence(3),
"PriceAdjustments": faker.Lorem.Sentence(3),
"StockQuantity": faker.Random.Int(1, 10000),
 */ };
var response = await sdk.product_variants.Search(queryParams);
Console.WriteLine($"Search Results: response.Data");

```
### Updating a product variants
Use `update` to modify an existing product_variants.
**Example:**
```dotnet
var updatedData = { /* "VariantName": faker.Name.FullName(),
"VariantType": faker.Lorem.Sentence(3),
"PriceAdjustments": faker.Lorem.Sentence(3),
"StockQuantity": faker.Random.Int(1, 10000),
 */ };
var response = await sdk.product_variants.Update(product_variantsId, updatedData);
Console.WriteLine($"Updated: response.Data");

```
### Deleting a product variants
Use `delete` to remove a product variants by its ID.
**Example:**
```dotnet
var response = await sdk.product_variants.Delete(product_variantsId);
Console.WriteLine($"product_variants Deleted: response");

```
