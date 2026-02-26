# Discounts Documentation
## Overview


### Discounts Creation Fields
| Field | Type | Description |
|---|---|---|
| `DiscountName` | `String, required` |  |
| `DiscountType` | `Enum, required` |  |
| `DiscountValue` | `Integer, required` |  |
| `MaxDiscountAmount` | `Float, required` |  |
| `MinPurchaseAmount` | `Float, required` |  |
| `ApplicableTo` | `String, required` |  |
| `CounponCode` | `String, required` |  |
| `UsageLimit` | `Integer, required` |  |
| `ValidFrom` | `DateTime, required` |  |
| `ValidTo` | `String, required` |  |


### Discounts Update Fields
_No fields available_


### Discounts Search Parameters Fields
| Field | Type | Description |
|---|---|---|
| `DiscountName` | `String, optional` |  |
| `DiscountType` | `Enum, optional` |  |
| `DiscountValue` | `Integer, optional` |  |
| `MaxDiscountAmount` | `Float, optional` |  |
| `MinPurchaseAmount` | `Float, optional` |  |
| `ApplicableTo` | `String, optional` |  |
| `CounponCode` | `String, optional` |  |
| `UsageLimit` | `Integer, optional` |  |
| `ValidFrom` | `DateTime, optional` |  |
| `ValidTo` | `String, optional` |  |


## How to Use discounts Methods
### Creating a discounts
Use `create` to add a new discounts.
**Example:**
```dotnet
var newData = { /* "DiscountName": faker.Name.FullName(),
"DiscountType": "Percentage",
"DiscountValue": faker.Random.Int(1, 10000),
"MaxDiscountAmount": faker.Random.Float(1, 100),
"MinPurchaseAmount": faker.Random.Float(1, 100),
"ApplicableTo": faker.Lorem.Sentence(3),
"CounponCode": faker.Lorem.Sentence(3),
"UsageLimit": faker.Random.Int(1, 10000),
"ValidFrom": faker.Date.Past(),
"ValidTo": faker.Lorem.Sentence(3),
 */ };
var response = await sdk.discounts.Create(newData);
Console.WriteLine($"Created: response.Data");

```
### Getting a discounts by ID
Use `getById` to retrieve a discounts by its ID.
**Example:**
```dotnet
var response = await sdk.discounts.GetById(discountsId);
Console.WriteLine($"discounts Details: response.Data");

```
### Searching for discounts
Use `search` to find discounts using filters.
**Example:**
```dotnet
var queryParams = { /* "DiscountName": faker.Name.FullName(),
"DiscountType": "FreeShipping",
"DiscountValue": faker.Random.Int(1, 10000),
"MaxDiscountAmount": faker.Random.Float(1, 100),
"MinPurchaseAmount": faker.Random.Float(1, 100),
"ApplicableTo": faker.Lorem.Sentence(3),
"CounponCode": faker.Lorem.Sentence(3),
"UsageLimit": faker.Random.Int(1, 10000),
"ValidFrom": faker.Date.Past(),
"ValidTo": faker.Lorem.Sentence(3),
 */ };
var response = await sdk.discounts.Search(queryParams);
Console.WriteLine($"Search Results: response.Data");

```
### Updating a discounts
Use `update` to modify an existing discounts.
**Example:**
```dotnet
var updatedData = { /* "DiscountName": faker.Name.FullName(),
"DiscountType": "Percentage",
"DiscountValue": faker.Random.Int(1, 10000),
"MaxDiscountAmount": faker.Random.Float(1, 100),
"MinPurchaseAmount": faker.Random.Float(1, 100),
"ApplicableTo": faker.Lorem.Sentence(3),
"CounponCode": faker.Lorem.Sentence(3),
"UsageLimit": faker.Random.Int(1, 10000),
"ValidFrom": faker.Date.Past(),
"ValidTo": faker.Lorem.Sentence(3),
 */ };
var response = await sdk.discounts.Update(discountsId, updatedData);
Console.WriteLine($"Updated: response.Data");

```
### Deleting a discounts
Use `delete` to remove a discounts by its ID.
**Example:**
```dotnet
var response = await sdk.discounts.Delete(discountsId);
Console.WriteLine($"discounts Deleted: response");

```
