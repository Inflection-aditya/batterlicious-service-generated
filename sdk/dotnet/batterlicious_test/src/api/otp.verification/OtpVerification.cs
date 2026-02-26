
using Newtonsoft.Json;
using Bogus;
using batterlicious_test.src.api.otp.verification.otp.verificationvalidation;
using batterlicious_test.src.api.otp.verification.otp.verificationmodel;
using FluentValidation;

namespace batterlicious_test.src.api.otp.verification.otp.verificationservice;

public class OtpVerification
{
    private readonly APIClient _client;

    public OtpVerification(APIClient client)
    {
        _client = client;
    }
    public Task<string> Create(OtpVerificationCreateModel otpVerification)
    {
        return _client.Request("/otp.verification", HttpMethod.Post, otpVerification);
    }

    public Task<string> GetById(string otpVerificationId)
    {
        return _client.Request($"/otp.verification/{otpVerificationId}", HttpMethod.Get);
    }

    public Task<string> Search(OtpVerificationSearchFilters searchFilters)
    {
        var queryParams = new List<string>();

        if (!string.IsNullOrEmpty(searchFilters.Phone)) queryParams.Add($"Phone={searchFilters.Phone}");
if (!string.IsNullOrEmpty(searchFilters.Otp)) queryParams.Add($"Otp={searchFilters.Otp}");
queryParams.Add($"IsVerified={searchFilters.IsVerified.ToString().ToLower()}");
if (searchFilters.Attempts != null) queryParams.Add($"Attempts={searchFilters.Attempts}");
if (searchFilters.ExpiresAt != null) queryParams.Add($"ExpiresAt={searchFilters.ExpiresAt.ToString("o")}");
if (searchFilters.VerifiedAt != null) queryParams.Add($"VerifiedAt={searchFilters.VerifiedAt.ToString("o")}");


        var queryString = string.Join("&", queryParams);
        return _client.Request($"/otp.verification/search?{queryString}", HttpMethod.Get);
    }

    public Task<string> Update(string otpVerificationId, OtpVerificationUpdateModel otpVerification)
    {
        return _client.Request($"/otp.verification/{otpVerificationId}", HttpMethod.Put, otpVerification);
    }

    public Task<string> Delete(string otpVerificationId)
    {
        return _client.Request($"/otp.verification/{otpVerificationId}", HttpMethod.Delete);
    }

    public async Task ExecuteOtpVerificationOperations()
    {
        var faker = new Faker("en");

        var createValidator = new OtpVerificationCreateModelValidator();
        var createNewOtpVerification = new OtpVerificationCreateModel
        {
                        Phone= faker.Phone.PhoneNumber("##########"),
            Otp= faker.Random.AlphaNumeric(6),
            Purpose= "Registration",
            IsVerified= faker.Random.Bool(),
            Attempts= faker.Random.Int(1, 10000),
            ExpiresAt= faker.Date.Past(),
            VerifiedAt= faker.Date.Past(),

        };

        var createValidationResult = createValidator.Validate(createNewOtpVerification);
        if (!createValidationResult.IsValid)
        {
            foreach (var error in createValidationResult.Errors)
            {
                Console.WriteLine("Validation error:" + error.ErrorMessage);
            }
            return;
        }

        if (!ValidationHelper.TryValidateModel(createNewOtpVerification, out var validationResults))
        {
            foreach (var validationResult in validationResults)
            {
                Console.WriteLine(validationResult.ErrorMessage);
            }
            return;
        }

        var createResponse = await Create(createNewOtpVerification);
        dynamic createdOtpVerification = JsonConvert.DeserializeObject(createResponse);
        Console.WriteLine("Create: " + JsonConvert.SerializeObject(createdOtpVerification, Formatting.Indented));

        string otpVerificationId = createdOtpVerification.Data.id.ToString();

        var retrievedResponse = await GetById(otpVerificationId);
        dynamic retrieved = JsonConvert.DeserializeObject(retrievedResponse);
        Console.WriteLine("GetById: " + JsonConvert.SerializeObject(retrieved, Formatting.Indented));

        var searchValidator = new OtpVerificationSearchFiltersValidator();
        var searchFilters = new OtpVerificationSearchFilters
        {
                        Phone= createNewOtpVerification.Phone,
            Otp= createNewOtpVerification.Otp,
            IsVerified= createNewOtpVerification.IsVerified,
            Attempts= createNewOtpVerification.Attempts,
            ExpiresAt= createNewOtpVerification.ExpiresAt,
            VerifiedAt= createNewOtpVerification.VerifiedAt,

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

        var updateValidator = new OtpVerificationUpdateModelValidator();
        var updatedOtpVerification = new OtpVerificationUpdateModel
        {
                        Phone= faker.Phone.PhoneNumber("##########"),
            Otp= faker.Random.AlphaNumeric(6),
            Purpose= "Registration",
            IsVerified= faker.Random.Bool(),
            Attempts= faker.Random.Int(1, 10000),
            ExpiresAt= faker.Date.Past(),
            VerifiedAt= faker.Date.Past(),

        };

        var updateValidationResult = updateValidator.Validate(updatedOtpVerification);
        if (!updateValidationResult.IsValid)
        {
            foreach (var error in updateValidationResult.Errors)
            {
                Console.WriteLine("Validation error:" + error.ErrorMessage);
            }
            return;
        }

        var updateResponse = await Update(otpVerificationId, updatedOtpVerification);
        dynamic updated = JsonConvert.DeserializeObject(updateResponse);
        Console.WriteLine("Update: " + JsonConvert.SerializeObject(updated, Formatting.Indented));

        var deleteResponse = await Delete(otpVerificationId);
        dynamic deleted = JsonConvert.DeserializeObject(deleteResponse);
        Console.WriteLine("Delete: " + JsonConvert.SerializeObject(deleted, Formatting.Indented));
    }
}
