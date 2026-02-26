# Shoppingcart Module Documentation

<a id="module-description"></a>
## 📋 Module Description

The Shoppingcart module manages shoppingcart functionality in the application.

It handles shoppingcart creation, retrieval, updates, and deletion operations.


Each shoppingcart contains information about userid, quantity, unitprice, specialinstructions, addedat


<a id="files"></a>
## 📂 Files

| Sr.No | File Type | File Path | Description |
|-------|-----------|-----------|-------------|
| 1 | Controller | [`src/api/shoppingcart/shoppingcart.controller.ts`](../src/api/shoppingcart/shoppingcart.controller.ts) | Main controller handling shoppingcart endpoints |
| 2 | Routes | [`src/api/shoppingcart/shoppingcart.routes.ts`](../src/api/shoppingcart/shoppingcart.routes.ts) | API route definitions for shoppingcart |
| 3 | Service | [`src/database/typeorm/services/shoppingcart.service.ts`](../src/database/typeorm/services/shoppingcart.service.ts) | Business logic for shoppingcart operations |
| 4 | Entity | [`src/database/typeorm/models/shoppingcart.entity.ts`](../src/database/typeorm/models/shoppingcart.entity.ts) | Shoppingcart entity definition |

**Base Route**: `/api/v1/shoppingcarts`

<a id="database-schema"></a>
## 🗄️ Database Schema

<a id="database-table-structure"></a>
### Database Table Structure

```sql
CREATE TABLE shopping_carts (
    UserId VARCHAR(36) NOT NULL,
    Quantity INT NOT NULL,
    UnitPrice FLOAT NOT NULL,
    SpecialInstructions VARCHAR(255) NOT NULL,
    AddedAt DATETIME NOT NULL,
    FOREIGN KEY (UserId) REFERENCES User(id)
);
```

<a id="domain-types"></a>
## 📝 Domain Types
You can find the domain types in the following file:
[`Shoppingcart domain types - Create & Update models, Search filters`](../src/domain.types/shoppingcart.performance.types.ts)

<a id="api-endpoints"></a>
## 📊 API Endpoints

| Method | Endpoint | Description | Authentication | Authorization | Request Body |
|--------|----------|-------------|----------------|---------------|--------------|
| POST | `/api/v1/shoppingcarts/create` | Create a new shoppingcart | Yes | Public | CreateShoppingcartDto |
| GET | `/api/v1/shoppingcarts/search` | Search/filter shoppingcarts | Yes | Public | - |
| GET | `/api/v1/shoppingcarts/:id` | Get shoppingcart by ID | Yes | Public | - |
| PUT | `/api/v1/shoppingcarts/:id` | Update shoppingcart | Yes | Public | UpdateShoppingcartDto |
| DELETE | `/api/v1/shoppingcarts/:id` | Delete shoppingcart | Yes | Authenticated | - |

<a id="response-examples"></a>
## 🔄 Response Examples

<a id="successful-shoppingcart-creation"></a>
### Successful Shoppingcart Creation
```json
{
  "success": true,
  "message": "Shoppingcart created successfully.",
  "data": {
    "Shoppingcart": {
      "UserId": "550e8400-e29b-41d4-a716-446655440000",
      "Quantity": 5,
      "UnitPrice": 99.99,
      "SpecialInstructions": "example-value",
      "AddedAt": "2026-02-26T15:33:23.011Z"
    }
  },
  "timestamp": "2026-02-26T15:33:23.011Z"
}
```

<a id="error-response"></a>
### Error Response
```json
{
  "success": false,
  "message": "Shoppingcart not found",
  "error": {
    "code": 404,
    "details": "The requested shoppingcart could not be found"
  },
  "timestamp": "2026-02-26T15:33:23.011Z"
}
```
---
