
using System.ComponentModel.DataAnnotations;

namespace batterlicious_test.src.api.vendors.vendorsmodel;
public class VendorsCreateModel
{
        [Required]
    [StringLength(64, MinimumLength = 0)]
    public string BusinessName { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string BusinessType { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string Description { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string Logo { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string ContactPhone { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string ContactEmail { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string OpeningHours { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public int Rating { get; set; } = 0;


}

public class VendorsUpdateModel
{
        [Required]
    [StringLength(64, MinimumLength = 0)]
    public string BusinessName { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string BusinessType { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string Description { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string Logo { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string ContactPhone { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string ContactEmail { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string OpeningHours { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public int Rating { get; set; } = 0;


}

public class VendorsSearchFilters
{
        [StringLength(64, MinimumLength = 0)]
    public string BusinessName { get; set; } = string.Empty;

    [StringLength(64, MinimumLength = 0)]
    public string BusinessType { get; set; } = string.Empty;

    [StringLength(64, MinimumLength = 0)]
    public string Description { get; set; } = string.Empty;

    [StringLength(64, MinimumLength = 0)]
    public string Logo { get; set; } = string.Empty;

    [StringLength(64, MinimumLength = 0)]
    public string ContactPhone { get; set; } = string.Empty;

    [StringLength(64, MinimumLength = 0)]
    public string ContactEmail { get; set; } = string.Empty;

    [StringLength(64, MinimumLength = 0)]
    public string OpeningHours { get; set; } = string.Empty;

    [StringLength(64, MinimumLength = 0)]
    public int Rating { get; set; } = 0;


}

public class ApiResponse
{
    [Required]
    public Dictionary<string, object>? Data { get; set; }

    [StringLength(500, MinimumLength = 2)]
    public string Message { get; set; } = string.Empty;

    public bool? Success { get; set; }
}

