
using System.Xml;
using FluentValidation;
using batterlicious_test.src.api.product.variants.product.variantsmodel;

namespace batterlicious_test.src.api.product.variants.product.variantsvalidation;
public class ProductVariantsCreateModelValidator : AbstractValidator<ProductVariantsCreateModel>
{
    public ProductVariantsCreateModelValidator()
    {
              RuleFor(x => x.VariantName)
         .NotEmpty().WithMessage("VariantName is required.")
         .Length(0, 64).WithMessage("VariantName must be between 0 and 64 characters.");

      RuleFor(x => x.VariantType)
         .NotEmpty().WithMessage("VariantType is required.")
         .Length(0, 64).WithMessage("VariantType must be between 0 and 64 characters.");

      RuleFor(x => x.PriceAdjustments)
         .NotEmpty().WithMessage("PriceAdjustments is required.")
         .Length(0, 64).WithMessage("PriceAdjustments must be between 0 and 64 characters.");

      RuleFor(x => x.StockQuantity)
         .NotEmpty().WithMessage("StockQuantity is required.")
         .Must(x => x >= 0).WithMessage("StockQuantity must be a valid non-negative number.");

       
    }
}

public class ProductVariantsUpdateModelValidator : AbstractValidator<ProductVariantsUpdateModel>
{
    public ProductVariantsUpdateModelValidator()
    {
              RuleFor(x => x.VariantName)
         .NotEmpty().WithMessage("VariantName is required.")
         .Length(0, 64).WithMessage("VariantName must be between 0 and 64 characters.");

      RuleFor(x => x.VariantType)
         .NotEmpty().WithMessage("VariantType is required.")
         .Length(0, 64).WithMessage("VariantType must be between 0 and 64 characters.");

      RuleFor(x => x.PriceAdjustments)
         .NotEmpty().WithMessage("PriceAdjustments is required.")
         .Length(0, 64).WithMessage("PriceAdjustments must be between 0 and 64 characters.");

      RuleFor(x => x.StockQuantity)
         .NotEmpty().WithMessage("StockQuantity is required.")
         .Must(x => x >= 0).WithMessage("StockQuantity must be a valid non-negative number.");

       
    }
}

public class ProductVariantsSearchFiltersValidator : AbstractValidator<ProductVariantsSearchFilters>
{
    public ProductVariantsSearchFiltersValidator()
    {
                RuleFor(x => x.VariantName)
           .NotEmpty().WithMessage("VariantName is required.")
           .Length(0, 64).WithMessage("VariantName must be between 0 and 64 characters.");

        RuleFor(x => x.VariantType)
           .NotEmpty().WithMessage("VariantType is required.")
           .Length(0, 64).WithMessage("VariantType must be between 0 and 64 characters.");

        RuleFor(x => x.PriceAdjustments)
           .NotEmpty().WithMessage("PriceAdjustments is required.")
           .Length(0, 64).WithMessage("PriceAdjustments must be between 0 and 64 characters.");

        RuleFor(x => x.StockQuantity)
           .NotEmpty().WithMessage("StockQuantity is required.")
           .Must(x => x >= 0).WithMessage("StockQuantity must be a valid non-negative number.");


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
