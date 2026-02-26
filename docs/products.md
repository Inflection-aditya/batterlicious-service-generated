# Products Module Documentation

<a id="module-description"></a>
## 📋 Module Description

The Products module manages products functionality in the application.

It handles products creation, retrieval, updates, and deletion operations.


Each products contains information about productname, productdescription, productimage, price, isavailable


<a id="files"></a>
## 📂 Files

| Sr.No | File Type | File Path | Description |
|-------|-----------|-----------|-------------|
| 1 | Controller | [`src/api/products/products.controller.ts`](../src/api/products/products.controller.ts) | Main controller handling products endpoints |
| 2 | Routes | [`src/api/products/products.routes.ts`](../src/api/products/products.routes.ts) | API route definitions for products |
| 3 | Service | [`src/database/typeorm/services/products.service.ts`](../src/database/typeorm/services/products.service.ts) | Business logic for products operations |
| 4 | Entity | [`src/database/typeorm/models/products.entity.ts`](../src/database/typeorm/models/products.entity.ts) | Products entity definition |

**Base Route**: `/api/v1/products`

<a id="database-schema"></a>
## 🗄️ Database Schema

<a id="database-table-structure"></a>
### Database Table Structure

```sql
CREATE TABLE products (
    ProductName VARCHAR(255) NOT NULL,
    ProductDescription VARCHAR(255) NOT NULL,
    ProductImage TEXT NOT NULL,
    Price FLOAT NOT NULL,
    IsAvailable BOOLEAN NOT NULL,
    ProductType VARCHAR(255) NOT NULL,
    Quantity INT NOT NULL,
    Weight FLOAT NOT NULL,
    FinalPrice FLOAT NOT NULL
);
```

<a id="domain-types"></a>
## 📝 Domain Types
You can find the domain types in the following file:
[`Products domain types - Create & Update models, Search filters`](../src/domain.types/products.performance.types.ts)

<a id="api-endpoints"></a>
## 📊 API Endpoints

| Method | Endpoint | Description | Authentication | Authorization | Request Body |
|--------|----------|-------------|----------------|---------------|--------------|
| POST | `/api/v1/products/create` | Create a new products | Yes | Public | CreateProductsDto |
| GET | `/api/v1/products/search` | Search/filter productss | Yes | Public | - |
| GET | `/api/v1/products/:id` | Get products by ID | Yes | Public | - |
| PUT | `/api/v1/products/:id` | Update products | Yes | Public | UpdateProductsDto |
| DELETE | `/api/v1/products/:id` | Delete products | Yes | Authenticated | - |

<a id="response-examples"></a>
## 🔄 Response Examples

<a id="successful-products-creation"></a>
### Successful Products Creation
```json
{
  "success": true,
  "message": "Products created successfully.",
  "data": {
    "Products": {
      "ProductName": "Example Name",
      "ProductDescription": "This is an example description",
      "ProductImage": "example-value",
      "Price": 99.99,
      "IsAvailable": true,
      "ProductType": "example-value",
      "Quantity": 5,
      "Weight": 123.45,
      "FinalPrice": 99.99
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
  "message": "Products not found",
  "error": {
    "code": 404,
    "details": "The requested products could not be found"
  },
  "timestamp": "2026-02-26T15:33:23.009Z"
}
```
---
