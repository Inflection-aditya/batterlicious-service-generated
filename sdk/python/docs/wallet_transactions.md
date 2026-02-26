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
```python
new_data = { "TransactionType": "credit",
"Amount": faker.Random.Float(1, 100),
"Description": faker.Lorem.Words(2, 10),
"ReferenceOrderId": "{{REFERENCE_ORDER_ID}}",
"PaymentMethod": "card",
"TransactionStatus": "paid",
 }
response = await sdk.wallet_transactions.create(new_data)
print(f"Created: {response.data}")


```
### Getting a wallet transactions by ID
Use `getById` to retrieve a wallet transactions by its ID.
**Example:**
```python
response = await sdk.wallet_transactions.get_by_id(wallet_transactions_id)
print(f"wallet_transactions Details: {response.data}")


```
### Searching for wallet transactions
Use `search` to find wallet transactions using filters.
**Example:**
```python
query_params = { "TransactionType": "credit",
"Amount": faker.Random.Float(1, 100),
"Description": faker.Lorem.Words(2, 10),
"ReferenceOrderId": "{{REFERENCE_ORDER_ID}}",
"PaymentMethod": "card",
"TransactionStatus": "refunded",
 }
response = await sdk.wallet_transactions.search(query_params)
print(f"Search Results: {response.data}")


```
### Updating a wallet transactions
Use `update` to modify an existing wallet_transactions.
**Example:**
```python
updated_data = { "TransactionType": "credit",
"Amount": faker.Random.Float(1, 100),
"Description": faker.Lorem.Words(2, 10),
"ReferenceOrderId": "{{REFERENCE_ORDER_ID}}",
"PaymentMethod": "card",
"TransactionStatus": "paid",
 }
response = await sdk.wallet_transactions.update(wallet_transactions_id, updated_data)
print(f"Updated: {response.data}")


```
### Deleting a wallet transactions
Use `delete` to remove a wallet transactions by its ID.
**Example:**
```python
response = await sdk.wallet_transactions.delete(wallet_transactions_id)
print(f"wallet_transactions Deleted: {response}")


```
