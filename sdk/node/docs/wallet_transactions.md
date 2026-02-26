# WalletTransactions SDK Documentation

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
```typescript
const newData = { /* "TransactionType": "credit",
"Amount": faker.number.float({ min: 1, max: 100 }),
"Description": faker.lorem.words(3),
"ReferenceOrderId": "{{REFERENCE_ORDER_ID}}",
"PaymentMethod": "upi",
"TransactionStatus": "pending",
 */ };
const response = await sdk.wallet_transactions.create(newData);
console.log('Created:', response.data);
```

### Getting a wallet transactions by ID
Use `getById` to retrieve a wallet transactions by its ID.

**Example:**
```typescript
const response = await sdk.wallet_transactions.getById(wallet_transactionsId);
console.log('wallet_transactions Details:', response.data);
```

### Searching for wallet transactions
Use `search` to find wallet transactions using filters.

**Example:**
```typescript
const queryParams = { /* "TransactionType": "debit",
"Amount": faker.number.float({ min: 1, max: 100 }),
"Description": faker.lorem.words(3),
"ReferenceOrderId": "{{REFERENCE_ORDER_ID}}",
"PaymentMethod": "cash",
"TransactionStatus": "pending",
 */ };
const response = await sdk.wallet_transactions.search(queryParams);
console.log('Search Results:', response.data);
```

### Updating a wallet transactions
Use `update` to modify an existing wallet_transactions.

**Example:**
```typescript
const updatedData = { /* "TransactionType": "credit",
"Amount": faker.number.float({ min: 1, max: 100 }),
"Description": faker.lorem.words(3),
"ReferenceOrderId": "{{REFERENCE_ORDER_ID}}",
"PaymentMethod": "upi",
"TransactionStatus": "pending",
 */ };
const response = await sdk.wallet_transactions.update(wallet_transactionsId, updatedData);
console.log('Updated:', response.data);
```

### Deleting a wallet transactions
Use `delete` to remove a wallet transactions by its ID.

**Example:**
```typescript
const response = await sdk.wallet_transactions.delete(wallet_transactionsId);
console.log('wallet_transactions Deleted:', response);
```
