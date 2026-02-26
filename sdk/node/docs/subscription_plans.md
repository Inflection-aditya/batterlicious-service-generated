# SubscriptionPlan SDK Documentation

## Overview



### SubscriptionPlan Creation Fields
| Field | Type | Description |
|---|---|---|
| `PlanName` | `String, required` |  |
| `Description` | `String, required` |  |
| `Duration` | `Integer, required` |  |
| `PricePerDay` | `Float, required` |  |
| `TotalPrice` | `Float, required` |  |


### SubscriptionPlan Update Fields
_No fields available_


### SubscriptionPlan Search Parameters Fields
| Field | Type | Description |
|---|---|---|
| `PlanName` | `String, optional` |  |
| `Description` | `String, optional` |  |
| `Duration` | `Integer, optional` |  |
| `PricePerDay` | `Float, optional` |  |
| `TotalPrice` | `Float, optional` |  |



## How to Use subscription plans Methods

### Creating a subscription plans
Use `create` to add a new subscription plans.

**Example:**
```typescript
const newData = { /* "PlanName": faker.person.fullName(),
"Description": faker.lorem.words(3),
"Duration": faker.number.int({ max: 9999 }),
"PricePerDay": faker.number.float({ min: 1, max: 100 }),
"TotalPrice": faker.number.float({ min: 1, max: 100 }),
 */ };
const response = await sdk.subscription_plans.create(newData);
console.log('Created:', response.data);
```

### Getting a subscription plans by ID
Use `getById` to retrieve a subscription plans by its ID.

**Example:**
```typescript
const response = await sdk.subscription_plans.getById(subscription_plansId);
console.log('subscription_plans Details:', response.data);
```

### Searching for subscription plans
Use `search` to find subscription plans using filters.

**Example:**
```typescript
const queryParams = { /* "PlanName": faker.person.fullName(),
"Description": faker.lorem.words(3),
"Duration": faker.number.int({ max: 9999 }),
"PricePerDay": faker.number.float({ min: 1, max: 100 }),
"TotalPrice": faker.number.float({ min: 1, max: 100 }),
 */ };
const response = await sdk.subscription_plans.search(queryParams);
console.log('Search Results:', response.data);
```

### Updating a subscription plans
Use `update` to modify an existing subscription_plans.

**Example:**
```typescript
const updatedData = { /* "PlanName": faker.person.fullName(),
"Description": faker.lorem.words(3),
"Duration": faker.number.int({ max: 9999 }),
"PricePerDay": faker.number.float({ min: 1, max: 100 }),
"TotalPrice": faker.number.float({ min: 1, max: 100 }),
 */ };
const response = await sdk.subscription_plans.update(subscription_plansId, updatedData);
console.log('Updated:', response.data);
```

### Deleting a subscription plans
Use `delete` to remove a subscription plans by its ID.

**Example:**
```typescript
const response = await sdk.subscription_plans.delete(subscription_plansId);
console.log('subscription_plans Deleted:', response);
```
