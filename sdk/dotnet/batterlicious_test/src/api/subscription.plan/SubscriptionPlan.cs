
using Newtonsoft.Json;
using Bogus;
using batterlicious_test.src.api.subscription.plan.subscription.planvalidation;
using batterlicious_test.src.api.subscription.plan.subscription.planmodel;
using FluentValidation;

namespace batterlicious_test.src.api.subscription.plan.subscription.planservice;

public class SubscriptionPlan
{
    private readonly APIClient _client;

    public SubscriptionPlan(APIClient client)
    {
        _client = client;
    }
    public Task<string> Create(SubscriptionPlanCreateModel subscriptionPlan)
    {
        return _client.Request("/subscription.plan", HttpMethod.Post, subscriptionPlan);
    }

    public Task<string> GetById(string subscriptionPlanId)
    {
        return _client.Request($"/subscription.plan/{subscriptionPlanId}", HttpMethod.Get);
    }

    public Task<string> Search(SubscriptionPlanSearchFilters searchFilters)
    {
        var queryParams = new List<string>();

        if (!string.IsNullOrEmpty(searchFilters.PlanName)) queryParams.Add($"PlanName={searchFilters.PlanName}");
if (!string.IsNullOrEmpty(searchFilters.Description)) queryParams.Add($"Description={searchFilters.Description}");
if (searchFilters.Duration != null) queryParams.Add($"Duration={searchFilters.Duration}");
if (searchFilters.PricePerDay != null) queryParams.Add($"PricePerDay={searchFilters.PricePerDay}");
if (searchFilters.TotalPrice != null) queryParams.Add($"TotalPrice={searchFilters.TotalPrice}");


        var queryString = string.Join("&", queryParams);
        return _client.Request($"/subscription.plan/search?{queryString}", HttpMethod.Get);
    }

    public Task<string> Update(string subscriptionPlanId, SubscriptionPlanUpdateModel subscriptionPlan)
    {
        return _client.Request($"/subscription.plan/{subscriptionPlanId}", HttpMethod.Put, subscriptionPlan);
    }

    public Task<string> Delete(string subscriptionPlanId)
    {
        return _client.Request($"/subscription.plan/{subscriptionPlanId}", HttpMethod.Delete);
    }

    public async Task ExecuteSubscriptionPlanOperations()
    {
        var faker = new Faker("en");

        var createValidator = new SubscriptionPlanCreateModelValidator();
        var createNewSubscriptionPlan = new SubscriptionPlanCreateModel
        {
                        PlanName= faker.Name.FullName(),
            Description= faker.Lorem.Sentence(),
            Duration= faker.Random.Int(1, 10000),
            PricePerDay= faker.Random.Float(1, 100),
            TotalPrice= faker.Random.Float(1, 100),

        };

        var createValidationResult = createValidator.Validate(createNewSubscriptionPlan);
        if (!createValidationResult.IsValid)
        {
            foreach (var error in createValidationResult.Errors)
            {
                Console.WriteLine("Validation error:" + error.ErrorMessage);
            }
            return;
        }

        if (!ValidationHelper.TryValidateModel(createNewSubscriptionPlan, out var validationResults))
        {
            foreach (var validationResult in validationResults)
            {
                Console.WriteLine(validationResult.ErrorMessage);
            }
            return;
        }

        var createResponse = await Create(createNewSubscriptionPlan);
        dynamic createdSubscriptionPlan = JsonConvert.DeserializeObject(createResponse);
        Console.WriteLine("Create: " + JsonConvert.SerializeObject(createdSubscriptionPlan, Formatting.Indented));

        string subscriptionPlanId = createdSubscriptionPlan.Data.id.ToString();

        var retrievedResponse = await GetById(subscriptionPlanId);
        dynamic retrieved = JsonConvert.DeserializeObject(retrievedResponse);
        Console.WriteLine("GetById: " + JsonConvert.SerializeObject(retrieved, Formatting.Indented));

        var searchValidator = new SubscriptionPlanSearchFiltersValidator();
        var searchFilters = new SubscriptionPlanSearchFilters
        {
                        PlanName= createNewSubscriptionPlan.PlanName,
            Description= createNewSubscriptionPlan.Description,
            Duration= createNewSubscriptionPlan.Duration,
            PricePerDay= createNewSubscriptionPlan.PricePerDay,
            TotalPrice= createNewSubscriptionPlan.TotalPrice,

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

        var updateValidator = new SubscriptionPlanUpdateModelValidator();
        var updatedSubscriptionPlan = new SubscriptionPlanUpdateModel
        {
                        PlanName= faker.Name.FullName(),
            Description= faker.Lorem.Sentence(),
            Duration= faker.Random.Int(1, 10000),
            PricePerDay= faker.Random.Float(1, 100),
            TotalPrice= faker.Random.Float(1, 100),

        };

        var updateValidationResult = updateValidator.Validate(updatedSubscriptionPlan);
        if (!updateValidationResult.IsValid)
        {
            foreach (var error in updateValidationResult.Errors)
            {
                Console.WriteLine("Validation error:" + error.ErrorMessage);
            }
            return;
        }

        var updateResponse = await Update(subscriptionPlanId, updatedSubscriptionPlan);
        dynamic updated = JsonConvert.DeserializeObject(updateResponse);
        Console.WriteLine("Update: " + JsonConvert.SerializeObject(updated, Formatting.Indented));

        var deleteResponse = await Delete(subscriptionPlanId);
        dynamic deleted = JsonConvert.DeserializeObject(deleteResponse);
        Console.WriteLine("Delete: " + JsonConvert.SerializeObject(deleted, Formatting.Indented));
    }
}
