
using Newtonsoft.Json;
using Bogus;
using batterlicious_test.src.api.user.wallets.user.walletsvalidation;
using batterlicious_test.src.api.user.wallets.user.walletsmodel;
using FluentValidation;

namespace batterlicious_test.src.api.user.wallets.user.walletsservice;

public class UserWallets
{
    private readonly APIClient _client;

    public UserWallets(APIClient client)
    {
        _client = client;
    }
    public Task<string> Create(UserWalletsCreateModel userWallets)
    {
        return _client.Request("/user.wallets", HttpMethod.Post, userWallets);
    }

    public Task<string> GetById(string userWalletsId)
    {
        return _client.Request($"/user.wallets/{userWalletsId}", HttpMethod.Get);
    }

    public Task<string> Search(UserWalletsSearchFilters searchFilters)
    {
        var queryParams = new List<string>();

        if (searchFilters.Balance != null) queryParams.Add($"Balance={searchFilters.Balance}");


        var queryString = string.Join("&", queryParams);
        return _client.Request($"/user.wallets/search?{queryString}", HttpMethod.Get);
    }

    public Task<string> Update(string userWalletsId, UserWalletsUpdateModel userWallets)
    {
        return _client.Request($"/user.wallets/{userWalletsId}", HttpMethod.Put, userWallets);
    }

    public Task<string> Delete(string userWalletsId)
    {
        return _client.Request($"/user.wallets/{userWalletsId}", HttpMethod.Delete);
    }

    public async Task ExecuteUserWalletsOperations()
    {
        var faker = new Faker("en");

        var createValidator = new UserWalletsCreateModelValidator();
        var createNewUserWallets = new UserWalletsCreateModel
        {
                        UserId= "{{USER_ID}}",
            Balance= faker.Random.Float(1, 100),

        };

        var createValidationResult = createValidator.Validate(createNewUserWallets);
        if (!createValidationResult.IsValid)
        {
            foreach (var error in createValidationResult.Errors)
            {
                Console.WriteLine("Validation error:" + error.ErrorMessage);
            }
            return;
        }

        if (!ValidationHelper.TryValidateModel(createNewUserWallets, out var validationResults))
        {
            foreach (var validationResult in validationResults)
            {
                Console.WriteLine(validationResult.ErrorMessage);
            }
            return;
        }

        var createResponse = await Create(createNewUserWallets);
        dynamic createdUserWallets = JsonConvert.DeserializeObject(createResponse);
        Console.WriteLine("Create: " + JsonConvert.SerializeObject(createdUserWallets, Formatting.Indented));

        string userWalletsId = createdUserWallets.Data.id.ToString();

        var retrievedResponse = await GetById(userWalletsId);
        dynamic retrieved = JsonConvert.DeserializeObject(retrievedResponse);
        Console.WriteLine("GetById: " + JsonConvert.SerializeObject(retrieved, Formatting.Indented));

        var searchValidator = new UserWalletsSearchFiltersValidator();
        var searchFilters = new UserWalletsSearchFilters
        {
                        Balance= createNewUserWallets.Balance,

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

        var updateValidator = new UserWalletsUpdateModelValidator();
        var updatedUserWallets = new UserWalletsUpdateModel
        {
                        UserId= "{{USER_ID}}",
            Balance= faker.Random.Float(1, 100),

        };

        var updateValidationResult = updateValidator.Validate(updatedUserWallets);
        if (!updateValidationResult.IsValid)
        {
            foreach (var error in updateValidationResult.Errors)
            {
                Console.WriteLine("Validation error:" + error.ErrorMessage);
            }
            return;
        }

        var updateResponse = await Update(userWalletsId, updatedUserWallets);
        dynamic updated = JsonConvert.DeserializeObject(updateResponse);
        Console.WriteLine("Update: " + JsonConvert.SerializeObject(updated, Formatting.Indented));

        var deleteResponse = await Delete(userWalletsId);
        dynamic deleted = JsonConvert.DeserializeObject(deleteResponse);
        Console.WriteLine("Delete: " + JsonConvert.SerializeObject(deleted, Formatting.Indented));
    }
}
