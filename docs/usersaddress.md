# UsersAddress Module Documentation

<a id="module-description"></a>
## 📋 Module Description

The UsersAddress module manages usersaddress functionality in the application.

It handles usersaddress creation, retrieval, updates, and deletion operations.


Each usersaddress contains information about userid, addresstype, addressline1, city, postalcode


<a id="files"></a>
## 📂 Files

| Sr.No | File Type | File Path | Description |
|-------|-----------|-----------|-------------|
| 1 | Controller | [`src/api/users.address/users.address.controller.ts`](../src/api/users.address/users.address.controller.ts) | Main controller handling usersaddress endpoints |
| 2 | Routes | [`src/api/users.address/users.address.routes.ts`](../src/api/users.address/users.address.routes.ts) | API route definitions for usersaddress |
| 3 | Service | [`src/database/typeorm/services/users.address.service.ts`](../src/database/typeorm/services/users.address.service.ts) | Business logic for usersaddress operations |
| 4 | Entity | [`src/database/typeorm/models/users.address.entity.ts`](../src/database/typeorm/models/users.address.entity.ts) | UsersAddress entity definition |

**Base Route**: `/api/v1/users-addresses`

<a id="database-schema"></a>
## 🗄️ Database Schema

<a id="database-table-structure"></a>
### Database Table Structure

```sql
CREATE TABLE users_addresses (
    UserId VARCHAR(36) NOT NULL,
    AddressType VARCHAR(50) NOT NULL,
    AddressLine1 TEXT NOT NULL,
    City VARCHAR(255) NOT NULL,
    PostalCode VARCHAR(255) NOT NULL,
    IsDefault BOOLEAN NOT NULL,
    AddressLine2 TEXT NOT NULL,
    State VARCHAR(255) NOT NULL,
    FOREIGN KEY (UserId) REFERENCES User(id)
);
```

<a id="domain-types"></a>
## 📝 Domain Types
You can find the domain types in the following file:
[`UsersAddress domain types - Create & Update models, Search filters`](../src/domain.types/users.address.performance.types.ts)

<a id="api-endpoints"></a>
## 📊 API Endpoints

| Method | Endpoint | Description | Authentication | Authorization | Request Body |
|--------|----------|-------------|----------------|---------------|--------------|
| POST | `/api/v1/users-addresses/create` | Create a new usersaddress | Yes | Public | CreateUsersAddressDto |
| GET | `/api/v1/users-addresses/search` | Search/filter usersaddresss | Yes | Public | - |
| GET | `/api/v1/users-addresses/:id` | Get usersaddress by ID | Yes | Public | - |
| PUT | `/api/v1/users-addresses/:id` | Update usersaddress | Yes | Public | UpdateUsersAddressDto |
| DELETE | `/api/v1/users-addresses/:id` | Delete usersaddress | Yes | Authenticated | - |

<a id="response-examples"></a>
## 🔄 Response Examples

<a id="successful-usersaddress-creation"></a>
### Successful UsersAddress Creation
```json
{
  "success": true,
  "message": "UsersAddress created successfully.",
  "data": {
    "UsersAddress": {
      "UserId": "550e8400-e29b-41d4-a716-446655440000",
      "AddressType": "home",
      "AddressLine1": "123 Main St",
      "City": "New York",
      "PostalCode": "10001",
      "IsDefault": true,
      "AddressLine2": "123 Main St",
      "State": "NY"
    }
  },
  "timestamp": "2026-02-26T15:33:23.007Z"
}
```

<a id="error-response"></a>
### Error Response
```json
{
  "success": false,
  "message": "UsersAddress not found",
  "error": {
    "code": 404,
    "details": "The requested usersaddress could not be found"
  },
  "timestamp": "2026-02-26T15:33:23.007Z"
}
```
---
