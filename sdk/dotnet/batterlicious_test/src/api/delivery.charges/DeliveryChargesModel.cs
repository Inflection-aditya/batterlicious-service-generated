
using System.ComponentModel.DataAnnotations;

namespace batterlicious_test.src.api.delivery.charges.delivery.chargesmodel;
public class DeliveryChargesCreateModel
{
        [Required]
    [StringLength(64, MinimumLength = 0)]
    public string ServiceType { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public int MinDistance { get; set; } = 0;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public int MaxDistance { get; set; } = 0;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public float BaseCharge { get; set; } = 0f;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public float PerKmCharge { get; set; } = 0f;


}

public class DeliveryChargesUpdateModel
{
        [Required]
    [StringLength(64, MinimumLength = 0)]
    public string ServiceType { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public int MinDistance { get; set; } = 0;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public int MaxDistance { get; set; } = 0;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public float BaseCharge { get; set; } = 0f;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public float PerKmCharge { get; set; } = 0f;


}

public class DeliveryChargesSearchFilters
{
        [StringLength(64, MinimumLength = 0)]
    public string ServiceType { get; set; } = string.Empty;

    [StringLength(64, MinimumLength = 0)]
    public int MinDistance { get; set; } = 0;

    [StringLength(64, MinimumLength = 0)]
    public int MaxDistance { get; set; } = 0;

    [StringLength(64, MinimumLength = 0)]
    public float BaseCharge { get; set; } = 0f;

    [StringLength(64, MinimumLength = 0)]
    public float PerKmCharge { get; set; } = 0f;


}

public class ApiResponse
{
    [Required]
    public Dictionary<string, object>? Data { get; set; }

    [StringLength(500, MinimumLength = 2)]
    public string Message { get; set; } = string.Empty;

    public bool? Success { get; set; }
}

