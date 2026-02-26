
using System.ComponentModel.DataAnnotations;

namespace batterlicious_test.src.api.order.delivery.slots.order.delivery.slotsmodel;
public class OrderDeliverySlotsCreateModel
{
        [Required]
    [StringLength(64, MinimumLength = 0)]
    public DateTime BookedAt { get; set; } = DateTime.MinValue;


}

public class OrderDeliverySlotsUpdateModel
{
        [Required]
    [StringLength(64, MinimumLength = 0)]
    public DateTime BookedAt { get; set; } = DateTime.MinValue;


}

public class OrderDeliverySlotsSearchFilters
{
        [StringLength(64, MinimumLength = 0)]
    public DateTime BookedAt { get; set; } = DateTime.MinValue;


}

public class ApiResponse
{
    [Required]
    public Dictionary<string, object>? Data { get; set; }

    [StringLength(500, MinimumLength = 2)]
    public string Message { get; set; } = string.Empty;

    public bool? Success { get; set; }
}

