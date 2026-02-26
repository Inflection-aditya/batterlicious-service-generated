# UserReviews SDK Documentation

## Overview



### UserReviews Creation Fields
| Field | Type | Description |
|---|---|---|
| `UserId` | `UUID, required` |  |
| `ReviewType` | `String, required` |  |
| `OverallRating` | `Integer, required` |  |
| `FoodQualityRating` | `Integer, required` |  |
| `PackagingRating` | `Integer, required` |  |
| `ValueRating` | `Integer, required` |  |
| `ServiceRating` | `Integer, required` |  |
| `ReviewTitle` | `String, required` |  |
| `ReviewText` | `LongString, required` |  |


### UserReviews Update Fields
_No fields available_


### UserReviews Search Parameters Fields
| Field | Type | Description |
|---|---|---|
| `UserId` | `UUID, optional` |  |
| `ReviewType` | `String, optional` |  |
| `OverallRating` | `Integer, optional` |  |
| `FoodQualityRating` | `Integer, optional` |  |
| `PackagingRating` | `Integer, optional` |  |
| `ValueRating` | `Integer, optional` |  |
| `ServiceRating` | `Integer, optional` |  |
| `ReviewTitle` | `String, optional` |  |
| `ReviewText` | `LongString, optional` |  |



## How to Use user reviews Methods

### Creating a user reviews
Use `create` to add a new user reviews.

**Example:**
```typescript
const newData = { /* "UserId": "{{USER_ID}}",
"ReviewType": faker.lorem.sentence(3),
"OverallRating": faker.number.int({ max: 9999 }),
"FoodQualityRating": faker.number.int({ max: 9999 }),
"PackagingRating": faker.number.int({ max: 9999 }),
"ValueRating": faker.number.int({ max: 9999 }),
"ServiceRating": faker.number.int({ max: 9999 }),
"ReviewTitle": faker.lorem.sentence(3),
"ReviewText": faker.lorem.paragraph(),
 */ };
const response = await sdk.user_reviews.create(newData);
console.log('Created:', response.data);
```

### Getting a user reviews by ID
Use `getById` to retrieve a user reviews by its ID.

**Example:**
```typescript
const response = await sdk.user_reviews.getById(user_reviewsId);
console.log('user_reviews Details:', response.data);
```

### Searching for user reviews
Use `search` to find user reviews using filters.

**Example:**
```typescript
const queryParams = { /* "UserId": "{{USER_ID}}",
"ReviewType": faker.lorem.sentence(3),
"OverallRating": faker.number.int({ max: 9999 }),
"FoodQualityRating": faker.number.int({ max: 9999 }),
"PackagingRating": faker.number.int({ max: 9999 }),
"ValueRating": faker.number.int({ max: 9999 }),
"ServiceRating": faker.number.int({ max: 9999 }),
"ReviewTitle": faker.lorem.sentence(3),
"ReviewText": faker.lorem.paragraph(),
 */ };
const response = await sdk.user_reviews.search(queryParams);
console.log('Search Results:', response.data);
```

### Updating a user reviews
Use `update` to modify an existing user_reviews.

**Example:**
```typescript
const updatedData = { /* "UserId": "{{USER_ID}}",
"ReviewType": faker.lorem.sentence(3),
"OverallRating": faker.number.int({ max: 9999 }),
"FoodQualityRating": faker.number.int({ max: 9999 }),
"PackagingRating": faker.number.int({ max: 9999 }),
"ValueRating": faker.number.int({ max: 9999 }),
"ServiceRating": faker.number.int({ max: 9999 }),
"ReviewTitle": faker.lorem.sentence(3),
"ReviewText": faker.lorem.paragraph(),
 */ };
const response = await sdk.user_reviews.update(user_reviewsId, updatedData);
console.log('Updated:', response.data);
```

### Deleting a user reviews
Use `delete` to remove a user reviews by its ID.

**Example:**
```typescript
const response = await sdk.user_reviews.delete(user_reviewsId);
console.log('user_reviews Deleted:', response);
```
