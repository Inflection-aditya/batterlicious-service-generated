
using Newtonsoft.Json;
using Bogus;
using batterlicious_test.src.api.wallet.transactions.wallet.transactionsvalidation;
using batterlicious_test.src.api.wallet.transactions.wallet.transactionsmodel;
using FluentValidation;

namespace batterlicious_test.src.api.wallet.transactions.wallet.transactionsservice;

public class WalletTransactions
{
    private readonly APIClient _client;

    public WalletTransactions(APIClient client)
    {
        _client = client;
    }
    public Task<string> Create(WalletTransactionsCreateModel walletTransactions)
    {
        return _client.Request("/wallet.transactions", HttpMethod.Post, walletTransactions);
    }

    public Task<string> GetById(string walletTransactionsId)
    {
        return _client.Request($"/wallet.transactions/{walletTransactionsId}", HttpMethod.Get);
    }

    public Task<string> Search(WalletTransactionsSearchFilters searchFilters)
    {
        var queryParams = new List<string>();

        if (searchFilters.Amount != null) queryParams.Add($"Amount={searchFilters.Amount}");
if (!string.IsNullOrEmpty(searchFilters.ReferenceOrderId)) queryParams.Add($"ReferenceOrderId={searchFilters.ReferenceOrderId}");


        var queryString = string.Join("&", queryParams);
        return _client.Request($"/wallet.transactions/search?{queryString}", HttpMethod.Get);
    }

    public Task<string> Update(string walletTransactionsId, WalletTransactionsUpdateModel walletTransactions)
    {
        return _client.Request($"/wallet.transactions/{walletTransactionsId}", HttpMethod.Put, walletTransactions);
    }

    public Task<string> Delete(string walletTransactionsId)
    {
        return _client.Request($"/wallet.transactions/{walletTransactionsId}", HttpMethod.Delete);
    }

    public async Task ExecuteWalletTransactionsOperations()
    {
        var faker = new Faker("en");

        var createValidator = new WalletTransactionsCreateModelValidator();
        var createNewWalletTransactions = new WalletTransactionsCreateModel
        {
                        TransactionType= "debit",
            Amount= faker.Random.Float(1, 100),
            Description= faker.Lorem.Sentence(),
            ReferenceOrderId= "{{REFERENCE_ORDER_ID}}",
            PaymentMethod= "upi",
            TransactionStatus= "failed",

        };

        var createValidationResult = createValidator.Validate(createNewWalletTransactions);
        if (!createValidationResult.IsValid)
        {
            foreach (var error in createValidationResult.Errors)
            {
                Console.WriteLine("Validation error:" + error.ErrorMessage);
            }
            return;
        }

        if (!ValidationHelper.TryValidateModel(createNewWalletTransactions, out var validationResults))
        {
            foreach (var validationResult in validationResults)
            {
                Console.WriteLine(validationResult.ErrorMessage);
            }
            return;
        }

        var createResponse = await Create(createNewWalletTransactions);
        dynamic createdWalletTransactions = JsonConvert.DeserializeObject(createResponse);
        Console.WriteLine("Create: " + JsonConvert.SerializeObject(createdWalletTransactions, Formatting.Indented));

        string walletTransactionsId = createdWalletTransactions.Data.id.ToString();

        var retrievedResponse = await GetById(walletTransactionsId);
        dynamic retrieved = JsonConvert.DeserializeObject(retrievedResponse);
        Console.WriteLine("GetById: " + JsonConvert.SerializeObject(retrieved, Formatting.Indented));

        var searchValidator = new WalletTransactionsSearchFiltersValidator();
        var searchFilters = new WalletTransactionsSearchFilters
        {
                        Amount= createNewWalletTransactions.Amount,
            ReferenceOrderId= createNewWalletTransactions.ReferenceOrderId,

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

        var updateValidator = new WalletTransactionsUpdateModelValidator();
        var updatedWalletTransactions = new WalletTransactionsUpdateModel
        {
                        TransactionType= "debit",
            Amount= faker.Random.Float(1, 100),
            Description= faker.Lorem.Sentence(),
            ReferenceOrderId= "{{REFERENCE_ORDER_ID}}",
            PaymentMethod= "upi",
            TransactionStatus= "failed",

        };

        var updateValidationResult = updateValidator.Validate(updatedWalletTransactions);
        if (!updateValidationResult.IsValid)
        {
            foreach (var error in updateValidationResult.Errors)
            {
                Console.WriteLine("Validation error:" + error.ErrorMessage);
            }
            return;
        }

        var updateResponse = await Update(walletTransactionsId, updatedWalletTransactions);
        dynamic updated = JsonConvert.DeserializeObject(updateResponse);
        Console.WriteLine("Update: " + JsonConvert.SerializeObject(updated, Formatting.Indented));

        var deleteResponse = await Delete(walletTransactionsId);
        dynamic deleted = JsonConvert.DeserializeObject(deleteResponse);
        Console.WriteLine("Delete: " + JsonConvert.SerializeObject(deleted, Formatting.Indented));
    }
}
