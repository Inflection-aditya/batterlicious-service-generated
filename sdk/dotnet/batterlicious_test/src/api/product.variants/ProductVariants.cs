
using Newtonsoft.Json;
using Bogus;
using batterlicious_test.src.api.product.variants.product.variantsvalidation;
using batterlicious_test.src.api.product.variants.product.variantsmodel;
using FluentValidation;

namespace batterlicious_test.src.api.product.variants.product.variantsservice;

public class ProductVariants
{
    private readonly APIClient _client;

    public ProductVariants(APIClient client)
    {
        _client = client;
    }
    public Task<string> Create(ProductVariantsCreateModel productVariants)
    {
        return _client.Request("/product.variants", HttpMethod.Post, productVariants);
    }

    public Task<string> GetById(string productVariantsId)
    {
        return _client.Request($"/product.variants/{productVariantsId}", HttpMethod.Get);
    }

    public Task<string> Search(ProductVariantsSearchFilters searchFilters)
    {
        var queryParams = new List<string>();

        if (!string.IsNullOrEmpty(searchFilters.VariantName)) queryParams.Add($"VariantName={searchFilters.VariantName}");
if (!string.IsNullOrEmpty(searchFilters.VariantType)) queryParams.Add($"VariantType={searchFilters.VariantType}");
if (!string.IsNullOrEmpty(searchFilters.PriceAdjustments)) queryParams.Add($"PriceAdjustments={searchFilters.PriceAdjustments}");
if (searchFilters.StockQuantity != null) queryParams.Add($"StockQuantity={searchFilters.StockQuantity}");


        var queryString = string.Join("&", queryParams);
        return _client.Request($"/product.variants/search?{queryString}", HttpMethod.Get);
    }

    public Task<string> Update(string productVariantsId, ProductVariantsUpdateModel productVariants)
    {
        return _client.Request($"/product.variants/{productVariantsId}", HttpMethod.Put, productVariants);
    }

    public Task<string> Delete(string productVariantsId)
    {
        return _client.Request($"/product.variants/{productVariantsId}", HttpMethod.Delete);
    }

    public async Task ExecuteProductVariantsOperations()
    {
        var faker = new Faker("en");

        var createValidator = new ProductVariantsCreateModelValidator();
        var createNewProductVariants = new ProductVariantsCreateModel
        {
                        VariantName= faker.Name.FullName(),
            VariantType= faker.Lorem.Sentence(3),
            PriceAdjustments= faker.Lorem.Sentence(3),
            StockQuantity= faker.Random.Int(1, 10000),

        };

        var createValidationResult = createValidator.Validate(createNewProductVariants);
        if (!createValidationResult.IsValid)
        {
            foreach (var error in createValidationResult.Errors)
            {
                Console.WriteLine("Validation error:" + error.ErrorMessage);
            }
            return;
        }

        if (!ValidationHelper.TryValidateModel(createNewProductVariants, out var validationResults))
        {
            foreach (var validationResult in validationResults)
            {
                Console.WriteLine(validationResult.ErrorMessage);
            }
            return;
        }

        var createResponse = await Create(createNewProductVariants);
        dynamic createdProductVariants = JsonConvert.DeserializeObject(createResponse);
        Console.WriteLine("Create: " + JsonConvert.SerializeObject(createdProductVariants, Formatting.Indented));

        string productVariantsId = createdProductVariants.Data.id.ToString();

        var retrievedResponse = await GetById(productVariantsId);
        dynamic retrieved = JsonConvert.DeserializeObject(retrievedResponse);
        Console.WriteLine("GetById: " + JsonConvert.SerializeObject(retrieved, Formatting.Indented));

        var searchValidator = new ProductVariantsSearchFiltersValidator();
        var searchFilters = new ProductVariantsSearchFilters
        {
                        VariantName= createNewProductVariants.VariantName,
            VariantType= createNewProductVariants.VariantType,
            PriceAdjustments= createNewProductVariants.PriceAdjustments,
            StockQuantity= createNewProductVariants.StockQuantity,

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

        var updateValidator = new ProductVariantsUpdateModelValidator();
        var updatedProductVariants = new ProductVariantsUpdateModel
        {
                        VariantName= faker.Name.FullName(),
            VariantType= faker.Lorem.Sentence(3),
            PriceAdjustments= faker.Lorem.Sentence(3),
            StockQuantity= faker.Random.Int(1, 10000),

        };

        var updateValidationResult = updateValidator.Validate(updatedProductVariants);
        if (!updateValidationResult.IsValid)
        {
            foreach (var error in updateValidationResult.Errors)
            {
                Console.WriteLine("Validation error:" + error.ErrorMessage);
            }
            return;
        }

        var updateResponse = await Update(productVariantsId, updatedProductVariants);
        dynamic updated = JsonConvert.DeserializeObject(updateResponse);
        Console.WriteLine("Update: " + JsonConvert.SerializeObject(updated, Formatting.Indented));

        var deleteResponse = await Delete(productVariantsId);
        dynamic deleted = JsonConvert.DeserializeObject(deleteResponse);
        Console.WriteLine("Delete: " + JsonConvert.SerializeObject(deleted, Formatting.Indented));
    }
}
