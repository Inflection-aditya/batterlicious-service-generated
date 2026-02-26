
using Newtonsoft.Json;
using Bogus;
using batterlicious_test.src.api.vendors.vendorsvalidation;
using batterlicious_test.src.api.vendors.vendorsmodel;
using FluentValidation;

namespace batterlicious_test.src.api.vendors.vendorsservice;

public class Vendors
{
    private readonly APIClient _client;

    public Vendors(APIClient client)
    {
        _client = client;
    }
    public Task<string> Create(VendorsCreateModel vendors)
    {
        return _client.Request("/vendors", HttpMethod.Post, vendors);
    }

    public Task<string> GetById(string vendorsId)
    {
        return _client.Request($"/vendors/{vendorsId}", HttpMethod.Get);
    }

    public Task<string> Search(VendorsSearchFilters searchFilters)
    {
        var queryParams = new List<string>();

        if (!string.IsNullOrEmpty(searchFilters.BusinessName)) queryParams.Add($"BusinessName={searchFilters.BusinessName}");
if (!string.IsNullOrEmpty(searchFilters.BusinessType)) queryParams.Add($"BusinessType={searchFilters.BusinessType}");
if (!string.IsNullOrEmpty(searchFilters.Description)) queryParams.Add($"Description={searchFilters.Description}");
if (!string.IsNullOrEmpty(searchFilters.Logo)) queryParams.Add($"Logo={searchFilters.Logo}");
if (!string.IsNullOrEmpty(searchFilters.ContactPhone)) queryParams.Add($"ContactPhone={searchFilters.ContactPhone}");
if (!string.IsNullOrEmpty(searchFilters.ContactEmail)) queryParams.Add($"ContactEmail={searchFilters.ContactEmail}");
if (!string.IsNullOrEmpty(searchFilters.OpeningHours)) queryParams.Add($"OpeningHours={searchFilters.OpeningHours}");
if (searchFilters.Rating != null) queryParams.Add($"Rating={searchFilters.Rating}");


        var queryString = string.Join("&", queryParams);
        return _client.Request($"/vendors/search?{queryString}", HttpMethod.Get);
    }

    public Task<string> Update(string vendorsId, VendorsUpdateModel vendors)
    {
        return _client.Request($"/vendors/{vendorsId}", HttpMethod.Put, vendors);
    }

    public Task<string> Delete(string vendorsId)
    {
        return _client.Request($"/vendors/{vendorsId}", HttpMethod.Delete);
    }

    public async Task ExecuteVendorsOperations()
    {
        var faker = new Faker("en");

        var createValidator = new VendorsCreateModelValidator();
        var createNewVendors = new VendorsCreateModel
        {
                        BusinessName= faker.Name.FullName(),
            BusinessType= faker.Lorem.Sentence(3),
            Description= faker.Lorem.Sentence(),
            Logo= faker.Lorem.Sentence(3),
            ContactPhone= faker.Phone.PhoneNumber("##########"),
            ContactEmail= faker.Internet.Email(),
            OpeningHours= faker.Lorem.Sentence(3),
            Rating= faker.Random.Int(1, 10000),

        };

        var createValidationResult = createValidator.Validate(createNewVendors);
        if (!createValidationResult.IsValid)
        {
            foreach (var error in createValidationResult.Errors)
            {
                Console.WriteLine("Validation error:" + error.ErrorMessage);
            }
            return;
        }

        if (!ValidationHelper.TryValidateModel(createNewVendors, out var validationResults))
        {
            foreach (var validationResult in validationResults)
            {
                Console.WriteLine(validationResult.ErrorMessage);
            }
            return;
        }

        var createResponse = await Create(createNewVendors);
        dynamic createdVendors = JsonConvert.DeserializeObject(createResponse);
        Console.WriteLine("Create: " + JsonConvert.SerializeObject(createdVendors, Formatting.Indented));

        string vendorsId = createdVendors.Data.id.ToString();

        var retrievedResponse = await GetById(vendorsId);
        dynamic retrieved = JsonConvert.DeserializeObject(retrievedResponse);
        Console.WriteLine("GetById: " + JsonConvert.SerializeObject(retrieved, Formatting.Indented));

        var searchValidator = new VendorsSearchFiltersValidator();
        var searchFilters = new VendorsSearchFilters
        {
                        BusinessName= createNewVendors.BusinessName,
            BusinessType= createNewVendors.BusinessType,
            Description= createNewVendors.Description,
            Logo= createNewVendors.Logo,
            ContactPhone= createNewVendors.ContactPhone,
            ContactEmail= createNewVendors.ContactEmail,
            OpeningHours= createNewVendors.OpeningHours,
            Rating= createNewVendors.Rating,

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

        var updateValidator = new VendorsUpdateModelValidator();
        var updatedVendors = new VendorsUpdateModel
        {
                        BusinessName= faker.Name.FullName(),
            BusinessType= faker.Lorem.Sentence(3),
            Description= faker.Lorem.Sentence(),
            Logo= faker.Lorem.Sentence(3),
            ContactPhone= faker.Phone.PhoneNumber("##########"),
            ContactEmail= faker.Internet.Email(),
            OpeningHours= faker.Lorem.Sentence(3),
            Rating= faker.Random.Int(1, 10000),

        };

        var updateValidationResult = updateValidator.Validate(updatedVendors);
        if (!updateValidationResult.IsValid)
        {
            foreach (var error in updateValidationResult.Errors)
            {
                Console.WriteLine("Validation error:" + error.ErrorMessage);
            }
            return;
        }

        var updateResponse = await Update(vendorsId, updatedVendors);
        dynamic updated = JsonConvert.DeserializeObject(updateResponse);
        Console.WriteLine("Update: " + JsonConvert.SerializeObject(updated, Formatting.Indented));

        var deleteResponse = await Delete(vendorsId);
        dynamic deleted = JsonConvert.DeserializeObject(deleteResponse);
        Console.WriteLine("Delete: " + JsonConvert.SerializeObject(deleted, Formatting.Indented));
    }
}
