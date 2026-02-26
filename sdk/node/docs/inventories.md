# Inventory SDK Documentation

## Overview



### Inventory Creation Fields
| Field | Type | Description |
|---|---|---|
| `ChangeType` | `Enum, required` |  |
| `QuantityChange` | `Integer, required` |  |
| `QuantityBefore` | `Integer, required` |  |
| `QuantityAfter` | `Integer, required` |  |
| `ReferenceType` | `Enum, required` |  |
| `Notes` | `String, required` |  |


### Inventory Update Fields
_No fields available_


### Inventory Search Parameters Fields
| Field | Type | Description |
|---|---|---|
| `ChangeType` | `Enum, optional` |  |
| `QuantityChange` | `Integer, optional` |  |
| `QuantityBefore` | `Integer, optional` |  |
| `QuantityAfter` | `Integer, optional` |  |
| `ReferenceType` | `Enum, optional` |  |
| `Notes` | `String, optional` |  |



## How to Use inventories Methods

### Creating a inventories
Use `create` to add a new inventories.

**Example:**
```typescript
const newData = { /* "ChangeType": "StockOut",
"QuantityChange": faker.number.int({ max: 9999 }),
"QuantityBefore": faker.number.int({ max: 9999 }),
"QuantityAfter": faker.number.int({ max: 9999 }),
"ReferenceType": "Purchase",
"Notes": faker.lorem.sentence(3),
 */ };
const response = await sdk.inventories.create(newData);
console.log('Created:', response.data);
```

### Getting a inventories by ID
Use `getById` to retrieve a inventories by its ID.

**Example:**
```typescript
const response = await sdk.inventories.getById(inventoriesId);
console.log('inventories Details:', response.data);
```

### Searching for inventories
Use `search` to find inventories using filters.

**Example:**
```typescript
const queryParams = { /* "ChangeType": "Return",
"QuantityChange": faker.number.int({ max: 9999 }),
"QuantityBefore": faker.number.int({ max: 9999 }),
"QuantityAfter": faker.number.int({ max: 9999 }),
"ReferenceType": "Damage",
"Notes": faker.lorem.sentence(3),
 */ };
const response = await sdk.inventories.search(queryParams);
console.log('Search Results:', response.data);
```

### Updating a inventories
Use `update` to modify an existing inventories.

**Example:**
```typescript
const updatedData = { /* "ChangeType": "StockOut",
"QuantityChange": faker.number.int({ max: 9999 }),
"QuantityBefore": faker.number.int({ max: 9999 }),
"QuantityAfter": faker.number.int({ max: 9999 }),
"ReferenceType": "Purchase",
"Notes": faker.lorem.sentence(3),
 */ };
const response = await sdk.inventories.update(inventoriesId, updatedData);
console.log('Updated:', response.data);
```

### Deleting a inventories
Use `delete` to remove a inventories by its ID.

**Example:**
```typescript
const response = await sdk.inventories.delete(inventoriesId);
console.log('inventories Deleted:', response);
```
