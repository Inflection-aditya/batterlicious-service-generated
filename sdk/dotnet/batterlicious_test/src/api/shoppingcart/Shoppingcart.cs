
using Newtonsoft.Json;
using Bogus;
using batterlicious_test.src.api.shoppingcart.shoppingcartvalidation;
using batterlicious_test.src.api.shoppingcart.shoppingcartmodel;
using FluentValidation;

namespace batterlicious_test.src.api.shoppingcart.shoppingcartservice;

public class Shoppingcart
{
    private readonly APIClient _client;

    public Shoppingcart(APIClient client)
    {
        _client = client;
    }
    public Task<string> Create(ShoppingcartCreateModel shoppingcart)
    {
        return _client.Request("/shoppingcart", HttpMethod.Post, shoppingcart);
    }

    public Task<string> GetById(string shoppingcartId)
    {
        return _client.Request($"/shoppingcart/{shoppingcartId}", HttpMethod.Get);
    }

    public Task<string> Search(ShoppingcartSearchFilters searchFilters)
    {
        var queryParams = new List<string>();

        if (searchFilters.Quantity != null) queryParams.Add($"Quantity={searchFilters.Quantity}");
if (searchFilters.UnitPrice != null) queryParams.Add($"UnitPrice={searchFilters.UnitPrice}");
if (!string.IsNullOrEmpty(searchFilters.SpecialInstructions)) queryParams.Add($"SpecialInstructions={searchFilters.SpecialInstructions}");
if (searchFilters.AddedAt != null) queryParams.Add($"AddedAt={searchFilters.AddedAt.ToString("o")}");


        var queryString = string.Join("&", queryParams);
        return _client.Request($"/shoppingcart/search?{queryString}", HttpMethod.Get);
    }

    public Task<string> Update(string shoppingcartId, ShoppingcartUpdateModel shoppingcart)
    {
        return _client.Request($"/shoppingcart/{shoppingcartId}", HttpMethod.Put, shoppingcart);
    }

    public Task<string> Delete(string shoppingcartId)
    {
        return _client.Request($"/shoppingcart/{shoppingcartId}", HttpMethod.Delete);
    }

    public async Task ExecuteShoppingcartOperations()
    {
        var faker = new Faker("en");

        var createValidator = new ShoppingcartCreateModelValidator();
        var createNewShoppingcart = new ShoppingcartCreateModel
        {
                        UserId= "{{USER_ID}}",
            Quantity= faker.Random.Int(1, 10000),
            UnitPrice= faker.Random.Float(1, 100),
            SpecialInstructions= faker.Lorem.Sentence(3),
            AddedAt= faker.Date.Past(),

        };

        var createValidationResult = createValidator.Validate(createNewShoppingcart);
        if (!createValidationResult.IsValid)
        {
            foreach (var error in createValidationResult.Errors)
            {
                Console.WriteLine("Validation error:" + error.ErrorMessage);
            }
            return;
        }

        if (!ValidationHelper.TryValidateModel(createNewShoppingcart, out var validationResults))
        {
            foreach (var validationResult in validationResults)
            {
                Console.WriteLine(validationResult.ErrorMessage);
            }
            return;
        }

        var createResponse = await Create(createNewShoppingcart);
        dynamic createdShoppingcart = JsonConvert.DeserializeObject(createResponse);
        Console.WriteLine("Create: " + JsonConvert.SerializeObject(createdShoppingcart, Formatting.Indented));

        string shoppingcartId = createdShoppingcart.Data.id.ToString();

        var retrievedResponse = await GetById(shoppingcartId);
        dynamic retrieved = JsonConvert.DeserializeObject(retrievedResponse);
        Console.WriteLine("GetById: " + JsonConvert.SerializeObject(retrieved, Formatting.Indented));

        var searchValidator = new ShoppingcartSearchFiltersValidator();
        var searchFilters = new ShoppingcartSearchFilters
        {
                        Quantity= createNewShoppingcart.Quantity,
            UnitPrice= createNewShoppingcart.UnitPrice,
            SpecialInstructions= createNewShoppingcart.SpecialInstructions,
            AddedAt= createNewShoppingcart.AddedAt,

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

        var updateValidator = new ShoppingcartUpdateModelValidator();
        var updatedShoppingcart = new ShoppingcartUpdateModel
        {
                        UserId= "{{USER_ID}}",
            Quantity= faker.Random.Int(1, 10000),
            UnitPrice= faker.Random.Float(1, 100),
            SpecialInstructions= faker.Lorem.Sentence(3),
            AddedAt= faker.Date.Past(),

        };

        var updateValidationResult = updateValidator.Validate(updatedShoppingcart);
        if (!updateValidationResult.IsValid)
        {
            foreach (var error in updateValidationResult.Errors)
            {
                Console.WriteLine("Validation error:" + error.ErrorMessage);
            }
            return;
        }

        var updateResponse = await Update(shoppingcartId, updatedShoppingcart);
        dynamic updated = JsonConvert.DeserializeObject(updateResponse);
        Console.WriteLine("Update: " + JsonConvert.SerializeObject(updated, Formatting.Indented));

        var deleteResponse = await Delete(shoppingcartId);
        dynamic deleted = JsonConvert.DeserializeObject(deleteResponse);
        Console.WriteLine("Delete: " + JsonConvert.SerializeObject(deleted, Formatting.Indented));
    }
}
