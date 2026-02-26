# OtpVerification Documentation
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
```dotnet
var newData = { /* "Phone": faker.Phone.PhoneNumber("##########"),
"Otp": faker.Random.AlphaNumeric(6),
"Purpose": "Login",
"IsVerified": faker.Random.Bool(),
"Attempts": faker.Random.Int(1, 10000),
"ExpiresAt": faker.Date.Past(),
"VerifiedAt": faker.Date.Past(),
 */ };
var response = await sdk.otp_verifications.Create(newData);
Console.WriteLine($"Created: response.Data");

```
### Getting a otp verifications by ID
Use `getById` to retrieve a otp verifications by its ID.
**Example:**
```dotnet
var response = await sdk.otp_verifications.GetById(otp_verificationsId);
Console.WriteLine($"otp_verifications Details: response.Data");

```
### Searching for otp verifications
Use `search` to find otp verifications using filters.
**Example:**
```dotnet
var queryParams = { /* "Phone": faker.Phone.PhoneNumber("##########"),
"Otp": faker.Random.AlphaNumeric(6),
"Purpose": "Registration",
"IsVerified": faker.Random.Bool(),
"Attempts": faker.Random.Int(1, 10000),
"ExpiresAt": faker.Date.Past(),
"VerifiedAt": faker.Date.Past(),
 */ };
var response = await sdk.otp_verifications.Search(queryParams);
Console.WriteLine($"Search Results: response.Data");

```
### Updating a otp verifications
Use `update` to modify an existing otp_verifications.
**Example:**
```dotnet
var updatedData = { /* "Phone": faker.Phone.PhoneNumber("##########"),
"Otp": faker.Random.AlphaNumeric(6),
"Purpose": "Login",
"IsVerified": faker.Random.Bool(),
"Attempts": faker.Random.Int(1, 10000),
"ExpiresAt": faker.Date.Past(),
"VerifiedAt": faker.Date.Past(),
 */ };
var response = await sdk.otp_verifications.Update(otp_verificationsId, updatedData);
Console.WriteLine($"Updated: response.Data");

```
### Deleting a otp verifications
Use `delete` to remove a otp verifications by its ID.
**Example:**
```dotnet
var response = await sdk.otp_verifications.Delete(otp_verificationsId);
Console.WriteLine($"otp_verifications Deleted: response");

```
