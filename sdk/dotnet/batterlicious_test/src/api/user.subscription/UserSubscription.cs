
using Newtonsoft.Json;
using Bogus;
using batterlicious_test.src.api.user.subscription.user.subscriptionvalidation;
using batterlicious_test.src.api.user.subscription.user.subscriptionmodel;
using FluentValidation;

namespace batterlicious_test.src.api.user.subscription.user.subscriptionservice;

public class UserSubscription
{
    private readonly APIClient _client;

    public UserSubscription(APIClient client)
    {
        _client = client;
    }
    public Task<string> Create(UserSubscriptionCreateModel userSubscription)
    {
        return _client.Request("/user.subscription", HttpMethod.Post, userSubscription);
    }

    public Task<string> GetById(string userSubscriptionId)
    {
        return _client.Request($"/user.subscription/{userSubscriptionId}", HttpMethod.Get);
    }

    public Task<string> Search(UserSubscriptionSearchFilters searchFilters)
    {
        var queryParams = new List<string>();

        if (searchFilters.DeliveryTime != null) queryParams.Add($"DeliveryTime={searchFilters.DeliveryTime.ToString("o")}");
if (searchFilters.StartDate != null) queryParams.Add($"StartDate={searchFilters.StartDate.ToString("o")}");
if (!string.IsNullOrEmpty(searchFilters.EndDate)) queryParams.Add($"EndDate={searchFilters.EndDate}");
if (!string.IsNullOrEmpty(searchFilters.SubscriptionName)) queryParams.Add($"SubscriptionName={searchFilters.SubscriptionName}");
if (searchFilters.TotalAmount != null) queryParams.Add($"TotalAmount={searchFilters.TotalAmount}");


        var queryString = string.Join("&", queryParams);
        return _client.Request($"/user.subscription/search?{queryString}", HttpMethod.Get);
    }

    public Task<string> Update(string userSubscriptionId, UserSubscriptionUpdateModel userSubscription)
    {
        return _client.Request($"/user.subscription/{userSubscriptionId}", HttpMethod.Put, userSubscription);
    }

    public Task<string> Delete(string userSubscriptionId)
    {
        return _client.Request($"/user.subscription/{userSubscriptionId}", HttpMethod.Delete);
    }

    public async Task ExecuteUserSubscriptionOperations()
    {
        var faker = new Faker("en");

        var createValidator = new UserSubscriptionCreateModelValidator();
        var createNewUserSubscription = new UserSubscriptionCreateModel
        {
                        UserId= "{{USER_ID}}",
            DeliveryTime= faker.Date.Past(),
            Status= "cancelled",
            StartDate= faker.Date.Soon(10),
            EndDate= faker.Date.Soon(30),
            SubscriptionName= faker.Name.FullName(),
            TotalAmount= faker.Random.Float(1, 100),

        };

        var createValidationResult = createValidator.Validate(createNewUserSubscription);
        if (!createValidationResult.IsValid)
        {
            foreach (var error in createValidationResult.Errors)
            {
                Console.WriteLine("Validation error:" + error.ErrorMessage);
            }
            return;
        }

        if (!ValidationHelper.TryValidateModel(createNewUserSubscription, out var validationResults))
        {
            foreach (var validationResult in validationResults)
            {
                Console.WriteLine(validationResult.ErrorMessage);
            }
            return;
        }

        var createResponse = await Create(createNewUserSubscription);
        dynamic createdUserSubscription = JsonConvert.DeserializeObject(createResponse);
        Console.WriteLine("Create: " + JsonConvert.SerializeObject(createdUserSubscription, Formatting.Indented));

        string userSubscriptionId = createdUserSubscription.Data.id.ToString();

        var retrievedResponse = await GetById(userSubscriptionId);
        dynamic retrieved = JsonConvert.DeserializeObject(retrievedResponse);
        Console.WriteLine("GetById: " + JsonConvert.SerializeObject(retrieved, Formatting.Indented));

        var searchValidator = new UserSubscriptionSearchFiltersValidator();
        var searchFilters = new UserSubscriptionSearchFilters
        {
                        DeliveryTime= createNewUserSubscription.DeliveryTime,
            StartDate= createNewUserSubscription.StartDate,
            EndDate= createNewUserSubscription.EndDate,
            SubscriptionName= createNewUserSubscription.SubscriptionName,
            TotalAmount= createNewUserSubscription.TotalAmount,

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

        var updateValidator = new UserSubscriptionUpdateModelValidator();
        var updatedUserSubscription = new UserSubscriptionUpdateModel
        {
                        UserId= "{{USER_ID}}",
            DeliveryTime= faker.Date.Past(),
            Status= "cancelled",
            StartDate= faker.Date.Soon(10),
            EndDate= faker.Date.Soon(30),
            SubscriptionName= faker.Name.FullName(),
            TotalAmount= faker.Random.Float(1, 100),

        };

        var updateValidationResult = updateValidator.Validate(updatedUserSubscription);
        if (!updateValidationResult.IsValid)
        {
            foreach (var error in updateValidationResult.Errors)
            {
                Console.WriteLine("Validation error:" + error.ErrorMessage);
            }
            return;
        }

        var updateResponse = await Update(userSubscriptionId, updatedUserSubscription);
        dynamic updated = JsonConvert.DeserializeObject(updateResponse);
        Console.WriteLine("Update: " + JsonConvert.SerializeObject(updated, Formatting.Indented));

        var deleteResponse = await Delete(userSubscriptionId);
        dynamic deleted = JsonConvert.DeserializeObject(deleteResponse);
        Console.WriteLine("Delete: " + JsonConvert.SerializeObject(deleted, Formatting.Indented));
    }
}
