# UsersAddress Documentation
## Overview


### UsersAddress Creation Fields
| Field | Type | Description |
|---|---|---|
| `UserId` | `UUID, required` |  |
| `AddressType` | `Enum, required` |  |
| `AddressLine1` | `LongString, required` |  |
| `City` | `String, required` |  |
| `PostalCode` | `String, required` |  |
| `IsDefault` | `Boolean, required` |  |
| `AddressLine2` | `LongString, required` |  |
| `State` | `String, required` |  |


### UsersAddress Update Fields
_No fields available_


### UsersAddress Search Parameters Fields
| Field | Type | Description |
|---|---|---|
| `UserId` | `UUID, optional` |  |
| `AddressType` | `Enum, optional` |  |
| `AddressLine1` | `LongString, optional` |  |
| `City` | `String, optional` |  |
| `PostalCode` | `String, optional` |  |
| `IsDefault` | `Boolean, optional` |  |
| `AddressLine2` | `LongString, optional` |  |
| `State` | `String, optional` |  |


## How to Use users addresses Methods
### Creating a users addresses
Use `create` to add a new users addresses.
**Example:**
```dotnet
var newData = { /* "UserId": "{{USER_ID}}",
"AddressType": "home",
"AddressLine1": faker.Address.FullAddress(),
"City": faker.Address.City(),
"PostalCode": faker.Lorem.Sentence(3),
"IsDefault": faker.Random.Bool(),
"AddressLine2": faker.Address.FullAddress(),
"State": faker.Address.State(),
 */ };
var response = await sdk.users_addresses.Create(newData);
Console.WriteLine($"Created: response.Data");

```
### Getting a users addresses by ID
Use `getById` to retrieve a users addresses by its ID.
**Example:**
```dotnet
var response = await sdk.users_addresses.GetById(users_addressesId);
Console.WriteLine($"users_addresses Details: response.Data");

```
### Searching for users addresses
Use `search` to find users addresses using filters.
**Example:**
```dotnet
var queryParams = { /* "UserId": "{{USER_ID}}",
"AddressType": "home",
"AddressLine1": faker.Address.FullAddress(),
"City": faker.Address.City(),
"PostalCode": faker.Lorem.Sentence(3),
"IsDefault": faker.Random.Bool(),
"AddressLine2": faker.Address.FullAddress(),
"State": faker.Address.State(),
 */ };
var response = await sdk.users_addresses.Search(queryParams);
Console.WriteLine($"Search Results: response.Data");

```
### Updating a users addresses
Use `update` to modify an existing users_addresses.
**Example:**
```dotnet
var updatedData = { /* "UserId": "{{USER_ID}}",
"AddressType": "home",
"AddressLine1": faker.Address.FullAddress(),
"City": faker.Address.City(),
"PostalCode": faker.Lorem.Sentence(3),
"IsDefault": faker.Random.Bool(),
"AddressLine2": faker.Address.FullAddress(),
"State": faker.Address.State(),
 */ };
var response = await sdk.users_addresses.Update(users_addressesId, updatedData);
Console.WriteLine($"Updated: response.Data");

```
### Deleting a users addresses
Use `delete` to remove a users addresses by its ID.
**Example:**
```dotnet
var response = await sdk.users_addresses.Delete(users_addressesId);
Console.WriteLine($"users_addresses Deleted: response");

```
