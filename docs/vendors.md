# Vendors Module Documentation

<a id="module-description"></a>
## 📋 Module Description

The Vendors module manages vendors functionality in the application.

It handles vendors creation, retrieval, updates, and deletion operations.


Each vendors contains information about businessname, businesstype, description, logo, contactphone


<a id="files"></a>
## 📂 Files

| Sr.No | File Type | File Path | Description |
|-------|-----------|-----------|-------------|
| 1 | Controller | [`src/api/vendors/vendors.controller.ts`](../src/api/vendors/vendors.controller.ts) | Main controller handling vendors endpoints |
| 2 | Routes | [`src/api/vendors/vendors.routes.ts`](../src/api/vendors/vendors.routes.ts) | API route definitions for vendors |
| 3 | Service | [`src/database/typeorm/services/vendors.service.ts`](../src/database/typeorm/services/vendors.service.ts) | Business logic for vendors operations |
| 4 | Entity | [`src/database/typeorm/models/vendors.entity.ts`](../src/database/typeorm/models/vendors.entity.ts) | Vendors entity definition |

**Base Route**: `/api/v1/vendors`

<a id="database-schema"></a>
## 🗄️ Database Schema

<a id="database-table-structure"></a>
### Database Table Structure

```sql
CREATE TABLE vendors (
    BusinessName VARCHAR(255) NOT NULL,
    BusinessType VARCHAR(255) NOT NULL,
    Description VARCHAR(255) NOT NULL,
    Logo VARCHAR(255) NOT NULL,
    ContactPhone VARCHAR(255) NOT NULL,
    ContactEmail VARCHAR(255) NOT NULL,
    OpeningHours VARCHAR(255) NOT NULL,
    Rating INT NOT NULL
);
```

<a id="domain-types"></a>
## 📝 Domain Types
You can find the domain types in the following file:
[`Vendors domain types - Create & Update models, Search filters`](../src/domain.types/vendors.performance.types.ts)

<a id="api-endpoints"></a>
## 📊 API Endpoints

| Method | Endpoint | Description | Authentication | Authorization | Request Body |
|--------|----------|-------------|----------------|---------------|--------------|
| POST | `/api/v1/vendors/create` | Create a new vendors | Yes | Public | CreateVendorsDto |
| GET | `/api/v1/vendors/search` | Search/filter vendorss | Yes | Public | - |
| GET | `/api/v1/vendors/:id` | Get vendors by ID | Yes | Public | - |
| PUT | `/api/v1/vendors/:id` | Update vendors | Yes | Public | UpdateVendorsDto |
| DELETE | `/api/v1/vendors/:id` | Delete vendors | Yes | Authenticated | - |

<a id="response-examples"></a>
## 🔄 Response Examples

<a id="successful-vendors-creation"></a>
### Successful Vendors Creation
```json
{
  "success": true,
  "message": "Vendors created successfully.",
  "data": {
    "Vendors": {
      "BusinessName": "Example Name",
      "BusinessType": "example-value",
      "Description": "This is an example description",
      "Logo": "example-value",
      "ContactPhone": "555-123-4567",
      "ContactEmail": "example@domain.com",
      "OpeningHours": "example-value",
      "Rating": 123
    }
  },
  "timestamp": "2026-02-26T15:33:23.025Z"
}
```

<a id="error-response"></a>
### Error Response
```json
{
  "success": false,
  "message": "Vendors not found",
  "error": {
    "code": 404,
    "details": "The requested vendors could not be found"
  },
  "timestamp": "2026-02-26T15:33:23.025Z"
}
```
---
