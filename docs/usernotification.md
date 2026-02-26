# UserNotification Module Documentation

<a id="module-description"></a>
## 📋 Module Description

The UserNotification module manages usernotification functionality in the application.

It handles usernotification creation, retrieval, updates, and deletion operations.

Each usernotification contains information about userid, notificationtype, title, message, isread


<a id="files"></a>
## 📂 Files

| Sr.No | File Type | File Path | Description |
|-------|-----------|-----------|-------------|
| 1 | Controller | [`src/api/user.notification/user.notification.controller.ts`](../src/api/user.notification/user.notification.controller.ts) | Main controller handling usernotification endpoints |
| 2 | Routes | [`src/api/user.notification/user.notification.routes.ts`](../src/api/user.notification/user.notification.routes.ts) | API route definitions for usernotification |
| 3 | Service | [`src/database/typeorm/services/user.notification.service.ts`](../src/database/typeorm/services/user.notification.service.ts) | Business logic for usernotification operations |
| 4 | Entity | [`src/database/typeorm/models/user.notification.entity.ts`](../src/database/typeorm/models/user.notification.entity.ts) | UserNotification entity definition |

**Base Route**: `/api/v1/user-notifications`

<a id="database-schema"></a>
## 🗄️ Database Schema

<a id="database-table-structure"></a>
### Database Table Structure

```sql
CREATE TABLE user_notifications (
    UserId VARCHAR(36) NOT NULL,
    NotificationType VARCHAR(50) NOT NULL,
    Title VARCHAR(255) NOT NULL,
    Message VARCHAR(255) NOT NULL,
    IsRead BOOLEAN NOT NULL,
    IsPushSent BOOLEAN NOT NULL,
    FOREIGN KEY (UserId) REFERENCES User(id)
);
```

<a id="domain-types"></a>
## 📝 Domain Types
You can find the domain types in the following file:
[`UserNotification domain types - Create & Update models, Search filters`](../src/domain.types/user.notification.performance.types.ts)

<a id="api-endpoints"></a>
## 📊 API Endpoints

| Method | Endpoint | Description | Authentication | Authorization | Request Body |
|--------|----------|-------------|----------------|---------------|--------------|
| POST | `/api/v1/user-notifications/create` | Create a new usernotification | Yes | Public | CreateUserNotificationDto |
| GET | `/api/v1/user-notifications/search` | Search/filter usernotifications | Yes | Public | - |
| GET | `/api/v1/user-notifications/:id` | Get usernotification by ID | Yes | Public | - |
| PUT | `/api/v1/user-notifications/:id` | Update usernotification | Yes | Public | UpdateUserNotificationDto |
| DELETE | `/api/v1/user-notifications/:id` | Delete usernotification | Yes | Authenticated | - |

<a id="response-examples"></a>
## 🔄 Response Examples

<a id="successful-usernotification-creation"></a>
### Successful UserNotification Creation
```json
{
  "success": true,
  "message": "UserNotification created successfully.",
  "data": {
    "UserNotification": {
      "UserId": "550e8400-e29b-41d4-a716-446655440000",
      "NotificationType": "order_update",
      "Title": "example-value",
      "Message": "example-value",
      "IsRead": true,
      "IsPushSent": true
    }
  },
  "timestamp": "2026-02-26T15:33:23.021Z"
}
```

<a id="error-response"></a>
### Error Response
```json
{
  "success": false,
  "message": "UserNotification not found",
  "error": {
    "code": 404,
    "details": "The requested usernotification could not be found"
  },
  "timestamp": "2026-02-26T15:33:23.021Z"
}
```
---
