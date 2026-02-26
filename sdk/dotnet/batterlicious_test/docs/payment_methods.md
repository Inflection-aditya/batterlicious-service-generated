# PaymentMethods Documentation
## Overview


### PaymentMethods Creation Fields
| Field | Type | Description |
|---|---|---|
| `UserId` | `UUID, required` |  |
| `MethodType` | `Enum, required` |  |
| `MethodName` | `String, required` |  |
| `IsDefualt` | `Boolean, required` |  |
| `IsActive` | `Boolean, required` |  |


### PaymentMethods Update Fields
_No fields available_


### PaymentMethods Search Parameters Fields
| Field | Type | Description |
|---|---|---|
| `UserId` | `UUID, optional` |  |
| `MethodType` | `Enum, optional` |  |
| `MethodName` | `String, optional` |  |
| `IsDefualt` | `Boolean, optional` |  |
| `IsActive` | `Boolean, optional` |  |


## How to Use payment methods Methods
### Creating a payment methods
Use `create` to add a new payment methods.
**Example:**
```dotnet
var newData = { /* "UserId": "{{USER_ID}}",
"MethodType": "upi",
"MethodName": faker.Name.FullName(),
"IsDefualt": faker.Random.Bool(),
"IsActive": faker.Random.Bool(),
 */ };
var response = await sdk.payment_methods.Create(newData);
Console.WriteLine($"Created: response.Data");

```
### Getting a payment methods by ID
Use `getById` to retrieve a payment methods by its ID.
**Example:**
```dotnet
var response = await sdk.payment_methods.GetById(payment_methodsId);
Console.WriteLine($"payment_methods Details: response.Data");

```
### Searching for payment methods
Use `search` to find payment methods using filters.
**Example:**
```dotnet
var queryParams = { /* "UserId": "{{USER_ID}}",
"MethodType": "upi",
"MethodName": faker.Name.FullName(),
"IsDefualt": faker.Random.Bool(),
"IsActive": faker.Random.Bool(),
 */ };
var response = await sdk.payment_methods.Search(queryParams);
Console.WriteLine($"Search Results: response.Data");

```
### Updating a payment methods
Use `update` to modify an existing payment_methods.
**Example:**
```dotnet
var updatedData = { /* "UserId": "{{USER_ID}}",
"MethodType": "upi",
"MethodName": faker.Name.FullName(),
"IsDefualt": faker.Random.Bool(),
"IsActive": faker.Random.Bool(),
 */ };
var response = await sdk.payment_methods.Update(payment_methodsId, updatedData);
Console.WriteLine($"Updated: response.Data");

```
### Deleting a payment methods
Use `delete` to remove a payment methods by its ID.
**Example:**
```dotnet
var response = await sdk.payment_methods.Delete(payment_methodsId);
Console.WriteLine($"payment_methods Deleted: response");

```
