# Order Documentation
## Overview


### Order Creation Fields
| Field | Type | Description |
|---|---|---|
| `UserId` | `UUID, required` |  |
| `OrderNumber` | `String, required` |  |
| `DeliveryAddressId` | `UUID, required` |  |
| `PaymentMethod` | `Enum, required` |  |
| `DeliveryCharges` | `Float, required` |  |
| `TotalAmount` | `Float, required` |  |
| `PaymentStatus` | `Enum, required` |  |
| `TaxAmount` | `Float, required` |  |
| `DiscountAmount` | `Float, required` |  |
| `SubTotal` | `Float, required` |  |
| `EstimateddeliveryTime` | `DateTime, required` |  |
| `ActualDeliveryTime` | `DateTime, required` |  |
| `CancellationReason` | `String, required` |  |


### Order Update Fields
_No fields available_


### Order Search Parameters Fields
| Field | Type | Description |
|---|---|---|
| `UserId` | `UUID, optional` |  |
| `OrderNumber` | `String, optional` |  |
| `DeliveryAddressId` | `UUID, optional` |  |
| `OrderStatus` | `Enum, optional` |  |
| `PaymentMethod` | `Enum, optional` |  |
| `DeliveryCharges` | `Float, optional` |  |
| `TotalAmount` | `Float, optional` |  |
| `PaymentStatus` | `Enum, optional` |  |
| `TaxAmount` | `Float, optional` |  |
| `DiscountAmount` | `Float, optional` |  |
| `SubTotal` | `Float, optional` |  |
| `EstimateddeliveryTime` | `DateTime, optional` |  |
| `ActualDeliveryTime` | `DateTime, optional` |  |
| `CancellationReason` | `String, optional` |  |


## How to Use orders Methods
### Creating a orders
Use `create` to add a new orders.
**Example:**
```dotnet
var newData = { /* "UserId": "{{USER_ID}}",
"OrderNumber": faker.Lorem.Sentence(3),
"DeliveryAddressId": "{{DELIVERY_ADDRESS_ID}}",
"OrderStatus": "Outfordelivery",
"PaymentMethod": "upi",
"DeliveryCharges": faker.Random.Float(1, 100),
"TotalAmount": faker.Random.Float(1, 100),
"PaymentStatus": "paid",
"TaxAmount": faker.Random.Float(1, 100),
"DiscountAmount": faker.Random.Float(1, 100),
"SubTotal": faker.Random.Float(1, 100),
"EstimateddeliveryTime": faker.Date.Past(),
"ActualDeliveryTime": faker.Date.Past(),
"CancellationReason": faker.Lorem.Sentence(3),
 */ };
var response = await sdk.orders.Create(newData);
Console.WriteLine($"Created: response.Data");

```
### Getting a orders by ID
Use `getById` to retrieve a orders by its ID.
**Example:**
```dotnet
var response = await sdk.orders.GetById(ordersId);
Console.WriteLine($"orders Details: response.Data");

```
### Searching for orders
Use `search` to find orders using filters.
**Example:**
```dotnet
var queryParams = { /* "UserId": "{{USER_ID}}",
"OrderNumber": faker.Lorem.Sentence(3),
"DeliveryAddressId": "{{DELIVERY_ADDRESS_ID}}",
"OrderStatus": "Shipped",
"PaymentMethod": "upi",
"DeliveryCharges": faker.Random.Float(1, 100),
"TotalAmount": faker.Random.Float(1, 100),
"PaymentStatus": "paid",
"TaxAmount": faker.Random.Float(1, 100),
"DiscountAmount": faker.Random.Float(1, 100),
"SubTotal": faker.Random.Float(1, 100),
"EstimateddeliveryTime": faker.Date.Past(),
"ActualDeliveryTime": faker.Date.Past(),
"CancellationReason": faker.Lorem.Sentence(3),
 */ };
var response = await sdk.orders.Search(queryParams);
Console.WriteLine($"Search Results: response.Data");

```
### Updating a orders
Use `update` to modify an existing orders.
**Example:**
```dotnet
var updatedData = { /* "UserId": "{{USER_ID}}",
"OrderNumber": faker.Lorem.Sentence(3),
"DeliveryAddressId": "{{DELIVERY_ADDRESS_ID}}",
"OrderStatus": "Outfordelivery",
"PaymentMethod": "upi",
"DeliveryCharges": faker.Random.Float(1, 100),
"TotalAmount": faker.Random.Float(1, 100),
"PaymentStatus": "paid",
"TaxAmount": faker.Random.Float(1, 100),
"DiscountAmount": faker.Random.Float(1, 100),
"SubTotal": faker.Random.Float(1, 100),
"EstimateddeliveryTime": faker.Date.Past(),
"ActualDeliveryTime": faker.Date.Past(),
"CancellationReason": faker.Lorem.Sentence(3),
 */ };
var response = await sdk.orders.Update(ordersId, updatedData);
Console.WriteLine($"Updated: response.Data");

```
### Deleting a orders
Use `delete` to remove a orders by its ID.
**Example:**
```dotnet
var response = await sdk.orders.Delete(ordersId);
Console.WriteLine($"orders Deleted: response");

```
