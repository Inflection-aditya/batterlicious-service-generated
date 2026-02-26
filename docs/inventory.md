# Inventory Module Documentation

<a id="module-description"></a>
## 📋 Module Description

The Inventory module manages inventory functionality in the application.

It handles inventory creation, retrieval, updates, and deletion operations.


Each inventory contains information about changetype, quantitychange, quantitybefore, quantityafter, referencetype


<a id="files"></a>
## 📂 Files

| Sr.No | File Type | File Path | Description |
|-------|-----------|-----------|-------------|
| 1 | Controller | [`src/api/inventory/inventory.controller.ts`](../src/api/inventory/inventory.controller.ts) | Main controller handling inventory endpoints |
| 2 | Routes | [`src/api/inventory/inventory.routes.ts`](../src/api/inventory/inventory.routes.ts) | API route definitions for inventory |
| 3 | Service | [`src/database/typeorm/services/inventory.service.ts`](../src/database/typeorm/services/inventory.service.ts) | Business logic for inventory operations |
| 4 | Entity | [`src/database/typeorm/models/inventory.entity.ts`](../src/database/typeorm/models/inventory.entity.ts) | Inventory entity definition |

**Base Route**: `/api/v1/inventories`

<a id="database-schema"></a>
## 🗄️ Database Schema

<a id="database-table-structure"></a>
### Database Table Structure

```sql
CREATE TABLE inventories (
    ChangeType VARCHAR(50) NOT NULL,
    QuantityChange INT NOT NULL,
    QuantityBefore INT NOT NULL,
    QuantityAfter INT NOT NULL,
    ReferenceType VARCHAR(50) NOT NULL,
    Notes VARCHAR(255) NOT NULL
);
```

<a id="domain-types"></a>
## 📝 Domain Types
You can find the domain types in the following file:
[`Inventory domain types - Create & Update models, Search filters`](../src/domain.types/inventory.performance.types.ts)

<a id="api-endpoints"></a>
## 📊 API Endpoints

| Method | Endpoint | Description | Authentication | Authorization | Request Body |
|--------|----------|-------------|----------------|---------------|--------------|
| POST | `/api/v1/inventories/create` | Create a new inventory | Yes | Public | CreateInventoryDto |
| GET | `/api/v1/inventories/search` | Search/filter inventorys | Yes | Public | - |
| GET | `/api/v1/inventories/:id` | Get inventory by ID | Yes | Public | - |
| PUT | `/api/v1/inventories/:id` | Update inventory | Yes | Public | UpdateInventoryDto |
| DELETE | `/api/v1/inventories/:id` | Delete inventory | Yes | Authenticated | - |

<a id="response-examples"></a>
## 🔄 Response Examples

<a id="successful-inventory-creation"></a>
### Successful Inventory Creation
```json
{
  "success": true,
  "message": "Inventory created successfully.",
  "data": {
    "Inventory": {
      "ChangeType": "StockIn",
      "QuantityChange": 5,
      "QuantityBefore": 5,
      "QuantityAfter": 5,
      "ReferenceType": "Order",
      "Notes": "example-value"
    }
  },
  "timestamp": "2026-02-26T15:33:23.029Z"
}
```

<a id="error-response"></a>
### Error Response
```json
{
  "success": false,
  "message": "Inventory not found",
  "error": {
    "code": 404,
    "details": "The requested inventory could not be found"
  },
  "timestamp": "2026-02-26T15:33:23.029Z"
}
```
---
