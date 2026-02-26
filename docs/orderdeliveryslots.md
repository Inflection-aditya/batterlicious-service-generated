# OrderDeliverySlots Module Documentation

<a id="module-description"></a>
## 📋 Module Description

The OrderDeliverySlots module manages orderdeliveryslots functionality in the application.

It handles orderdeliveryslots creation, retrieval, updates, and deletion operations.


Each orderdeliveryslots contains information about bookedat


<a id="files"></a>
## 📂 Files

| Sr.No | File Type | File Path | Description |
|-------|-----------|-----------|-------------|
| 1 | Controller | [`src/api/order.delivery.slots/order.delivery.slots.controller.ts`](../src/api/order.delivery.slots/order.delivery.slots.controller.ts) | Main controller handling orderdeliveryslots endpoints |
| 2 | Routes | [`src/api/order.delivery.slots/order.delivery.slots.routes.ts`](../src/api/order.delivery.slots/order.delivery.slots.routes.ts) | API route definitions for orderdeliveryslots |
| 3 | Service | [`src/database/typeorm/services/order.delivery.slots.service.ts`](../src/database/typeorm/services/order.delivery.slots.service.ts) | Business logic for orderdeliveryslots operations |
| 4 | Entity | [`src/database/typeorm/models/order.delivery.slots.entity.ts`](../src/database/typeorm/models/order.delivery.slots.entity.ts) | OrderDeliverySlots entity definition |

**Base Route**: `/api/v1/order-delivery-slots`

<a id="database-schema"></a>
## 🗄️ Database Schema

<a id="database-table-structure"></a>
### Database Table Structure

```sql
CREATE TABLE order_delivery_slots (
    BookedAt DATETIME NOT NULL
);
```

<a id="domain-types"></a>
## 📝 Domain Types
You can find the domain types in the following file:
[`OrderDeliverySlots domain types - Create & Update models, Search filters`](../src/domain.types/order.delivery.slots.performance.types.ts)

<a id="api-endpoints"></a>
## 📊 API Endpoints

| Method | Endpoint | Description | Authentication | Authorization | Request Body |
|--------|----------|-------------|----------------|---------------|--------------|
| POST | `/api/v1/order-delivery-slots/create` | Create a new orderdeliveryslots | Yes | Public | CreateOrderDeliverySlotsDto |
| GET | `/api/v1/order-delivery-slots/search` | Search/filter orderdeliveryslotss | Yes | Public | - |
| GET | `/api/v1/order-delivery-slots/:id` | Get orderdeliveryslots by ID | Yes | Public | - |
| PUT | `/api/v1/order-delivery-slots/:id` | Update orderdeliveryslots | Yes | Public | UpdateOrderDeliverySlotsDto |
| DELETE | `/api/v1/order-delivery-slots/:id` | Delete orderdeliveryslots | Yes | Authenticated | - |

<a id="response-examples"></a>
## 🔄 Response Examples

<a id="successful-orderdeliveryslots-creation"></a>
### Successful OrderDeliverySlots Creation
```json
{
  "success": true,
  "message": "OrderDeliverySlots created successfully.",
  "data": {
    "OrderDeliverySlots": {
      "BookedAt": "2026-02-26T15:33:23.019Z"
    }
  },
  "timestamp": "2026-02-26T15:33:23.020Z"
}
```

<a id="error-response"></a>
### Error Response
```json
{
  "success": false,
  "message": "OrderDeliverySlots not found",
  "error": {
    "code": 404,
    "details": "The requested orderdeliveryslots could not be found"
  },
  "timestamp": "2026-02-26T15:33:23.020Z"
}
```
---
