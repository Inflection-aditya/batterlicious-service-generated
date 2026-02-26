
using Newtonsoft.Json;
using Bogus;
using batterlicious_test.src.api.delivery.charges.delivery.chargesvalidation;
using batterlicious_test.src.api.delivery.charges.delivery.chargesmodel;
using FluentValidation;

namespace batterlicious_test.src.api.delivery.charges.delivery.chargesservice;

public class DeliveryCharges
{
    private readonly APIClient _client;

    public DeliveryCharges(APIClient client)
    {
        _client = client;
    }
    public Task<string> Create(DeliveryChargesCreateModel deliveryCharges)
    {
        return _client.Request("/delivery.charges", HttpMethod.Post, deliveryCharges);
    }

    public Task<string> GetById(string deliveryChargesId)
    {
        return _client.Request($"/delivery.charges/{deliveryChargesId}", HttpMethod.Get);
    }

    public Task<string> Search(DeliveryChargesSearchFilters searchFilters)
    {
        var queryParams = new List<string>();

        if (!string.IsNullOrEmpty(searchFilters.ServiceType)) queryParams.Add($"ServiceType={searchFilters.ServiceType}");
if (searchFilters.MinDistance != null) queryParams.Add($"MinDistance={searchFilters.MinDistance}");
if (searchFilters.MaxDistance != null) queryParams.Add($"MaxDistance={searchFilters.MaxDistance}");
if (searchFilters.BaseCharge != null) queryParams.Add($"BaseCharge={searchFilters.BaseCharge}");
if (searchFilters.PerKmCharge != null) queryParams.Add($"PerKmCharge={searchFilters.PerKmCharge}");


        var queryString = string.Join("&", queryParams);
        return _client.Request($"/delivery.charges/search?{queryString}", HttpMethod.Get);
    }

    public Task<string> Update(string deliveryChargesId, DeliveryChargesUpdateModel deliveryCharges)
    {
        return _client.Request($"/delivery.charges/{deliveryChargesId}", HttpMethod.Put, deliveryCharges);
    }

    public Task<string> Delete(string deliveryChargesId)
    {
        return _client.Request($"/delivery.charges/{deliveryChargesId}", HttpMethod.Delete);
    }

    public async Task ExecuteDeliveryChargesOperations()
    {
        var faker = new Faker("en");

        var createValidator = new DeliveryChargesCreateModelValidator();
        var createNewDeliveryCharges = new DeliveryChargesCreateModel
        {
                        ServiceType= faker.Lorem.Sentence(3),
            MinDistance= faker.Random.Int(1, 10000),
            MaxDistance= faker.Random.Int(1, 10000),
            BaseCharge= faker.Random.Float(1, 100),
            PerKmCharge= faker.Random.Float(1, 100),

        };

        var createValidationResult = createValidator.Validate(createNewDeliveryCharges);
        if (!createValidationResult.IsValid)
        {
            foreach (var error in createValidationResult.Errors)
            {
                Console.WriteLine("Validation error:" + error.ErrorMessage);
            }
            return;
        }

        if (!ValidationHelper.TryValidateModel(createNewDeliveryCharges, out var validationResults))
        {
            foreach (var validationResult in validationResults)
            {
                Console.WriteLine(validationResult.ErrorMessage);
            }
            return;
        }

        var createResponse = await Create(createNewDeliveryCharges);
        dynamic createdDeliveryCharges = JsonConvert.DeserializeObject(createResponse);
        Console.WriteLine("Create: " + JsonConvert.SerializeObject(createdDeliveryCharges, Formatting.Indented));

        string deliveryChargesId = createdDeliveryCharges.Data.id.ToString();

        var retrievedResponse = await GetById(deliveryChargesId);
        dynamic retrieved = JsonConvert.DeserializeObject(retrievedResponse);
        Console.WriteLine("GetById: " + JsonConvert.SerializeObject(retrieved, Formatting.Indented));

        var searchValidator = new DeliveryChargesSearchFiltersValidator();
        var searchFilters = new DeliveryChargesSearchFilters
        {
                        ServiceType= createNewDeliveryCharges.ServiceType,
            MinDistance= createNewDeliveryCharges.MinDistance,
            MaxDistance= createNewDeliveryCharges.MaxDistance,
            BaseCharge= createNewDeliveryCharges.BaseCharge,
            PerKmCharge= createNewDeliveryCharges.PerKmCharge,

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

        var updateValidator = new DeliveryChargesUpdateModelValidator();
        var updatedDeliveryCharges = new DeliveryChargesUpdateModel
        {
                        ServiceType= faker.Lorem.Sentence(3),
            MinDistance= faker.Random.Int(1, 10000),
            MaxDistance= faker.Random.Int(1, 10000),
            BaseCharge= faker.Random.Float(1, 100),
            PerKmCharge= faker.Random.Float(1, 100),

        };

        var updateValidationResult = updateValidator.Validate(updatedDeliveryCharges);
        if (!updateValidationResult.IsValid)
        {
            foreach (var error in updateValidationResult.Errors)
            {
                Console.WriteLine("Validation error:" + error.ErrorMessage);
            }
            return;
        }

        var updateResponse = await Update(deliveryChargesId, updatedDeliveryCharges);
        dynamic updated = JsonConvert.DeserializeObject(updateResponse);
        Console.WriteLine("Update: " + JsonConvert.SerializeObject(updated, Formatting.Indented));

        var deleteResponse = await Delete(deliveryChargesId);
        dynamic deleted = JsonConvert.DeserializeObject(deleteResponse);
        Console.WriteLine("Delete: " + JsonConvert.SerializeObject(deleted, Formatting.Indented));
    }
}
