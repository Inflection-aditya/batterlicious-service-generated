
using Newtonsoft.Json;
using Bogus;
using batterlicious_test.src.api.discount.usage.discount.usagevalidation;
using batterlicious_test.src.api.discount.usage.discount.usagemodel;
using FluentValidation;

namespace batterlicious_test.src.api.discount.usage.discount.usageservice;

public class DiscountUsage
{
    private readonly APIClient _client;

    public DiscountUsage(APIClient client)
    {
        _client = client;
    }
    public Task<string> Create(DiscountUsageCreateModel discountUsage)
    {
        return _client.Request("/discount.usage", HttpMethod.Post, discountUsage);
    }

    public Task<string> GetById(string discountUsageId)
    {
        return _client.Request($"/discount.usage/{discountUsageId}", HttpMethod.Get);
    }

    public Task<string> Search(DiscountUsageSearchFilters searchFilters)
    {
        var queryParams = new List<string>();

        if (searchFilters.DiscountAmount != null) queryParams.Add($"DiscountAmount={searchFilters.DiscountAmount}");
if (searchFilters.UsedAt != null) queryParams.Add($"UsedAt={searchFilters.UsedAt.ToString("o")}");


        var queryString = string.Join("&", queryParams);
        return _client.Request($"/discount.usage/search?{queryString}", HttpMethod.Get);
    }

    public Task<string> Update(string discountUsageId, DiscountUsageUpdateModel discountUsage)
    {
        return _client.Request($"/discount.usage/{discountUsageId}", HttpMethod.Put, discountUsage);
    }

    public Task<string> Delete(string discountUsageId)
    {
        return _client.Request($"/discount.usage/{discountUsageId}", HttpMethod.Delete);
    }

    public async Task ExecuteDiscountUsageOperations()
    {
        var faker = new Faker("en");

        var createValidator = new DiscountUsageCreateModelValidator();
        var createNewDiscountUsage = new DiscountUsageCreateModel
        {
                        DiscountAmount= faker.Random.Float(1, 100),
            UsedAt= faker.Date.Past(),

        };

        var createValidationResult = createValidator.Validate(createNewDiscountUsage);
        if (!createValidationResult.IsValid)
        {
            foreach (var error in createValidationResult.Errors)
            {
                Console.WriteLine("Validation error:" + error.ErrorMessage);
            }
            return;
        }

        if (!ValidationHelper.TryValidateModel(createNewDiscountUsage, out var validationResults))
        {
            foreach (var validationResult in validationResults)
            {
                Console.WriteLine(validationResult.ErrorMessage);
            }
            return;
        }

        var createResponse = await Create(createNewDiscountUsage);
        dynamic createdDiscountUsage = JsonConvert.DeserializeObject(createResponse);
        Console.WriteLine("Create: " + JsonConvert.SerializeObject(createdDiscountUsage, Formatting.Indented));

        string discountUsageId = createdDiscountUsage.Data.id.ToString();

        var retrievedResponse = await GetById(discountUsageId);
        dynamic retrieved = JsonConvert.DeserializeObject(retrievedResponse);
        Console.WriteLine("GetById: " + JsonConvert.SerializeObject(retrieved, Formatting.Indented));

        var searchValidator = new DiscountUsageSearchFiltersValidator();
        var searchFilters = new DiscountUsageSearchFilters
        {
                        DiscountAmount= createNewDiscountUsage.DiscountAmount,
            UsedAt= createNewDiscountUsage.UsedAt,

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

        var updateValidator = new DiscountUsageUpdateModelValidator();
        var updatedDiscountUsage = new DiscountUsageUpdateModel
        {
                        DiscountAmount= faker.Random.Float(1, 100),
            UsedAt= faker.Date.Past(),

        };

        var updateValidationResult = updateValidator.Validate(updatedDiscountUsage);
        if (!updateValidationResult.IsValid)
        {
            foreach (var error in updateValidationResult.Errors)
            {
                Console.WriteLine("Validation error:" + error.ErrorMessage);
            }
            return;
        }

        var updateResponse = await Update(discountUsageId, updatedDiscountUsage);
        dynamic updated = JsonConvert.DeserializeObject(updateResponse);
        Console.WriteLine("Update: " + JsonConvert.SerializeObject(updated, Formatting.Indented));

        var deleteResponse = await Delete(discountUsageId);
        dynamic deleted = JsonConvert.DeserializeObject(deleteResponse);
        Console.WriteLine("Delete: " + JsonConvert.SerializeObject(deleted, Formatting.Indented));
    }
}
