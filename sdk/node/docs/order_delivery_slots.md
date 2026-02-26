# OrderDeliverySlots SDK Documentation

## Overview



### OrderDeliverySlots Creation Fields
| Field | Type | Description |
|---|---|---|
| `BookedAt` | `DateTime, required` |  |


### OrderDeliverySlots Update Fields
_No fields available_


### OrderDeliverySlots Search Parameters Fields
| Field | Type | Description |
|---|---|---|
| `BookedAt` | `DateTime, optional` |  |



## How to Use order delivery slots Methods

### Creating a order delivery slots
Use `create` to add a new order delivery slots.

**Example:**
```typescript
const newData = { /* "BookedAt": faker.date.recent().toISOString(),
 */ };
const response = await sdk.order_delivery_slots.create(newData);
console.log('Created:', response.data);
```

### Getting a order delivery slots by ID
Use `getById` to retrieve a order delivery slots by its ID.

**Example:**
```typescript
const response = await sdk.order_delivery_slots.getById(order_delivery_slotsId);
console.log('order_delivery_slots Details:', response.data);
```

### Searching for order delivery slots
Use `search` to find order delivery slots using filters.

**Example:**
```typescript
const queryParams = { /* "BookedAt": faker.date.recent().toISOString(),
 */ };
const response = await sdk.order_delivery_slots.search(queryParams);
console.log('Search Results:', response.data);
```

### Updating a order delivery slots
Use `update` to modify an existing order_delivery_slots.

**Example:**
```typescript
const updatedData = { /* "BookedAt": faker.date.recent().toISOString(),
 */ };
const response = await sdk.order_delivery_slots.update(order_delivery_slotsId, updatedData);
console.log('Updated:', response.data);
```

### Deleting a order delivery slots
Use `delete` to remove a order delivery slots by its ID.

**Example:**
```typescript
const response = await sdk.order_delivery_slots.delete(order_delivery_slotsId);
console.log('order_delivery_slots Deleted:', response);
```
