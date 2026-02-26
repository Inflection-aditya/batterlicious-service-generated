# DeliverySlots Module Documentation

<a id="module-description"></a>
## 📋 Module Description

The DeliverySlots module manages deliveryslots functionality in the application.

It handles deliveryslots creation, retrieval, updates, and deletion operations.


Each deliveryslots contains information about slotdate, starttime, endtime, maxorders, currentorders


<a id="files"></a>
## 📂 Files

| Sr.No | File Type | File Path | Description |
|-------|-----------|-----------|-------------|
| 1 | Controller | [`src/api/delivery.slots/delivery.slots.controller.ts`](../src/api/delivery.slots/delivery.slots.controller.ts) | Main controller handling deliveryslots endpoints |
| 2 | Routes | [`src/api/delivery.slots/delivery.slots.routes.ts`](../src/api/delivery.slots/delivery.slots.routes.ts) | API route definitions for deliveryslots |
| 3 | Service | [`src/database/typeorm/services/delivery.slots.service.ts`](../src/database/typeorm/services/delivery.slots.service.ts) | Business logic for deliveryslots operations |
| 4 | Entity | [`src/database/typeorm/models/delivery.slots.entity.ts`](../src/database/typeorm/models/delivery.slots.entity.ts) | DeliverySlots entity definition |

**Base Route**: `/api/v1/delivery-slots`

<a id="database-schema"></a>
## 🗄️ Database Schema

<a id="database-table-structure"></a>
### Database Table Structure

```sql
CREATE TABLE delivery_slots (
    SlotDate DATETIME NOT NULL,
    StartTime DATETIME NOT NULL,
    EndTime DATETIME NOT NULL,
    MaxOrders INT NOT NULL,
    CurrentOrders INT NOT NULL,
    IsAvailable BOOLEAN NOT NULL,
    SlotName VARCHAR(255) NOT NULL
);
```

<a id="domain-types"></a>
## 📝 Domain Types
You can find the domain types in the following file:
[`DeliverySlots domain types - Create & Update models, Search filters`](../src/domain.types/delivery.slots.performance.types.ts)

<a id="api-endpoints"></a>
## 📊 API Endpoints

| Method | Endpoint | Description | Authentication | Authorization | Request Body |
|--------|----------|-------------|----------------|---------------|--------------|
| POST | `/api/v1/delivery-slots/create` | Create a new deliveryslots | Yes | Public | CreateDeliverySlotsDto |
| GET | `/api/v1/delivery-slots/search` | Search/filter deliveryslotss | Yes | Public | - |
| GET | `/api/v1/delivery-slots/:id` | Get deliveryslots by ID | Yes | Public | - |
| PUT | `/api/v1/delivery-slots/:id` | Update deliveryslots | Yes | Public | UpdateDeliverySlotsDto |
| DELETE | `/api/v1/delivery-slots/:id` | Delete deliveryslots | Yes | Authenticated | - |

<a id="response-examples"></a>
## 🔄 Response Examples

<a id="successful-deliveryslots-creation"></a>
### Successful DeliverySlots Creation
```json
{
  "success": true,
  "message": "DeliverySlots created successfully.",
  "data": {
    "DeliverySlots": {
      "SlotDate": "2026-02-26T15:33:23.019Z",
      "StartTime": "2026-02-26T15:33:23.019Z",
      "EndTime": "2026-02-26T15:33:23.019Z",
      "MaxOrders": 123,
      "CurrentOrders": 123,
      "IsAvailable": true,
      "SlotName": "Example Name"
    }
  },
  "timestamp": "2026-02-26T15:33:23.019Z"
}
```

<a id="error-response"></a>
### Error Response
```json
{
  "success": false,
  "message": "DeliverySlots not found",
  "error": {
    "code": 404,
    "details": "The requested deliveryslots could not be found"
  },
  "timestamp": "2026-02-26T15:33:23.019Z"
}
```
---
