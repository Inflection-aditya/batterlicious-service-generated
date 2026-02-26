# DeliveryPartner Module Documentation

<a id="module-description"></a>
## 📋 Module Description

The DeliveryPartner module manages deliverypartner functionality in the application.

It handles deliverypartner creation, retrieval, updates, and deletion operations.


Each deliverypartner contains information about partnername, partnertype, phone, email, vehicletype


<a id="files"></a>
## 📂 Files

| Sr.No | File Type | File Path | Description |
|-------|-----------|-----------|-------------|
| 1 | Controller | [`src/api/delivery.partner/delivery.partner.controller.ts`](../src/api/delivery.partner/delivery.partner.controller.ts) | Main controller handling deliverypartner endpoints |
| 2 | Routes | [`src/api/delivery.partner/delivery.partner.routes.ts`](../src/api/delivery.partner/delivery.partner.routes.ts) | API route definitions for deliverypartner |
| 3 | Service | [`src/database/typeorm/services/delivery.partner.service.ts`](../src/database/typeorm/services/delivery.partner.service.ts) | Business logic for deliverypartner operations |
| 4 | Entity | [`src/database/typeorm/models/delivery.partner.entity.ts`](../src/database/typeorm/models/delivery.partner.entity.ts) | DeliveryPartner entity definition |

**Base Route**: `/api/v1/delivery-partners`

<a id="database-schema"></a>
## 🗄️ Database Schema

<a id="database-table-structure"></a>
### Database Table Structure

```sql
CREATE TABLE delivery_partners (
    PartnerName VARCHAR(255) NOT NULL,
    PartnerType VARCHAR(255) NOT NULL,
    Phone VARCHAR(255) NOT NULL,
    Email VARCHAR(255) NOT NULL,
    VehicleType VARCHAR(255) NOT NULL,
    VehicleNo VARCHAR(255) NOT NULL,
    LicenseNo VARCHAR(255) NOT NULL,
    CoverageAreas VARCHAR(255) NOT NULL,
    Rating INT NOT NULL
);
```

<a id="domain-types"></a>
## 📝 Domain Types
You can find the domain types in the following file:
[`DeliveryPartner domain types - Create & Update models, Search filters`](../src/domain.types/delivery.partner.performance.types.ts)

<a id="api-endpoints"></a>
## 📊 API Endpoints

| Method | Endpoint | Description | Authentication | Authorization | Request Body |
|--------|----------|-------------|----------------|---------------|--------------|
| POST | `/api/v1/delivery-partners/create` | Create a new deliverypartner | Yes | Public | CreateDeliveryPartnerDto |
| GET | `/api/v1/delivery-partners/search` | Search/filter deliverypartners | Yes | Public | - |
| GET | `/api/v1/delivery-partners/:id` | Get deliverypartner by ID | Yes | Public | - |
| PUT | `/api/v1/delivery-partners/:id` | Update deliverypartner | Yes | Public | UpdateDeliveryPartnerDto |
| DELETE | `/api/v1/delivery-partners/:id` | Delete deliverypartner | Yes | Authenticated | - |

<a id="response-examples"></a>
## 🔄 Response Examples

<a id="successful-deliverypartner-creation"></a>
### Successful DeliveryPartner Creation
```json
{
  "success": true,
  "message": "DeliveryPartner created successfully.",
  "data": {
    "DeliveryPartner": {
      "PartnerName": "Example Name",
      "PartnerType": "example-value",
      "Phone": "555-123-4567",
      "Email": "example@domain.com",
      "VehicleType": "example-value",
      "VehicleNo": "example-value",
      "LicenseNo": "example-value",
      "CoverageAreas": "example-value",
      "Rating": 123
    }
  },
  "timestamp": "2026-02-26T15:33:23.026Z"
}
```

<a id="error-response"></a>
### Error Response
```json
{
  "success": false,
  "message": "DeliveryPartner not found",
  "error": {
    "code": 404,
    "details": "The requested deliverypartner could not be found"
  },
  "timestamp": "2026-02-26T15:33:23.026Z"
}
```
---
