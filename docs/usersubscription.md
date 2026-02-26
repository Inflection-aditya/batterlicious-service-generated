# UserSubscription Module Documentation

<a id="module-description"></a>
## 📋 Module Description

The UserSubscription module manages usersubscription functionality in the application.

It handles usersubscription creation, retrieval, updates, and deletion operations.


Each usersubscription contains information about userid, deliverytime, status, startdate, enddate


<a id="files"></a>
## 📂 Files

| Sr.No | File Type | File Path | Description |
|-------|-----------|-----------|-------------|
| 1 | Controller | [`src/api/user.subscription/user.subscription.controller.ts`](../src/api/user.subscription/user.subscription.controller.ts) | Main controller handling usersubscription endpoints |
| 2 | Routes | [`src/api/user.subscription/user.subscription.routes.ts`](../src/api/user.subscription/user.subscription.routes.ts) | API route definitions for usersubscription |
| 3 | Service | [`src/database/typeorm/services/user.subscription.service.ts`](../src/database/typeorm/services/user.subscription.service.ts) | Business logic for usersubscription operations |
| 4 | Entity | [`src/database/typeorm/models/user.subscription.entity.ts`](../src/database/typeorm/models/user.subscription.entity.ts) | UserSubscription entity definition |

**Base Route**: `/api/v1/user-subscriptions`

<a id="database-schema"></a>
## 🗄️ Database Schema

<a id="database-table-structure"></a>
### Database Table Structure

```sql
CREATE TABLE user_subscriptions (
    UserId VARCHAR(36) NOT NULL,
    DeliveryTime DATETIME NOT NULL,
    Status VARCHAR(50) NOT NULL,
    StartDate DATETIME NOT NULL,
    EndDate VARCHAR(255) NOT NULL,
    SubscriptionName VARCHAR(255) NOT NULL,
    TotalAmount FLOAT NOT NULL,
    FOREIGN KEY (UserId) REFERENCES User(id)
);
```

<a id="domain-types"></a>
## 📝 Domain Types
You can find the domain types in the following file:
[`UserSubscription domain types - Create & Update models, Search filters`](../src/domain.types/user.subscription.performance.types.ts)

<a id="api-endpoints"></a>
## 📊 API Endpoints

| Method | Endpoint | Description | Authentication | Authorization | Request Body |
|--------|----------|-------------|----------------|---------------|--------------|
| POST | `/api/v1/user-subscriptions/create` | Create a new usersubscription | Yes | Public | CreateUserSubscriptionDto |
| GET | `/api/v1/user-subscriptions/search` | Search/filter usersubscriptions | Yes | Public | - |
| GET | `/api/v1/user-subscriptions/:id` | Get usersubscription by ID | Yes | Public | - |
| PUT | `/api/v1/user-subscriptions/:id` | Update usersubscription | Yes | Public | UpdateUserSubscriptionDto |
| DELETE | `/api/v1/user-subscriptions/:id` | Delete usersubscription | Yes | Authenticated | - |

<a id="response-examples"></a>
## 🔄 Response Examples

<a id="successful-usersubscription-creation"></a>
### Successful UserSubscription Creation
```json
{
  "success": true,
  "message": "UserSubscription created successfully.",
  "data": {
    "UserSubscription": {
      "UserId": "550e8400-e29b-41d4-a716-446655440000",
      "DeliveryTime": "2026-02-26T15:33:23.015Z",
      "Status": "active",
      "StartDate": "2026-02-26T15:33:23.015Z",
      "EndDate": "2026-02-26T15:33:23.015Z",
      "SubscriptionName": "Example Name",
      "TotalAmount": 99.99
    }
  },
  "timestamp": "2026-02-26T15:33:23.015Z"
}
```

<a id="error-response"></a>
### Error Response
```json
{
  "success": false,
  "message": "UserSubscription not found",
  "error": {
    "code": 404,
    "details": "The requested usersubscription could not be found"
  },
  "timestamp": "2026-02-26T15:33:23.015Z"
}
```
---
