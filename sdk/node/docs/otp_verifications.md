# OtpVerification SDK Documentation

## Overview



### OtpVerification Creation Fields
| Field | Type | Description |
|---|---|---|
| `Phone` | `String, required` |  |
| `Otp` | `String, required` |  |
| `Purpose` | `Enum, required` |  |
| `IsVerified` | `Boolean, required` |  |
| `ExpiresAt` | `DateTime, required` |  |
| `VerifiedAt` | `DateTime, required` |  |


### OtpVerification Update Fields
_No fields available_


### OtpVerification Search Parameters Fields
| Field | Type | Description |
|---|---|---|
| `Phone` | `String, optional` |  |
| `Otp` | `String, optional` |  |
| `Purpose` | `Enum, optional` |  |
| `IsVerified` | `Boolean, optional` |  |
| `Attempts` | `Integer, optional` |  |
| `ExpiresAt` | `DateTime, optional` |  |
| `VerifiedAt` | `DateTime, optional` |  |



## How to Use otp verifications Methods

### Creating a otp verifications
Use `create` to add a new otp verifications.

**Example:**
```typescript
const newData = { /* "Phone": faker.phone.number(),
"Otp": faker.string.alphanumeric(6),
"Purpose": "Login",
"IsVerified": faker.datatype.boolean(),
"Attempts": faker.number.int({ max: 9999 }),
"ExpiresAt": faker.date.recent().toISOString(),
"VerifiedAt": faker.date.recent().toISOString(),
 */ };
const response = await sdk.otp_verifications.create(newData);
console.log('Created:', response.data);
```

### Getting a otp verifications by ID
Use `getById` to retrieve a otp verifications by its ID.

**Example:**
```typescript
const response = await sdk.otp_verifications.getById(otp_verificationsId);
console.log('otp_verifications Details:', response.data);
```

### Searching for otp verifications
Use `search` to find otp verifications using filters.

**Example:**
```typescript
const queryParams = { /* "Phone": faker.phone.number(),
"Otp": faker.string.alphanumeric(6),
"Purpose": "Login",
"IsVerified": faker.datatype.boolean(),
"Attempts": faker.number.int({ max: 9999 }),
"ExpiresAt": faker.date.recent().toISOString(),
"VerifiedAt": faker.date.recent().toISOString(),
 */ };
const response = await sdk.otp_verifications.search(queryParams);
console.log('Search Results:', response.data);
```

### Updating a otp verifications
Use `update` to modify an existing otp_verifications.

**Example:**
```typescript
const updatedData = { /* "Phone": faker.phone.number(),
"Otp": faker.string.alphanumeric(6),
"Purpose": "Login",
"IsVerified": faker.datatype.boolean(),
"Attempts": faker.number.int({ max: 9999 }),
"ExpiresAt": faker.date.recent().toISOString(),
"VerifiedAt": faker.date.recent().toISOString(),
 */ };
const response = await sdk.otp_verifications.update(otp_verificationsId, updatedData);
console.log('Updated:', response.data);
```

### Deleting a otp verifications
Use `delete` to remove a otp verifications by its ID.

**Example:**
```typescript
const response = await sdk.otp_verifications.delete(otp_verificationsId);
console.log('otp_verifications Deleted:', response);
```
