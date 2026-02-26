# DeliveryCharges Documentation
## Overview


### DeliveryCharges Creation Fields
| Field | Type | Description |
|---|---|---|
| `ServiceType` | `String, required` |  |
| `MinDistance` | `Integer, required` |  |
| `MaxDistance` | `Integer, required` |  |
| `BaseCharge` | `Float, required` |  |
| `PerKmCharge` | `Float, required` |  |


### DeliveryCharges Update Fields
_No fields available_


### DeliveryCharges Search Parameters Fields
| Field | Type | Description |
|---|---|---|
| `ServiceType` | `String, optional` |  |
| `MinDistance` | `Integer, optional` |  |
| `MaxDistance` | `Integer, optional` |  |
| `BaseCharge` | `Float, optional` |  |
| `PerKmCharge` | `Float, optional` |  |


## How to Use delivery charges Methods
### Creating a delivery charges
Use `create` to add a new delivery charges.
**Example:**
```dotnet
var newData = { /* "ServiceType": faker.Lorem.Sentence(3),
"MinDistance": faker.Random.Int(1, 10000),
"MaxDistance": faker.Random.Int(1, 10000),
"BaseCharge": faker.Random.Float(1, 100),
"PerKmCharge": faker.Random.Float(1, 100),
 */ };
var response = await sdk.delivery_charges.Create(newData);
Console.WriteLine($"Created: response.Data");

```
### Getting a delivery charges by ID
Use `getById` to retrieve a delivery charges by its ID.
**Example:**
```dotnet
var response = await sdk.delivery_charges.GetById(delivery_chargesId);
Console.WriteLine($"delivery_charges Details: response.Data");

```
### Searching for delivery charges
Use `search` to find delivery charges using filters.
**Example:**
```dotnet
var queryParams = { /* "ServiceType": faker.Lorem.Sentence(3),
"MinDistance": faker.Random.Int(1, 10000),
"MaxDistance": faker.Random.Int(1, 10000),
"BaseCharge": faker.Random.Float(1, 100),
"PerKmCharge": faker.Random.Float(1, 100),
 */ };
var response = await sdk.delivery_charges.Search(queryParams);
Console.WriteLine($"Search Results: response.Data");

```
### Updating a delivery charges
Use `update` to modify an existing delivery_charges.
**Example:**
```dotnet
var updatedData = { /* "ServiceType": faker.Lorem.Sentence(3),
"MinDistance": faker.Random.Int(1, 10000),
"MaxDistance": faker.Random.Int(1, 10000),
"BaseCharge": faker.Random.Float(1, 100),
"PerKmCharge": faker.Random.Float(1, 100),
 */ };
var response = await sdk.delivery_charges.Update(delivery_chargesId, updatedData);
Console.WriteLine($"Updated: response.Data");

```
### Deleting a delivery charges
Use `delete` to remove a delivery charges by its ID.
**Example:**
```dotnet
var response = await sdk.delivery_charges.Delete(delivery_chargesId);
Console.WriteLine($"delivery_charges Deleted: response");

```
