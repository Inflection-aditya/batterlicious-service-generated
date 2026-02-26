
using Newtonsoft.Json;
using Bogus;
using batterlicious_test.src.api.order.ordervalidation;
using batterlicious_test.src.api.order.ordermodel;
using FluentValidation;

namespace batterlicious_test.src.api.order.orderservice;

public class Order
{
    private readonly APIClient _client;

    public Order(APIClient client)
    {
        _client = client;
    }
    public Task<string> Create(OrderCreateModel order)
    {
        return _client.Request("/order", HttpMethod.Post, order);
    }

    public Task<string> GetById(string orderId)
    {
        return _client.Request($"/order/{orderId}", HttpMethod.Get);
    }

    public Task<string> Search(OrderSearchFilters searchFilters)
    {
        var queryParams = new List<string>();

        if (!string.IsNullOrEmpty(searchFilters.OrderNumber)) queryParams.Add($"OrderNumber={searchFilters.OrderNumber}");
if (searchFilters.DeliveryCharges != null) queryParams.Add($"DeliveryCharges={searchFilters.DeliveryCharges}");
if (searchFilters.TotalAmount != null) queryParams.Add($"TotalAmount={searchFilters.TotalAmount}");
if (searchFilters.TaxAmount != null) queryParams.Add($"TaxAmount={searchFilters.TaxAmount}");
if (searchFilters.DiscountAmount != null) queryParams.Add($"DiscountAmount={searchFilters.DiscountAmount}");
if (searchFilters.SubTotal != null) queryParams.Add($"SubTotal={searchFilters.SubTotal}");
if (searchFilters.EstimateddeliveryTime != null) queryParams.Add($"EstimateddeliveryTime={searchFilters.EstimateddeliveryTime.ToString("o")}");
if (searchFilters.ActualDeliveryTime != null) queryParams.Add($"ActualDeliveryTime={searchFilters.ActualDeliveryTime.ToString("o")}");
if (!string.IsNullOrEmpty(searchFilters.CancellationReason)) queryParams.Add($"CancellationReason={searchFilters.CancellationReason}");


        var queryString = string.Join("&", queryParams);
        return _client.Request($"/order/search?{queryString}", HttpMethod.Get);
    }

    public Task<string> Update(string orderId, OrderUpdateModel order)
    {
        return _client.Request($"/order/{orderId}", HttpMethod.Put, order);
    }

    public Task<string> Delete(string orderId)
    {
        return _client.Request($"/order/{orderId}", HttpMethod.Delete);
    }

    public async Task ExecuteOrderOperations()
    {
        var faker = new Faker("en");

        var createValidator = new OrderCreateModelValidator();
        var createNewOrder = new OrderCreateModel
        {
                        UserId= "{{USER_ID}}",
            OrderNumber= faker.Lorem.Sentence(3),
            DeliveryAddressId= "{{DELIVERY_ADDRESS_ID}}",
            OrderStatus= "Delivered",
            PaymentMethod= "cash",
            DeliveryCharges= faker.Random.Float(1, 100),
            TotalAmount= faker.Random.Float(1, 100),
            PaymentStatus= "failed",
            TaxAmount= faker.Random.Float(1, 100),
            DiscountAmount= faker.Random.Float(1, 100),
            SubTotal= faker.Random.Float(1, 100),
            EstimateddeliveryTime= faker.Date.Past(),
            ActualDeliveryTime= faker.Date.Past(),
            CancellationReason= faker.Lorem.Sentence(3),

        };

        var createValidationResult = createValidator.Validate(createNewOrder);
        if (!createValidationResult.IsValid)
        {
            foreach (var error in createValidationResult.Errors)
            {
                Console.WriteLine("Validation error:" + error.ErrorMessage);
            }
            return;
        }

        if (!ValidationHelper.TryValidateModel(createNewOrder, out var validationResults))
        {
            foreach (var validationResult in validationResults)
            {
                Console.WriteLine(validationResult.ErrorMessage);
            }
            return;
        }

        var createResponse = await Create(createNewOrder);
        dynamic createdOrder = JsonConvert.DeserializeObject(createResponse);
        Console.WriteLine("Create: " + JsonConvert.SerializeObject(createdOrder, Formatting.Indented));

        string orderId = createdOrder.Data.id.ToString();

        var retrievedResponse = await GetById(orderId);
        dynamic retrieved = JsonConvert.DeserializeObject(retrievedResponse);
        Console.WriteLine("GetById: " + JsonConvert.SerializeObject(retrieved, Formatting.Indented));

        var searchValidator = new OrderSearchFiltersValidator();
        var searchFilters = new OrderSearchFilters
        {
                        OrderNumber= createNewOrder.OrderNumber,
            DeliveryCharges= createNewOrder.DeliveryCharges,
            TotalAmount= createNewOrder.TotalAmount,
            TaxAmount= createNewOrder.TaxAmount,
            DiscountAmount= createNewOrder.DiscountAmount,
            SubTotal= createNewOrder.SubTotal,
            EstimateddeliveryTime= createNewOrder.EstimateddeliveryTime,
            ActualDeliveryTime= createNewOrder.ActualDeliveryTime,
            CancellationReason= createNewOrder.CancellationReason,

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

        var updateValidator = new OrderUpdateModelValidator();
        var updatedOrder = new OrderUpdateModel
        {
                        UserId= "{{USER_ID}}",
            OrderNumber= faker.Lorem.Sentence(3),
            DeliveryAddressId= "{{DELIVERY_ADDRESS_ID}}",
            OrderStatus= "Delivered",
            PaymentMethod= "cash",
            DeliveryCharges= faker.Random.Float(1, 100),
            TotalAmount= faker.Random.Float(1, 100),
            PaymentStatus= "failed",
            TaxAmount= faker.Random.Float(1, 100),
            DiscountAmount= faker.Random.Float(1, 100),
            SubTotal= faker.Random.Float(1, 100),
            EstimateddeliveryTime= faker.Date.Past(),
            ActualDeliveryTime= faker.Date.Past(),
            CancellationReason= faker.Lorem.Sentence(3),

        };

        var updateValidationResult = updateValidator.Validate(updatedOrder);
        if (!updateValidationResult.IsValid)
        {
            foreach (var error in updateValidationResult.Errors)
            {
                Console.WriteLine("Validation error:" + error.ErrorMessage);
            }
            return;
        }

        var updateResponse = await Update(orderId, updatedOrder);
        dynamic updated = JsonConvert.DeserializeObject(updateResponse);
        Console.WriteLine("Update: " + JsonConvert.SerializeObject(updated, Formatting.Indented));

        var deleteResponse = await Delete(orderId);
        dynamic deleted = JsonConvert.DeserializeObject(deleteResponse);
        Console.WriteLine("Delete: " + JsonConvert.SerializeObject(deleted, Formatting.Indented));
    }
}
