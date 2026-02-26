
using System.Xml;
using FluentValidation;
using batterlicious_test.src.api.user.reviews.user.reviewsmodel;

namespace batterlicious_test.src.api.user.reviews.user.reviewsvalidation;
public class UserReviewsCreateModelValidator : AbstractValidator<UserReviewsCreateModel>
{
    public UserReviewsCreateModelValidator()
    {
              RuleFor(x => x.UserId)
         .NotEmpty().WithMessage("UserId is required.")
         .NotEmpty().WithMessage("UserId must be a valid UUID.")
         .Matches("^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$").WithMessage("UserId must be a valid UUID format.");

      RuleFor(x => x.ReviewType)
         .NotEmpty().WithMessage("ReviewType is required.")
         .Length(0, 64).WithMessage("ReviewType must be between 0 and 64 characters.");

      RuleFor(x => x.OverallRating)
         .NotEmpty().WithMessage("OverallRating is required.")
         .Must(x => x >= 0).WithMessage("OverallRating must be a valid non-negative number.");

      RuleFor(x => x.FoodQualityRating)
         .NotEmpty().WithMessage("FoodQualityRating is required.")
         .Must(x => x >= 0).WithMessage("FoodQualityRating must be a valid non-negative number.");

      RuleFor(x => x.PackagingRating)
         .NotEmpty().WithMessage("PackagingRating is required.")
         .Must(x => x >= 0).WithMessage("PackagingRating must be a valid non-negative number.");

      RuleFor(x => x.ValueRating)
         .NotEmpty().WithMessage("ValueRating is required.")
         .Must(x => x >= 0).WithMessage("ValueRating must be a valid non-negative number.");

      RuleFor(x => x.ServiceRating)
         .NotEmpty().WithMessage("ServiceRating is required.")
         .Must(x => x >= 0).WithMessage("ServiceRating must be a valid non-negative number.");

      RuleFor(x => x.ReviewTitle)
         .NotEmpty().WithMessage("ReviewTitle is required.")
         .Length(0, 64).WithMessage("ReviewTitle must be between 0 and 64 characters.");

      RuleFor(x => x.ReviewText)
         .NotEmpty().WithMessage("ReviewText is required.")
         .Length(0, 64).WithMessage("ReviewText must be between 0 and 64 characters.");

       
    }
}

public class UserReviewsUpdateModelValidator : AbstractValidator<UserReviewsUpdateModel>
{
    public UserReviewsUpdateModelValidator()
    {
              RuleFor(x => x.UserId)
         .NotEmpty().WithMessage("UserId is required.")
         .NotEmpty().WithMessage("UserId must be a valid UUID.")
         .Matches("^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$").WithMessage("UserId must be a valid UUID format.");

      RuleFor(x => x.ReviewType)
         .NotEmpty().WithMessage("ReviewType is required.")
         .Length(0, 64).WithMessage("ReviewType must be between 0 and 64 characters.");

      RuleFor(x => x.OverallRating)
         .NotEmpty().WithMessage("OverallRating is required.")
         .Must(x => x >= 0).WithMessage("OverallRating must be a valid non-negative number.");

      RuleFor(x => x.FoodQualityRating)
         .NotEmpty().WithMessage("FoodQualityRating is required.")
         .Must(x => x >= 0).WithMessage("FoodQualityRating must be a valid non-negative number.");

      RuleFor(x => x.PackagingRating)
         .NotEmpty().WithMessage("PackagingRating is required.")
         .Must(x => x >= 0).WithMessage("PackagingRating must be a valid non-negative number.");

      RuleFor(x => x.ValueRating)
         .NotEmpty().WithMessage("ValueRating is required.")
         .Must(x => x >= 0).WithMessage("ValueRating must be a valid non-negative number.");

      RuleFor(x => x.ServiceRating)
         .NotEmpty().WithMessage("ServiceRating is required.")
         .Must(x => x >= 0).WithMessage("ServiceRating must be a valid non-negative number.");

      RuleFor(x => x.ReviewTitle)
         .NotEmpty().WithMessage("ReviewTitle is required.")
         .Length(0, 64).WithMessage("ReviewTitle must be between 0 and 64 characters.");

      RuleFor(x => x.ReviewText)
         .NotEmpty().WithMessage("ReviewText is required.")
         .Length(0, 64).WithMessage("ReviewText must be between 0 and 64 characters.");

       
    }
}

public class UserReviewsSearchFiltersValidator : AbstractValidator<UserReviewsSearchFilters>
{
    public UserReviewsSearchFiltersValidator()
    {
                RuleFor(x => x.UserId)
           .NotEmpty().WithMessage("UserId is required.")
           .NotEmpty().WithMessage("UserId must be a valid UUID.")
           .Matches("^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$").WithMessage("UserId must be a valid UUID format.");

        RuleFor(x => x.ReviewType)
           .NotEmpty().WithMessage("ReviewType is required.")
           .Length(0, 64).WithMessage("ReviewType must be between 0 and 64 characters.");

        RuleFor(x => x.OverallRating)
           .NotEmpty().WithMessage("OverallRating is required.")
           .Must(x => x >= 0).WithMessage("OverallRating must be a valid non-negative number.");

        RuleFor(x => x.FoodQualityRating)
           .NotEmpty().WithMessage("FoodQualityRating is required.")
           .Must(x => x >= 0).WithMessage("FoodQualityRating must be a valid non-negative number.");

        RuleFor(x => x.PackagingRating)
           .NotEmpty().WithMessage("PackagingRating is required.")
           .Must(x => x >= 0).WithMessage("PackagingRating must be a valid non-negative number.");

        RuleFor(x => x.ValueRating)
           .NotEmpty().WithMessage("ValueRating is required.")
           .Must(x => x >= 0).WithMessage("ValueRating must be a valid non-negative number.");

        RuleFor(x => x.ServiceRating)
           .NotEmpty().WithMessage("ServiceRating is required.")
           .Must(x => x >= 0).WithMessage("ServiceRating must be a valid non-negative number.");

        RuleFor(x => x.ReviewTitle)
           .NotEmpty().WithMessage("ReviewTitle is required.")
           .Length(0, 64).WithMessage("ReviewTitle must be between 0 and 64 characters.");

        RuleFor(x => x.ReviewText)
           .NotEmpty().WithMessage("ReviewText is required.")
           .Length(0, 64).WithMessage("ReviewText must be between 0 and 64 characters.");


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
