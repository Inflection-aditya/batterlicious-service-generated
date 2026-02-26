# OrderItems Module Documentation

<a id="module-description"></a>
## 📋 Module Description

The OrderItems module manages orderitems functionality in the application.

It handles orderitems creation, retrieval, updates, and deletion operations.


Each orderitems contains information about quantity, unitprice, totalprice, itemname


<a id="files"></a>
## 📂 Files

| Sr.No | File Type | File Path | Description |
|-------|-----------|-----------|-------------|
| 1 | Controller | [`src/api/order.items/order.items.controller.ts`](../src/api/order.items/order.items.controller.ts) | Main controller handling orderitems endpoints |
| 2 | Routes | [`src/api/order.items/order.items.routes.ts`](../src/api/order.items/order.items.routes.ts) | API route definitions for orderitems |
| 3 | Service | [`src/database/typeorm/services/order.items.service.ts`](../src/database/typeorm/services/order.items.service.ts) | Business logic for orderitems operations |
| 4 | Entity | [`src/database/typeorm/models/order.items.entity.ts`](../src/database/typeorm/models/order.items.entity.ts) | OrderItems entity definition |

**Base Route**: `/api/v1/order-items`

<a id="database-schema"></a>
## 🗄️ Database Schema

<a id="database-table-structure"></a>
### Database Table Structure

```sql
CREATE TABLE order_items (
    Quantity INT NOT NULL,
    UnitPrice FLOAT NOT NULL,
    TotalPrice FLOAT NOT NULL,
    ItemName VARCHAR(255) NOT NULL
);
```

<a id="domain-types"></a>
## 📝 Domain Types
You can find the domain types in the following file:
[`OrderItems domain types - Create & Update models, Search filters`](../src/domain.types/order.items.performance.types.ts)

<a id="api-endpoints"></a>
## 📊 API Endpoints

| Method | Endpoint | Description | Authentication | Authorization | Request Body |
|--------|----------|-------------|----------------|---------------|--------------|
| POST | `/api/v1/order-items/create` | Create a new orderitems | Yes | Public | CreateOrderItemsDto |
| GET | `/api/v1/order-items/search` | Search/filter orderitemss | Yes | Public | - |
| GET | `/api/v1/order-items/:id` | Get orderitems by ID | Yes | Public | - |
| PUT | `/api/v1/order-items/:id` | Update orderitems | Yes | Public | UpdateOrderItemsDto |
| DELETE | `/api/v1/order-items/:id` | Delete orderitems | Yes | Authenticated | - |

<a id="response-examples"></a>
## 🔄 Response Examples

<a id="successful-orderitems-creation"></a>
### Successful OrderItems Creation
```json
{
  "success": true,
  "message": "OrderItems created successfully.",
  "data": {
    "OrderItems": {
      "Quantity": 5,
      "UnitPrice": 99.99,
      "TotalPrice": 99.99,
      "ItemName": "Example Name"
    }
  },
  "timestamp": "2026-02-26T15:33:23.014Z"
}
```

<a id="error-response"></a>
### Error Response
```json
{
  "success": false,
  "message": "OrderItems not found",
  "error": {
    "code": 404,
    "details": "The requested orderitems could not be found"
  },
  "timestamp": "2026-02-26T15:33:23.014Z"
}
```
---
