# UserWallets Documentation
## Overview


### UserWallets Creation Fields
| Field | Type | Description |
|---|---|---|
| `UserId` | `UUID, required` |  |
| `Balance` | `Float, required` |  |


### UserWallets Update Fields
_No fields available_


### UserWallets Search Parameters Fields
| Field | Type | Description |
|---|---|---|
| `UserId` | `UUID, optional` |  |
| `Balance` | `Float, optional` |  |


## How to Use user wallets Methods
### Creating a user wallets
Use `create` to add a new user wallets.
**Example:**
```dotnet
var newData = { /* "UserId": "{{USER_ID}}",
"Balance": faker.Random.Float(1, 100),
 */ };
var response = await sdk.user_wallets.Create(newData);
Console.WriteLine($"Created: response.Data");

```
### Getting a user wallets by ID
Use `getById` to retrieve a user wallets by its ID.
**Example:**
```dotnet
var response = await sdk.user_wallets.GetById(user_walletsId);
Console.WriteLine($"user_wallets Details: response.Data");

```
### Searching for user wallets
Use `search` to find user wallets using filters.
**Example:**
```dotnet
var queryParams = { /* "UserId": "{{USER_ID}}",
"Balance": faker.Random.Float(1, 100),
 */ };
var response = await sdk.user_wallets.Search(queryParams);
Console.WriteLine($"Search Results: response.Data");

```
### Updating a user wallets
Use `update` to modify an existing user_wallets.
**Example:**
```dotnet
var updatedData = { /* "UserId": "{{USER_ID}}",
"Balance": faker.Random.Float(1, 100),
 */ };
var response = await sdk.user_wallets.Update(user_walletsId, updatedData);
Console.WriteLine($"Updated: response.Data");

```
### Deleting a user wallets
Use `delete` to remove a user wallets by its ID.
**Example:**
```dotnet
var response = await sdk.user_wallets.Delete(user_walletsId);
Console.WriteLine($"user_wallets Deleted: response");

```
