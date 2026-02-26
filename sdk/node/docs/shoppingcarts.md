# Shoppingcart SDK Documentation

## Overview



### Shoppingcart Creation Fields
| Field | Type | Description |
|---|---|---|
| `UserId` | `UUID, required` |  |
| `Quantity` | `Integer, required` |  |
| `UnitPrice` | `Float, required` |  |
| `SpecialInstructions` | `String, required` |  |
| `AddedAt` | `DateTime, required` |  |


### Shoppingcart Update Fields
_No fields available_


### Shoppingcart Search Parameters Fields
| Field | Type | Description |
|---|---|---|
| `UserId` | `UUID, optional` |  |
| `Quantity` | `Integer, optional` |  |
| `UnitPrice` | `Float, optional` |  |
| `SpecialInstructions` | `String, optional` |  |
| `AddedAt` | `DateTime, optional` |  |



## How to Use shoppingcarts Methods

### Creating a shoppingcarts
Use `create` to add a new shoppingcarts.

**Example:**
```typescript
const newData = { /* "UserId": "{{USER_ID}}",
"Quantity": faker.number.int({ max: 9999 }),
"UnitPrice": faker.number.float({ min: 1, max: 100 }),
"SpecialInstructions": faker.lorem.sentence(3),
"AddedAt": faker.date.recent().toISOString(),
 */ };
const response = await sdk.shoppingcarts.create(newData);
console.log('Created:', response.data);
```

### Getting a shoppingcarts by ID
Use `getById` to retrieve a shoppingcarts by its ID.

**Example:**
```typescript
const response = await sdk.shoppingcarts.getById(shoppingcartsId);
console.log('shoppingcarts Details:', response.data);
```

### Searching for shoppingcarts
Use `search` to find shoppingcarts using filters.

**Example:**
```typescript
const queryParams = { /* "UserId": "{{USER_ID}}",
"Quantity": faker.number.int({ max: 9999 }),
"UnitPrice": faker.number.float({ min: 1, max: 100 }),
"SpecialInstructions": faker.lorem.sentence(3),
"AddedAt": faker.date.recent().toISOString(),
 */ };
const response = await sdk.shoppingcarts.search(queryParams);
console.log('Search Results:', response.data);
```

### Updating a shoppingcarts
Use `update` to modify an existing shoppingcarts.

**Example:**
```typescript
const updatedData = { /* "UserId": "{{USER_ID}}",
"Quantity": faker.number.int({ max: 9999 }),
"UnitPrice": faker.number.float({ min: 1, max: 100 }),
"SpecialInstructions": faker.lorem.sentence(3),
"AddedAt": faker.date.recent().toISOString(),
 */ };
const response = await sdk.shoppingcarts.update(shoppingcartsId, updatedData);
console.log('Updated:', response.data);
```

### Deleting a shoppingcarts
Use `delete` to remove a shoppingcarts by its ID.

**Example:**
```typescript
const response = await sdk.shoppingcarts.delete(shoppingcartsId);
console.log('shoppingcarts Deleted:', response);
```
