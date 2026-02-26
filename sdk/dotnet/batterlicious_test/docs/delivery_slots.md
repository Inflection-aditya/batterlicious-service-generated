# DeliverySlots Documentation
## Overview


### DeliverySlots Creation Fields
| Field | Type | Description |
|---|---|---|
| `SlotDate` | `DateTime, required` |  |
| `StartTime` | `DateTime, required` |  |
| `EndTime` | `DateTime, required` |  |
| `MaxOrders` | `Integer, required` |  |
| `CurrentOrders` | `Integer, required` |  |
| `IsAvailable` | `Boolean, required` |  |
| `SlotName` | `String, required` |  |


### DeliverySlots Update Fields
_No fields available_


### DeliverySlots Search Parameters Fields
| Field | Type | Description |
|---|---|---|
| `SlotDate` | `DateTime, optional` |  |
| `StartTime` | `DateTime, optional` |  |
| `EndTime` | `DateTime, optional` |  |
| `MaxOrders` | `Integer, optional` |  |
| `CurrentOrders` | `Integer, optional` |  |
| `IsAvailable` | `Boolean, optional` |  |
| `SlotName` | `String, optional` |  |


## How to Use delivery slots Methods
### Creating a delivery slots
Use `create` to add a new delivery slots.
**Example:**
```dotnet
var newData = { /* "SlotDate": faker.Date.Past(),
"StartTime": faker.Date.Past(),
"EndTime": faker.Date.Past(),
"MaxOrders": faker.Random.Int(1, 10000),
"CurrentOrders": faker.Random.Int(1, 10000),
"IsAvailable": faker.Random.Bool(),
"SlotName": faker.Name.FullName(),
 */ };
var response = await sdk.delivery_slots.Create(newData);
Console.WriteLine($"Created: response.Data");

```
### Getting a delivery slots by ID
Use `getById` to retrieve a delivery slots by its ID.
**Example:**
```dotnet
var response = await sdk.delivery_slots.GetById(delivery_slotsId);
Console.WriteLine($"delivery_slots Details: response.Data");

```
### Searching for delivery slots
Use `search` to find delivery slots using filters.
**Example:**
```dotnet
var queryParams = { /* "SlotDate": faker.Date.Past(),
"StartTime": faker.Date.Past(),
"EndTime": faker.Date.Past(),
"MaxOrders": faker.Random.Int(1, 10000),
"CurrentOrders": faker.Random.Int(1, 10000),
"IsAvailable": faker.Random.Bool(),
"SlotName": faker.Name.FullName(),
 */ };
var response = await sdk.delivery_slots.Search(queryParams);
Console.WriteLine($"Search Results: response.Data");

```
### Updating a delivery slots
Use `update` to modify an existing delivery_slots.
**Example:**
```dotnet
var updatedData = { /* "SlotDate": faker.Date.Past(),
"StartTime": faker.Date.Past(),
"EndTime": faker.Date.Past(),
"MaxOrders": faker.Random.Int(1, 10000),
"CurrentOrders": faker.Random.Int(1, 10000),
"IsAvailable": faker.Random.Bool(),
"SlotName": faker.Name.FullName(),
 */ };
var response = await sdk.delivery_slots.Update(delivery_slotsId, updatedData);
Console.WriteLine($"Updated: response.Data");

```
### Deleting a delivery slots
Use `delete` to remove a delivery slots by its ID.
**Example:**
```dotnet
var response = await sdk.delivery_slots.Delete(delivery_slotsId);
Console.WriteLine($"delivery_slots Deleted: response");

```
