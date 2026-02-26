
using System.ComponentModel.DataAnnotations;

namespace batterlicious_test.src.api.delivery.partner.delivery.partnermodel;
public class DeliveryPartnerCreateModel
{
        [Required]
    [StringLength(64, MinimumLength = 0)]
    public string PartnerName { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string PartnerType { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string Phone { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string Email { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string VehicleType { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string VehicleNo { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string LicenseNo { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string CoverageAreas { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public int Rating { get; set; } = 0;


}

public class DeliveryPartnerUpdateModel
{
        [Required]
    [StringLength(64, MinimumLength = 0)]
    public string PartnerName { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string PartnerType { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string Phone { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string Email { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string VehicleType { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string VehicleNo { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string LicenseNo { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string CoverageAreas { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public int Rating { get; set; } = 0;


}

public class DeliveryPartnerSearchFilters
{
        [StringLength(64, MinimumLength = 0)]
    public string PartnerName { get; set; } = string.Empty;

    [StringLength(64, MinimumLength = 0)]
    public string PartnerType { get; set; } = string.Empty;

    [StringLength(64, MinimumLength = 0)]
    public string Phone { get; set; } = string.Empty;

    [StringLength(64, MinimumLength = 0)]
    public string Email { get; set; } = string.Empty;

    [StringLength(64, MinimumLength = 0)]
    public string VehicleType { get; set; } = string.Empty;

    [StringLength(64, MinimumLength = 0)]
    public string VehicleNo { get; set; } = string.Empty;

    [StringLength(64, MinimumLength = 0)]
    public string LicenseNo { get; set; } = string.Empty;

    [StringLength(64, MinimumLength = 0)]
    public string CoverageAreas { get; set; } = string.Empty;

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

