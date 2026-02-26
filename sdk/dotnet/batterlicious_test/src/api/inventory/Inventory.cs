
using Newtonsoft.Json;
using Bogus;
using batterlicious_test.src.api.inventory.inventoryvalidation;
using batterlicious_test.src.api.inventory.inventorymodel;
using FluentValidation;

namespace batterlicious_test.src.api.inventory.inventoryservice;

public class Inventory
{
    private readonly APIClient _client;

    public Inventory(APIClient client)
    {
        _client = client;
    }
    public Task<string> Create(InventoryCreateModel inventory)
    {
        return _client.Request("/inventory", HttpMethod.Post, inventory);
    }

    public Task<string> GetById(string inventoryId)
    {
        return _client.Request($"/inventory/{inventoryId}", HttpMethod.Get);
    }

    public Task<string> Search(InventorySearchFilters searchFilters)
    {
        var queryParams = new List<string>();

        if (searchFilters.QuantityChange != null) queryParams.Add($"QuantityChange={searchFilters.QuantityChange}");
if (searchFilters.QuantityBefore != null) queryParams.Add($"QuantityBefore={searchFilters.QuantityBefore}");
if (searchFilters.QuantityAfter != null) queryParams.Add($"QuantityAfter={searchFilters.QuantityAfter}");
if (!string.IsNullOrEmpty(searchFilters.Notes)) queryParams.Add($"Notes={searchFilters.Notes}");


        var queryString = string.Join("&", queryParams);
        return _client.Request($"/inventory/search?{queryString}", HttpMethod.Get);
    }

    public Task<string> Update(string inventoryId, InventoryUpdateModel inventory)
    {
        return _client.Request($"/inventory/{inventoryId}", HttpMethod.Put, inventory);
    }

    public Task<string> Delete(string inventoryId)
    {
        return _client.Request($"/inventory/{inventoryId}", HttpMethod.Delete);
    }

    public async Task ExecuteInventoryOperations()
    {
        var faker = new Faker("en");

        var createValidator = new InventoryCreateModelValidator();
        var createNewInventory = new InventoryCreateModel
        {
                        ChangeType= "Adjustment",
            QuantityChange= faker.Random.Int(1, 10000),
            QuantityBefore= faker.Random.Int(1, 10000),
            QuantityAfter= faker.Random.Int(1, 10000),
            ReferenceType= "Purchase",
            Notes= faker.Lorem.Sentence(3),

        };

        var createValidationResult = createValidator.Validate(createNewInventory);
        if (!createValidationResult.IsValid)
        {
            foreach (var error in createValidationResult.Errors)
            {
                Console.WriteLine("Validation error:" + error.ErrorMessage);
            }
            return;
        }

        if (!ValidationHelper.TryValidateModel(createNewInventory, out var validationResults))
        {
            foreach (var validationResult in validationResults)
            {
                Console.WriteLine(validationResult.ErrorMessage);
            }
            return;
        }

        var createResponse = await Create(createNewInventory);
        dynamic createdInventory = JsonConvert.DeserializeObject(createResponse);
        Console.WriteLine("Create: " + JsonConvert.SerializeObject(createdInventory, Formatting.Indented));

        string inventoryId = createdInventory.Data.id.ToString();

        var retrievedResponse = await GetById(inventoryId);
        dynamic retrieved = JsonConvert.DeserializeObject(retrievedResponse);
        Console.WriteLine("GetById: " + JsonConvert.SerializeObject(retrieved, Formatting.Indented));

        var searchValidator = new InventorySearchFiltersValidator();
        var searchFilters = new InventorySearchFilters
        {
                        QuantityChange= createNewInventory.QuantityChange,
            QuantityBefore= createNewInventory.QuantityBefore,
            QuantityAfter= createNewInventory.QuantityAfter,
            Notes= createNewInventory.Notes,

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

        var updateValidator = new InventoryUpdateModelValidator();
        var updatedInventory = new InventoryUpdateModel
        {
                        ChangeType= "Adjustment",
            QuantityChange= faker.Random.Int(1, 10000),
            QuantityBefore= faker.Random.Int(1, 10000),
            QuantityAfter= faker.Random.Int(1, 10000),
            ReferenceType= "Purchase",
            Notes= faker.Lorem.Sentence(3),

        };

        var updateValidationResult = updateValidator.Validate(updatedInventory);
        if (!updateValidationResult.IsValid)
        {
            foreach (var error in updateValidationResult.Errors)
            {
                Console.WriteLine("Validation error:" + error.ErrorMessage);
            }
            return;
        }

        var updateResponse = await Update(inventoryId, updatedInventory);
        dynamic updated = JsonConvert.DeserializeObject(updateResponse);
        Console.WriteLine("Update: " + JsonConvert.SerializeObject(updated, Formatting.Indented));

        var deleteResponse = await Delete(inventoryId);
        dynamic deleted = JsonConvert.DeserializeObject(deleteResponse);
        Console.WriteLine("Delete: " + JsonConvert.SerializeObject(deleted, Formatting.Indented));
    }
}
