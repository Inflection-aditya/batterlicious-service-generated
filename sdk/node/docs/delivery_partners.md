# DeliveryPartner SDK Documentation

## Overview



### DeliveryPartner Creation Fields
| Field | Type | Description |
|---|---|---|
| `PartnerName` | `String, required` |  |
| `PartnerType` | `String, required` |  |
| `Phone` | `String, required` |  |
| `Email` | `String, required` |  |
| `VehicleType` | `String, required` |  |
| `VehicleNo` | `String, required` |  |
| `LicenseNo` | `String, required` |  |
| `CoverageAreas` | `String, required` |  |
| `Rating` | `Integer, required` |  |


### DeliveryPartner Update Fields
_No fields available_


### DeliveryPartner Search Parameters Fields
| Field | Type | Description |
|---|---|---|
| `PartnerName` | `String, optional` |  |
| `PartnerType` | `String, optional` |  |
| `Phone` | `String, optional` |  |
| `Email` | `String, optional` |  |
| `VehicleType` | `String, optional` |  |
| `VehicleNo` | `String, optional` |  |
| `LicenseNo` | `String, optional` |  |
| `CoverageAreas` | `String, optional` |  |
| `Rating` | `Integer, optional` |  |



## How to Use delivery partners Methods

### Creating a delivery partners
Use `create` to add a new delivery partners.

**Example:**
```typescript
const newData = { /* "PartnerName": faker.person.fullName(),
"PartnerType": faker.lorem.sentence(3),
"Phone": faker.phone.number(),
"Email": faker.internet.email(),
"VehicleType": faker.lorem.sentence(3),
"VehicleNo": faker.lorem.sentence(3),
"LicenseNo": faker.lorem.sentence(3),
"CoverageAreas": faker.lorem.sentence(3),
"Rating": faker.number.int({ max: 9999 }),
 */ };
const response = await sdk.delivery_partners.create(newData);
console.log('Created:', response.data);
```

### Getting a delivery partners by ID
Use `getById` to retrieve a delivery partners by its ID.

**Example:**
```typescript
const response = await sdk.delivery_partners.getById(delivery_partnersId);
console.log('delivery_partners Details:', response.data);
```

### Searching for delivery partners
Use `search` to find delivery partners using filters.

**Example:**
```typescript
const queryParams = { /* "PartnerName": faker.person.fullName(),
"PartnerType": faker.lorem.sentence(3),
"Phone": faker.phone.number(),
"Email": faker.internet.email(),
"VehicleType": faker.lorem.sentence(3),
"VehicleNo": faker.lorem.sentence(3),
"LicenseNo": faker.lorem.sentence(3),
"CoverageAreas": faker.lorem.sentence(3),
"Rating": faker.number.int({ max: 9999 }),
 */ };
const response = await sdk.delivery_partners.search(queryParams);
console.log('Search Results:', response.data);
```

### Updating a delivery partners
Use `update` to modify an existing delivery_partners.

**Example:**
```typescript
const updatedData = { /* "PartnerName": faker.person.fullName(),
"PartnerType": faker.lorem.sentence(3),
"Phone": faker.phone.number(),
"Email": faker.internet.email(),
"VehicleType": faker.lorem.sentence(3),
"VehicleNo": faker.lorem.sentence(3),
"LicenseNo": faker.lorem.sentence(3),
"CoverageAreas": faker.lorem.sentence(3),
"Rating": faker.number.int({ max: 9999 }),
 */ };
const response = await sdk.delivery_partners.update(delivery_partnersId, updatedData);
console.log('Updated:', response.data);
```

### Deleting a delivery partners
Use `delete` to remove a delivery partners by its ID.

**Example:**
```typescript
const response = await sdk.delivery_partners.delete(delivery_partnersId);
console.log('delivery_partners Deleted:', response);
```
