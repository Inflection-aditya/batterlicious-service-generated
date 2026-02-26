
using Newtonsoft.Json;
using Bogus;
using batterlicious_test.src.api.product.categories.product.categoriesvalidation;
using batterlicious_test.src.api.product.categories.product.categoriesmodel;
using FluentValidation;

namespace batterlicious_test.src.api.product.categories.product.categoriesservice;

public class ProductCategories
{
    private readonly APIClient _client;

    public ProductCategories(APIClient client)
    {
        _client = client;
    }
    public Task<string> Create(ProductCategoriesCreateModel productCategories)
    {
        return _client.Request("/product.categories", HttpMethod.Post, productCategories);
    }

    public Task<string> GetById(string productCategoriesId)
    {
        return _client.Request($"/product.categories/{productCategoriesId}", HttpMethod.Get);
    }

    public Task<string> Search(ProductCategoriesSearchFilters searchFilters)
    {
        var queryParams = new List<string>();

        queryParams.Add($"IsActive={searchFilters.IsActive.ToString().ToLower()}");


        var queryString = string.Join("&", queryParams);
        return _client.Request($"/product.categories/search?{queryString}", HttpMethod.Get);
    }

    public Task<string> Update(string productCategoriesId, ProductCategoriesUpdateModel productCategories)
    {
        return _client.Request($"/product.categories/{productCategoriesId}", HttpMethod.Put, productCategories);
    }

    public Task<string> Delete(string productCategoriesId)
    {
        return _client.Request($"/product.categories/{productCategoriesId}", HttpMethod.Delete);
    }

    public async Task ExecuteProductCategoriesOperations()
    {
        var faker = new Faker("en");

        var createValidator = new ProductCategoriesCreateModelValidator();
        var createNewProductCategories = new ProductCategoriesCreateModel
        {
                        CategoryName= faker.Name.FullName(),
            CategoryImage= faker.Lorem.Paragraph(),
            IsActive= faker.Random.Bool(),

        };

        var createValidationResult = createValidator.Validate(createNewProductCategories);
        if (!createValidationResult.IsValid)
        {
            foreach (var error in createValidationResult.Errors)
            {
                Console.WriteLine("Validation error:" + error.ErrorMessage);
            }
            return;
        }

        if (!ValidationHelper.TryValidateModel(createNewProductCategories, out var validationResults))
        {
            foreach (var validationResult in validationResults)
            {
                Console.WriteLine(validationResult.ErrorMessage);
            }
            return;
        }

        var createResponse = await Create(createNewProductCategories);
        dynamic createdProductCategories = JsonConvert.DeserializeObject(createResponse);
        Console.WriteLine("Create: " + JsonConvert.SerializeObject(createdProductCategories, Formatting.Indented));

        string productCategoriesId = createdProductCategories.Data.id.ToString();

        var retrievedResponse = await GetById(productCategoriesId);
        dynamic retrieved = JsonConvert.DeserializeObject(retrievedResponse);
        Console.WriteLine("GetById: " + JsonConvert.SerializeObject(retrieved, Formatting.Indented));

        var searchValidator = new ProductCategoriesSearchFiltersValidator();
        var searchFilters = new ProductCategoriesSearchFilters
        {
                        IsActive= createNewProductCategories.IsActive,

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

        var updateValidator = new ProductCategoriesUpdateModelValidator();
        var updatedProductCategories = new ProductCategoriesUpdateModel
        {
                        CategoryName= faker.Name.FullName(),
            CategoryImage= faker.Lorem.Paragraph(),
            IsActive= faker.Random.Bool(),

        };

        var updateValidationResult = updateValidator.Validate(updatedProductCategories);
        if (!updateValidationResult.IsValid)
        {
            foreach (var error in updateValidationResult.Errors)
            {
                Console.WriteLine("Validation error:" + error.ErrorMessage);
            }
            return;
        }

        var updateResponse = await Update(productCategoriesId, updatedProductCategories);
        dynamic updated = JsonConvert.DeserializeObject(updateResponse);
        Console.WriteLine("Update: " + JsonConvert.SerializeObject(updated, Formatting.Indented));

        var deleteResponse = await Delete(productCategoriesId);
        dynamic deleted = JsonConvert.DeserializeObject(deleteResponse);
        Console.WriteLine("Delete: " + JsonConvert.SerializeObject(deleted, Formatting.Indented));
    }
}
