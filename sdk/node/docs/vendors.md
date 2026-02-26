# Vendors SDK Documentation

## Overview



### Vendors Creation Fields
| Field | Type | Description |
|---|---|---|
| `BusinessName` | `String, required` |  |
| `BusinessType` | `String, required` |  |
| `Description` | `String, required` |  |
| `Logo` | `String, required` |  |
| `ContactPhone` | `String, required` |  |
| `ContactEmail` | `String, required` |  |
| `OpeningHours` | `String, required` |  |
| `Rating` | `Integer, required` |  |


### Vendors Update Fields
_No fields available_


### Vendors Search Parameters Fields
| Field | Type | Description |
|---|---|---|
| `BusinessName` | `String, optional` |  |
| `BusinessType` | `String, optional` |  |
| `Description` | `String, optional` |  |
| `Logo` | `String, optional` |  |
| `ContactPhone` | `String, optional` |  |
| `ContactEmail` | `String, optional` |  |
| `OpeningHours` | `String, optional` |  |
| `Rating` | `Integer, optional` |  |



## How to Use vendors Methods

### Creating a vendors
Use `create` to add a new vendors.

**Example:**
```typescript
const newData = { /* "BusinessName": faker.person.fullName(),
"BusinessType": faker.lorem.sentence(3),
"Description": faker.lorem.words(3),
"Logo": faker.lorem.sentence(3),
"ContactPhone": faker.phone.number(),
"ContactEmail": faker.internet.email(),
"OpeningHours": faker.lorem.sentence(3),
"Rating": faker.number.int({ max: 9999 }),
 */ };
const response = await sdk.vendors.create(newData);
console.log('Created:', response.data);
```

### Getting a vendors by ID
Use `getById` to retrieve a vendors by its ID.

**Example:**
```typescript
const response = await sdk.vendors.getById(vendorsId);
console.log('vendors Details:', response.data);
```

### Searching for vendors
Use `search` to find vendors using filters.

**Example:**
```typescript
const queryParams = { /* "BusinessName": faker.person.fullName(),
"BusinessType": faker.lorem.sentence(3),
"Description": faker.lorem.words(3),
"Logo": faker.lorem.sentence(3),
"ContactPhone": faker.phone.number(),
"ContactEmail": faker.internet.email(),
"OpeningHours": faker.lorem.sentence(3),
"Rating": faker.number.int({ max: 9999 }),
 */ };
const response = await sdk.vendors.search(queryParams);
console.log('Search Results:', response.data);
```

### Updating a vendors
Use `update` to modify an existing vendors.

**Example:**
```typescript
const updatedData = { /* "BusinessName": faker.person.fullName(),
"BusinessType": faker.lorem.sentence(3),
"Description": faker.lorem.words(3),
"Logo": faker.lorem.sentence(3),
"ContactPhone": faker.phone.number(),
"ContactEmail": faker.internet.email(),
"OpeningHours": faker.lorem.sentence(3),
"Rating": faker.number.int({ max: 9999 }),
 */ };
const response = await sdk.vendors.update(vendorsId, updatedData);
console.log('Updated:', response.data);
```

### Deleting a vendors
Use `delete` to remove a vendors by its ID.

**Example:**
```typescript
const response = await sdk.vendors.delete(vendorsId);
console.log('vendors Deleted:', response);
```
