# DeliveryCharges SDK Documentation

## Overview



### DeliveryCharges Creation Fields
| Field | Type | Description |
|---|---|---|
| `ServiceType` | `String, required` |  |
| `MinDistance` | `Integer, required` |  |
| `MaxDistance` | `Integer, required` |  |
| `BaseCharge` | `Float, required` |  |
| `PerKmCharge` | `Float, required` |  |


### DeliveryCharges Update Fields
_No fields available_


### DeliveryCharges Search Parameters Fields
| Field | Type | Description |
|---|---|---|
| `ServiceType` | `String, optional` |  |
| `MinDistance` | `Integer, optional` |  |
| `MaxDistance` | `Integer, optional` |  |
| `BaseCharge` | `Float, optional` |  |
| `PerKmCharge` | `Float, optional` |  |



## How to Use delivery charges Methods

### Creating a delivery charges
Use `create` to add a new delivery charges.

**Example:**
```typescript
const newData = { /* "ServiceType": faker.lorem.sentence(3),
"MinDistance": faker.number.int({ max: 9999 }),
"MaxDistance": faker.number.int({ max: 9999 }),
"BaseCharge": faker.number.float({ min: 1, max: 100 }),
"PerKmCharge": faker.number.float({ min: 1, max: 100 }),
 */ };
const response = await sdk.delivery_charges.create(newData);
console.log('Created:', response.data);
```

### Getting a delivery charges by ID
Use `getById` to retrieve a delivery charges by its ID.

**Example:**
```typescript
const response = await sdk.delivery_charges.getById(delivery_chargesId);
console.log('delivery_charges Details:', response.data);
```

### Searching for delivery charges
Use `search` to find delivery charges using filters.

**Example:**
```typescript
const queryParams = { /* "ServiceType": faker.lorem.sentence(3),
"MinDistance": faker.number.int({ max: 9999 }),
"MaxDistance": faker.number.int({ max: 9999 }),
"BaseCharge": faker.number.float({ min: 1, max: 100 }),
"PerKmCharge": faker.number.float({ min: 1, max: 100 }),
 */ };
const response = await sdk.delivery_charges.search(queryParams);
console.log('Search Results:', response.data);
```

### Updating a delivery charges
Use `update` to modify an existing delivery_charges.

**Example:**
```typescript
const updatedData = { /* "ServiceType": faker.lorem.sentence(3),
"MinDistance": faker.number.int({ max: 9999 }),
"MaxDistance": faker.number.int({ max: 9999 }),
"BaseCharge": faker.number.float({ min: 1, max: 100 }),
"PerKmCharge": faker.number.float({ min: 1, max: 100 }),
 */ };
const response = await sdk.delivery_charges.update(delivery_chargesId, updatedData);
console.log('Updated:', response.data);
```

### Deleting a delivery charges
Use `delete` to remove a delivery charges by its ID.

**Example:**
```typescript
const response = await sdk.delivery_charges.delete(delivery_chargesId);
console.log('delivery_charges Deleted:', response);
```
