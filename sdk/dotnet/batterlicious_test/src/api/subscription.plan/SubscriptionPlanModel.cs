
using System.ComponentModel.DataAnnotations;

namespace batterlicious_test.src.api.subscription.plan.subscription.planmodel;
public class SubscriptionPlanCreateModel
{
        [Required]
    [StringLength(64, MinimumLength = 0)]
    public string PlanName { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string Description { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public int Duration { get; set; } = 0;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public float PricePerDay { get; set; } = 0f;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public float TotalPrice { get; set; } = 0f;


}

public class SubscriptionPlanUpdateModel
{
        [Required]
    [StringLength(64, MinimumLength = 0)]
    public string PlanName { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string Description { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public int Duration { get; set; } = 0;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public float PricePerDay { get; set; } = 0f;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public float TotalPrice { get; set; } = 0f;


}

public class SubscriptionPlanSearchFilters
{
        [StringLength(64, MinimumLength = 0)]
    public string PlanName { get; set; } = string.Empty;

    [StringLength(64, MinimumLength = 0)]
    public string Description { get; set; } = string.Empty;

    [StringLength(64, MinimumLength = 0)]
    public int Duration { get; set; } = 0;

    [StringLength(64, MinimumLength = 0)]
    public float PricePerDay { get; set; } = 0f;

    [StringLength(64, MinimumLength = 0)]
    public float TotalPrice { get; set; } = 0f;


}

public class ApiResponse
{
    [Required]
    public Dictionary<string, object>? Data { get; set; }

    [StringLength(500, MinimumLength = 2)]
    public string Message { get; set; } = string.Empty;

    public bool? Success { get; set; }
}

