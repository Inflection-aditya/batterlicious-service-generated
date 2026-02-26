# OrderDeliverySlots Documentation
## Overview


### OrderDeliverySlots Creation Fields
| Field | Type | Description |
|---|---|---|
| `BookedAt` | `DateTime, required` |  |


### OrderDeliverySlots Update Fields
_No fields available_


### OrderDeliverySlots Search Parameters Fields
| Field | Type | Description |
|---|---|---|
| `BookedAt` | `DateTime, optional` |  |


## How to Use order delivery slots Methods
### Creating a order delivery slots
Use `create` to add a new order delivery slots.
**Example:**
```dotnet
var newData = { /* "BookedAt": faker.Date.Past(),
 */ };
var response = await sdk.order_delivery_slots.Create(newData);
Console.WriteLine($"Created: response.Data");

```
### Getting a order delivery slots by ID
Use `getById` to retrieve a order delivery slots by its ID.
**Example:**
```dotnet
var response = await sdk.order_delivery_slots.GetById(order_delivery_slotsId);
Console.WriteLine($"order_delivery_slots Details: response.Data");

```
### Searching for order delivery slots
Use `search` to find order delivery slots using filters.
**Example:**
```dotnet
var queryParams = { /* "BookedAt": faker.Date.Past(),
 */ };
var response = await sdk.order_delivery_slots.Search(queryParams);
Console.WriteLine($"Search Results: response.Data");

```
### Updating a order delivery slots
Use `update` to modify an existing order_delivery_slots.
**Example:**
```dotnet
var updatedData = { /* "BookedAt": faker.Date.Past(),
 */ };
var response = await sdk.order_delivery_slots.Update(order_delivery_slotsId, updatedData);
Console.WriteLine($"Updated: response.Data");

```
### Deleting a order delivery slots
Use `delete` to remove a order delivery slots by its ID.
**Example:**
```dotnet
var response = await sdk.order_delivery_slots.Delete(order_delivery_slotsId);
Console.WriteLine($"order_delivery_slots Deleted: response");

```
