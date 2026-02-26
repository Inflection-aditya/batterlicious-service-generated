# SubscriptionPlan Module Documentation

<a id="module-description"></a>
## 📋 Module Description

The SubscriptionPlan module manages subscriptionplan functionality in the application.

It handles subscriptionplan creation, retrieval, updates, and deletion operations.


Each subscriptionplan contains information about planname, description, duration, priceperday, totalprice


<a id="files"></a>
## 📂 Files

| Sr.No | File Type | File Path | Description |
|-------|-----------|-----------|-------------|
| 1 | Controller | [`src/api/subscription.plan/subscription.plan.controller.ts`](../src/api/subscription.plan/subscription.plan.controller.ts) | Main controller handling subscriptionplan endpoints |
| 2 | Routes | [`src/api/subscription.plan/subscription.plan.routes.ts`](../src/api/subscription.plan/subscription.plan.routes.ts) | API route definitions for subscriptionplan |
| 3 | Service | [`src/database/typeorm/services/subscription.plan.service.ts`](../src/database/typeorm/services/subscription.plan.service.ts) | Business logic for subscriptionplan operations |
| 4 | Entity | [`src/database/typeorm/models/subscription.plan.entity.ts`](../src/database/typeorm/models/subscription.plan.entity.ts) | SubscriptionPlan entity definition |

**Base Route**: `/api/v1/subscription-plans`

<a id="database-schema"></a>
## 🗄️ Database Schema

<a id="database-table-structure"></a>
### Database Table Structure

```sql
CREATE TABLE subscription_plans (
    PlanName VARCHAR(255) NOT NULL,
    Description VARCHAR(255) NOT NULL,
    Duration INT NOT NULL,
    PricePerDay FLOAT NOT NULL,
    TotalPrice FLOAT NOT NULL
);
```

<a id="domain-types"></a>
## 📝 Domain Types
You can find the domain types in the following file:
[`SubscriptionPlan domain types - Create & Update models, Search filters`](../src/domain.types/subscription.plan.performance.types.ts)

<a id="api-endpoints"></a>
## 📊 API Endpoints

| Method | Endpoint | Description | Authentication | Authorization | Request Body |
|--------|----------|-------------|----------------|---------------|--------------|
| POST | `/api/v1/subscription-plans/create` | Create a new subscriptionplan | Yes | Public | CreateSubscriptionPlanDto |
| GET | `/api/v1/subscription-plans/search` | Search/filter subscriptionplans | Yes | Public | - |
| GET | `/api/v1/subscription-plans/:id` | Get subscriptionplan by ID | Yes | Public | - |
| PUT | `/api/v1/subscription-plans/:id` | Update subscriptionplan | Yes | Public | UpdateSubscriptionPlanDto |
| DELETE | `/api/v1/subscription-plans/:id` | Delete subscriptionplan | Yes | Authenticated | - |

<a id="response-examples"></a>
## 🔄 Response Examples

<a id="successful-subscriptionplan-creation"></a>
### Successful SubscriptionPlan Creation
```json
{
  "success": true,
  "message": "SubscriptionPlan created successfully.",
  "data": {
    "SubscriptionPlan": {
      "PlanName": "Example Name",
      "Description": "This is an example description",
      "Duration": 123,
      "PricePerDay": 99.99,
      "TotalPrice": 99.99
    }
  },
  "timestamp": "2026-02-26T15:33:23.024Z"
}
```

<a id="error-response"></a>
### Error Response
```json
{
  "success": false,
  "message": "SubscriptionPlan not found",
  "error": {
    "code": 404,
    "details": "The requested subscriptionplan could not be found"
  },
  "timestamp": "2026-02-26T15:33:23.024Z"
}
```
---
