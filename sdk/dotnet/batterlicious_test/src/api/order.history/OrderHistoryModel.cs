
using System.ComponentModel.DataAnnotations;

namespace batterlicious_test.src.api.order.history.order.historymodel;
public class OrderHistoryCreateModel
{
        [Required]
    [StringLength(64, MinimumLength = 0)]
    public string Status { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string PreviousStatus { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string StatusNote { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string UpdatedBy { get; set; } = string.Empty;


}

public class OrderHistoryUpdateModel
{
        [Required]
    [StringLength(64, MinimumLength = 0)]
    public string Status { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string PreviousStatus { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string StatusNote { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string UpdatedBy { get; set; } = string.Empty;


}

public class OrderHistorySearchFilters
{
        [StringLength(64, MinimumLength = 0)]
    public string Status { get; set; } = string.Empty;

    [StringLength(64, MinimumLength = 0)]
    public string PreviousStatus { get; set; } = string.Empty;

    [StringLength(64, MinimumLength = 0)]
    public string StatusNote { get; set; } = string.Empty;

    [StringLength(64, MinimumLength = 0)]
    public string UpdatedBy { get; set; } = string.Empty;


}

public class ApiResponse
{
    [Required]
    public Dictionary<string, object>? Data { get; set; }

    [StringLength(500, MinimumLength = 2)]
    public string Message { get; set; } = string.Empty;

    public bool? Success { get; set; }
}

