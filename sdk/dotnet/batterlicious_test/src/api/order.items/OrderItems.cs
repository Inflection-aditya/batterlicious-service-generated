
using Newtonsoft.Json;
using Bogus;
using batterlicious_test.src.api.order.items.order.itemsvalidation;
using batterlicious_test.src.api.order.items.order.itemsmodel;
using FluentValidation;

namespace batterlicious_test.src.api.order.items.order.itemsservice;

public class OrderItems
{
    private readonly APIClient _client;

    public OrderItems(APIClient client)
    {
        _client = client;
    }
    public Task<string> Create(OrderItemsCreateModel orderItems)
    {
        return _client.Request("/order.items", HttpMethod.Post, orderItems);
    }

    public Task<string> GetById(string orderItemsId)
    {
        return _client.Request($"/order.items/{orderItemsId}", HttpMethod.Get);
    }

    public Task<string> Search(OrderItemsSearchFilters searchFilters)
    {
        var queryParams = new List<string>();

        if (searchFilters.Quantity != null) queryParams.Add($"Quantity={searchFilters.Quantity}");
if (searchFilters.UnitPrice != null) queryParams.Add($"UnitPrice={searchFilters.UnitPrice}");
if (searchFilters.TotalPrice != null) queryParams.Add($"TotalPrice={searchFilters.TotalPrice}");
if (!string.IsNullOrEmpty(searchFilters.ItemName)) queryParams.Add($"ItemName={searchFilters.ItemName}");


        var queryString = string.Join("&", queryParams);
        return _client.Request($"/order.items/search?{queryString}", HttpMethod.Get);
    }

    public Task<string> Update(string orderItemsId, OrderItemsUpdateModel orderItems)
    {
        return _client.Request($"/order.items/{orderItemsId}", HttpMethod.Put, orderItems);
    }

    public Task<string> Delete(string orderItemsId)
    {
        return _client.Request($"/order.items/{orderItemsId}", HttpMethod.Delete);
    }

    public async Task ExecuteOrderItemsOperations()
    {
        var faker = new Faker("en");

        var createValidator = new OrderItemsCreateModelValidator();
        var createNewOrderItems = new OrderItemsCreateModel
        {
                        Quantity= faker.Random.Int(1, 10000),
            UnitPrice= faker.Random.Float(1, 100),
            TotalPrice= faker.Random.Float(1, 100),
            ItemName= faker.Name.FullName(),

        };

        var createValidationResult = createValidator.Validate(createNewOrderItems);
        if (!createValidationResult.IsValid)
        {
            foreach (var error in createValidationResult.Errors)
            {
                Console.WriteLine("Validation error:" + error.ErrorMessage);
            }
            return;
        }

        if (!ValidationHelper.TryValidateModel(createNewOrderItems, out var validationResults))
        {
            foreach (var validationResult in validationResults)
            {
                Console.WriteLine(validationResult.ErrorMessage);
            }
            return;
        }

        var createResponse = await Create(createNewOrderItems);
        dynamic createdOrderItems = JsonConvert.DeserializeObject(createResponse);
        Console.WriteLine("Create: " + JsonConvert.SerializeObject(createdOrderItems, Formatting.Indented));

        string orderItemsId = createdOrderItems.Data.id.ToString();

        var retrievedResponse = await GetById(orderItemsId);
        dynamic retrieved = JsonConvert.DeserializeObject(retrievedResponse);
        Console.WriteLine("GetById: " + JsonConvert.SerializeObject(retrieved, Formatting.Indented));

        var searchValidator = new OrderItemsSearchFiltersValidator();
        var searchFilters = new OrderItemsSearchFilters
        {
                        Quantity= createNewOrderItems.Quantity,
            UnitPrice= createNewOrderItems.UnitPrice,
            TotalPrice= createNewOrderItems.TotalPrice,
            ItemName= createNewOrderItems.ItemName,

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

        var updateValidator = new OrderItemsUpdateModelValidator();
        var updatedOrderItems = new OrderItemsUpdateModel
        {
                        Quantity= faker.Random.Int(1, 10000),
            UnitPrice= faker.Random.Float(1, 100),
            TotalPrice= faker.Random.Float(1, 100),
            ItemName= faker.Name.FullName(),

        };

        var updateValidationResult = updateValidator.Validate(updatedOrderItems);
        if (!updateValidationResult.IsValid)
        {
            foreach (var error in updateValidationResult.Errors)
            {
                Console.WriteLine("Validation error:" + error.ErrorMessage);
            }
            return;
        }

        var updateResponse = await Update(orderItemsId, updatedOrderItems);
        dynamic updated = JsonConvert.DeserializeObject(updateResponse);
        Console.WriteLine("Update: " + JsonConvert.SerializeObject(updated, Formatting.Indented));

        var deleteResponse = await Delete(orderItemsId);
        dynamic deleted = JsonConvert.DeserializeObject(deleteResponse);
        Console.WriteLine("Delete: " + JsonConvert.SerializeObject(deleted, Formatting.Indented));
    }
}
