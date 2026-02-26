# UserReviews Documentation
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
```dotnet
var newData = { /* "UserId": "{{USER_ID}}",
"ReviewType": faker.Lorem.Sentence(3),
"OverallRating": faker.Random.Int(1, 10000),
"FoodQualityRating": faker.Random.Int(1, 10000),
"PackagingRating": faker.Random.Int(1, 10000),
"ValueRating": faker.Random.Int(1, 10000),
"ServiceRating": faker.Random.Int(1, 10000),
"ReviewTitle": faker.Lorem.Sentence(3),
"ReviewText": faker.Lorem.Paragraph(),
 */ };
var response = await sdk.user_reviews.Create(newData);
Console.WriteLine($"Created: response.Data");

```
### Getting a user reviews by ID
Use `getById` to retrieve a user reviews by its ID.
**Example:**
```dotnet
var response = await sdk.user_reviews.GetById(user_reviewsId);
Console.WriteLine($"user_reviews Details: response.Data");

```
### Searching for user reviews
Use `search` to find user reviews using filters.
**Example:**
```dotnet
var queryParams = { /* "UserId": "{{USER_ID}}",
"ReviewType": faker.Lorem.Sentence(3),
"OverallRating": faker.Random.Int(1, 10000),
"FoodQualityRating": faker.Random.Int(1, 10000),
"PackagingRating": faker.Random.Int(1, 10000),
"ValueRating": faker.Random.Int(1, 10000),
"ServiceRating": faker.Random.Int(1, 10000),
"ReviewTitle": faker.Lorem.Sentence(3),
"ReviewText": faker.Lorem.Paragraph(),
 */ };
var response = await sdk.user_reviews.Search(queryParams);
Console.WriteLine($"Search Results: response.Data");

```
### Updating a user reviews
Use `update` to modify an existing user_reviews.
**Example:**
```dotnet
var updatedData = { /* "UserId": "{{USER_ID}}",
"ReviewType": faker.Lorem.Sentence(3),
"OverallRating": faker.Random.Int(1, 10000),
"FoodQualityRating": faker.Random.Int(1, 10000),
"PackagingRating": faker.Random.Int(1, 10000),
"ValueRating": faker.Random.Int(1, 10000),
"ServiceRating": faker.Random.Int(1, 10000),
"ReviewTitle": faker.Lorem.Sentence(3),
"ReviewText": faker.Lorem.Paragraph(),
 */ };
var response = await sdk.user_reviews.Update(user_reviewsId, updatedData);
Console.WriteLine($"Updated: response.Data");

```
### Deleting a user reviews
Use `delete` to remove a user reviews by its ID.
**Example:**
```dotnet
var response = await sdk.user_reviews.Delete(user_reviewsId);
Console.WriteLine($"user_reviews Deleted: response");

```
