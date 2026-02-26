
using System.ComponentModel.DataAnnotations;

namespace batterlicious_test.src.api.inventory.inventorymodel;
public class InventoryCreateModel
{
        [Required]
    [StringLength(64, MinimumLength = 0)]
    public string ChangeType { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public int QuantityChange { get; set; } = 0;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public int QuantityBefore { get; set; } = 0;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public int QuantityAfter { get; set; } = 0;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string ReferenceType { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string Notes { get; set; } = string.Empty;


}

public class InventoryUpdateModel
{
        [Required]
    [StringLength(64, MinimumLength = 0)]
    public string ChangeType { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public int QuantityChange { get; set; } = 0;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public int QuantityBefore { get; set; } = 0;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public int QuantityAfter { get; set; } = 0;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string ReferenceType { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string Notes { get; set; } = string.Empty;


}

public class InventorySearchFilters
{
        [StringLength(64, MinimumLength = 0)]
    public string ChangeType { get; set; } = string.Empty;

    [StringLength(64, MinimumLength = 0)]
    public int QuantityChange { get; set; } = 0;

    [StringLength(64, MinimumLength = 0)]
    public int QuantityBefore { get; set; } = 0;

    [StringLength(64, MinimumLength = 0)]
    public int QuantityAfter { get; set; } = 0;

    [StringLength(64, MinimumLength = 0)]
    public string ReferenceType { get; set; } = string.Empty;

    [StringLength(64, MinimumLength = 0)]
    public string Notes { get; set; } = string.Empty;


}

public class ApiResponse
{
    [Required]
    public Dictionary<string, object>? Data { get; set; }

    [StringLength(500, MinimumLength = 2)]
    public string Message { get; set; } = string.Empty;

    public bool? Success { get; set; }
}

