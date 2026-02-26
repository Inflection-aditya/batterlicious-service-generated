# Inventory Documentation
## Overview


### Inventory Creation Fields
| Field | Type | Description |
|---|---|---|
| `ChangeType` | `Enum, required` |  |
| `QuantityChange` | `Integer, required` |  |
| `QuantityBefore` | `Integer, required` |  |
| `QuantityAfter` | `Integer, required` |  |
| `ReferenceType` | `Enum, required` |  |
| `Notes` | `String, required` |  |


### Inventory Update Fields
_No fields available_


### Inventory Search Parameters Fields
| Field | Type | Description |
|---|---|---|
| `ChangeType` | `Enum, optional` |  |
| `QuantityChange` | `Integer, optional` |  |
| `QuantityBefore` | `Integer, optional` |  |
| `QuantityAfter` | `Integer, optional` |  |
| `ReferenceType` | `Enum, optional` |  |
| `Notes` | `String, optional` |  |


## How to Use inventories Methods
### Creating a inventories
Use `create` to add a new inventories.
**Example:**
```dotnet
var newData = { /* "ChangeType": "Damage",
"QuantityChange": faker.Random.Int(1, 10000),
"QuantityBefore": faker.Random.Int(1, 10000),
"QuantityAfter": faker.Random.Int(1, 10000),
"ReferenceType": "Manual",
"Notes": faker.Lorem.Sentence(3),
 */ };
var response = await sdk.inventories.Create(newData);
Console.WriteLine($"Created: response.Data");

```
### Getting a inventories by ID
Use `getById` to retrieve a inventories by its ID.
**Example:**
```dotnet
var response = await sdk.inventories.GetById(inventoriesId);
Console.WriteLine($"inventories Details: response.Data");

```
### Searching for inventories
Use `search` to find inventories using filters.
**Example:**
```dotnet
var queryParams = { /* "ChangeType": "Adjustment",
"QuantityChange": faker.Random.Int(1, 10000),
"QuantityBefore": faker.Random.Int(1, 10000),
"QuantityAfter": faker.Random.Int(1, 10000),
"ReferenceType": "Order",
"Notes": faker.Lorem.Sentence(3),
 */ };
var response = await sdk.inventories.Search(queryParams);
Console.WriteLine($"Search Results: response.Data");

```
### Updating a inventories
Use `update` to modify an existing inventories.
**Example:**
```dotnet
var updatedData = { /* "ChangeType": "Damage",
"QuantityChange": faker.Random.Int(1, 10000),
"QuantityBefore": faker.Random.Int(1, 10000),
"QuantityAfter": faker.Random.Int(1, 10000),
"ReferenceType": "Manual",
"Notes": faker.Lorem.Sentence(3),
 */ };
var response = await sdk.inventories.Update(inventoriesId, updatedData);
Console.WriteLine($"Updated: response.Data");

```
### Deleting a inventories
Use `delete` to remove a inventories by its ID.
**Example:**
```dotnet
var response = await sdk.inventories.Delete(inventoriesId);
Console.WriteLine($"inventories Deleted: response");

```
