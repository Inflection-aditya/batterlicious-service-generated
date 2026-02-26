# PaymentMethods Module Documentation

<a id="module-description"></a>
## 📋 Module Description

The PaymentMethods module manages paymentmethods functionality in the application.

It handles paymentmethods creation, retrieval, updates, and deletion operations.

Each paymentmethods contains information about userid, methodtype, methodname, isdefualt, isactive


<a id="files"></a>
## 📂 Files

| Sr.No | File Type | File Path | Description |
|-------|-----------|-----------|-------------|
| 1 | Controller | [`src/api/payment.methods/payment.methods.controller.ts`](../src/api/payment.methods/payment.methods.controller.ts) | Main controller handling paymentmethods endpoints |
| 2 | Routes | [`src/api/payment.methods/payment.methods.routes.ts`](../src/api/payment.methods/payment.methods.routes.ts) | API route definitions for paymentmethods |
| 3 | Service | [`src/database/typeorm/services/payment.methods.service.ts`](../src/database/typeorm/services/payment.methods.service.ts) | Business logic for paymentmethods operations |
| 4 | Entity | [`src/database/typeorm/models/payment.methods.entity.ts`](../src/database/typeorm/models/payment.methods.entity.ts) | PaymentMethods entity definition |

**Base Route**: `/api/v1/payment-methods`

<a id="database-schema"></a>
## 🗄️ Database Schema

<a id="database-table-structure"></a>
### Database Table Structure

```sql
CREATE TABLE payment_methods (
    UserId VARCHAR(36) NOT NULL,
    MethodType VARCHAR(50) NOT NULL,
    MethodName VARCHAR(255) NOT NULL,
    IsDefualt BOOLEAN NOT NULL,
    IsActive BOOLEAN NOT NULL,
    FOREIGN KEY (UserId) REFERENCES User(id)
);
```

<a id="domain-types"></a>
## 📝 Domain Types
You can find the domain types in the following file:
[`PaymentMethods domain types - Create & Update models, Search filters`](../src/domain.types/payment.methods.performance.types.ts)

<a id="api-endpoints"></a>
## 📊 API Endpoints

| Method | Endpoint | Description | Authentication | Authorization | Request Body |
|--------|----------|-------------|----------------|---------------|--------------|
| POST | `/api/v1/payment-methods/create` | Create a new paymentmethods | Yes | Public | CreatePaymentMethodsDto |
| GET | `/api/v1/payment-methods/search` | Search/filter paymentmethodss | Yes | Public | - |
| GET | `/api/v1/payment-methods/:id` | Get paymentmethods by ID | Yes | Public | - |
| PUT | `/api/v1/payment-methods/:id` | Update paymentmethods | Yes | Public | UpdatePaymentMethodsDto |
| DELETE | `/api/v1/payment-methods/:id` | Delete paymentmethods | Yes | Authenticated | - |

<a id="response-examples"></a>
## 🔄 Response Examples

<a id="successful-paymentmethods-creation"></a>
### Successful PaymentMethods Creation
```json
{
  "success": true,
  "message": "PaymentMethods created successfully.",
  "data": {
    "PaymentMethods": {
      "UserId": "550e8400-e29b-41d4-a716-446655440000",
      "MethodType": "cash",
      "MethodName": "Example Name",
      "IsDefualt": true,
      "IsActive": true
    }
  },
  "timestamp": "2026-02-26T15:33:23.022Z"
}
```

<a id="error-response"></a>
### Error Response
```json
{
  "success": false,
  "message": "PaymentMethods not found",
  "error": {
    "code": 404,
    "details": "The requested paymentmethods could not be found"
  },
  "timestamp": "2026-02-26T15:33:23.022Z"
}
```
---
