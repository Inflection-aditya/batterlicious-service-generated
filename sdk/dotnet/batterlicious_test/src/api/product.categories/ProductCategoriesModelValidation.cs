
using System.Xml;
using FluentValidation;
using batterlicious_test.src.api.product.categories.product.categoriesmodel;

namespace batterlicious_test.src.api.product.categories.product.categoriesvalidation;
public class ProductCategoriesCreateModelValidator : AbstractValidator<ProductCategoriesCreateModel>
{
    public ProductCategoriesCreateModelValidator()
    {
              RuleFor(x => x.CategoryName)
         .NotEmpty().WithMessage("CategoryName is required.")
         .Length(0, 64).WithMessage("CategoryName must be between 0 and 64 characters.");

      RuleFor(x => x.CategoryImage)
         .NotEmpty().WithMessage("CategoryImage is required.")
         .Length(0, 64).WithMessage("CategoryImage must be between 0 and 64 characters.");

      RuleFor(x => x.IsActive)
         .NotEmpty().WithMessage("IsActive is required.")
         .NotNull().WithMessage("IsActive must be true or false.");

       
    }
}

public class ProductCategoriesUpdateModelValidator : AbstractValidator<ProductCategoriesUpdateModel>
{
    public ProductCategoriesUpdateModelValidator()
    {
              RuleFor(x => x.CategoryName)
         .NotEmpty().WithMessage("CategoryName is required.")
         .Length(0, 64).WithMessage("CategoryName must be between 0 and 64 characters.");

      RuleFor(x => x.CategoryImage)
         .NotEmpty().WithMessage("CategoryImage is required.")
         .Length(0, 64).WithMessage("CategoryImage must be between 0 and 64 characters.");

      RuleFor(x => x.IsActive)
         .NotEmpty().WithMessage("IsActive is required.")
         .NotNull().WithMessage("IsActive must be true or false.");

       
    }
}

public class ProductCategoriesSearchFiltersValidator : AbstractValidator<ProductCategoriesSearchFilters>
{
    public ProductCategoriesSearchFiltersValidator()
    {
                RuleFor(x => x.CategoryName)
           .NotEmpty().WithMessage("CategoryName is required.")
           .Length(0, 64).WithMessage("CategoryName must be between 0 and 64 characters.");

        RuleFor(x => x.CategoryImage)
           .NotEmpty().WithMessage("CategoryImage is required.")
           .Length(0, 64).WithMessage("CategoryImage must be between 0 and 64 characters.");

        RuleFor(x => x.IsActive)
           .NotEmpty().WithMessage("IsActive is required.")
           .NotNull().WithMessage("IsActive must be true or false.");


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
