
using Newtonsoft.Json;
using Bogus;
using batterlicious_test.src.api.products.productsvalidation;
using batterlicious_test.src.api.products.productsmodel;
using FluentValidation;

namespace batterlicious_test.src.api.products.productsservice;

public class Products
{
    private readonly APIClient _client;

    public Products(APIClient client)
    {
        _client = client;
    }
    public Task<string> Create(ProductsCreateModel products)
    {
        return _client.Request("/products", HttpMethod.Post, products);
    }

    public Task<string> GetById(string productsId)
    {
        return _client.Request($"/products/{productsId}", HttpMethod.Get);
    }

    public Task<string> Search(ProductsSearchFilters searchFilters)
    {
        var queryParams = new List<string>();

        if (!string.IsNullOrEmpty(searchFilters.ProductName)) queryParams.Add($"ProductName={searchFilters.ProductName}");
if (!string.IsNullOrEmpty(searchFilters.ProductDescription)) queryParams.Add($"ProductDescription={searchFilters.ProductDescription}");
if (searchFilters.Price != null) queryParams.Add($"Price={searchFilters.Price}");
queryParams.Add($"IsAvailable={searchFilters.IsAvailable.ToString().ToLower()}");
if (!string.IsNullOrEmpty(searchFilters.ProductType)) queryParams.Add($"ProductType={searchFilters.ProductType}");
if (searchFilters.Quantity != null) queryParams.Add($"Quantity={searchFilters.Quantity}");
if (searchFilters.Weight != null) queryParams.Add($"Weight={searchFilters.Weight}");
if (searchFilters.FinalPrice != null) queryParams.Add($"FinalPrice={searchFilters.FinalPrice}");


        var queryString = string.Join("&", queryParams);
        return _client.Request($"/products/search?{queryString}", HttpMethod.Get);
    }

    public Task<string> Update(string productsId, ProductsUpdateModel products)
    {
        return _client.Request($"/products/{productsId}", HttpMethod.Put, products);
    }

    public Task<string> Delete(string productsId)
    {
        return _client.Request($"/products/{productsId}", HttpMethod.Delete);
    }

    public async Task ExecuteProductsOperations()
    {
        var faker = new Faker("en");

        var createValidator = new ProductsCreateModelValidator();
        var createNewProducts = new ProductsCreateModel
        {
                        ProductName= faker.Name.FullName(),
            ProductDescription= faker.Lorem.Sentence(),
            ProductImage= faker.Lorem.Paragraph(),
            Price= faker.Random.Float(1, 100),
            IsAvailable= faker.Random.Bool(),
            ProductType= faker.Lorem.Sentence(3),
            Quantity= faker.Random.Int(1, 10000),
            Weight= faker.Random.Float(1, 100),
            FinalPrice= faker.Random.Float(1, 100),

        };

        var createValidationResult = createValidator.Validate(createNewProducts);
        if (!createValidationResult.IsValid)
        {
            foreach (var error in createValidationResult.Errors)
            {
                Console.WriteLine("Validation error:" + error.ErrorMessage);
            }
            return;
        }

        if (!ValidationHelper.TryValidateModel(createNewProducts, out var validationResults))
        {
            foreach (var validationResult in validationResults)
            {
                Console.WriteLine(validationResult.ErrorMessage);
            }
            return;
        }

        var createResponse = await Create(createNewProducts);
        dynamic createdProducts = JsonConvert.DeserializeObject(createResponse);
        Console.WriteLine("Create: " + JsonConvert.SerializeObject(createdProducts, Formatting.Indented));

        string productsId = createdProducts.Data.id.ToString();

        var retrievedResponse = await GetById(productsId);
        dynamic retrieved = JsonConvert.DeserializeObject(retrievedResponse);
        Console.WriteLine("GetById: " + JsonConvert.SerializeObject(retrieved, Formatting.Indented));

        var searchValidator = new ProductsSearchFiltersValidator();
        var searchFilters = new ProductsSearchFilters
        {
                        ProductName= createNewProducts.ProductName,
            ProductDescription= createNewProducts.ProductDescription,
            Price= createNewProducts.Price,
            IsAvailable= createNewProducts.IsAvailable,
            ProductType= createNewProducts.ProductType,
            Quantity= createNewProducts.Quantity,
            Weight= createNewProducts.Weight,
            FinalPrice= createNewProducts.FinalPrice,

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

        var updateValidator = new ProductsUpdateModelValidator();
        var updatedProducts = new ProductsUpdateModel
        {
                        ProductName= faker.Name.FullName(),
            ProductDescription= faker.Lorem.Sentence(),
            ProductImage= faker.Lorem.Paragraph(),
            Price= faker.Random.Float(1, 100),
            IsAvailable= faker.Random.Bool(),
            ProductType= faker.Lorem.Sentence(3),
            Quantity= faker.Random.Int(1, 10000),
            Weight= faker.Random.Float(1, 100),
            FinalPrice= faker.Random.Float(1, 100),

        };

        var updateValidationResult = updateValidator.Validate(updatedProducts);
        if (!updateValidationResult.IsValid)
        {
            foreach (var error in updateValidationResult.Errors)
            {
                Console.WriteLine("Validation error:" + error.ErrorMessage);
            }
            return;
        }

        var updateResponse = await Update(productsId, updatedProducts);
        dynamic updated = JsonConvert.DeserializeObject(updateResponse);
        Console.WriteLine("Update: " + JsonConvert.SerializeObject(updated, Formatting.Indented));

        var deleteResponse = await Delete(productsId);
        dynamic deleted = JsonConvert.DeserializeObject(deleteResponse);
        Console.WriteLine("Delete: " + JsonConvert.SerializeObject(deleted, Formatting.Indented));
    }
}
