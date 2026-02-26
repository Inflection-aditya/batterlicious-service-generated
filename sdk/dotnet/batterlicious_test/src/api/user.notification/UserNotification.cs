
using Newtonsoft.Json;
using Bogus;
using batterlicious_test.src.api.user.notification.user.notificationvalidation;
using batterlicious_test.src.api.user.notification.user.notificationmodel;
using FluentValidation;

namespace batterlicious_test.src.api.user.notification.user.notificationservice;

public class UserNotification
{
    private readonly APIClient _client;

    public UserNotification(APIClient client)
    {
        _client = client;
    }
    public Task<string> Create(UserNotificationCreateModel userNotification)
    {
        return _client.Request("/user.notification", HttpMethod.Post, userNotification);
    }

    public Task<string> GetById(string userNotificationId)
    {
        return _client.Request($"/user.notification/{userNotificationId}", HttpMethod.Get);
    }

    public Task<string> Search(UserNotificationSearchFilters searchFilters)
    {
        var queryParams = new List<string>();

        if (!string.IsNullOrEmpty(searchFilters.Title)) queryParams.Add($"Title={searchFilters.Title}");
if (!string.IsNullOrEmpty(searchFilters.Message)) queryParams.Add($"Message={searchFilters.Message}");
queryParams.Add($"IsRead={searchFilters.IsRead.ToString().ToLower()}");
queryParams.Add($"IsPushSent={searchFilters.IsPushSent.ToString().ToLower()}");


        var queryString = string.Join("&", queryParams);
        return _client.Request($"/user.notification/search?{queryString}", HttpMethod.Get);
    }

    public Task<string> Update(string userNotificationId, UserNotificationUpdateModel userNotification)
    {
        return _client.Request($"/user.notification/{userNotificationId}", HttpMethod.Put, userNotification);
    }

    public Task<string> Delete(string userNotificationId)
    {
        return _client.Request($"/user.notification/{userNotificationId}", HttpMethod.Delete);
    }

    public async Task ExecuteUserNotificationOperations()
    {
        var faker = new Faker("en");

        var createValidator = new UserNotificationCreateModelValidator();
        var createNewUserNotification = new UserNotificationCreateModel
        {
                        UserId= "{{USER_ID}}",
            NotificationType= "general",
            Title= faker.Lorem.Sentence(3),
            Message= faker.Lorem.Sentence(3),
            IsRead= faker.Random.Bool(),
            IsPushSent= faker.Random.Bool(),

        };

        var createValidationResult = createValidator.Validate(createNewUserNotification);
        if (!createValidationResult.IsValid)
        {
            foreach (var error in createValidationResult.Errors)
            {
                Console.WriteLine("Validation error:" + error.ErrorMessage);
            }
            return;
        }

        if (!ValidationHelper.TryValidateModel(createNewUserNotification, out var validationResults))
        {
            foreach (var validationResult in validationResults)
            {
                Console.WriteLine(validationResult.ErrorMessage);
            }
            return;
        }

        var createResponse = await Create(createNewUserNotification);
        dynamic createdUserNotification = JsonConvert.DeserializeObject(createResponse);
        Console.WriteLine("Create: " + JsonConvert.SerializeObject(createdUserNotification, Formatting.Indented));

        string userNotificationId = createdUserNotification.Data.id.ToString();

        var retrievedResponse = await GetById(userNotificationId);
        dynamic retrieved = JsonConvert.DeserializeObject(retrievedResponse);
        Console.WriteLine("GetById: " + JsonConvert.SerializeObject(retrieved, Formatting.Indented));

        var searchValidator = new UserNotificationSearchFiltersValidator();
        var searchFilters = new UserNotificationSearchFilters
        {
                        Title= createNewUserNotification.Title,
            Message= createNewUserNotification.Message,
            IsRead= createNewUserNotification.IsRead,
            IsPushSent= createNewUserNotification.IsPushSent,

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

        var updateValidator = new UserNotificationUpdateModelValidator();
        var updatedUserNotification = new UserNotificationUpdateModel
        {
                        UserId= "{{USER_ID}}",
            NotificationType= "general",
            Title= faker.Lorem.Sentence(3),
            Message= faker.Lorem.Sentence(3),
            IsRead= faker.Random.Bool(),
            IsPushSent= faker.Random.Bool(),

        };

        var updateValidationResult = updateValidator.Validate(updatedUserNotification);
        if (!updateValidationResult.IsValid)
        {
            foreach (var error in updateValidationResult.Errors)
            {
                Console.WriteLine("Validation error:" + error.ErrorMessage);
            }
            return;
        }

        var updateResponse = await Update(userNotificationId, updatedUserNotification);
        dynamic updated = JsonConvert.DeserializeObject(updateResponse);
        Console.WriteLine("Update: " + JsonConvert.SerializeObject(updated, Formatting.Indented));

        var deleteResponse = await Delete(userNotificationId);
        dynamic deleted = JsonConvert.DeserializeObject(deleteResponse);
        Console.WriteLine("Delete: " + JsonConvert.SerializeObject(deleted, Formatting.Indented));
    }
}
