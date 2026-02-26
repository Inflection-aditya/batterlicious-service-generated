# Order Module Documentation

<a id="module-description"></a>
## 📋 Module Description

The Order module manages order functionality in the application.

It handles order creation, retrieval, updates, and deletion operations.


Each order contains information about userid, ordernumber, deliveryaddressid, orderstatus, paymentmethod


<a id="files"></a>
## 📂 Files

| Sr.No | File Type | File Path | Description |
|-------|-----------|-----------|-------------|
| 1 | Controller | [`src/api/order/order.controller.ts`](../src/api/order/order.controller.ts) | Main controller handling order endpoints |
| 2 | Routes | [`src/api/order/order.routes.ts`](../src/api/order/order.routes.ts) | API route definitions for order |
| 3 | Service | [`src/database/typeorm/services/order.service.ts`](../src/database/typeorm/services/order.service.ts) | Business logic for order operations |
| 4 | Entity | [`src/database/typeorm/models/order.entity.ts`](../src/database/typeorm/models/order.entity.ts) | Order entity definition |

**Base Route**: `/api/v1/orders`

<a id="database-schema"></a>
## 🗄️ Database Schema

<a id="database-table-structure"></a>
### Database Table Structure

```sql
CREATE TABLE orders (
    UserId VARCHAR(36) NOT NULL,
    OrderNumber VARCHAR(255) NOT NULL,
    DeliveryAddressId VARCHAR(36) NOT NULL,
    OrderStatus VARCHAR(50) NOT NULL,
    PaymentMethod VARCHAR(50) NOT NULL,
    DeliveryCharges FLOAT NOT NULL,
    TotalAmount FLOAT NOT NULL,
    PaymentStatus VARCHAR(50) NOT NULL,
    TaxAmount FLOAT NOT NULL,
    DiscountAmount FLOAT NOT NULL,
    SubTotal FLOAT NOT NULL,
    EstimateddeliveryTime DATETIME NOT NULL,
    ActualDeliveryTime DATETIME NOT NULL,
    CancellationReason VARCHAR(255) NOT NULL,
    FOREIGN KEY (UserId) REFERENCES User(id),
    FOREIGN KEY (DeliveryAddressId) REFERENCES DeliveryAddress(id)
);
```

<a id="domain-types"></a>
## 📝 Domain Types
You can find the domain types in the following file:
[`Order domain types - Create & Update models, Search filters`](../src/domain.types/order.performance.types.ts)

<a id="api-endpoints"></a>
## 📊 API Endpoints

| Method | Endpoint | Description | Authentication | Authorization | Request Body |
|--------|----------|-------------|----------------|---------------|--------------|
| POST | `/api/v1/orders/create` | Create a new order | Yes | Public | CreateOrderDto |
| GET | `/api/v1/orders/search` | Search/filter orders | Yes | Public | - |
| GET | `/api/v1/orders/:id` | Get order by ID | Yes | Public | - |
| PUT | `/api/v1/orders/:id` | Update order | Yes | Public | UpdateOrderDto |
| DELETE | `/api/v1/orders/:id` | Delete order | Yes | Authenticated | - |

<a id="response-examples"></a>
## 🔄 Response Examples

<a id="successful-order-creation"></a>
### Successful Order Creation
```json
{
  "success": true,
  "message": "Order created successfully.",
  "data": {
    "Order": {
      "UserId": "550e8400-e29b-41d4-a716-446655440000",
      "OrderNumber": "example-value",
      "DeliveryAddressId": "123 Main St",
      "OrderStatus": "Pending",
      "PaymentMethod": "cash",
      "DeliveryCharges": 123.45,
      "TotalAmount": 99.99,
      "PaymentStatus": "pending",
      "TaxAmount": 99.99,
      "DiscountAmount": 99.99,
      "SubTotal": 123.45,
      "EstimateddeliveryTime": "2026-02-26T15:33:23.013Z",
      "ActualDeliveryTime": "2026-02-26T15:33:23.013Z",
      "CancellationReason": "example-value"
    }
  },
  "timestamp": "2026-02-26T15:33:23.013Z"
}
```

<a id="error-response"></a>
### Error Response
```json
{
  "success": false,
  "message": "Order not found",
  "error": {
    "code": 404,
    "details": "The requested order could not be found"
  },
  "timestamp": "2026-02-26T15:33:23.013Z"
}
```
---
