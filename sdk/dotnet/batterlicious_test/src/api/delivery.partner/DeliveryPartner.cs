
using Newtonsoft.Json;
using Bogus;
using batterlicious_test.src.api.delivery.partner.delivery.partnervalidation;
using batterlicious_test.src.api.delivery.partner.delivery.partnermodel;
using FluentValidation;

namespace batterlicious_test.src.api.delivery.partner.delivery.partnerservice;

public class DeliveryPartner
{
    private readonly APIClient _client;

    public DeliveryPartner(APIClient client)
    {
        _client = client;
    }
    public Task<string> Create(DeliveryPartnerCreateModel deliveryPartner)
    {
        return _client.Request("/delivery.partner", HttpMethod.Post, deliveryPartner);
    }

    public Task<string> GetById(string deliveryPartnerId)
    {
        return _client.Request($"/delivery.partner/{deliveryPartnerId}", HttpMethod.Get);
    }

    public Task<string> Search(DeliveryPartnerSearchFilters searchFilters)
    {
        var queryParams = new List<string>();

        if (!string.IsNullOrEmpty(searchFilters.PartnerName)) queryParams.Add($"PartnerName={searchFilters.PartnerName}");
if (!string.IsNullOrEmpty(searchFilters.PartnerType)) queryParams.Add($"PartnerType={searchFilters.PartnerType}");
if (!string.IsNullOrEmpty(searchFilters.Phone)) queryParams.Add($"Phone={searchFilters.Phone}");
if (!string.IsNullOrEmpty(searchFilters.Email)) queryParams.Add($"Email={searchFilters.Email}");
if (!string.IsNullOrEmpty(searchFilters.VehicleType)) queryParams.Add($"VehicleType={searchFilters.VehicleType}");
if (!string.IsNullOrEmpty(searchFilters.VehicleNo)) queryParams.Add($"VehicleNo={searchFilters.VehicleNo}");
if (!string.IsNullOrEmpty(searchFilters.LicenseNo)) queryParams.Add($"LicenseNo={searchFilters.LicenseNo}");
if (!string.IsNullOrEmpty(searchFilters.CoverageAreas)) queryParams.Add($"CoverageAreas={searchFilters.CoverageAreas}");
if (searchFilters.Rating != null) queryParams.Add($"Rating={searchFilters.Rating}");


        var queryString = string.Join("&", queryParams);
        return _client.Request($"/delivery.partner/search?{queryString}", HttpMethod.Get);
    }

    public Task<string> Update(string deliveryPartnerId, DeliveryPartnerUpdateModel deliveryPartner)
    {
        return _client.Request($"/delivery.partner/{deliveryPartnerId}", HttpMethod.Put, deliveryPartner);
    }

    public Task<string> Delete(string deliveryPartnerId)
    {
        return _client.Request($"/delivery.partner/{deliveryPartnerId}", HttpMethod.Delete);
    }

    public async Task ExecuteDeliveryPartnerOperations()
    {
        var faker = new Faker("en");

        var createValidator = new DeliveryPartnerCreateModelValidator();
        var createNewDeliveryPartner = new DeliveryPartnerCreateModel
        {
                        PartnerName= faker.Name.FullName(),
            PartnerType= faker.Lorem.Sentence(3),
            Phone= faker.Phone.PhoneNumber("##########"),
            Email= faker.Internet.Email(),
            VehicleType= faker.Lorem.Sentence(3),
            VehicleNo= faker.Lorem.Sentence(3),
            LicenseNo= faker.Lorem.Sentence(3),
            CoverageAreas= faker.Lorem.Sentence(3),
            Rating= faker.Random.Int(1, 10000),

        };

        var createValidationResult = createValidator.Validate(createNewDeliveryPartner);
        if (!createValidationResult.IsValid)
        {
            foreach (var error in createValidationResult.Errors)
            {
                Console.WriteLine("Validation error:" + error.ErrorMessage);
            }
            return;
        }

        if (!ValidationHelper.TryValidateModel(createNewDeliveryPartner, out var validationResults))
        {
            foreach (var validationResult in validationResults)
            {
                Console.WriteLine(validationResult.ErrorMessage);
            }
            return;
        }

        var createResponse = await Create(createNewDeliveryPartner);
        dynamic createdDeliveryPartner = JsonConvert.DeserializeObject(createResponse);
        Console.WriteLine("Create: " + JsonConvert.SerializeObject(createdDeliveryPartner, Formatting.Indented));

        string deliveryPartnerId = createdDeliveryPartner.Data.id.ToString();

        var retrievedResponse = await GetById(deliveryPartnerId);
        dynamic retrieved = JsonConvert.DeserializeObject(retrievedResponse);
        Console.WriteLine("GetById: " + JsonConvert.SerializeObject(retrieved, Formatting.Indented));

        var searchValidator = new DeliveryPartnerSearchFiltersValidator();
        var searchFilters = new DeliveryPartnerSearchFilters
        {
                        PartnerName= createNewDeliveryPartner.PartnerName,
            PartnerType= createNewDeliveryPartner.PartnerType,
            Phone= createNewDeliveryPartner.Phone,
            Email= createNewDeliveryPartner.Email,
            VehicleType= createNewDeliveryPartner.VehicleType,
            VehicleNo= createNewDeliveryPartner.VehicleNo,
            LicenseNo= createNewDeliveryPartner.LicenseNo,
            CoverageAreas= createNewDeliveryPartner.CoverageAreas,
            Rating= createNewDeliveryPartner.Rating,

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

        var updateValidator = new DeliveryPartnerUpdateModelValidator();
        var updatedDeliveryPartner = new DeliveryPartnerUpdateModel
        {
                        PartnerName= faker.Name.FullName(),
            PartnerType= faker.Lorem.Sentence(3),
            Phone= faker.Phone.PhoneNumber("##########"),
            Email= faker.Internet.Email(),
            VehicleType= faker.Lorem.Sentence(3),
            VehicleNo= faker.Lorem.Sentence(3),
            LicenseNo= faker.Lorem.Sentence(3),
            CoverageAreas= faker.Lorem.Sentence(3),
            Rating= faker.Random.Int(1, 10000),

        };

        var updateValidationResult = updateValidator.Validate(updatedDeliveryPartner);
        if (!updateValidationResult.IsValid)
        {
            foreach (var error in updateValidationResult.Errors)
            {
                Console.WriteLine("Validation error:" + error.ErrorMessage);
            }
            return;
        }

        var updateResponse = await Update(deliveryPartnerId, updatedDeliveryPartner);
        dynamic updated = JsonConvert.DeserializeObject(updateResponse);
        Console.WriteLine("Update: " + JsonConvert.SerializeObject(updated, Formatting.Indented));

        var deleteResponse = await Delete(deliveryPartnerId);
        dynamic deleted = JsonConvert.DeserializeObject(deleteResponse);
        Console.WriteLine("Delete: " + JsonConvert.SerializeObject(deleted, Formatting.Indented));
    }
}
