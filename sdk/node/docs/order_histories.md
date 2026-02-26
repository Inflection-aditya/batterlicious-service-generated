# OrderHistory SDK Documentation

## Overview



### OrderHistory Creation Fields
| Field | Type | Description |
|---|---|---|
| `Status` | `String, required` |  |
| `PreviousStatus` | `String, required` |  |
| `StatusNote` | `String, required` |  |
| `UpdatedBy` | `String, required` |  |


### OrderHistory Update Fields
_No fields available_


### OrderHistory Search Parameters Fields
| Field | Type | Description |
|---|---|---|
| `Status` | `String, optional` |  |
| `PreviousStatus` | `String, optional` |  |
| `StatusNote` | `String, optional` |  |
| `UpdatedBy` | `String, optional` |  |



## How to Use order histories Methods

### Creating a order histories
Use `create` to add a new order histories.

**Example:**
```typescript
const newData = { /* "Status": faker.lorem.sentence(3),
"PreviousStatus": faker.lorem.sentence(3),
"StatusNote": faker.lorem.sentence(3),
"UpdatedBy": faker.lorem.sentence(3),
 */ };
const response = await sdk.order_histories.create(newData);
console.log('Created:', response.data);
```

### Getting a order histories by ID
Use `getById` to retrieve a order histories by its ID.

**Example:**
```typescript
const response = await sdk.order_histories.getById(order_historiesId);
console.log('order_histories Details:', response.data);
```

### Searching for order histories
Use `search` to find order histories using filters.

**Example:**
```typescript
const queryParams = { /* "Status": faker.lorem.sentence(3),
"PreviousStatus": faker.lorem.sentence(3),
"StatusNote": faker.lorem.sentence(3),
"UpdatedBy": faker.lorem.sentence(3),
 */ };
const response = await sdk.order_histories.search(queryParams);
console.log('Search Results:', response.data);
```

### Updating a order histories
Use `update` to modify an existing order_histories.

**Example:**
```typescript
const updatedData = { /* "Status": faker.lorem.sentence(3),
"PreviousStatus": faker.lorem.sentence(3),
"StatusNote": faker.lorem.sentence(3),
"UpdatedBy": faker.lorem.sentence(3),
 */ };
const response = await sdk.order_histories.update(order_historiesId, updatedData);
console.log('Updated:', response.data);
```

### Deleting a order histories
Use `delete` to remove a order histories by its ID.

**Example:**
```typescript
const response = await sdk.order_histories.delete(order_historiesId);
console.log('order_histories Deleted:', response);
```
