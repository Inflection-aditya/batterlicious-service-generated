
using System.Xml;
using FluentValidation;
using batterlicious_test.src.api.products.productsmodel;

namespace batterlicious_test.src.api.products.productsvalidation;
public class ProductsCreateModelValidator : AbstractValidator<ProductsCreateModel>
{
    public ProductsCreateModelValidator()
    {
              RuleFor(x => x.ProductName)
         .NotEmpty().WithMessage("ProductName is required.")
         .Length(0, 64).WithMessage("ProductName must be between 0 and 64 characters.");

      RuleFor(x => x.ProductDescription)
         .NotEmpty().WithMessage("ProductDescription is required.")
         .Length(0, 64).WithMessage("ProductDescription must be between 0 and 64 characters.");

      RuleFor(x => x.ProductImage)
         .NotEmpty().WithMessage("ProductImage is required.")
         .Length(0, 64).WithMessage("ProductImage must be between 0 and 64 characters.");

      RuleFor(x => x.Price)
         .NotEmpty().WithMessage("Price is required.")
         .Must(x => x >= 0).WithMessage("Price must be a valid non-negative decimal number.");

      RuleFor(x => x.IsAvailable)
         .NotEmpty().WithMessage("IsAvailable is required.")
         .NotNull().WithMessage("IsAvailable must be true or false.");

      RuleFor(x => x.ProductType)
         .NotEmpty().WithMessage("ProductType is required.")
         .Length(0, 64).WithMessage("ProductType must be between 0 and 64 characters.");

      RuleFor(x => x.Quantity)
         .NotEmpty().WithMessage("Quantity is required.")
         .Must(x => x >= 0).WithMessage("Quantity must be a valid non-negative number.");

      RuleFor(x => x.Weight)
         .NotEmpty().WithMessage("Weight is required.")
         .Must(x => x >= 0).WithMessage("Weight must be a valid non-negative decimal number.");

      RuleFor(x => x.FinalPrice)
         .NotEmpty().WithMessage("FinalPrice is required.")
         .Must(x => x >= 0).WithMessage("FinalPrice must be a valid non-negative decimal number.");

       
    }
}

public class ProductsUpdateModelValidator : AbstractValidator<ProductsUpdateModel>
{
    public ProductsUpdateModelValidator()
    {
              RuleFor(x => x.ProductName)
         .NotEmpty().WithMessage("ProductName is required.")
         .Length(0, 64).WithMessage("ProductName must be between 0 and 64 characters.");

      RuleFor(x => x.ProductDescription)
         .NotEmpty().WithMessage("ProductDescription is required.")
         .Length(0, 64).WithMessage("ProductDescription must be between 0 and 64 characters.");

      RuleFor(x => x.ProductImage)
         .NotEmpty().WithMessage("ProductImage is required.")
         .Length(0, 64).WithMessage("ProductImage must be between 0 and 64 characters.");

      RuleFor(x => x.Price)
         .NotEmpty().WithMessage("Price is required.")
         .Must(x => x >= 0).WithMessage("Price must be a valid non-negative decimal number.");

      RuleFor(x => x.IsAvailable)
         .NotEmpty().WithMessage("IsAvailable is required.")
         .NotNull().WithMessage("IsAvailable must be true or false.");

      RuleFor(x => x.ProductType)
         .NotEmpty().WithMessage("ProductType is required.")
         .Length(0, 64).WithMessage("ProductType must be between 0 and 64 characters.");

      RuleFor(x => x.Quantity)
         .NotEmpty().WithMessage("Quantity is required.")
         .Must(x => x >= 0).WithMessage("Quantity must be a valid non-negative number.");

      RuleFor(x => x.Weight)
         .NotEmpty().WithMessage("Weight is required.")
         .Must(x => x >= 0).WithMessage("Weight must be a valid non-negative decimal number.");

      RuleFor(x => x.FinalPrice)
         .NotEmpty().WithMessage("FinalPrice is required.")
         .Must(x => x >= 0).WithMessage("FinalPrice must be a valid non-negative decimal number.");

       
    }
}

public class ProductsSearchFiltersValidator : AbstractValidator<ProductsSearchFilters>
{
    public ProductsSearchFiltersValidator()
    {
                RuleFor(x => x.ProductName)
           .NotEmpty().WithMessage("ProductName is required.")
           .Length(0, 64).WithMessage("ProductName must be between 0 and 64 characters.");

        RuleFor(x => x.ProductDescription)
           .NotEmpty().WithMessage("ProductDescription is required.")
           .Length(0, 64).WithMessage("ProductDescription must be between 0 and 64 characters.");

        RuleFor(x => x.ProductImage)
           .NotEmpty().WithMessage("ProductImage is required.")
           .Length(0, 64).WithMessage("ProductImage must be between 0 and 64 characters.");

        RuleFor(x => x.Price)
           .NotEmpty().WithMessage("Price is required.")
           .Must(x => x >= 0).WithMessage("Price must be a valid non-negative decimal number.");

        RuleFor(x => x.IsAvailable)
           .NotEmpty().WithMessage("IsAvailable is required.")
           .NotNull().WithMessage("IsAvailable must be true or false.");

        RuleFor(x => x.ProductType)
           .NotEmpty().WithMessage("ProductType is required.")
           .Length(0, 64).WithMessage("ProductType must be between 0 and 64 characters.");

        RuleFor(x => x.Quantity)
           .NotEmpty().WithMessage("Quantity is required.")
           .Must(x => x >= 0).WithMessage("Quantity must be a valid non-negative number.");

        RuleFor(x => x.Weight)
           .NotEmpty().WithMessage("Weight is required.")
           .Must(x => x >= 0).WithMessage("Weight must be a valid non-negative decimal number.");

        RuleFor(x => x.FinalPrice)
           .NotEmpty().WithMessage("FinalPrice is required.")
           .Must(x => x >= 0).WithMessage("FinalPrice must be a valid non-negative decimal number.");


    }
}

public class ApiResponseValidator : AbstractValidator<ApiResponse>
{
    public ApiResponseValidator()
    {
        RuleFor(x => x.Data)
            .NotNull().WithMessage("Data is required.");

        RuleFor(x => x.Message)
            .MaximumLength(500).WithMessage("Message cannot exceed 500 characters.")
            .When(x => x.Message != null);

        RuleFor(x => x.Success)
            .NotNull().WithMessage("Success flag is required.");
    }
}
