# OtpVerification Module Documentation

<a id="module-description"></a>
## 📋 Module Description

The OtpVerification module manages otpverification functionality in the application.

It handles otpverification creation, retrieval, updates, and deletion operations.

Each otpverification contains information about phone, otp, purpose, isverified, attempts


<a id="files"></a>
## 📂 Files

| Sr.No | File Type | File Path | Description |
|-------|-----------|-----------|-------------|
| 1 | Controller | [`src/api/otp.verification/otp.verification.controller.ts`](../src/api/otp.verification/otp.verification.controller.ts) | Main controller handling otpverification endpoints |
| 2 | Routes | [`src/api/otp.verification/otp.verification.routes.ts`](../src/api/otp.verification/otp.verification.routes.ts) | API route definitions for otpverification |
| 3 | Service | [`src/database/typeorm/services/otp.verification.service.ts`](../src/database/typeorm/services/otp.verification.service.ts) | Business logic for otpverification operations |
| 4 | Entity | [`src/database/typeorm/models/otp.verification.entity.ts`](../src/database/typeorm/models/otp.verification.entity.ts) | OtpVerification entity definition |

**Base Route**: `/api/v1/otp-verifications`

<a id="database-schema"></a>
## 🗄️ Database Schema

<a id="database-table-structure"></a>
### Database Table Structure

```sql
CREATE TABLE otp_verifications (
    Phone VARCHAR(255) NOT NULL,
    Otp VARCHAR(255) NOT NULL,
    Purpose VARCHAR(50) NOT NULL,
    IsVerified BOOLEAN NOT NULL,
    Attempts INT NOT NULL,
    ExpiresAt DATETIME NOT NULL,
    VerifiedAt DATETIME NOT NULL
);
```

<a id="domain-types"></a>
## 📝 Domain Types
You can find the domain types in the following file:
[`OtpVerification domain types - Create & Update models, Search filters`](../src/domain.types/otp.verification.performance.types.ts)

<a id="api-endpoints"></a>
## 📊 API Endpoints

| Method | Endpoint | Description | Authentication | Authorization | Request Body |
|--------|----------|-------------|----------------|---------------|--------------|
| POST | `/api/v1/otp-verifications/create` | Create a new otpverification | Yes | Public | CreateOtpVerificationDto |
| GET | `/api/v1/otp-verifications/search` | Search/filter otpverifications | Yes | Public | - |
| GET | `/api/v1/otp-verifications/:id` | Get otpverification by ID | Yes | Public | - |
| PUT | `/api/v1/otp-verifications/:id` | Update otpverification | Yes | Public | UpdateOtpVerificationDto |
| DELETE | `/api/v1/otp-verifications/:id` | Delete otpverification | Yes | Authenticated | - |

<a id="response-examples"></a>
## 🔄 Response Examples

<a id="successful-otpverification-creation"></a>
### Successful OtpVerification Creation
```json
{
  "success": true,
  "message": "OtpVerification created successfully.",
  "data": {
    "OtpVerification": {
      "Phone": "555-123-4567",
      "Otp": "example-value",
      "Purpose": "Login",
      "IsVerified": true,
      "Attempts": 123,
      "ExpiresAt": "2026-02-26T15:33:23.023Z",
      "VerifiedAt": "2026-02-26T15:33:23.023Z"
    }
  },
  "timestamp": "2026-02-26T15:33:23.023Z"
}
```

<a id="error-response"></a>
### Error Response
```json
{
  "success": false,
  "message": "OtpVerification not found",
  "error": {
    "code": 404,
    "details": "The requested otpverification could not be found"
  },
  "timestamp": "2026-02-26T15:33:23.023Z"
}
```
---
