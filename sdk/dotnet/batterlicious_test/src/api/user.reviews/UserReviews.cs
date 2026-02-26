
using Newtonsoft.Json;
using Bogus;
using batterlicious_test.src.api.user.reviews.user.reviewsvalidation;
using batterlicious_test.src.api.user.reviews.user.reviewsmodel;
using FluentValidation;

namespace batterlicious_test.src.api.user.reviews.user.reviewsservice;

public class UserReviews
{
    private readonly APIClient _client;

    public UserReviews(APIClient client)
    {
        _client = client;
    }
    public Task<string> Create(UserReviewsCreateModel userReviews)
    {
        return _client.Request("/user.reviews", HttpMethod.Post, userReviews);
    }

    public Task<string> GetById(string userReviewsId)
    {
        return _client.Request($"/user.reviews/{userReviewsId}", HttpMethod.Get);
    }

    public Task<string> Search(UserReviewsSearchFilters searchFilters)
    {
        var queryParams = new List<string>();

        if (!string.IsNullOrEmpty(searchFilters.ReviewType)) queryParams.Add($"ReviewType={searchFilters.ReviewType}");
if (searchFilters.OverallRating != null) queryParams.Add($"OverallRating={searchFilters.OverallRating}");
if (searchFilters.FoodQualityRating != null) queryParams.Add($"FoodQualityRating={searchFilters.FoodQualityRating}");
if (searchFilters.PackagingRating != null) queryParams.Add($"PackagingRating={searchFilters.PackagingRating}");
if (searchFilters.ValueRating != null) queryParams.Add($"ValueRating={searchFilters.ValueRating}");
if (searchFilters.ServiceRating != null) queryParams.Add($"ServiceRating={searchFilters.ServiceRating}");
if (!string.IsNullOrEmpty(searchFilters.ReviewTitle)) queryParams.Add($"ReviewTitle={searchFilters.ReviewTitle}");


        var queryString = string.Join("&", queryParams);
        return _client.Request($"/user.reviews/search?{queryString}", HttpMethod.Get);
    }

    public Task<string> Update(string userReviewsId, UserReviewsUpdateModel userReviews)
    {
        return _client.Request($"/user.reviews/{userReviewsId}", HttpMethod.Put, userReviews);
    }

    public Task<string> Delete(string userReviewsId)
    {
        return _client.Request($"/user.reviews/{userReviewsId}", HttpMethod.Delete);
    }

    public async Task ExecuteUserReviewsOperations()
    {
        var faker = new Faker("en");

        var createValidator = new UserReviewsCreateModelValidator();
        var createNewUserReviews = new UserReviewsCreateModel
        {
                        UserId= "{{USER_ID}}",
            ReviewType= faker.Lorem.Sentence(3),
            OverallRating= faker.Random.Int(1, 10000),
            FoodQualityRating= faker.Random.Int(1, 10000),
            PackagingRating= faker.Random.Int(1, 10000),
            ValueRating= faker.Random.Int(1, 10000),
            ServiceRating= faker.Random.Int(1, 10000),
            ReviewTitle= faker.Lorem.Sentence(3),
            ReviewText= faker.Lorem.Paragraph(),

        };

        var createValidationResult = createValidator.Validate(createNewUserReviews);
        if (!createValidationResult.IsValid)
        {
            foreach (var error in createValidationResult.Errors)
            {
                Console.WriteLine("Validation error:" + error.ErrorMessage);
            }
            return;
        }

        if (!ValidationHelper.TryValidateModel(createNewUserReviews, out var validationResults))
        {
            foreach (var validationResult in validationResults)
            {
                Console.WriteLine(validationResult.ErrorMessage);
            }
            return;
        }

        var createResponse = await Create(createNewUserReviews);
        dynamic createdUserReviews = JsonConvert.DeserializeObject(createResponse);
        Console.WriteLine("Create: " + JsonConvert.SerializeObject(createdUserReviews, Formatting.Indented));

        string userReviewsId = createdUserReviews.Data.id.ToString();

        var retrievedResponse = await GetById(userReviewsId);
        dynamic retrieved = JsonConvert.DeserializeObject(retrievedResponse);
        Console.WriteLine("GetById: " + JsonConvert.SerializeObject(retrieved, Formatting.Indented));

        var searchValidator = new UserReviewsSearchFiltersValidator();
        var searchFilters = new UserReviewsSearchFilters
        {
                        ReviewType= createNewUserReviews.ReviewType,
            OverallRating= createNewUserReviews.OverallRating,
            FoodQualityRating= createNewUserReviews.FoodQualityRating,
            PackagingRating= createNewUserReviews.PackagingRating,
            ValueRating= createNewUserReviews.ValueRating,
            ServiceRating= createNewUserReviews.ServiceRating,
            ReviewTitle= createNewUserReviews.ReviewTitle,

        };

        var searchValidationResult = searchValidator.Validate(searchFilters);
        if (!searchValidationResult.IsValid)
        {
            foreach (var error in searchValidationResult.Errors)
            {
                Console.WriteLine("Validation error:" + error.ErrorMessage);
            }
            return;
        }

        var searchResultsResponse = await Search(searchFilters);
        dynamic searchResults = JsonConvert.DeserializeObject(searchResultsResponse);
        Console.WriteLine("Search: " + JsonConvert.SerializeObject(searchResults, Formatting.Indented));

        var updateValidator = new UserReviewsUpdateModelValidator();
        var updatedUserReviews = new UserReviewsUpdateModel
        {
                        UserId= "{{USER_ID}}",
            ReviewType= faker.Lorem.Sentence(3),
            OverallRating= faker.Random.Int(1, 10000),
            FoodQualityRating= faker.Random.Int(1, 10000),
            PackagingRating= faker.Random.Int(1, 10000),
            ValueRating= faker.Random.Int(1, 10000),
            ServiceRating= faker.Random.Int(1, 10000),
            ReviewTitle= faker.Lorem.Sentence(3),
            ReviewText= faker.Lorem.Paragraph(),

        };

        var updateValidationResult = updateValidator.Validate(updatedUserReviews);
        if (!updateValidationResult.IsValid)
        {
            foreach (var error in updateValidationResult.Errors)
            {
                Console.WriteLine("Validation error:" + error.ErrorMessage);
            }
            return;
        }

        var updateResponse = await Update(userReviewsId, updatedUserReviews);
        dynamic updated = JsonConvert.DeserializeObject(updateResponse);
        Console.WriteLine("Update: " + JsonConvert.SerializeObject(updated, Formatting.Indented));

        var deleteResponse = await Delete(userReviewsId);
        dynamic deleted = JsonConvert.DeserializeObject(deleteResponse);
        Console.WriteLine("Delete: " + JsonConvert.SerializeObject(deleted, Formatting.Indented));
    }
}
