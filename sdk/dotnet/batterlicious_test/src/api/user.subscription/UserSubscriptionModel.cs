
using System.ComponentModel.DataAnnotations;

namespace batterlicious_test.src.api.user.subscription.user.subscriptionmodel;
public class UserSubscriptionCreateModel
{
        [Required]
    [StringLength(64, MinimumLength = 0)]
    public string UserId { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public DateTime DeliveryTime { get; set; } = DateTime.MinValue;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string Status { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public DateTime StartDate { get; set; } = DateTime.MinValue;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string EndDate { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string SubscriptionName { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public float TotalAmount { get; set; } = 0f;


}

public class UserSubscriptionUpdateModel
{
        [Required]
    [StringLength(64, MinimumLength = 0)]
    public string UserId { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public DateTime DeliveryTime { get; set; } = DateTime.MinValue;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string Status { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public DateTime StartDate { get; set; } = DateTime.MinValue;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string EndDate { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string SubscriptionName { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public float TotalAmount { get; set; } = 0f;


}

public class UserSubscriptionSearchFilters
{
        [StringLength(64, MinimumLength = 0)]
    public string UserId { get; set; } = string.Empty;

    [StringLength(64, MinimumLength = 0)]
    public DateTime DeliveryTime { get; set; } = DateTime.MinValue;

    [StringLength(64, MinimumLength = 0)]
    public string Status { get; set; } = string.Empty;

    [StringLength(64, MinimumLength = 0)]
    public DateTime StartDate { get; set; } = DateTime.MinValue;

    [StringLength(64, MinimumLength = 0)]
    public string EndDate { get; set; } = string.Empty;

    [StringLength(64, MinimumLength = 0)]
    public string SubscriptionName { get; set; } = string.Empty;

    [StringLength(64, MinimumLength = 0)]
    public float TotalAmount { get; set; } = 0f;


}

public class ApiResponse
{
    [Required]
    public Dictionary<string, object>? Data { get; set; }

    [StringLength(500, MinimumLength = 2)]
    public string Message { get; set; } = string.Empty;

    public bool? Success { get; set; }
}

