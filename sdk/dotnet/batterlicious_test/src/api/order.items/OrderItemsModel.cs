
using System.ComponentModel.DataAnnotations;

namespace batterlicious_test.src.api.order.items.order.itemsmodel;
public class OrderItemsCreateModel
{
        [Required]
    [StringLength(64, MinimumLength = 0)]
    public int Quantity { get; set; } = 0;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public float UnitPrice { get; set; } = 0f;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public float TotalPrice { get; set; } = 0f;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string ItemName { get; set; } = string.Empty;


}

public class OrderItemsUpdateModel
{
        [Required]
    [StringLength(64, MinimumLength = 0)]
    public int Quantity { get; set; } = 0;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public float UnitPrice { get; set; } = 0f;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public float TotalPrice { get; set; } = 0f;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string ItemName { get; set; } = string.Empty;


}

public class OrderItemsSearchFilters
{
        [StringLength(64, MinimumLength = 0)]
    public int Quantity { get; set; } = 0;

    [StringLength(64, MinimumLength = 0)]
    public float UnitPrice { get; set; } = 0f;

    [StringLength(64, MinimumLength = 0)]
    public float TotalPrice { get; set; } = 0f;

    [StringLength(64, MinimumLength = 0)]
    public string ItemName { get; set; } = string.Empty;


}

public class ApiResponse
{
    [Required]
    public Dictionary<string, object>? Data { get; set; }

    [StringLength(500, MinimumLength = 2)]
    public string Message { get; set; } = string.Empty;

    public bool? Success { get; set; }
}

