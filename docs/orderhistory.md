# OrderHistory Module Documentation

<a id="module-description"></a>
## 📋 Module Description

The OrderHistory module manages orderhistory functionality in the application.

It handles orderhistory creation, retrieval, updates, and deletion operations.


Each orderhistory contains information about status, previousstatus, statusnote, updatedby


<a id="files"></a>
## 📂 Files

| Sr.No | File Type | File Path | Description |
|-------|-----------|-----------|-------------|
| 1 | Controller | [`src/api/order.history/order.history.controller.ts`](../src/api/order.history/order.history.controller.ts) | Main controller handling orderhistory endpoints |
| 2 | Routes | [`src/api/order.history/order.history.routes.ts`](../src/api/order.history/order.history.routes.ts) | API route definitions for orderhistory |
| 3 | Service | [`src/database/typeorm/services/order.history.service.ts`](../src/database/typeorm/services/order.history.service.ts) | Business logic for orderhistory operations |
| 4 | Entity | [`src/database/typeorm/models/order.history.entity.ts`](../src/database/typeorm/models/order.history.entity.ts) | OrderHistory entity definition |

**Base Route**: `/api/v1/order-histories`

<a id="database-schema"></a>
## 🗄️ Database Schema

<a id="database-table-structure"></a>
### Database Table Structure

```sql
CREATE TABLE order_histories (
    Status VARCHAR(255) NOT NULL,
    PreviousStatus VARCHAR(255) NOT NULL,
    StatusNote VARCHAR(255) NOT NULL,
    UpdatedBy VARCHAR(255) NOT NULL
);
```

<a id="domain-types"></a>
## 📝 Domain Types
You can find the domain types in the following file:
[`OrderHistory domain types - Create & Update models, Search filters`](../src/domain.types/order.history.performance.types.ts)

<a id="api-endpoints"></a>
## 📊 API Endpoints

| Method | Endpoint | Description | Authentication | Authorization | Request Body |
|--------|----------|-------------|----------------|---------------|--------------|
| POST | `/api/v1/order-histories/create` | Create a new orderhistory | Yes | Public | CreateOrderHistoryDto |
| GET | `/api/v1/order-histories/search` | Search/filter orderhistorys | Yes | Public | - |
| GET | `/api/v1/order-histories/:id` | Get orderhistory by ID | Yes | Public | - |
| PUT | `/api/v1/order-histories/:id` | Update orderhistory | Yes | Public | UpdateOrderHistoryDto |
| DELETE | `/api/v1/order-histories/:id` | Delete orderhistory | Yes | Authenticated | - |

<a id="response-examples"></a>
## 🔄 Response Examples

<a id="successful-orderhistory-creation"></a>
### Successful OrderHistory Creation
```json
{
  "success": true,
  "message": "OrderHistory created successfully.",
  "data": {
    "OrderHistory": {
      "Status": true,
      "PreviousStatus": true,
      "StatusNote": true,
      "UpdatedBy": "2026-02-26T15:33:23.023Z"
    }
  },
  "timestamp": "2026-02-26T15:33:23.023Z"
}
```

<a id="error-response"></a>
### Error Response
```json
{
  "success": false,
  "message": "OrderHistory not found",
  "error": {
    "code": 404,
    "details": "The requested orderhistory could not be found"
  },
  "timestamp": "2026-02-26T15:33:23.023Z"
}
```
---
