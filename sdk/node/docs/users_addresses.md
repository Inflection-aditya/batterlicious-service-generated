# UsersAddress SDK Documentation

## Overview



### UsersAddress Creation Fields
| Field | Type | Description |
|---|---|---|
| `UserId` | `UUID, required` |  |
| `AddressType` | `Enum, required` |  |
| `AddressLine1` | `LongString, required` |  |
| `City` | `String, required` |  |
| `PostalCode` | `String, required` |  |
| `IsDefault` | `Boolean, required` |  |
| `AddressLine2` | `LongString, required` |  |
| `State` | `String, required` |  |


### UsersAddress Update Fields
_No fields available_


### UsersAddress Search Parameters Fields
| Field | Type | Description |
|---|---|---|
| `UserId` | `UUID, optional` |  |
| `AddressType` | `Enum, optional` |  |
| `AddressLine1` | `LongString, optional` |  |
| `City` | `String, optional` |  |
| `PostalCode` | `String, optional` |  |
| `IsDefault` | `Boolean, optional` |  |
| `AddressLine2` | `LongString, optional` |  |
| `State` | `String, optional` |  |



## How to Use users addresses Methods

### Creating a users addresses
Use `create` to add a new users addresses.

**Example:**
```typescript
const newData = { /* "UserId": "{{USER_ID}}",
"AddressType": "home",
"AddressLine1": faker.location.streetAddress(),
"City": faker.location.city(),
"PostalCode": faker.lorem.sentence(3),
"IsDefault": faker.datatype.boolean(),
"AddressLine2": faker.location.streetAddress(),
"State": faker.location.state(),
 */ };
const response = await sdk.users_addresses.create(newData);
console.log('Created:', response.data);
```

### Getting a users addresses by ID
Use `getById` to retrieve a users addresses by its ID.

**Example:**
```typescript
const response = await sdk.users_addresses.getById(users_addressesId);
console.log('users_addresses Details:', response.data);
```

### Searching for users addresses
Use `search` to find users addresses using filters.

**Example:**
```typescript
const queryParams = { /* "UserId": "{{USER_ID}}",
"AddressType": "home",
"AddressLine1": faker.location.streetAddress(),
"City": faker.location.city(),
"PostalCode": faker.lorem.sentence(3),
"IsDefault": faker.datatype.boolean(),
"AddressLine2": faker.location.streetAddress(),
"State": faker.location.state(),
 */ };
const response = await sdk.users_addresses.search(queryParams);
console.log('Search Results:', response.data);
```

### Updating a users addresses
Use `update` to modify an existing users_addresses.

**Example:**
```typescript
const updatedData = { /* "UserId": "{{USER_ID}}",
"AddressType": "home",
"AddressLine1": faker.location.streetAddress(),
"City": faker.location.city(),
"PostalCode": faker.lorem.sentence(3),
"IsDefault": faker.datatype.boolean(),
"AddressLine2": faker.location.streetAddress(),
"State": faker.location.state(),
 */ };
const response = await sdk.users_addresses.update(users_addressesId, updatedData);
console.log('Updated:', response.data);
```

### Deleting a users addresses
Use `delete` to remove a users addresses by its ID.

**Example:**
```typescript
const response = await sdk.users_addresses.delete(users_addressesId);
console.log('users_addresses Deleted:', response);
```
