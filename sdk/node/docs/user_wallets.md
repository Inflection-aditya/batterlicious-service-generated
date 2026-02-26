# UserWallets SDK Documentation

## Overview



### UserWallets Creation Fields
| Field | Type | Description |
|---|---|---|
| `UserId` | `UUID, required` |  |
| `Balance` | `Float, required` |  |


### UserWallets Update Fields
_No fields available_


### UserWallets Search Parameters Fields
| Field | Type | Description |
|---|---|---|
| `UserId` | `UUID, optional` |  |
| `Balance` | `Float, optional` |  |



## How to Use user wallets Methods

### Creating a user wallets
Use `create` to add a new user wallets.

**Example:**
```typescript
const newData = { /* "UserId": "{{USER_ID}}",
"Balance": faker.number.float({ min: 1, max: 100 }),
 */ };
const response = await sdk.user_wallets.create(newData);
console.log('Created:', response.data);
```

### Getting a user wallets by ID
Use `getById` to retrieve a user wallets by its ID.

**Example:**
```typescript
const response = await sdk.user_wallets.getById(user_walletsId);
console.log('user_wallets Details:', response.data);
```

### Searching for user wallets
Use `search` to find user wallets using filters.

**Example:**
```typescript
const queryParams = { /* "UserId": "{{USER_ID}}",
"Balance": faker.number.float({ min: 1, max: 100 }),
 */ };
const response = await sdk.user_wallets.search(queryParams);
console.log('Search Results:', response.data);
```

### Updating a user wallets
Use `update` to modify an existing user_wallets.

**Example:**
```typescript
const updatedData = { /* "UserId": "{{USER_ID}}",
"Balance": faker.number.float({ min: 1, max: 100 }),
 */ };
const response = await sdk.user_wallets.update(user_walletsId, updatedData);
console.log('Updated:', response.data);
```

### Deleting a user wallets
Use `delete` to remove a user wallets by its ID.

**Example:**
```typescript
const response = await sdk.user_wallets.delete(user_walletsId);
console.log('user_wallets Deleted:', response);
```
