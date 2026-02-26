# WalletTransactions Documentation
## Overview


### WalletTransactions Creation Fields
| Field | Type | Description |
|---|---|---|
| `TransactionType` | `Enum, required` |  |
| `Amount` | `Float, required` |  |
| `Description` | `LongString, required` |  |
| `ReferenceOrderId` | `String, required` |  |
| `PaymentMethod` | `Enum, required` |  |
| `TransactionStatus` | `Enum, required` |  |


### WalletTransactions Update Fields
_No fields available_


### WalletTransactions Search Parameters Fields
| Field | Type | Description |
|---|---|---|
| `TransactionType` | `Enum, optional` |  |
| `Amount` | `Float, optional` |  |
| `Description` | `LongString, optional` |  |
| `ReferenceOrderId` | `String, optional` |  |
| `PaymentMethod` | `Enum, optional` |  |
| `TransactionStatus` | `Enum, optional` |  |


## How to Use wallet transactions Methods
### Creating a wallet transactions
Use `create` to add a new wallet transactions.
**Example:**
```dotnet
var newData = { /* "TransactionType": "debit",
"Amount": faker.Random.Float(1, 100),
"Description": faker.Lorem.Sentence(),
"ReferenceOrderId": "{{REFERENCE_ORDER_ID}}",
"PaymentMethod": "wallet",
"TransactionStatus": "pending",
 */ };
var response = await sdk.wallet_transactions.Create(newData);
Console.WriteLine($"Created: response.Data");

```
### Getting a wallet transactions by ID
Use `getById` to retrieve a wallet transactions by its ID.
**Example:**
```dotnet
var response = await sdk.wallet_transactions.GetById(wallet_transactionsId);
Console.WriteLine($"wallet_transactions Details: response.Data");

```
### Searching for wallet transactions
Use `search` to find wallet transactions using filters.
**Example:**
```dotnet
var queryParams = { /* "TransactionType": "debit",
"Amount": faker.Random.Float(1, 100),
"Description": faker.Lorem.Sentence(),
"ReferenceOrderId": "{{REFERENCE_ORDER_ID}}",
"PaymentMethod": "card",
"TransactionStatus": "refunded",
 */ };
var response = await sdk.wallet_transactions.Search(queryParams);
Console.WriteLine($"Search Results: response.Data");

```
### Updating a wallet transactions
Use `update` to modify an existing wallet_transactions.
**Example:**
```dotnet
var updatedData = { /* "TransactionType": "debit",
"Amount": faker.Random.Float(1, 100),
"Description": faker.Lorem.Sentence(),
"ReferenceOrderId": "{{REFERENCE_ORDER_ID}}",
"PaymentMethod": "wallet",
"TransactionStatus": "pending",
 */ };
var response = await sdk.wallet_transactions.Update(wallet_transactionsId, updatedData);
Console.WriteLine($"Updated: response.Data");

```
### Deleting a wallet transactions
Use `delete` to remove a wallet transactions by its ID.
**Example:**
```dotnet
var response = await sdk.wallet_transactions.Delete(wallet_transactionsId);
Console.WriteLine($"wallet_transactions Deleted: response");

```
