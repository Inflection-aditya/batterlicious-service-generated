# ProductCategories SDK Documentation

## Overview



### ProductCategories Creation Fields
| Field | Type | Description |
|---|---|---|
| `CategoryName` | `LongString, required` |  |
| `CategoryImage` | `LongString, required` |  |
| `IsActive` | `Boolean, required` |  |


### ProductCategories Update Fields
_No fields available_


### ProductCategories Search Parameters Fields
| Field | Type | Description |
|---|---|---|
| `CategoryName` | `LongString, optional` |  |
| `CategoryImage` | `LongString, optional` |  |
| `IsActive` | `Boolean, optional` |  |



## How to Use product categories Methods

### Creating a product categories
Use `create` to add a new product categories.

**Example:**
```typescript
const newData = { /* "CategoryName": faker.person.fullName(),
"CategoryImage": faker.lorem.paragraph(),
"IsActive": faker.datatype.boolean(),
 */ };
const response = await sdk.product_categories.create(newData);
console.log('Created:', response.data);
```

### Getting a product categories by ID
Use `getById` to retrieve a product categories by its ID.

**Example:**
```typescript
const response = await sdk.product_categories.getById(product_categoriesId);
console.log('product_categories Details:', response.data);
```

### Searching for product categories
Use `search` to find product categories using filters.

**Example:**
```typescript
const queryParams = { /* "CategoryName": faker.person.fullName(),
"CategoryImage": faker.lorem.paragraph(),
"IsActive": faker.datatype.boolean(),
 */ };
const response = await sdk.product_categories.search(queryParams);
console.log('Search Results:', response.data);
```

### Updating a product categories
Use `update` to modify an existing product_categories.

**Example:**
```typescript
const updatedData = { /* "CategoryName": faker.person.fullName(),
"CategoryImage": faker.lorem.paragraph(),
"IsActive": faker.datatype.boolean(),
 */ };
const response = await sdk.product_categories.update(product_categoriesId, updatedData);
console.log('Updated:', response.data);
```

### Deleting a product categories
Use `delete` to remove a product categories by its ID.

**Example:**
```typescript
const response = await sdk.product_categories.delete(product_categoriesId);
console.log('product_categories Deleted:', response);
```
