# ProductVariants SDK Documentation

## Overview



### ProductVariants Creation Fields
| Field | Type | Description |
|---|---|---|
| `VariantName` | `String, required` |  |
| `VariantType` | `String, required` |  |
| `PriceAdjustments` | `String, required` |  |
| `StockQuantity` | `Integer, required` |  |


### ProductVariants Update Fields
_No fields available_


### ProductVariants Search Parameters Fields
| Field | Type | Description |
|---|---|---|
| `VariantName` | `String, optional` |  |
| `VariantType` | `String, optional` |  |
| `PriceAdjustments` | `String, optional` |  |
| `StockQuantity` | `Integer, optional` |  |



## How to Use product variants Methods

### Creating a product variants
Use `create` to add a new product variants.

**Example:**
```typescript
const newData = { /* "VariantName": faker.person.fullName(),
"VariantType": faker.lorem.sentence(3),
"PriceAdjustments": faker.lorem.sentence(3),
"StockQuantity": faker.number.int({ max: 9999 }),
 */ };
const response = await sdk.product_variants.create(newData);
console.log('Created:', response.data);
```

### Getting a product variants by ID
Use `getById` to retrieve a product variants by its ID.

**Example:**
```typescript
const response = await sdk.product_variants.getById(product_variantsId);
console.log('product_variants Details:', response.data);
```

### Searching for product variants
Use `search` to find product variants using filters.

**Example:**
```typescript
const queryParams = { /* "VariantName": faker.person.fullName(),
"VariantType": faker.lorem.sentence(3),
"PriceAdjustments": faker.lorem.sentence(3),
"StockQuantity": faker.number.int({ max: 9999 }),
 */ };
const response = await sdk.product_variants.search(queryParams);
console.log('Search Results:', response.data);
```

### Updating a product variants
Use `update` to modify an existing product_variants.

**Example:**
```typescript
const updatedData = { /* "VariantName": faker.person.fullName(),
"VariantType": faker.lorem.sentence(3),
"PriceAdjustments": faker.lorem.sentence(3),
"StockQuantity": faker.number.int({ max: 9999 }),
 */ };
const response = await sdk.product_variants.update(product_variantsId, updatedData);
console.log('Updated:', response.data);
```

### Deleting a product variants
Use `delete` to remove a product variants by its ID.

**Example:**
```typescript
const response = await sdk.product_variants.delete(product_variantsId);
console.log('product_variants Deleted:', response);
```
