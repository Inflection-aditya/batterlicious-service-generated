# ProductCategories Module Documentation

<a id="module-description"></a>
## 📋 Module Description

The ProductCategories module manages productcategories functionality in the application.

It handles productcategories creation, retrieval, updates, and deletion operations.


Each productcategories contains information about categoryname, categoryimage, isactive


<a id="files"></a>
## 📂 Files

| Sr.No | File Type | File Path | Description |
|-------|-----------|-----------|-------------|
| 1 | Controller | [`src/api/product.categories/product.categories.controller.ts`](../src/api/product.categories/product.categories.controller.ts) | Main controller handling productcategories endpoints |
| 2 | Routes | [`src/api/product.categories/product.categories.routes.ts`](../src/api/product.categories/product.categories.routes.ts) | API route definitions for productcategories |
| 3 | Service | [`src/database/typeorm/services/product.categories.service.ts`](../src/database/typeorm/services/product.categories.service.ts) | Business logic for productcategories operations |
| 4 | Entity | [`src/database/typeorm/models/product.categories.entity.ts`](../src/database/typeorm/models/product.categories.entity.ts) | ProductCategories entity definition |

**Base Route**: `/api/v1/product-categories`

<a id="database-schema"></a>
## 🗄️ Database Schema

<a id="database-table-structure"></a>
### Database Table Structure

```sql
CREATE TABLE product_categories (
    CategoryName TEXT NOT NULL,
    CategoryImage TEXT NOT NULL,
    IsActive BOOLEAN NOT NULL
);
```

<a id="domain-types"></a>
## 📝 Domain Types
You can find the domain types in the following file:
[`ProductCategories domain types - Create & Update models, Search filters`](../src/domain.types/product.categories.performance.types.ts)

<a id="api-endpoints"></a>
## 📊 API Endpoints

| Method | Endpoint | Description | Authentication | Authorization | Request Body |
|--------|----------|-------------|----------------|---------------|--------------|
| POST | `/api/v1/product-categories/create` | Create a new productcategories | Yes | Public | CreateProductCategoriesDto |
| GET | `/api/v1/product-categories/search` | Search/filter productcategoriess | Yes | Public | - |
| GET | `/api/v1/product-categories/:id` | Get productcategories by ID | Yes | Public | - |
| PUT | `/api/v1/product-categories/:id` | Update productcategories | Yes | Public | UpdateProductCategoriesDto |
| DELETE | `/api/v1/product-categories/:id` | Delete productcategories | Yes | Authenticated | - |

<a id="response-examples"></a>
## 🔄 Response Examples

<a id="successful-productcategories-creation"></a>
### Successful ProductCategories Creation
```json
{
  "success": true,
  "message": "ProductCategories created successfully.",
  "data": {
    "ProductCategories": {
      "CategoryName": "Example Name",
      "CategoryImage": "example-value",
      "IsActive": true
    }
  },
  "timestamp": "2026-02-26T15:33:23.009Z"
}
```

<a id="error-response"></a>
### Error Response
```json
{
  "success": false,
  "message": "ProductCategories not found",
  "error": {
    "code": 404,
    "details": "The requested productcategories could not be found"
  },
  "timestamp": "2026-02-26T15:33:23.009Z"
}
```
---
