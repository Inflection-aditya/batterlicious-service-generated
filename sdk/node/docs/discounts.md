# Discounts SDK Documentation

## Overview



### Discounts Creation Fields
| Field | Type | Description |
|---|---|---|
| `DiscountName` | `String, required` |  |
| `DiscountType` | `Enum, required` |  |
| `DiscountValue` | `Integer, required` |  |
| `MaxDiscountAmount` | `Float, required` |  |
| `MinPurchaseAmount` | `Float, required` |  |
| `ApplicableTo` | `String, required` |  |
| `CounponCode` | `String, required` |  |
| `UsageLimit` | `Integer, required` |  |
| `ValidFrom` | `DateTime, required` |  |
| `ValidTo` | `String, required` |  |


### Discounts Update Fields
_No fields available_


### Discounts Search Parameters Fields
| Field | Type | Description |
|---|---|---|
| `DiscountName` | `String, optional` |  |
| `DiscountType` | `Enum, optional` |  |
| `DiscountValue` | `Integer, optional` |  |
| `MaxDiscountAmount` | `Float, optional` |  |
| `MinPurchaseAmount` | `Float, optional` |  |
| `ApplicableTo` | `String, optional` |  |
| `CounponCode` | `String, optional` |  |
| `UsageLimit` | `Integer, optional` |  |
| `ValidFrom` | `DateTime, optional` |  |
| `ValidTo` | `String, optional` |  |



## How to Use discounts Methods

### Creating a discounts
Use `create` to add a new discounts.

**Example:**
```typescript
const newData = { /* "DiscountName": faker.person.fullName(),
"DiscountType": "Percentage",
"DiscountValue": faker.number.int({ max: 9999 }),
"MaxDiscountAmount": faker.number.float({ min: 1, max: 100 }),
"MinPurchaseAmount": faker.number.float({ min: 1, max: 100 }),
"ApplicableTo": faker.lorem.sentence(3),
"CounponCode": faker.lorem.sentence(3),
"UsageLimit": faker.number.int({ max: 9999 }),
"ValidFrom": faker.date.recent().toISOString(),
"ValidTo": faker.lorem.sentence(3),
 */ };
const response = await sdk.discounts.create(newData);
console.log('Created:', response.data);
```

### Getting a discounts by ID
Use `getById` to retrieve a discounts by its ID.

**Example:**
```typescript
const response = await sdk.discounts.getById(discountsId);
console.log('discounts Details:', response.data);
```

### Searching for discounts
Use `search` to find discounts using filters.

**Example:**
```typescript
const queryParams = { /* "DiscountName": faker.person.fullName(),
"DiscountType": "FreeShipping",
"DiscountValue": faker.number.int({ max: 9999 }),
"MaxDiscountAmount": faker.number.float({ min: 1, max: 100 }),
"MinPurchaseAmount": faker.number.float({ min: 1, max: 100 }),
"ApplicableTo": faker.lorem.sentence(3),
"CounponCode": faker.lorem.sentence(3),
"UsageLimit": faker.number.int({ max: 9999 }),
"ValidFrom": faker.date.recent().toISOString(),
"ValidTo": faker.lorem.sentence(3),
 */ };
const response = await sdk.discounts.search(queryParams);
console.log('Search Results:', response.data);
```

### Updating a discounts
Use `update` to modify an existing discounts.

**Example:**
```typescript
const updatedData = { /* "DiscountName": faker.person.fullName(),
"DiscountType": "Percentage",
"DiscountValue": faker.number.int({ max: 9999 }),
"MaxDiscountAmount": faker.number.float({ min: 1, max: 100 }),
"MinPurchaseAmount": faker.number.float({ min: 1, max: 100 }),
"ApplicableTo": faker.lorem.sentence(3),
"CounponCode": faker.lorem.sentence(3),
"UsageLimit": faker.number.int({ max: 9999 }),
"ValidFrom": faker.date.recent().toISOString(),
"ValidTo": faker.lorem.sentence(3),
 */ };
const response = await sdk.discounts.update(discountsId, updatedData);
console.log('Updated:', response.data);
```

### Deleting a discounts
Use `delete` to remove a discounts by its ID.

**Example:**
```typescript
const response = await sdk.discounts.delete(discountsId);
console.log('discounts Deleted:', response);
```
