# OrderItems SDK Documentation

## Overview



### OrderItems Creation Fields
| Field | Type | Description |
|---|---|---|
| `Quantity` | `Integer, required` |  |
| `UnitPrice` | `Float, required` |  |
| `TotalPrice` | `Float, required` |  |
| `ItemName` | `String, required` |  |


### OrderItems Update Fields
_No fields available_


### OrderItems Search Parameters Fields
| Field | Type | Description |
|---|---|---|
| `Quantity` | `Integer, optional` |  |
| `UnitPrice` | `Float, optional` |  |
| `TotalPrice` | `Float, optional` |  |
| `ItemName` | `String, optional` |  |



## How to Use order items Methods

### Creating a order items
Use `create` to add a new order items.

**Example:**
```typescript
const newData = { /* "Quantity": faker.number.int({ max: 9999 }),
"UnitPrice": faker.number.float({ min: 1, max: 100 }),
"TotalPrice": faker.number.float({ min: 1, max: 100 }),
"ItemName": faker.person.fullName(),
 */ };
const response = await sdk.order_items.create(newData);
console.log('Created:', response.data);
```

### Getting a order items by ID
Use `getById` to retrieve a order items by its ID.

**Example:**
```typescript
const response = await sdk.order_items.getById(order_itemsId);
console.log('order_items Details:', response.data);
```

### Searching for order items
Use `search` to find order items using filters.

**Example:**
```typescript
const queryParams = { /* "Quantity": faker.number.int({ max: 9999 }),
"UnitPrice": faker.number.float({ min: 1, max: 100 }),
"TotalPrice": faker.number.float({ min: 1, max: 100 }),
"ItemName": faker.person.fullName(),
 */ };
const response = await sdk.order_items.search(queryParams);
console.log('Search Results:', response.data);
```

### Updating a order items
Use `update` to modify an existing order_items.

**Example:**
```typescript
const updatedData = { /* "Quantity": faker.number.int({ max: 9999 }),
"UnitPrice": faker.number.float({ min: 1, max: 100 }),
"TotalPrice": faker.number.float({ min: 1, max: 100 }),
"ItemName": faker.person.fullName(),
 */ };
const response = await sdk.order_items.update(order_itemsId, updatedData);
console.log('Updated:', response.data);
```

### Deleting a order items
Use `delete` to remove a order items by its ID.

**Example:**
```typescript
const response = await sdk.order_items.delete(order_itemsId);
console.log('order_items Deleted:', response);
```
