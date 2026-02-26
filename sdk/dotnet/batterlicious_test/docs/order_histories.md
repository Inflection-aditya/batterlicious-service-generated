# OrderHistory Documentation
## Overview


### OrderHistory Creation Fields
| Field | Type | Description |
|---|---|---|
| `Status` | `String, required` |  |
| `PreviousStatus` | `String, required` |  |
| `StatusNote` | `String, required` |  |
| `UpdatedBy` | `String, required` |  |


### OrderHistory Update Fields
_No fields available_


### OrderHistory Search Parameters Fields
| Field | Type | Description |
|---|---|---|
| `Status` | `String, optional` |  |
| `PreviousStatus` | `String, optional` |  |
| `StatusNote` | `String, optional` |  |
| `UpdatedBy` | `String, optional` |  |


## How to Use order histories Methods
### Creating a order histories
Use `create` to add a new order histories.
**Example:**
```dotnet
var newData = { /* "Status": faker.Lorem.Sentence(3),
"PreviousStatus": faker.Lorem.Sentence(3),
"StatusNote": faker.Lorem.Sentence(3),
"UpdatedBy": faker.Lorem.Sentence(3),
 */ };
var response = await sdk.order_histories.Create(newData);
Console.WriteLine($"Created: response.Data");

```
### Getting a order histories by ID
Use `getById` to retrieve a order histories by its ID.
**Example:**
```dotnet
var response = await sdk.order_histories.GetById(order_historiesId);
Console.WriteLine($"order_histories Details: response.Data");

```
### Searching for order histories
Use `search` to find order histories using filters.
**Example:**
```dotnet
var queryParams = { /* "Status": faker.Lorem.Sentence(3),
"PreviousStatus": faker.Lorem.Sentence(3),
"StatusNote": faker.Lorem.Sentence(3),
"UpdatedBy": faker.Lorem.Sentence(3),
 */ };
var response = await sdk.order_histories.Search(queryParams);
Console.WriteLine($"Search Results: response.Data");

```
### Updating a order histories
Use `update` to modify an existing order_histories.
**Example:**
```dotnet
var updatedData = { /* "Status": faker.Lorem.Sentence(3),
"PreviousStatus": faker.Lorem.Sentence(3),
"StatusNote": faker.Lorem.Sentence(3),
"UpdatedBy": faker.Lorem.Sentence(3),
 */ };
var response = await sdk.order_histories.Update(order_historiesId, updatedData);
Console.WriteLine($"Updated: response.Data");

```
### Deleting a order histories
Use `delete` to remove a order histories by its ID.
**Example:**
```dotnet
var response = await sdk.order_histories.Delete(order_historiesId);
Console.WriteLine($"order_histories Deleted: response");

```
