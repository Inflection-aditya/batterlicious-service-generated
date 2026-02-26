# ProductVariants Module Documentation

<a id="module-description"></a>
## 📋 Module Description

The ProductVariants module manages productvariants functionality in the application.

It handles productvariants creation, retrieval, updates, and deletion operations.


Each productvariants contains information about variantname, varianttype, priceadjustments, stockquantity


<a id="files"></a>
## 📂 Files

| Sr.No | File Type | File Path | Description |
|-------|-----------|-----------|-------------|
| 1 | Controller | [`src/api/product.variants/product.variants.controller.ts`](../src/api/product.variants/product.variants.controller.ts) | Main controller handling productvariants endpoints |
| 2 | Routes | [`src/api/product.variants/product.variants.routes.ts`](../src/api/product.variants/product.variants.routes.ts) | API route definitions for productvariants |
| 3 | Service | [`src/database/typeorm/services/product.variants.service.ts`](../src/database/typeorm/services/product.variants.service.ts) | Business logic for productvariants operations |
| 4 | Entity | [`src/database/typeorm/models/product.variants.entity.ts`](../src/database/typeorm/models/product.variants.entity.ts) | ProductVariants entity definition |

**Base Route**: `/api/v1/product-variants`

<a id="database-schema"></a>
## 🗄️ Database Schema

<a id="database-table-structure"></a>
### Database Table Structure

```sql
CREATE TABLE product_variants (
    VariantName VARCHAR(255) NOT NULL,
    VariantType VARCHAR(255) NOT NULL,
    PriceAdjustments VARCHAR(255) NOT NULL,
    StockQuantity INT NOT NULL
);
```

<a id="domain-types"></a>
## 📝 Domain Types
You can find the domain types in the following file:
[`ProductVariants domain types - Create & Update models, Search filters`](../src/domain.types/product.variants.performance.types.ts)

<a id="api-endpoints"></a>
## 📊 API Endpoints

| Method | Endpoint | Description | Authentication | Authorization | Request Body |
|--------|----------|-------------|----------------|---------------|--------------|
| POST | `/api/v1/product-variants/create` | Create a new productvariants | Yes | Public | CreateProductVariantsDto |
| GET | `/api/v1/product-variants/search` | Search/filter productvariantss | Yes | Public | - |
| GET | `/api/v1/product-variants/:id` | Get productvariants by ID | Yes | Public | - |
| PUT | `/api/v1/product-variants/:id` | Update productvariants | Yes | Public | UpdateProductVariantsDto |
| DELETE | `/api/v1/product-variants/:id` | Delete productvariants | Yes | Authenticated | - |

<a id="response-examples"></a>
## 🔄 Response Examples

<a id="successful-productvariants-creation"></a>
### Successful ProductVariants Creation
```json
{
  "success": true,
  "message": "ProductVariants created successfully.",
  "data": {
    "ProductVariants": {
      "VariantName": "Example Name",
      "VariantType": "example-value",
      "PriceAdjustments": 99.99,
      "StockQuantity": 5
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
  "message": "ProductVariants not found",
  "error": {
    "code": 404,
    "details": "The requested productvariants could not be found"
  },
  "timestamp": "2026-02-26T15:33:23.028Z"
}
```
---
