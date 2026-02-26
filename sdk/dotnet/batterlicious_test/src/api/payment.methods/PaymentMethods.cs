
using Newtonsoft.Json;
using Bogus;
using batterlicious_test.src.api.payment.methods.payment.methodsvalidation;
using batterlicious_test.src.api.payment.methods.payment.methodsmodel;
using FluentValidation;

namespace batterlicious_test.src.api.payment.methods.payment.methodsservice;

public class PaymentMethods
{
    private readonly APIClient _client;

    public PaymentMethods(APIClient client)
    {
        _client = client;
    }
    public Task<string> Create(PaymentMethodsCreateModel paymentMethods)
    {
        return _client.Request("/payment.methods", HttpMethod.Post, paymentMethods);
    }

    public Task<string> GetById(string paymentMethodsId)
    {
        return _client.Request($"/payment.methods/{paymentMethodsId}", HttpMethod.Get);
    }

    public Task<string> Search(PaymentMethodsSearchFilters searchFilters)
    {
        var queryParams = new List<string>();

        if (!string.IsNullOrEmpty(searchFilters.MethodName)) queryParams.Add($"MethodName={searchFilters.MethodName}");
queryParams.Add($"IsDefualt={searchFilters.IsDefualt.ToString().ToLower()}");
queryParams.Add($"IsActive={searchFilters.IsActive.ToString().ToLower()}");


        var queryString = string.Join("&", queryParams);
        return _client.Request($"/payment.methods/search?{queryString}", HttpMethod.Get);
    }

    public Task<string> Update(string paymentMethodsId, PaymentMethodsUpdateModel paymentMethods)
    {
        return _client.Request($"/payment.methods/{paymentMethodsId}", HttpMethod.Put, paymentMethods);
    }

    public Task<string> Delete(string paymentMethodsId)
    {
        return _client.Request($"/payment.methods/{paymentMethodsId}", HttpMethod.Delete);
    }

    public async Task ExecutePaymentMethodsOperations()
    {
        var faker = new Faker("en");

        var createValidator = new PaymentMethodsCreateModelValidator();
        var createNewPaymentMethods = new PaymentMethodsCreateModel
        {
                        UserId= "{{USER_ID}}",
            MethodType= "cash",
            MethodName= faker.Name.FullName(),
            IsDefualt= faker.Random.Bool(),
            IsActive= faker.Random.Bool(),

        };

        var createValidationResult = createValidator.Validate(createNewPaymentMethods);
        if (!createValidationResult.IsValid)
        {
            foreach (var error in createValidationResult.Errors)
            {
                Console.WriteLine("Validation error:" + error.ErrorMessage);
            }
            return;
        }

        if (!ValidationHelper.TryValidateModel(createNewPaymentMethods, out var validationResults))
        {
            foreach (var validationResult in validationResults)
            {
                Console.WriteLine(validationResult.ErrorMessage);
            }
            return;
        }

        var createResponse = await Create(createNewPaymentMethods);
        dynamic createdPaymentMethods = JsonConvert.DeserializeObject(createResponse);
        Console.WriteLine("Create: " + JsonConvert.SerializeObject(createdPaymentMethods, Formatting.Indented));

        string paymentMethodsId = createdPaymentMethods.Data.id.ToString();

        var retrievedResponse = await GetById(paymentMethodsId);
        dynamic retrieved = JsonConvert.DeserializeObject(retrievedResponse);
        Console.WriteLine("GetById: " + JsonConvert.SerializeObject(retrieved, Formatting.Indented));

        var searchValidator = new PaymentMethodsSearchFiltersValidator();
        var searchFilters = new PaymentMethodsSearchFilters
        {
                        MethodName= createNewPaymentMethods.MethodName,
            IsDefualt= createNewPaymentMethods.IsDefualt,
            IsActive= createNewPaymentMethods.IsActive,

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

        var updateValidator = new PaymentMethodsUpdateModelValidator();
        var updatedPaymentMethods = new PaymentMethodsUpdateModel
        {
                        UserId= "{{USER_ID}}",
            MethodType= "cash",
            MethodName= faker.Name.FullName(),
            IsDefualt= faker.Random.Bool(),
            IsActive= faker.Random.Bool(),

        };

        var updateValidationResult = updateValidator.Validate(updatedPaymentMethods);
        if (!updateValidationResult.IsValid)
        {
            foreach (var error in updateValidationResult.Errors)
            {
                Console.WriteLine("Validation error:" + error.ErrorMessage);
            }
            return;
        }

        var updateResponse = await Update(paymentMethodsId, updatedPaymentMethods);
        dynamic updated = JsonConvert.DeserializeObject(updateResponse);
        Console.WriteLine("Update: " + JsonConvert.SerializeObject(updated, Formatting.Indented));

        var deleteResponse = await Delete(paymentMethodsId);
        dynamic deleted = JsonConvert.DeserializeObject(deleteResponse);
        Console.WriteLine("Delete: " + JsonConvert.SerializeObject(deleted, Formatting.Indented));
    }
}
