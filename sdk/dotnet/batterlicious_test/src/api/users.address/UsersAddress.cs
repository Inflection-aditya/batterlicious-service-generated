
using Newtonsoft.Json;
using Bogus;
using batterlicious_test.src.api.users.address.users.addressvalidation;
using batterlicious_test.src.api.users.address.users.addressmodel;
using FluentValidation;

namespace batterlicious_test.src.api.users.address.users.addressservice;

public class UsersAddress
{
    private readonly APIClient _client;

    public UsersAddress(APIClient client)
    {
        _client = client;
    }
    public Task<string> Create(UsersAddressCreateModel usersAddress)
    {
        return _client.Request("/users.address", HttpMethod.Post, usersAddress);
    }

    public Task<string> GetById(string usersAddressId)
    {
        return _client.Request($"/users.address/{usersAddressId}", HttpMethod.Get);
    }

    public Task<string> Search(UsersAddressSearchFilters searchFilters)
    {
        var queryParams = new List<string>();

        if (!string.IsNullOrEmpty(searchFilters.City)) queryParams.Add($"City={searchFilters.City}");
if (!string.IsNullOrEmpty(searchFilters.PostalCode)) queryParams.Add($"PostalCode={searchFilters.PostalCode}");
queryParams.Add($"IsDefault={searchFilters.IsDefault.ToString().ToLower()}");
if (!string.IsNullOrEmpty(searchFilters.State)) queryParams.Add($"State={searchFilters.State}");


        var queryString = string.Join("&", queryParams);
        return _client.Request($"/users.address/search?{queryString}", HttpMethod.Get);
    }

    public Task<string> Update(string usersAddressId, UsersAddressUpdateModel usersAddress)
    {
        return _client.Request($"/users.address/{usersAddressId}", HttpMethod.Put, usersAddress);
    }

    public Task<string> Delete(string usersAddressId)
    {
        return _client.Request($"/users.address/{usersAddressId}", HttpMethod.Delete);
    }

    public async Task ExecuteUsersAddressOperations()
    {
        var faker = new Faker("en");

        var createValidator = new UsersAddressCreateModelValidator();
        var createNewUsersAddress = new UsersAddressCreateModel
        {
                        UserId= "{{USER_ID}}",
            AddressType= "work",
            AddressLine1= faker.Address.FullAddress(),
            City= faker.Address.City(),
            PostalCode= faker.Lorem.Sentence(3),
            IsDefault= faker.Random.Bool(),
            AddressLine2= faker.Address.FullAddress(),
            State= faker.Address.State(),

        };

        var createValidationResult = createValidator.Validate(createNewUsersAddress);
        if (!createValidationResult.IsValid)
        {
            foreach (var error in createValidationResult.Errors)
            {
                Console.WriteLine("Validation error:" + error.ErrorMessage);
            }
            return;
        }

        if (!ValidationHelper.TryValidateModel(createNewUsersAddress, out var validationResults))
        {
            foreach (var validationResult in validationResults)
            {
                Console.WriteLine(validationResult.ErrorMessage);
            }
            return;
        }

        var createResponse = await Create(createNewUsersAddress);
        dynamic createdUsersAddress = JsonConvert.DeserializeObject(createResponse);
        Console.WriteLine("Create: " + JsonConvert.SerializeObject(createdUsersAddress, Formatting.Indented));

        string usersAddressId = createdUsersAddress.Data.id.ToString();

        var retrievedResponse = await GetById(usersAddressId);
        dynamic retrieved = JsonConvert.DeserializeObject(retrievedResponse);
        Console.WriteLine("GetById: " + JsonConvert.SerializeObject(retrieved, Formatting.Indented));

        var searchValidator = new UsersAddressSearchFiltersValidator();
        var searchFilters = new UsersAddressSearchFilters
        {
                        City= createNewUsersAddress.City,
            PostalCode= createNewUsersAddress.PostalCode,
            IsDefault= createNewUsersAddress.IsDefault,
            State= createNewUsersAddress.State,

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

        var updateValidator = new UsersAddressUpdateModelValidator();
        var updatedUsersAddress = new UsersAddressUpdateModel
        {
                        UserId= "{{USER_ID}}",
            AddressType= "work",
            AddressLine1= faker.Address.FullAddress(),
            City= faker.Address.City(),
            PostalCode= faker.Lorem.Sentence(3),
            IsDefault= faker.Random.Bool(),
            AddressLine2= faker.Address.FullAddress(),
            State= faker.Address.State(),

        };

        var updateValidationResult = updateValidator.Validate(updatedUsersAddress);
        if (!updateValidationResult.IsValid)
        {
            foreach (var error in updateValidationResult.Errors)
            {
                Console.WriteLine("Validation error:" + error.ErrorMessage);
            }
            return;
        }

        var updateResponse = await Update(usersAddressId, updatedUsersAddress);
        dynamic updated = JsonConvert.DeserializeObject(updateResponse);
        Console.WriteLine("Update: " + JsonConvert.SerializeObject(updated, Formatting.Indented));

        var deleteResponse = await Delete(usersAddressId);
        dynamic deleted = JsonConvert.DeserializeObject(deleteResponse);
        Console.WriteLine("Delete: " + JsonConvert.SerializeObject(deleted, Formatting.Indented));
    }
}
