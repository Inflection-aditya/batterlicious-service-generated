# DeliverySlots SDK Documentation

## Overview



### DeliverySlots Creation Fields
| Field | Type | Description |
|---|---|---|
| `SlotDate` | `DateTime, required` |  |
| `StartTime` | `DateTime, required` |  |
| `EndTime` | `DateTime, required` |  |
| `MaxOrders` | `Integer, required` |  |
| `CurrentOrders` | `Integer, required` |  |
| `IsAvailable` | `Boolean, required` |  |
| `SlotName` | `String, required` |  |


### DeliverySlots Update Fields
_No fields available_


### DeliverySlots Search Parameters Fields
| Field | Type | Description |
|---|---|---|
| `SlotDate` | `DateTime, optional` |  |
| `StartTime` | `DateTime, optional` |  |
| `EndTime` | `DateTime, optional` |  |
| `MaxOrders` | `Integer, optional` |  |
| `CurrentOrders` | `Integer, optional` |  |
| `IsAvailable` | `Boolean, optional` |  |
| `SlotName` | `String, optional` |  |



## How to Use delivery slots Methods

### Creating a delivery slots
Use `create` to add a new delivery slots.

**Example:**
```typescript
const newData = { /* "SlotDate": faker.date.recent().toISOString(),
"StartTime": faker.date.recent().toISOString(),
"EndTime": faker.date.recent().toISOString(),
"MaxOrders": faker.number.int({ max: 9999 }),
"CurrentOrders": faker.number.int({ max: 9999 }),
"IsAvailable": faker.datatype.boolean(),
"SlotName": faker.person.fullName(),
 */ };
const response = await sdk.delivery_slots.create(newData);
console.log('Created:', response.data);
```

### Getting a delivery slots by ID
Use `getById` to retrieve a delivery slots by its ID.

**Example:**
```typescript
const response = await sdk.delivery_slots.getById(delivery_slotsId);
console.log('delivery_slots Details:', response.data);
```

### Searching for delivery slots
Use `search` to find delivery slots using filters.

**Example:**
```typescript
const queryParams = { /* "SlotDate": faker.date.recent().toISOString(),
"StartTime": faker.date.recent().toISOString(),
"EndTime": faker.date.recent().toISOString(),
"MaxOrders": faker.number.int({ max: 9999 }),
"CurrentOrders": faker.number.int({ max: 9999 }),
"IsAvailable": faker.datatype.boolean(),
"SlotName": faker.person.fullName(),
 */ };
const response = await sdk.delivery_slots.search(queryParams);
console.log('Search Results:', response.data);
```

### Updating a delivery slots
Use `update` to modify an existing delivery_slots.

**Example:**
```typescript
const updatedData = { /* "SlotDate": faker.date.recent().toISOString(),
"StartTime": faker.date.recent().toISOString(),
"EndTime": faker.date.recent().toISOString(),
"MaxOrders": faker.number.int({ max: 9999 }),
"CurrentOrders": faker.number.int({ max: 9999 }),
"IsAvailable": faker.datatype.boolean(),
"SlotName": faker.person.fullName(),
 */ };
const response = await sdk.delivery_slots.update(delivery_slotsId, updatedData);
console.log('Updated:', response.data);
```

### Deleting a delivery slots
Use `delete` to remove a delivery slots by its ID.

**Example:**
```typescript
const response = await sdk.delivery_slots.delete(delivery_slotsId);
console.log('delivery_slots Deleted:', response);
```
