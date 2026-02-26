# Shoppingcart Documentation
## Overview


### Shoppingcart Creation Fields
| Field | Type | Description |
|---|---|---|
| `UserId` | `UUID, required` |  |
| `Quantity` | `Integer, required` |  |
| `UnitPrice` | `Float, required` |  |
| `SpecialInstructions` | `String, required` |  |
| `AddedAt` | `DateTime, required` |  |


### Shoppingcart Update Fields
_No fields available_


### Shoppingcart Search Parameters Fields
| Field | Type | Description |
|---|---|---|
| `UserId` | `UUID, optional` |  |
| `Quantity` | `Integer, optional` |  |
| `UnitPrice` | `Float, optional` |  |
| `SpecialInstructions` | `String, optional` |  |
| `AddedAt` | `DateTime, optional` |  |


## How to Use shoppingcarts Methods
### Creating a shoppingcarts
Use `create` to add a new shoppingcarts.
**Example:**
```dotnet
var newData = { /* "UserId": "{{USER_ID}}",
"Quantity": faker.Random.Int(1, 10000),
"UnitPrice": faker.Random.Float(1, 100),
"SpecialInstructions": faker.Lorem.Sentence(3),
"AddedAt": faker.Date.Past(),
 */ };
var response = await sdk.shoppingcarts.Create(newData);
Console.WriteLine($"Created: response.Data");

```
### Getting a shoppingcarts by ID
Use `getById` to retrieve a shoppingcarts by its ID.
**Example:**
```dotnet
var response = await sdk.shoppingcarts.GetById(shoppingcartsId);
Console.WriteLine($"shoppingcarts Details: response.Data");

```
### Searching for shoppingcarts
Use `search` to find shoppingcarts using filters.
**Example:**
```dotnet
var queryParams = { /* "UserId": "{{USER_ID}}",
"Quantity": faker.Random.Int(1, 10000),
"UnitPrice": faker.Random.Float(1, 100),
"SpecialInstructions": faker.Lorem.Sentence(3),
"AddedAt": faker.Date.Past(),
 */ };
var response = await sdk.shoppingcarts.Search(queryParams);
Console.WriteLine($"Search Results: response.Data");

```
### Updating a shoppingcarts
Use `update` to modify an existing shoppingcarts.
**Example:**
```dotnet
var updatedData = { /* "UserId": "{{USER_ID}}",
"Quantity": faker.Random.Int(1, 10000),
"UnitPrice": faker.Random.Float(1, 100),
"SpecialInstructions": faker.Lorem.Sentence(3),
"AddedAt": faker.Date.Past(),
 */ };
var response = await sdk.shoppingcarts.Update(shoppingcartsId, updatedData);
Console.WriteLine($"Updated: response.Data");

```
### Deleting a shoppingcarts
Use `delete` to remove a shoppingcarts by its ID.
**Example:**
```dotnet
var response = await sdk.shoppingcarts.Delete(shoppingcartsId);
Console.WriteLine($"shoppingcarts Deleted: response");

```
