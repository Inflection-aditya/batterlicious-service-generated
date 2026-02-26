# UserWallets Module Documentation

<a id="module-description"></a>
## 📋 Module Description

The UserWallets module manages userwallets functionality in the application.

It handles userwallets creation, retrieval, updates, and deletion operations.


Each userwallets contains information about userid, balance


<a id="files"></a>
## 📂 Files

| Sr.No | File Type | File Path | Description |
|-------|-----------|-----------|-------------|
| 1 | Controller | [`src/api/user.wallets/user.wallets.controller.ts`](../src/api/user.wallets/user.wallets.controller.ts) | Main controller handling userwallets endpoints |
| 2 | Routes | [`src/api/user.wallets/user.wallets.routes.ts`](../src/api/user.wallets/user.wallets.routes.ts) | API route definitions for userwallets |
| 3 | Service | [`src/database/typeorm/services/user.wallets.service.ts`](../src/database/typeorm/services/user.wallets.service.ts) | Business logic for userwallets operations |
| 4 | Entity | [`src/database/typeorm/models/user.wallets.entity.ts`](../src/database/typeorm/models/user.wallets.entity.ts) | UserWallets entity definition |

**Base Route**: `/api/v1/user-wallets`

<a id="database-schema"></a>
## 🗄️ Database Schema

<a id="database-table-structure"></a>
### Database Table Structure

```sql
CREATE TABLE user_wallets (
    UserId VARCHAR(36) NOT NULL,
    Balance FLOAT NOT NULL,
    FOREIGN KEY (UserId) REFERENCES User(id)
);
```

<a id="domain-types"></a>
## 📝 Domain Types
You can find the domain types in the following file:
[`UserWallets domain types - Create & Update models, Search filters`](../src/domain.types/user.wallets.performance.types.ts)

<a id="api-endpoints"></a>
## 📊 API Endpoints

| Method | Endpoint | Description | Authentication | Authorization | Request Body |
|--------|----------|-------------|----------------|---------------|--------------|
| POST | `/api/v1/user-wallets/create` | Create a new userwallets | Yes | Public | CreateUserWalletsDto |
| GET | `/api/v1/user-wallets/search` | Search/filter userwalletss | Yes | Public | - |
| GET | `/api/v1/user-wallets/:id` | Get userwallets by ID | Yes | Public | - |
| PUT | `/api/v1/user-wallets/:id` | Update userwallets | Yes | Public | UpdateUserWalletsDto |
| DELETE | `/api/v1/user-wallets/:id` | Delete userwallets | Yes | Authenticated | - |

<a id="response-examples"></a>
## 🔄 Response Examples

<a id="successful-userwallets-creation"></a>
### Successful UserWallets Creation
```json
{
  "success": true,
  "message": "UserWallets created successfully.",
  "data": {
    "UserWallets": {
      "UserId": "550e8400-e29b-41d4-a716-446655440000",
      "Balance": 123.45
    }
  },
  "timestamp": "2026-02-26T15:33:23.016Z"
}
```

<a id="error-response"></a>
### Error Response
```json
{
  "success": false,
  "message": "UserWallets not found",
  "error": {
    "code": 404,
    "details": "The requested userwallets could not be found"
  },
  "timestamp": "2026-02-26T15:33:23.016Z"
}
```
---
