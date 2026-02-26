# SubscriptionPlan Documentation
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
```dotnet
var newData = { /* "PlanName": faker.Name.FullName(),
"Description": faker.Lorem.Sentence(),
"Duration": faker.Random.Int(1, 10000),
"PricePerDay": faker.Random.Float(1, 100),
"TotalPrice": faker.Random.Float(1, 100),
 */ };
var response = await sdk.subscription_plans.Create(newData);
Console.WriteLine($"Created: response.Data");

```
### Getting a subscription plans by ID
Use `getById` to retrieve a subscription plans by its ID.
**Example:**
```dotnet
var response = await sdk.subscription_plans.GetById(subscription_plansId);
Console.WriteLine($"subscription_plans Details: response.Data");

```
### Searching for subscription plans
Use `search` to find subscription plans using filters.
**Example:**
```dotnet
var queryParams = { /* "PlanName": faker.Name.FullName(),
"Description": faker.Lorem.Sentence(),
"Duration": faker.Random.Int(1, 10000),
"PricePerDay": faker.Random.Float(1, 100),
"TotalPrice": faker.Random.Float(1, 100),
 */ };
var response = await sdk.subscription_plans.Search(queryParams);
Console.WriteLine($"Search Results: response.Data");

```
### Updating a subscription plans
Use `update` to modify an existing subscription_plans.
**Example:**
```dotnet
var updatedData = { /* "PlanName": faker.Name.FullName(),
"Description": faker.Lorem.Sentence(),
"Duration": faker.Random.Int(1, 10000),
"PricePerDay": faker.Random.Float(1, 100),
"TotalPrice": faker.Random.Float(1, 100),
 */ };
var response = await sdk.subscription_plans.Update(subscription_plansId, updatedData);
Console.WriteLine($"Updated: response.Data");

```
### Deleting a subscription plans
Use `delete` to remove a subscription plans by its ID.
**Example:**
```dotnet
var response = await sdk.subscription_plans.Delete(subscription_plansId);
Console.WriteLine($"subscription_plans Deleted: response");

```
