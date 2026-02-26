
using Newtonsoft.Json;
using Bogus;
using batterlicious_test.src.api.order.history.order.historyvalidation;
using batterlicious_test.src.api.order.history.order.historymodel;
using FluentValidation;

namespace batterlicious_test.src.api.order.history.order.historyservice;

public class OrderHistory
{
    private readonly APIClient _client;

    public OrderHistory(APIClient client)
    {
        _client = client;
    }
    public Task<string> Create(OrderHistoryCreateModel orderHistory)
    {
        return _client.Request("/order.history", HttpMethod.Post, orderHistory);
    }

    public Task<string> GetById(string orderHistoryId)
    {
        return _client.Request($"/order.history/{orderHistoryId}", HttpMethod.Get);
    }

    public Task<string> Search(OrderHistorySearchFilters searchFilters)
    {
        var queryParams = new List<string>();

        if (!string.IsNullOrEmpty(searchFilters.Status)) queryParams.Add($"Status={searchFilters.Status}");
if (!string.IsNullOrEmpty(searchFilters.PreviousStatus)) queryParams.Add($"PreviousStatus={searchFilters.PreviousStatus}");
if (!string.IsNullOrEmpty(searchFilters.StatusNote)) queryParams.Add($"StatusNote={searchFilters.StatusNote}");
if (!string.IsNullOrEmpty(searchFilters.UpdatedBy)) queryParams.Add($"UpdatedBy={searchFilters.UpdatedBy}");


        var queryString = string.Join("&", queryParams);
        return _client.Request($"/order.history/search?{queryString}", HttpMethod.Get);
    }

    public Task<string> Update(string orderHistoryId, OrderHistoryUpdateModel orderHistory)
    {
        return _client.Request($"/order.history/{orderHistoryId}", HttpMethod.Put, orderHistory);
    }

    public Task<string> Delete(string orderHistoryId)
    {
        return _client.Request($"/order.history/{orderHistoryId}", HttpMethod.Delete);
    }

    public async Task ExecuteOrderHistoryOperations()
    {
        var faker = new Faker("en");

        var createValidator = new OrderHistoryCreateModelValidator();
        var createNewOrderHistory = new OrderHistoryCreateModel
        {
                        Status= faker.Lorem.Sentence(3),
            PreviousStatus= faker.Lorem.Sentence(3),
            StatusNote= faker.Lorem.Sentence(3),
            UpdatedBy= faker.Lorem.Sentence(3),

        };

        var createValidationResult = createValidator.Validate(createNewOrderHistory);
        if (!createValidationResult.IsValid)
        {
            foreach (var error in createValidationResult.Errors)
            {
                Console.WriteLine("Validation error:" + error.ErrorMessage);
            }
            return;
        }

        if (!ValidationHelper.TryValidateModel(createNewOrderHistory, out var validationResults))
        {
            foreach (var validationResult in validationResults)
            {
                Console.WriteLine(validationResult.ErrorMessage);
            }
            return;
        }

        var createResponse = await Create(createNewOrderHistory);
        dynamic createdOrderHistory = JsonConvert.DeserializeObject(createResponse);
        Console.WriteLine("Create: " + JsonConvert.SerializeObject(createdOrderHistory, Formatting.Indented));

        string orderHistoryId = createdOrderHistory.Data.id.ToString();

        var retrievedResponse = await GetById(orderHistoryId);
        dynamic retrieved = JsonConvert.DeserializeObject(retrievedResponse);
        Console.WriteLine("GetById: " + JsonConvert.SerializeObject(retrieved, Formatting.Indented));

        var searchValidator = new OrderHistorySearchFiltersValidator();
        var searchFilters = new OrderHistorySearchFilters
        {
                        Status= createNewOrderHistory.Status,
            PreviousStatus= createNewOrderHistory.PreviousStatus,
            StatusNote= createNewOrderHistory.StatusNote,
            UpdatedBy= createNewOrderHistory.UpdatedBy,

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

        var updateValidator = new OrderHistoryUpdateModelValidator();
        var updatedOrderHistory = new OrderHistoryUpdateModel
        {
                        Status= faker.Lorem.Sentence(3),
            PreviousStatus= faker.Lorem.Sentence(3),
            StatusNote= faker.Lorem.Sentence(3),
            UpdatedBy= faker.Lorem.Sentence(3),

        };

        var updateValidationResult = updateValidator.Validate(updatedOrderHistory);
        if (!updateValidationResult.IsValid)
        {
            foreach (var error in updateValidationResult.Errors)
            {
                Console.WriteLine("Validation error:" + error.ErrorMessage);
            }
            return;
        }

        var updateResponse = await Update(orderHistoryId, updatedOrderHistory);
        dynamic updated = JsonConvert.DeserializeObject(updateResponse);
        Console.WriteLine("Update: " + JsonConvert.SerializeObject(updated, Formatting.Indented));

        var deleteResponse = await Delete(orderHistoryId);
        dynamic deleted = JsonConvert.DeserializeObject(deleteResponse);
        Console.WriteLine("Delete: " + JsonConvert.SerializeObject(deleted, Formatting.Indented));
    }
}
