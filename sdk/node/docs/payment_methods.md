# PaymentMethods SDK Documentation

## Overview



### PaymentMethods Creation Fields
| Field | Type | Description |
|---|---|---|
| `UserId` | `UUID, required` |  |
| `MethodType` | `Enum, required` |  |
| `MethodName` | `String, required` |  |
| `IsDefualt` | `Boolean, required` |  |
| `IsActive` | `Boolean, required` |  |


### PaymentMethods Update Fields
_No fields available_


### PaymentMethods Search Parameters Fields
| Field | Type | Description |
|---|---|---|
| `UserId` | `UUID, optional` |  |
| `MethodType` | `Enum, optional` |  |
| `MethodName` | `String, optional` |  |
| `IsDefualt` | `Boolean, optional` |  |
| `IsActive` | `Boolean, optional` |  |



## How to Use payment methods Methods

### Creating a payment methods
Use `create` to add a new payment methods.

**Example:**
```typescript
const newData = { /* "UserId": "{{USER_ID}}",
"MethodType": "card",
"MethodName": faker.person.fullName(),
"IsDefualt": faker.datatype.boolean(),
"IsActive": faker.datatype.boolean(),
 */ };
const response = await sdk.payment_methods.create(newData);
console.log('Created:', response.data);
```

### Getting a payment methods by ID
Use `getById` to retrieve a payment methods by its ID.

**Example:**
```typescript
const response = await sdk.payment_methods.getById(payment_methodsId);
console.log('payment_methods Details:', response.data);
```

### Searching for payment methods
Use `search` to find payment methods using filters.

**Example:**
```typescript
const queryParams = { /* "UserId": "{{USER_ID}}",
"MethodType": "card",
"MethodName": faker.person.fullName(),
"IsDefualt": faker.datatype.boolean(),
"IsActive": faker.datatype.boolean(),
 */ };
const response = await sdk.payment_methods.search(queryParams);
console.log('Search Results:', response.data);
```

### Updating a payment methods
Use `update` to modify an existing payment_methods.

**Example:**
```typescript
const updatedData = { /* "UserId": "{{USER_ID}}",
"MethodType": "card",
"MethodName": faker.person.fullName(),
"IsDefualt": faker.datatype.boolean(),
"IsActive": faker.datatype.boolean(),
 */ };
const response = await sdk.payment_methods.update(payment_methodsId, updatedData);
console.log('Updated:', response.data);
```

### Deleting a payment methods
Use `delete` to remove a payment methods by its ID.

**Example:**
```typescript
const response = await sdk.payment_methods.delete(payment_methodsId);
console.log('payment_methods Deleted:', response);
```
