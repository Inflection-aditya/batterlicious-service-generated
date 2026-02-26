
using Newtonsoft.Json;
using Bogus;
using batterlicious_test.src.api.order.delivery.slots.order.delivery.slotsvalidation;
using batterlicious_test.src.api.order.delivery.slots.order.delivery.slotsmodel;
using FluentValidation;

namespace batterlicious_test.src.api.order.delivery.slots.order.delivery.slotsservice;

public class OrderDeliverySlots
{
    private readonly APIClient _client;

    public OrderDeliverySlots(APIClient client)
    {
        _client = client;
    }
    public Task<string> Create(OrderDeliverySlotsCreateModel orderDeliverySlots)
    {
        return _client.Request("/order.delivery.slots", HttpMethod.Post, orderDeliverySlots);
    }

    public Task<string> GetById(string orderDeliverySlotsId)
    {
        return _client.Request($"/order.delivery.slots/{orderDeliverySlotsId}", HttpMethod.Get);
    }

    public Task<string> Search(OrderDeliverySlotsSearchFilters searchFilters)
    {
        var queryParams = new List<string>();

        if (searchFilters.BookedAt != null) queryParams.Add($"BookedAt={searchFilters.BookedAt.ToString("o")}");


        var queryString = string.Join("&", queryParams);
        return _client.Request($"/order.delivery.slots/search?{queryString}", HttpMethod.Get);
    }

    public Task<string> Update(string orderDeliverySlotsId, OrderDeliverySlotsUpdateModel orderDeliverySlots)
    {
        return _client.Request($"/order.delivery.slots/{orderDeliverySlotsId}", HttpMethod.Put, orderDeliverySlots);
    }

    public Task<string> Delete(string orderDeliverySlotsId)
    {
        return _client.Request($"/order.delivery.slots/{orderDeliverySlotsId}", HttpMethod.Delete);
    }

    public async Task ExecuteOrderDeliverySlotsOperations()
    {
        var faker = new Faker("en");

        var createValidator = new OrderDeliverySlotsCreateModelValidator();
        var createNewOrderDeliverySlots = new OrderDeliverySlotsCreateModel
        {
                        BookedAt= faker.Date.Past(),

        };

        var createValidationResult = createValidator.Validate(createNewOrderDeliverySlots);
        if (!createValidationResult.IsValid)
        {
            foreach (var error in createValidationResult.Errors)
            {
                Console.WriteLine("Validation error:" + error.ErrorMessage);
            }
            return;
        }

        if (!ValidationHelper.TryValidateModel(createNewOrderDeliverySlots, out var validationResults))
        {
            foreach (var validationResult in validationResults)
            {
                Console.WriteLine(validationResult.ErrorMessage);
            }
            return;
        }

        var createResponse = await Create(createNewOrderDeliverySlots);
        dynamic createdOrderDeliverySlots = JsonConvert.DeserializeObject(createResponse);
        Console.WriteLine("Create: " + JsonConvert.SerializeObject(createdOrderDeliverySlots, Formatting.Indented));

        string orderDeliverySlotsId = createdOrderDeliverySlots.Data.id.ToString();

        var retrievedResponse = await GetById(orderDeliverySlotsId);
        dynamic retrieved = JsonConvert.DeserializeObject(retrievedResponse);
        Console.WriteLine("GetById: " + JsonConvert.SerializeObject(retrieved, Formatting.Indented));

        var searchValidator = new OrderDeliverySlotsSearchFiltersValidator();
        var searchFilters = new OrderDeliverySlotsSearchFilters
        {
                        BookedAt= createNewOrderDeliverySlots.BookedAt,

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

        var updateValidator = new OrderDeliverySlotsUpdateModelValidator();
        var updatedOrderDeliverySlots = new OrderDeliverySlotsUpdateModel
        {
                        BookedAt= faker.Date.Past(),

        };

        var updateValidationResult = updateValidator.Validate(updatedOrderDeliverySlots);
        if (!updateValidationResult.IsValid)
        {
            foreach (var error in updateValidationResult.Errors)
            {
                Console.WriteLine("Validation error:" + error.ErrorMessage);
            }
            return;
        }

        var updateResponse = await Update(orderDeliverySlotsId, updatedOrderDeliverySlots);
        dynamic updated = JsonConvert.DeserializeObject(updateResponse);
        Console.WriteLine("Update: " + JsonConvert.SerializeObject(updated, Formatting.Indented));

        var deleteResponse = await Delete(orderDeliverySlotsId);
        dynamic deleted = JsonConvert.DeserializeObject(deleteResponse);
        Console.WriteLine("Delete: " + JsonConvert.SerializeObject(deleted, Formatting.Indented));
    }
}
