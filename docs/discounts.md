# Discounts Module Documentation

<a id="module-description"></a>
## 📋 Module Description

The Discounts module manages discounts functionality in the application.

It handles discounts creation, retrieval, updates, and deletion operations.


Each discounts contains information about discountname, discounttype, discountvalue, maxdiscountamount, minpurchaseamount


<a id="files"></a>
## 📂 Files

| Sr.No | File Type | File Path | Description |
|-------|-----------|-----------|-------------|
| 1 | Controller | [`src/api/discounts/discounts.controller.ts`](../src/api/discounts/discounts.controller.ts) | Main controller handling discounts endpoints |
| 2 | Routes | [`src/api/discounts/discounts.routes.ts`](../src/api/discounts/discounts.routes.ts) | API route definitions for discounts |
| 3 | Service | [`src/database/typeorm/services/discounts.service.ts`](../src/database/typeorm/services/discounts.service.ts) | Business logic for discounts operations |
| 4 | Entity | [`src/database/typeorm/models/discounts.entity.ts`](../src/database/typeorm/models/discounts.entity.ts) | Discounts entity definition |

**Base Route**: `/api/v1/discounts`

<a id="database-schema"></a>
## 🗄️ Database Schema

<a id="database-table-structure"></a>
### Database Table Structure

```sql
CREATE TABLE discounts (
    DiscountName VARCHAR(255) NOT NULL,
    DiscountType VARCHAR(50) NOT NULL,
    DiscountValue INT NOT NULL,
    MaxDiscountAmount FLOAT NOT NULL,
    MinPurchaseAmount FLOAT NOT NULL,
    ApplicableTo VARCHAR(255) NOT NULL,
    CounponCode VARCHAR(255) NOT NULL,
    UsageLimit INT NOT NULL,
    ValidFrom DATETIME NOT NULL,
    ValidTo VARCHAR(255) NOT NULL
);
```

<a id="domain-types"></a>
## 📝 Domain Types
You can find the domain types in the following file:
[`Discounts domain types - Create & Update models, Search filters`](../src/domain.types/discounts.performance.types.ts)

<a id="api-endpoints"></a>
## 📊 API Endpoints

| Method | Endpoint | Description | Authentication | Authorization | Request Body |
|--------|----------|-------------|----------------|---------------|--------------|
| POST | `/api/v1/discounts/create` | Create a new discounts | Yes | Public | CreateDiscountsDto |
| GET | `/api/v1/discounts/search` | Search/filter discountss | Yes | Public | - |
| GET | `/api/v1/discounts/:id` | Get discounts by ID | Yes | Public | - |
| PUT | `/api/v1/discounts/:id` | Update discounts | Yes | Public | UpdateDiscountsDto |
| DELETE | `/api/v1/discounts/:id` | Delete discounts | Yes | Authenticated | - |

<a id="response-examples"></a>
## 🔄 Response Examples

<a id="successful-discounts-creation"></a>
### Successful Discounts Creation
```json
{
  "success": true,
  "message": "Discounts created successfully.",
  "data": {
    "Discounts": {
      "DiscountName": "Example Name",
      "DiscountType": "Percentage",
      "DiscountValue": 5,
      "MaxDiscountAmount": 99.99,
      "MinPurchaseAmount": 99.99,
      "ApplicableTo": "example-value",
      "CounponCode": "example-value",
      "UsageLimit": 123,
      "ValidFrom": "2026-02-26T15:33:23.031Z",
      "ValidTo": "example-value"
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
  "message": "Discounts not found",
  "error": {
    "code": 404,
    "details": "The requested discounts could not be found"
  },
  "timestamp": "2026-02-26T15:33:23.031Z"
}
```
---
