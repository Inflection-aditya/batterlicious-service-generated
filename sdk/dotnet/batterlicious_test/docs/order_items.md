# OrderItems Documentation
## Overview


### OrderItems Creation Fields
| Field | Type | Description |
|---|---|---|
| `Quantity` | `Integer, required` |  |
| `UnitPrice` | `Float, required` |  |
| `TotalPrice` | `Float, required` |  |
| `ItemName` | `String, required` |  |


### OrderItems Update Fields
_No fields available_


### OrderItems Search Parameters Fields
| Field | Type | Description |
|---|---|---|
| `Quantity` | `Integer, optional` |  |
| `UnitPrice` | `Float, optional` |  |
| `TotalPrice` | `Float, optional` |  |
| `ItemName` | `String, optional` |  |


## How to Use order items Methods
### Creating a order items
Use `create` to add a new order items.
**Example:**
```dotnet
var newData = { /* "Quantity": faker.Random.Int(1, 10000),
"UnitPrice": faker.Random.Float(1, 100),
"TotalPrice": faker.Random.Float(1, 100),
"ItemName": faker.Name.FullName(),
 */ };
var response = await sdk.order_items.Create(newData);
Console.WriteLine($"Created: response.Data");

```
### Getting a order items by ID
Use `getById` to retrieve a order items by its ID.
**Example:**
```dotnet
var response = await sdk.order_items.GetById(order_itemsId);
Console.WriteLine($"order_items Details: response.Data");

```
### Searching for order items
Use `search` to find order items using filters.
**Example:**
```dotnet
var queryParams = { /* "Quantity": faker.Random.Int(1, 10000),
"UnitPrice": faker.Random.Float(1, 100),
"TotalPrice": faker.Random.Float(1, 100),
"ItemName": faker.Name.FullName(),
 */ };
var response = await sdk.order_items.Search(queryParams);
Console.WriteLine($"Search Results: response.Data");

```
### Updating a order items
Use `update` to modify an existing order_items.
**Example:**
```dotnet
var updatedData = { /* "Quantity": faker.Random.Int(1, 10000),
"UnitPrice": faker.Random.Float(1, 100),
"TotalPrice": faker.Random.Float(1, 100),
"ItemName": faker.Name.FullName(),
 */ };
var response = await sdk.order_items.Update(order_itemsId, updatedData);
Console.WriteLine($"Updated: response.Data");

```
### Deleting a order items
Use `delete` to remove a order items by its ID.
**Example:**
```dotnet
var response = await sdk.order_items.Delete(order_itemsId);
Console.WriteLine($"order_items Deleted: response");

```
