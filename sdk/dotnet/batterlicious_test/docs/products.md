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
```dotnet
var newData = { /* "ProductName": faker.Name.FullName(),
"ProductDescription": faker.Lorem.Sentence(),
"ProductImage": faker.Lorem.Paragraph(),
"Price": faker.Random.Float(1, 100),
"IsAvailable": faker.Random.Bool(),
"ProductType": faker.Lorem.Sentence(3),
"Quantity": faker.Random.Int(1, 10000),
"Weight": faker.Random.Float(1, 100),
"FinalPrice": faker.Random.Float(1, 100),
 */ };
var response = await sdk.products.Create(newData);
Console.WriteLine($"Created: response.Data");

```
### Getting a products by ID
Use `getById` to retrieve a products by its ID.
**Example:**
```dotnet
var response = await sdk.products.GetById(productsId);
Console.WriteLine($"products Details: response.Data");

```
### Searching for products
Use `search` to find products using filters.
**Example:**
```dotnet
var queryParams = { /* "ProductName": faker.Name.FullName(),
"ProductDescription": faker.Lorem.Sentence(),
"ProductImage": faker.Lorem.Paragraph(),
"Price": faker.Random.Float(1, 100),
"IsAvailable": faker.Random.Bool(),
"ProductType": faker.Lorem.Sentence(3),
"Quantity": faker.Random.Int(1, 10000),
"Weight": faker.Random.Float(1, 100),
"FinalPrice": faker.Random.Float(1, 100),
 */ };
var response = await sdk.products.Search(queryParams);
Console.WriteLine($"Search Results: response.Data");

```
### Updating a products
Use `update` to modify an existing products.
**Example:**
```dotnet
var updatedData = { /* "ProductName": faker.Name.FullName(),
"ProductDescription": faker.Lorem.Sentence(),
"ProductImage": faker.Lorem.Paragraph(),
"Price": faker.Random.Float(1, 100),
"IsAvailable": faker.Random.Bool(),
"ProductType": faker.Lorem.Sentence(3),
"Quantity": faker.Random.Int(1, 10000),
"Weight": faker.Random.Float(1, 100),
"FinalPrice": faker.Random.Float(1, 100),
 */ };
var response = await sdk.products.Update(productsId, updatedData);
Console.WriteLine($"Updated: response.Data");

```
### Deleting a products
Use `delete` to remove a products by its ID.
**Example:**
```dotnet
var response = await sdk.products.Delete(productsId);
Console.WriteLine($"products Deleted: response");

```
