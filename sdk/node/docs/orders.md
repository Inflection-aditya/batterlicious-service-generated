# Order SDK Documentation

## Overview



### Order Creation Fields
| Field | Type | Description |
|---|---|---|
| `UserId` | `UUID, required` |  |
| `OrderNumber` | `String, required` |  |
| `DeliveryAddressId` | `UUID, required` |  |
| `PaymentMethod` | `Enum, required` |  |
| `DeliveryCharges` | `Float, required` |  |
| `TotalAmount` | `Float, required` |  |
| `PaymentStatus` | `Enum, required` |  |
| `TaxAmount` | `Float, required` |  |
| `DiscountAmount` | `Float, required` |  |
| `SubTotal` | `Float, required` |  |
| `EstimateddeliveryTime` | `DateTime, required` |  |
| `ActualDeliveryTime` | `DateTime, required` |  |
| `CancellationReason` | `String, required` |  |


### Order Update Fields
_No fields available_


### Order Search Parameters Fields
| Field | Type | Description |
|---|---|---|
| `UserId` | `UUID, optional` |  |
| `OrderNumber` | `String, optional` |  |
| `DeliveryAddressId` | `UUID, optional` |  |
| `OrderStatus` | `Enum, optional` |  |
| `PaymentMethod` | `Enum, optional` |  |
| `DeliveryCharges` | `Float, optional` |  |
| `TotalAmount` | `Float, optional` |  |
| `PaymentStatus` | `Enum, optional` |  |
| `TaxAmount` | `Float, optional` |  |
| `DiscountAmount` | `Float, optional` |  |
| `SubTotal` | `Float, optional` |  |
| `EstimateddeliveryTime` | `DateTime, optional` |  |
| `ActualDeliveryTime` | `DateTime, optional` |  |
| `CancellationReason` | `String, optional` |  |



## How to Use orders Methods

### Creating a orders
Use `create` to add a new orders.

**Example:**
```typescript
const newData = { /* "UserId": "{{USER_ID}}",
"OrderNumber": faker.lorem.sentence(3),
"DeliveryAddressId": "{{DELIVERY_ADDRESS_ID}}",
"OrderStatus": "Confirmed",
"PaymentMethod": "upi",
"DeliveryCharges": faker.number.float({ min: 1, max: 100 }),
"TotalAmount": faker.number.float({ min: 1, max: 100 }),
"PaymentStatus": "paid",
"TaxAmount": faker.number.float({ min: 1, max: 100 }),
"DiscountAmount": faker.number.float({ min: 1, max: 100 }),
"SubTotal": faker.number.float({ min: 1, max: 100 }),
"EstimateddeliveryTime": faker.date.recent().toISOString(),
"ActualDeliveryTime": faker.date.recent().toISOString(),
"CancellationReason": faker.lorem.sentence(3),
 */ };
const response = await sdk.orders.create(newData);
console.log('Created:', response.data);
```

### Getting a orders by ID
Use `getById` to retrieve a orders by its ID.

**Example:**
```typescript
const response = await sdk.orders.getById(ordersId);
console.log('orders Details:', response.data);
```

### Searching for orders
Use `search` to find orders using filters.

**Example:**
```typescript
const queryParams = { /* "UserId": "{{USER_ID}}",
"OrderNumber": faker.lorem.sentence(3),
"DeliveryAddressId": "{{DELIVERY_ADDRESS_ID}}",
"OrderStatus": "Confirmed",
"PaymentMethod": "upi",
"DeliveryCharges": faker.number.float({ min: 1, max: 100 }),
"TotalAmount": faker.number.float({ min: 1, max: 100 }),
"PaymentStatus": "pending",
"TaxAmount": faker.number.float({ min: 1, max: 100 }),
"DiscountAmount": faker.number.float({ min: 1, max: 100 }),
"SubTotal": faker.number.float({ min: 1, max: 100 }),
"EstimateddeliveryTime": faker.date.recent().toISOString(),
"ActualDeliveryTime": faker.date.recent().toISOString(),
"CancellationReason": faker.lorem.sentence(3),
 */ };
const response = await sdk.orders.search(queryParams);
console.log('Search Results:', response.data);
```

### Updating a orders
Use `update` to modify an existing orders.

**Example:**
```typescript
const updatedData = { /* "UserId": "{{USER_ID}}",
"OrderNumber": faker.lorem.sentence(3),
"DeliveryAddressId": "{{DELIVERY_ADDRESS_ID}}",
"OrderStatus": "Confirmed",
"PaymentMethod": "upi",
"DeliveryCharges": faker.number.float({ min: 1, max: 100 }),
"TotalAmount": faker.number.float({ min: 1, max: 100 }),
"PaymentStatus": "paid",
"TaxAmount": faker.number.float({ min: 1, max: 100 }),
"DiscountAmount": faker.number.float({ min: 1, max: 100 }),
"SubTotal": faker.number.float({ min: 1, max: 100 }),
"EstimateddeliveryTime": faker.date.recent().toISOString(),
"ActualDeliveryTime": faker.date.recent().toISOString(),
"CancellationReason": faker.lorem.sentence(3),
 */ };
const response = await sdk.orders.update(ordersId, updatedData);
console.log('Updated:', response.data);
```

### Deleting a orders
Use `delete` to remove a orders by its ID.

**Example:**
```typescript
const response = await sdk.orders.delete(ordersId);
console.log('orders Deleted:', response);
```
