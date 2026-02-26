# Vendors Documentation
## Overview


### Vendors Creation Fields
| Field | Type | Description |
|---|---|---|
| `BusinessName` | `String, required` |  |
| `BusinessType` | `String, required` |  |
| `Description` | `String, required` |  |
| `Logo` | `String, required` |  |
| `ContactPhone` | `String, required` |  |
| `ContactEmail` | `String, required` |  |
| `OpeningHours` | `String, required` |  |
| `Rating` | `Integer, required` |  |


### Vendors Update Fields
_No fields available_


### Vendors Search Parameters Fields
| Field | Type | Description |
|---|---|---|
| `BusinessName` | `String, optional` |  |
| `BusinessType` | `String, optional` |  |
| `Description` | `String, optional` |  |
| `Logo` | `String, optional` |  |
| `ContactPhone` | `String, optional` |  |
| `ContactEmail` | `String, optional` |  |
| `OpeningHours` | `String, optional` |  |
| `Rating` | `Integer, optional` |  |


## How to Use vendors Methods
### Creating a vendors
Use `create` to add a new vendors.
**Example:**
```dotnet
var newData = { /* "BusinessName": faker.Name.FullName(),
"BusinessType": faker.Lorem.Sentence(3),
"Description": faker.Lorem.Sentence(),
"Logo": faker.Lorem.Sentence(3),
"ContactPhone": faker.Phone.PhoneNumber("##########"),
"ContactEmail": faker.Internet.Email(),
"OpeningHours": faker.Lorem.Sentence(3),
"Rating": faker.Random.Int(1, 10000),
 */ };
var response = await sdk.vendors.Create(newData);
Console.WriteLine($"Created: response.Data");

```
### Getting a vendors by ID
Use `getById` to retrieve a vendors by its ID.
**Example:**
```dotnet
var response = await sdk.vendors.GetById(vendorsId);
Console.WriteLine($"vendors Details: response.Data");

```
### Searching for vendors
Use `search` to find vendors using filters.
**Example:**
```dotnet
var queryParams = { /* "BusinessName": faker.Name.FullName(),
"BusinessType": faker.Lorem.Sentence(3),
"Description": faker.Lorem.Sentence(),
"Logo": faker.Lorem.Sentence(3),
"ContactPhone": faker.Phone.PhoneNumber("##########"),
"ContactEmail": faker.Internet.Email(),
"OpeningHours": faker.Lorem.Sentence(3),
"Rating": faker.Random.Int(1, 10000),
 */ };
var response = await sdk.vendors.Search(queryParams);
Console.WriteLine($"Search Results: response.Data");

```
### Updating a vendors
Use `update` to modify an existing vendors.
**Example:**
```dotnet
var updatedData = { /* "BusinessName": faker.Name.FullName(),
"BusinessType": faker.Lorem.Sentence(3),
"Description": faker.Lorem.Sentence(),
"Logo": faker.Lorem.Sentence(3),
"ContactPhone": faker.Phone.PhoneNumber("##########"),
"ContactEmail": faker.Internet.Email(),
"OpeningHours": faker.Lorem.Sentence(3),
"Rating": faker.Random.Int(1, 10000),
 */ };
var response = await sdk.vendors.Update(vendorsId, updatedData);
Console.WriteLine($"Updated: response.Data");

```
### Deleting a vendors
Use `delete` to remove a vendors by its ID.
**Example:**
```dotnet
var response = await sdk.vendors.Delete(vendorsId);
Console.WriteLine($"vendors Deleted: response");

```
