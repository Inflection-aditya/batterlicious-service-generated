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
```python
new_data = { "Phone": faker.Phone.PhoneNumber("##########"),
"Otp": faker.Random.AlphaNumeric(6),
"Purpose": "Login",
"IsVerified": faker.Random.Bool(),
"Attempts": faker.Random.Int(1, 10000),
"ExpiresAt": faker.Date.Past().ToString("yyyy-MM-ddTHH:mm:ss"),
"VerifiedAt": faker.Date.Past().ToString("yyyy-MM-ddTHH:mm:ss"),
 }
response = await sdk.otp_verifications.create(new_data)
print(f"Created: {response.data}")


```
### Getting a otp verifications by ID
Use `getById` to retrieve a otp verifications by its ID.
**Example:**
```python
response = await sdk.otp_verifications.get_by_id(otp_verifications_id)
print(f"otp_verifications Details: {response.data}")


```
### Searching for otp verifications
Use `search` to find otp verifications using filters.
**Example:**
```python
query_params = { "Phone": faker.Phone.PhoneNumber("##########"),
"Otp": faker.Random.AlphaNumeric(6),
"Purpose": "Registration",
"IsVerified": faker.Random.Bool(),
"Attempts": faker.Random.Int(1, 10000),
"ExpiresAt": faker.Date.Past().ToString("yyyy-MM-ddTHH:mm:ss"),
"VerifiedAt": faker.Date.Past().ToString("yyyy-MM-ddTHH:mm:ss"),
 }
response = await sdk.otp_verifications.search(query_params)
print(f"Search Results: {response.data}")


```
### Updating a otp verifications
Use `update` to modify an existing otp_verifications.
**Example:**
```python
updated_data = { "Phone": faker.Phone.PhoneNumber("##########"),
"Otp": faker.Random.AlphaNumeric(6),
"Purpose": "Login",
"IsVerified": faker.Random.Bool(),
"Attempts": faker.Random.Int(1, 10000),
"ExpiresAt": faker.Date.Past().ToString("yyyy-MM-ddTHH:mm:ss"),
"VerifiedAt": faker.Date.Past().ToString("yyyy-MM-ddTHH:mm:ss"),
 }
response = await sdk.otp_verifications.update(otp_verifications_id, updated_data)
print(f"Updated: {response.data}")


```
### Deleting a otp verifications
Use `delete` to remove a otp verifications by its ID.
**Example:**
```python
response = await sdk.otp_verifications.delete(otp_verifications_id)
print(f"otp_verifications Deleted: {response}")


```
