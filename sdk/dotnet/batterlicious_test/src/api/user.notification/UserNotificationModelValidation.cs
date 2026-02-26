
using System.Xml;
using FluentValidation;
using batterlicious_test.src.api.user.notification.user.notificationmodel;

namespace batterlicious_test.src.api.user.notification.user.notificationvalidation;
public class UserNotificationCreateModelValidator : AbstractValidator<UserNotificationCreateModel>
{
    public UserNotificationCreateModelValidator()
    {
              RuleFor(x => x.UserId)
         .NotEmpty().WithMessage("UserId is required.")
         .NotEmpty().WithMessage("UserId must be a valid UUID.")
         .Matches("^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$").WithMessage("UserId must be a valid UUID format.");

      RuleFor(x => x.NotificationType)
         .NotEmpty().WithMessage("NotificationType is required.")
         .Length(0, 64).WithMessage("NotificationType must be between 0 and 64 characters.");

      RuleFor(x => x.Title)
         .NotEmpty().WithMessage("Title is required.")
         .Length(0, 64).WithMessage("Title must be between 0 and 64 characters.");

      RuleFor(x => x.Message)
         .NotEmpty().WithMessage("Message is required.")
         .Length(0, 64).WithMessage("Message must be between 0 and 64 characters.");

      RuleFor(x => x.IsRead)
         .NotEmpty().WithMessage("IsRead is required.")
         .NotNull().WithMessage("IsRead must be true or false.");

      RuleFor(x => x.IsPushSent)
         .NotEmpty().WithMessage("IsPushSent is required.")
         .NotNull().WithMessage("IsPushSent must be true or false.");

       
    }
}

public class UserNotificationUpdateModelValidator : AbstractValidator<UserNotificationUpdateModel>
{
    public UserNotificationUpdateModelValidator()
    {
              RuleFor(x => x.UserId)
         .NotEmpty().WithMessage("UserId is required.")
         .NotEmpty().WithMessage("UserId must be a valid UUID.")
         .Matches("^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$").WithMessage("UserId must be a valid UUID format.");

      RuleFor(x => x.NotificationType)
         .NotEmpty().WithMessage("NotificationType is required.")
         .Length(0, 64).WithMessage("NotificationType must be between 0 and 64 characters.");

      RuleFor(x => x.Title)
         .NotEmpty().WithMessage("Title is required.")
         .Length(0, 64).WithMessage("Title must be between 0 and 64 characters.");

      RuleFor(x => x.Message)
         .NotEmpty().WithMessage("Message is required.")
         .Length(0, 64).WithMessage("Message must be between 0 and 64 characters.");

      RuleFor(x => x.IsRead)
         .NotEmpty().WithMessage("IsRead is required.")
         .NotNull().WithMessage("IsRead must be true or false.");

      RuleFor(x => x.IsPushSent)
         .NotEmpty().WithMessage("IsPushSent is required.")
         .NotNull().WithMessage("IsPushSent must be true or false.");

       
    }
}

public class UserNotificationSearchFiltersValidator : AbstractValidator<UserNotificationSearchFilters>
{
    public UserNotificationSearchFiltersValidator()
    {
                RuleFor(x => x.UserId)
           .NotEmpty().WithMessage("UserId is required.")
           .NotEmpty().WithMessage("UserId must be a valid UUID.")
           .Matches("^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$").WithMessage("UserId must be a valid UUID format.");

        RuleFor(x => x.NotificationType)
           .NotEmpty().WithMessage("NotificationType is required.")
           .Length(0, 64).WithMessage("NotificationType must be between 0 and 64 characters.");

        RuleFor(x => x.Title)
           .NotEmpty().WithMessage("Title is required.")
           .Length(0, 64).WithMessage("Title must be between 0 and 64 characters.");

        RuleFor(x => x.Message)
           .NotEmpty().WithMessage("Message is required.")
           .Length(0, 64).WithMessage("Message must be between 0 and 64 characters.");

        RuleFor(x => x.IsRead)
           .NotEmpty().WithMessage("IsRead is required.")
           .NotNull().WithMessage("IsRead must be true or false.");

        RuleFor(x => x.IsPushSent)
           .NotEmpty().WithMessage("IsPushSent is required.")
           .NotNull().WithMessage("IsPushSent must be true or false.");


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
