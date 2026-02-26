
using Newtonsoft.Json;
using Bogus;
using batterlicious_test.src.api.discounts.discountsvalidation;
using batterlicious_test.src.api.discounts.discountsmodel;
using FluentValidation;

namespace batterlicious_test.src.api.discounts.discountsservice;

public class Discounts
{
    private readonly APIClient _client;

    public Discounts(APIClient client)
    {
        _client = client;
    }
    public Task<string> Create(DiscountsCreateModel discounts)
    {
        return _client.Request("/discounts", HttpMethod.Post, discounts);
    }

    public Task<string> GetById(string discountsId)
    {
        return _client.Request($"/discounts/{discountsId}", HttpMethod.Get);
    }

    public Task<string> Search(DiscountsSearchFilters searchFilters)
    {
        var queryParams = new List<string>();

        if (!string.IsNullOrEmpty(searchFilters.DiscountName)) queryParams.Add($"DiscountName={searchFilters.DiscountName}");
if (searchFilters.DiscountValue != null) queryParams.Add($"DiscountValue={searchFilters.DiscountValue}");
if (searchFilters.MaxDiscountAmount != null) queryParams.Add($"MaxDiscountAmount={searchFilters.MaxDiscountAmount}");
if (searchFilters.MinPurchaseAmount != null) queryParams.Add($"MinPurchaseAmount={searchFilters.MinPurchaseAmount}");
if (!string.IsNullOrEmpty(searchFilters.ApplicableTo)) queryParams.Add($"ApplicableTo={searchFilters.ApplicableTo}");
if (!string.IsNullOrEmpty(searchFilters.CounponCode)) queryParams.Add($"CounponCode={searchFilters.CounponCode}");
if (searchFilters.UsageLimit != null) queryParams.Add($"UsageLimit={searchFilters.UsageLimit}");
if (searchFilters.ValidFrom != null) queryParams.Add($"ValidFrom={searchFilters.ValidFrom.ToString("o")}");
if (!string.IsNullOrEmpty(searchFilters.ValidTo)) queryParams.Add($"ValidTo={searchFilters.ValidTo}");


        var queryString = string.Join("&", queryParams);
        return _client.Request($"/discounts/search?{queryString}", HttpMethod.Get);
    }

    public Task<string> Update(string discountsId, DiscountsUpdateModel discounts)
    {
        return _client.Request($"/discounts/{discountsId}", HttpMethod.Put, discounts);
    }

    public Task<string> Delete(string discountsId)
    {
        return _client.Request($"/discounts/{discountsId}", HttpMethod.Delete);
    }

    public async Task ExecuteDiscountsOperations()
    {
        var faker = new Faker("en");

        var createValidator = new DiscountsCreateModelValidator();
        var createNewDiscounts = new DiscountsCreateModel
        {
                        DiscountName= faker.Name.FullName(),
            DiscountType= "FlatAmount",
            DiscountValue= faker.Random.Int(1, 10000),
            MaxDiscountAmount= faker.Random.Float(1, 100),
            MinPurchaseAmount= faker.Random.Float(1, 100),
            ApplicableTo= faker.Lorem.Sentence(3),
            CounponCode= faker.Lorem.Sentence(3),
            UsageLimit= faker.Random.Int(1, 10000),
            ValidFrom= faker.Date.Past(),
            ValidTo= faker.Lorem.Sentence(3),

        };

        var createValidationResult = createValidator.Validate(createNewDiscounts);
        if (!createValidationResult.IsValid)
        {
            foreach (var error in createValidationResult.Errors)
            {
                Console.WriteLine("Validation error:" + error.ErrorMessage);
            }
            return;
        }

        if (!ValidationHelper.TryValidateModel(createNewDiscounts, out var validationResults))
        {
            foreach (var validationResult in validationResults)
            {
                Console.WriteLine(validationResult.ErrorMessage);
            }
            return;
        }

        var createResponse = await Create(createNewDiscounts);
        dynamic createdDiscounts = JsonConvert.DeserializeObject(createResponse);
        Console.WriteLine("Create: " + JsonConvert.SerializeObject(createdDiscounts, Formatting.Indented));

        string discountsId = createdDiscounts.Data.id.ToString();

        var retrievedResponse = await GetById(discountsId);
        dynamic retrieved = JsonConvert.DeserializeObject(retrievedResponse);
        Console.WriteLine("GetById: " + JsonConvert.SerializeObject(retrieved, Formatting.Indented));

        var searchValidator = new DiscountsSearchFiltersValidator();
        var searchFilters = new DiscountsSearchFilters
        {
                        DiscountName= createNewDiscounts.DiscountName,
            DiscountValue= createNewDiscounts.DiscountValue,
            MaxDiscountAmount= createNewDiscounts.MaxDiscountAmount,
            MinPurchaseAmount= createNewDiscounts.MinPurchaseAmount,
            ApplicableTo= createNewDiscounts.ApplicableTo,
            CounponCode= createNewDiscounts.CounponCode,
            UsageLimit= createNewDiscounts.UsageLimit,
            ValidFrom= createNewDiscounts.ValidFrom,
            ValidTo= createNewDiscounts.ValidTo,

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

        var updateValidator = new DiscountsUpdateModelValidator();
        var updatedDiscounts = new DiscountsUpdateModel
        {
                        DiscountName= faker.Name.FullName(),
            DiscountType= "FlatAmount",
            DiscountValue= faker.Random.Int(1, 10000),
            MaxDiscountAmount= faker.Random.Float(1, 100),
            MinPurchaseAmount= faker.Random.Float(1, 100),
            ApplicableTo= faker.Lorem.Sentence(3),
            CounponCode= faker.Lorem.Sentence(3),
            UsageLimit= faker.Random.Int(1, 10000),
            ValidFrom= faker.Date.Past(),
            ValidTo= faker.Lorem.Sentence(3),

        };

        var updateValidationResult = updateValidator.Validate(updatedDiscounts);
        if (!updateValidationResult.IsValid)
        {
            foreach (var error in updateValidationResult.Errors)
            {
                Console.WriteLine("Validation error:" + error.ErrorMessage);
            }
            return;
        }

        var updateResponse = await Update(discountsId, updatedDiscounts);
        dynamic updated = JsonConvert.DeserializeObject(updateResponse);
        Console.WriteLine("Update: " + JsonConvert.SerializeObject(updated, Formatting.Indented));

        var deleteResponse = await Delete(discountsId);
        dynamic deleted = JsonConvert.DeserializeObject(deleteResponse);
        Console.WriteLine("Delete: " + JsonConvert.SerializeObject(deleted, Formatting.Indented));
    }
}
