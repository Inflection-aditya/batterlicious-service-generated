
using Newtonsoft.Json;
using Bogus;
using batterlicious_test.src.api.delivery.slots.delivery.slotsvalidation;
using batterlicious_test.src.api.delivery.slots.delivery.slotsmodel;
using FluentValidation;

namespace batterlicious_test.src.api.delivery.slots.delivery.slotsservice;

public class DeliverySlots
{
    private readonly APIClient _client;

    public DeliverySlots(APIClient client)
    {
        _client = client;
    }
    public Task<string> Create(DeliverySlotsCreateModel deliverySlots)
    {
        return _client.Request("/delivery.slots", HttpMethod.Post, deliverySlots);
    }

    public Task<string> GetById(string deliverySlotsId)
    {
        return _client.Request($"/delivery.slots/{deliverySlotsId}", HttpMethod.Get);
    }

    public Task<string> Search(DeliverySlotsSearchFilters searchFilters)
    {
        var queryParams = new List<string>();

        if (searchFilters.SlotDate != null) queryParams.Add($"SlotDate={searchFilters.SlotDate.ToString("o")}");
if (searchFilters.StartTime != null) queryParams.Add($"StartTime={searchFilters.StartTime.ToString("o")}");
if (searchFilters.EndTime != null) queryParams.Add($"EndTime={searchFilters.EndTime.ToString("o")}");
if (searchFilters.MaxOrders != null) queryParams.Add($"MaxOrders={searchFilters.MaxOrders}");
if (searchFilters.CurrentOrders != null) queryParams.Add($"CurrentOrders={searchFilters.CurrentOrders}");
queryParams.Add($"IsAvailable={searchFilters.IsAvailable.ToString().ToLower()}");
if (!string.IsNullOrEmpty(searchFilters.SlotName)) queryParams.Add($"SlotName={searchFilters.SlotName}");


        var queryString = string.Join("&", queryParams);
        return _client.Request($"/delivery.slots/search?{queryString}", HttpMethod.Get);
    }

    public Task<string> Update(string deliverySlotsId, DeliverySlotsUpdateModel deliverySlots)
    {
        return _client.Request($"/delivery.slots/{deliverySlotsId}", HttpMethod.Put, deliverySlots);
    }

    public Task<string> Delete(string deliverySlotsId)
    {
        return _client.Request($"/delivery.slots/{deliverySlotsId}", HttpMethod.Delete);
    }

    public async Task ExecuteDeliverySlotsOperations()
    {
        var faker = new Faker("en");

        var createValidator = new DeliverySlotsCreateModelValidator();
        var createNewDeliverySlots = new DeliverySlotsCreateModel
        {
                        SlotDate= faker.Date.Past(),
            StartTime= faker.Date.Past(),
            EndTime= faker.Date.Past(),
            MaxOrders= faker.Random.Int(1, 10000),
            CurrentOrders= faker.Random.Int(1, 10000),
            IsAvailable= faker.Random.Bool(),
            SlotName= faker.Name.FullName(),

        };

        var createValidationResult = createValidator.Validate(createNewDeliverySlots);
        if (!createValidationResult.IsValid)
        {
            foreach (var error in createValidationResult.Errors)
            {
                Console.WriteLine("Validation error:" + error.ErrorMessage);
            }
            return;
        }

        if (!ValidationHelper.TryValidateModel(createNewDeliverySlots, out var validationResults))
        {
            foreach (var validationResult in validationResults)
            {
                Console.WriteLine(validationResult.ErrorMessage);
            }
            return;
        }

        var createResponse = await Create(createNewDeliverySlots);
        dynamic createdDeliverySlots = JsonConvert.DeserializeObject(createResponse);
        Console.WriteLine("Create: " + JsonConvert.SerializeObject(createdDeliverySlots, Formatting.Indented));

        string deliverySlotsId = createdDeliverySlots.Data.id.ToString();

        var retrievedResponse = await GetById(deliverySlotsId);
        dynamic retrieved = JsonConvert.DeserializeObject(retrievedResponse);
        Console.WriteLine("GetById: " + JsonConvert.SerializeObject(retrieved, Formatting.Indented));

        var searchValidator = new DeliverySlotsSearchFiltersValidator();
        var searchFilters = new DeliverySlotsSearchFilters
        {
                        SlotDate= createNewDeliverySlots.SlotDate,
            StartTime= createNewDeliverySlots.StartTime,
            EndTime= createNewDeliverySlots.EndTime,
            MaxOrders= createNewDeliverySlots.MaxOrders,
            CurrentOrders= createNewDeliverySlots.CurrentOrders,
            IsAvailable= createNewDeliverySlots.IsAvailable,
            SlotName= createNewDeliverySlots.SlotName,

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

        var updateValidator = new DeliverySlotsUpdateModelValidator();
        var updatedDeliverySlots = new DeliverySlotsUpdateModel
        {
                        SlotDate= faker.Date.Past(),
            StartTime= faker.Date.Past(),
            EndTime= faker.Date.Past(),
            MaxOrders= faker.Random.Int(1, 10000),
            CurrentOrders= faker.Random.Int(1, 10000),
            IsAvailable= faker.Random.Bool(),
            SlotName= faker.Name.FullName(),

        };

        var updateValidationResult = updateValidator.Validate(updatedDeliverySlots);
        if (!updateValidationResult.IsValid)
        {
            foreach (var error in updateValidationResult.Errors)
            {
                Console.WriteLine("Validation error:" + error.ErrorMessage);
            }
            return;
        }

        var updateResponse = await Update(deliverySlotsId, updatedDeliverySlots);
        dynamic updated = JsonConvert.DeserializeObject(updateResponse);
        Console.WriteLine("Update: " + JsonConvert.SerializeObject(updated, Formatting.Indented));

        var deleteResponse = await Delete(deliverySlotsId);
        dynamic deleted = JsonConvert.DeserializeObject(deleteResponse);
        Console.WriteLine("Delete: " + JsonConvert.SerializeObject(deleted, Formatting.Indented));
    }
}
