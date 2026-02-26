# Products SDK Documentation

## Overview



### Products Creation Fields
| Field | Type | Description |
|---|---|---|
| `ProductName` | `String, required` |  |
| `ProductDescription` | `String, required` |  |
| `ProductImage` | `LongString, required` |  |
| `Price` | `Float, required` |  |
| `IsAvailable` | `Boolean, required` |  |
| `ProductType` | `String, required` |  |
| `Quantity` | `Integer, required` |  |
| `Weight` | `Float, required` |  |
| `FinalPrice` | `Float, required` |  |


### Products Update Fields
_No fields available_


### Products Search Parameters Fields
| Field | Type | Description |
|---|---|---|
| `ProductName` | `String, optional` |  |
| `ProductDescription` | `String, optional` |  |
| `ProductImage` | `LongString, optional` |  |
| `Price` | `Float, optional` |  |
| `IsAvailable` | `Boolean, optional` |  |
| `ProductType` | `String, optional` |  |
| `Quantity` | `Integer, optional` |  |
| `Weight` | `Float, optional` |  |
| `FinalPrice` | `Float, optional` |  |



## How to Use products Methods

### Creating a products
Use `create` to add a new products.

**Example:**
```typescript
const newData = { /* "ProductName": faker.person.fullName(),
"ProductDescription": faker.lorem.words(3),
"ProductImage": faker.lorem.paragraph(),
"Price": faker.number.float({ min: 1, max: 100 }),
"IsAvailable": faker.datatype.boolean(),
"ProductType": faker.lorem.sentence(3),
"Quantity": faker.number.int({ max: 9999 }),
"Weight": faker.number.float({ min: 1, max: 100 }),
"FinalPrice": faker.number.float({ min: 1, max: 100 }),
 */ };
const response = await sdk.products.create(newData);
console.log('Created:', response.data);
```

### Getting a products by ID
Use `getById` to retrieve a products by its ID.

**Example:**
```typescript
const response = await sdk.products.getById(productsId);
console.log('products Details:', response.data);
```

### Searching for products
Use `search` to find products using filters.

**Example:**
```typescript
const queryParams = { /* "ProductName": faker.person.fullName(),
"ProductDescription": faker.lorem.words(3),
"ProductImage": faker.lorem.paragraph(),
"Price": faker.number.float({ min: 1, max: 100 }),
"IsAvailable": faker.datatype.boolean(),
"ProductType": faker.lorem.sentence(3),
"Quantity": faker.number.int({ max: 9999 }),
"Weight": faker.number.float({ min: 1, max: 100 }),
"FinalPrice": faker.number.float({ min: 1, max: 100 }),
 */ };
const response = await sdk.products.search(queryParams);
console.log('Search Results:', response.data);
```

### Updating a products
Use `update` to modify an existing products.

**Example:**
```typescript
const updatedData = { /* "ProductName": faker.person.fullName(),
"ProductDescription": faker.lorem.words(3),
"ProductImage": faker.lorem.paragraph(),
"Price": faker.number.float({ min: 1, max: 100 }),
"IsAvailable": faker.datatype.boolean(),
"ProductType": faker.lorem.sentence(3),
"Quantity": faker.number.int({ max: 9999 }),
"Weight": faker.number.float({ min: 1, max: 100 }),
"FinalPrice": faker.number.float({ min: 1, max: 100 }),
 */ };
const response = await sdk.products.update(productsId, updatedData);
console.log('Updated:', response.data);
```

### Deleting a products
Use `delete` to remove a products by its ID.

**Example:**
```typescript
const response = await sdk.products.delete(productsId);
console.log('products Deleted:', response);
```
