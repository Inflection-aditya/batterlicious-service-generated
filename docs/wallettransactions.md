# WalletTransactions Module Documentation

<a id="module-description"></a>
## 📋 Module Description

The WalletTransactions module manages wallettransactions functionality in the application.

It handles wallettransactions creation, retrieval, updates, and deletion operations.


Each wallettransactions contains information about transactiontype, amount, description, referenceorderid, paymentmethod


<a id="files"></a>
## 📂 Files

| Sr.No | File Type | File Path | Description |
|-------|-----------|-----------|-------------|
| 1 | Controller | [`src/api/wallet.transactions/wallet.transactions.controller.ts`](../src/api/wallet.transactions/wallet.transactions.controller.ts) | Main controller handling wallettransactions endpoints |
| 2 | Routes | [`src/api/wallet.transactions/wallet.transactions.routes.ts`](../src/api/wallet.transactions/wallet.transactions.routes.ts) | API route definitions for wallettransactions |
| 3 | Service | [`src/database/typeorm/services/wallet.transactions.service.ts`](../src/database/typeorm/services/wallet.transactions.service.ts) | Business logic for wallettransactions operations |
| 4 | Entity | [`src/database/typeorm/models/wallet.transactions.entity.ts`](../src/database/typeorm/models/wallet.transactions.entity.ts) | WalletTransactions entity definition |

**Base Route**: `/api/v1/wallet-transactions`

<a id="database-schema"></a>
## 🗄️ Database Schema

<a id="database-table-structure"></a>
### Database Table Structure

```sql
CREATE TABLE wallet_transactions (
    TransactionType VARCHAR(50) NOT NULL,
    Amount FLOAT NOT NULL,
    Description TEXT NOT NULL,
    ReferenceOrderId VARCHAR(255) NOT NULL,
    PaymentMethod VARCHAR(50) NOT NULL,
    TransactionStatus VARCHAR(50) NOT NULL,
    FOREIGN KEY (ReferenceOrderId) REFERENCES ReferenceOrder(id)
);
```

<a id="domain-types"></a>
## 📝 Domain Types
You can find the domain types in the following file:
[`WalletTransactions domain types - Create & Update models, Search filters`](../src/domain.types/wallet.transactions.performance.types.ts)

<a id="api-endpoints"></a>
## 📊 API Endpoints

| Method | Endpoint | Description | Authentication | Authorization | Request Body |
|--------|----------|-------------|----------------|---------------|--------------|
| POST | `/api/v1/wallet-transactions/create` | Create a new wallettransactions | Yes | Public | CreateWalletTransactionsDto |
| GET | `/api/v1/wallet-transactions/search` | Search/filter wallettransactionss | Yes | Public | - |
| GET | `/api/v1/wallet-transactions/:id` | Get wallettransactions by ID | Yes | Public | - |
| PUT | `/api/v1/wallet-transactions/:id` | Update wallettransactions | Yes | Public | UpdateWalletTransactionsDto |
| DELETE | `/api/v1/wallet-transactions/:id` | Delete wallettransactions | Yes | Authenticated | - |

<a id="response-examples"></a>
## 🔄 Response Examples

<a id="successful-wallettransactions-creation"></a>
### Successful WalletTransactions Creation
```json
{
  "success": true,
  "message": "WalletTransactions created successfully.",
  "data": {
    "WalletTransactions": {
      "TransactionType": "credit",
      "Amount": 99.99,
      "Description": "This is an example description",
      "ReferenceOrderId": "example-value",
      "PaymentMethod": "cash",
      "TransactionStatus": "pending"
    }
  },
  "timestamp": "2026-02-26T15:33:23.017Z"
}
```

<a id="error-response"></a>
### Error Response
```json
{
  "success": false,
  "message": "WalletTransactions not found",
  "error": {
    "code": 404,
    "details": "The requested wallettransactions could not be found"
  },
  "timestamp": "2026-02-26T15:33:23.017Z"
}
```
---
