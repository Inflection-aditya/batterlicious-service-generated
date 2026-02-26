# DiscountUsage Documentation
## Overview


### DiscountUsage Creation Fields
| Field | Type | Description |
|---|---|---|
| `DiscountAmount` | `Float, required` |  |
| `UsedAt` | `DateTime, required` |  |


### DiscountUsage Update Fields
_No fields available_


### DiscountUsage Search Parameters Fields
| Field | Type | Description |
|---|---|---|
| `DiscountAmount` | `Float, optional` |  |
| `UsedAt` | `DateTime, optional` |  |


## How to Use discount usages Methods
### Creating a discount usages
Use `create` to add a new discount usages.
**Example:**
```dotnet
var newData = { /* "DiscountAmount": faker.Random.Float(1, 100),
"UsedAt": faker.Date.Past(),
 */ };
var response = await sdk.discount_usages.Create(newData);
Console.WriteLine($"Created: response.Data");

```
### Getting a discount usages by ID
Use `getById` to retrieve a discount usages by its ID.
**Example:**
```dotnet
var response = await sdk.discount_usages.GetById(discount_usagesId);
Console.WriteLine($"discount_usages Details: response.Data");

```
### Searching for discount usages
Use `search` to find discount usages using filters.
**Example:**
```dotnet
var queryParams = { /* "DiscountAmount": faker.Random.Float(1, 100),
"UsedAt": faker.Date.Past(),
 */ };
var response = await sdk.discount_usages.Search(queryParams);
Console.WriteLine($"Search Results: response.Data");

```
### Updating a discount usages
Use `update` to modify an existing discount_usages.
**Example:**
```dotnet
var updatedData = { /* "DiscountAmount": faker.Random.Float(1, 100),
"UsedAt": faker.Date.Past(),
 */ };
var response = await sdk.discount_usages.Update(discount_usagesId, updatedData);
Console.WriteLine($"Updated: response.Data");

```
### Deleting a discount usages
Use `delete` to remove a discount usages by its ID.
**Example:**
```dotnet
var response = await sdk.discount_usages.Delete(discount_usagesId);
Console.WriteLine($"discount_usages Deleted: response");

```
