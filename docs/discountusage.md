# DiscountUsage Module Documentation

<a id="module-description"></a>
## 📋 Module Description

The DiscountUsage module manages discountusage functionality in the application.

It handles discountusage creation, retrieval, updates, and deletion operations.


Each discountusage contains information about discountamount, usedat


<a id="files"></a>
## 📂 Files

| Sr.No | File Type | File Path | Description |
|-------|-----------|-----------|-------------|
| 1 | Controller | [`src/api/discount.usage/discount.usage.controller.ts`](../src/api/discount.usage/discount.usage.controller.ts) | Main controller handling discountusage endpoints |
| 2 | Routes | [`src/api/discount.usage/discount.usage.routes.ts`](../src/api/discount.usage/discount.usage.routes.ts) | API route definitions for discountusage |
| 3 | Service | [`src/database/typeorm/services/discount.usage.service.ts`](../src/database/typeorm/services/discount.usage.service.ts) | Business logic for discountusage operations |
| 4 | Entity | [`src/database/typeorm/models/discount.usage.entity.ts`](../src/database/typeorm/models/discount.usage.entity.ts) | DiscountUsage entity definition |

**Base Route**: `/api/v1/discount-usages`

<a id="database-schema"></a>
## 🗄️ Database Schema

<a id="database-table-structure"></a>
### Database Table Structure

```sql
CREATE TABLE discount_usages (
    DiscountAmount FLOAT NOT NULL,
    UsedAt DATETIME NOT NULL
);
```

<a id="domain-types"></a>
## 📝 Domain Types
You can find the domain types in the following file:
[`DiscountUsage domain types - Create & Update models, Search filters`](../src/domain.types/discount.usage.performance.types.ts)

<a id="api-endpoints"></a>
## 📊 API Endpoints

| Method | Endpoint | Description | Authentication | Authorization | Request Body |
|--------|----------|-------------|----------------|---------------|--------------|
| POST | `/api/v1/discount-usages/create` | Create a new discountusage | Yes | Public | CreateDiscountUsageDto |
| GET | `/api/v1/discount-usages/search` | Search/filter discountusages | Yes | Public | - |
| GET | `/api/v1/discount-usages/:id` | Get discountusage by ID | Yes | Public | - |
| PUT | `/api/v1/discount-usages/:id` | Update discountusage | Yes | Public | UpdateDiscountUsageDto |
| DELETE | `/api/v1/discount-usages/:id` | Delete discountusage | Yes | Authenticated | - |

<a id="response-examples"></a>
## 🔄 Response Examples

<a id="successful-discountusage-creation"></a>
### Successful DiscountUsage Creation
```json
{
  "success": true,
  "message": "DiscountUsage created successfully.",
  "data": {
    "DiscountUsage": {
      "DiscountAmount": 99.99,
      "UsedAt": "2026-02-26T15:33:23.031Z"
    }
  },
  "timestamp": "2026-02-26T15:33:23.031Z"
}
```

<a id="error-response"></a>
### Error Response
```json
{
  "success": false,
  "message": "DiscountUsage not found",
  "error": {
    "code": 404,
    "details": "The requested discountusage could not be found"
  },
  "timestamp": "2026-02-26T15:33:23.031Z"
}
```
---
