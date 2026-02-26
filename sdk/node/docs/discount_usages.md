# DiscountUsage SDK Documentation

## Overview



### DiscountUsage Creation Fields
| Field | Type | Description |
|---|---|---|
| `DiscountAmount` | `Float, required` |  |
| `UsedAt` | `DateTime, required` |  |


### DiscountUsage Update Fields
_No fields available_


### DiscountUsage Search Parameters Fields
| Field | Type | Description |
|---|---|---|
| `DiscountAmount` | `Float, optional` |  |
| `UsedAt` | `DateTime, optional` |  |



## How to Use discount usages Methods

### Creating a discount usages
Use `create` to add a new discount usages.

**Example:**
```typescript
const newData = { /* "DiscountAmount": faker.number.float({ min: 1, max: 100 }),
"UsedAt": faker.date.recent().toISOString(),
 */ };
const response = await sdk.discount_usages.create(newData);
console.log('Created:', response.data);
```

### Getting a discount usages by ID
Use `getById` to retrieve a discount usages by its ID.

**Example:**
```typescript
const response = await sdk.discount_usages.getById(discount_usagesId);
console.log('discount_usages Details:', response.data);
```

### Searching for discount usages
Use `search` to find discount usages using filters.

**Example:**
```typescript
const queryParams = { /* "DiscountAmount": faker.number.float({ min: 1, max: 100 }),
"UsedAt": faker.date.recent().toISOString(),
 */ };
const response = await sdk.discount_usages.search(queryParams);
console.log('Search Results:', response.data);
```

### Updating a discount usages
Use `update` to modify an existing discount_usages.

**Example:**
```typescript
const updatedData = { /* "DiscountAmount": faker.number.float({ min: 1, max: 100 }),
"UsedAt": faker.date.recent().toISOString(),
 */ };
const response = await sdk.discount_usages.update(discount_usagesId, updatedData);
console.log('Updated:', response.data);
```

### Deleting a discount usages
Use `delete` to remove a discount usages by its ID.

**Example:**
```typescript
const response = await sdk.discount_usages.delete(discount_usagesId);
console.log('discount_usages Deleted:', response);
```
