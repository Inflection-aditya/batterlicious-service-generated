# DeliveryCharges Module Documentation

<a id="module-description"></a>
## 📋 Module Description

The DeliveryCharges module manages deliverycharges functionality in the application.

It handles deliverycharges creation, retrieval, updates, and deletion operations.

Each deliverycharges contains information about servicetype, mindistance, maxdistance, basecharge, perkmcharge


<a id="files"></a>
## 📂 Files

| Sr.No | File Type | File Path | Description |
|-------|-----------|-----------|-------------|
| 1 | Controller | [`src/api/delivery.charges/delivery.charges.controller.ts`](../src/api/delivery.charges/delivery.charges.controller.ts) | Main controller handling deliverycharges endpoints |
| 2 | Routes | [`src/api/delivery.charges/delivery.charges.routes.ts`](../src/api/delivery.charges/delivery.charges.routes.ts) | API route definitions for deliverycharges |
| 3 | Service | [`src/database/typeorm/services/delivery.charges.service.ts`](../src/database/typeorm/services/delivery.charges.service.ts) | Business logic for deliverycharges operations |
| 4 | Entity | [`src/database/typeorm/models/delivery.charges.entity.ts`](../src/database/typeorm/models/delivery.charges.entity.ts) | DeliveryCharges entity definition |

**Base Route**: `/api/v1/delivery-charges`

<a id="database-schema"></a>
## 🗄️ Database Schema

<a id="database-table-structure"></a>
### Database Table Structure

```sql
CREATE TABLE delivery_charges (
    ServiceType VARCHAR(255) NOT NULL,
    MinDistance INT NOT NULL,
    MaxDistance INT NOT NULL,
    BaseCharge FLOAT NOT NULL,
    PerKmCharge FLOAT NOT NULL
);
```

<a id="domain-types"></a>
## 📝 Domain Types
You can find the domain types in the following file:
[`DeliveryCharges domain types - Create & Update models, Search filters`](../src/domain.types/delivery.charges.performance.types.ts)

<a id="api-endpoints"></a>
## 📊 API Endpoints

| Method | Endpoint | Description | Authentication | Authorization | Request Body |
|--------|----------|-------------|----------------|---------------|--------------|
| POST | `/api/v1/delivery-charges/create` | Create a new deliverycharges | Yes | Public | CreateDeliveryChargesDto |
| GET | `/api/v1/delivery-charges/search` | Search/filter deliverychargess | Yes | Public | - |
| GET | `/api/v1/delivery-charges/:id` | Get deliverycharges by ID | Yes | Public | - |
| PUT | `/api/v1/delivery-charges/:id` | Update deliverycharges | Yes | Public | UpdateDeliveryChargesDto |
| DELETE | `/api/v1/delivery-charges/:id` | Delete deliverycharges | Yes | Authenticated | - |

<a id="response-examples"></a>
## 🔄 Response Examples

<a id="successful-deliverycharges-creation"></a>
### Successful DeliveryCharges Creation
```json
{
  "success": true,
  "message": "DeliveryCharges created successfully.",
  "data": {
    "DeliveryCharges": {
      "ServiceType": "example-value",
      "MinDistance": 123,
      "MaxDistance": 123,
      "BaseCharge": 123.45,
      "PerKmCharge": 123.45
    }
  },
  "timestamp": "2026-02-26T15:33:23.028Z"
}
```

<a id="error-response"></a>
### Error Response
```json
{
  "success": false,
  "message": "DeliveryCharges not found",
  "error": {
    "code": 404,
    "details": "The requested deliverycharges could not be found"
  },
  "timestamp": "2026-02-26T15:33:23.028Z"
}
```
---
