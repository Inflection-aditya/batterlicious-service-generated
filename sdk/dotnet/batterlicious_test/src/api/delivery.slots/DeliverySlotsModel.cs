
using System.ComponentModel.DataAnnotations;

namespace batterlicious_test.src.api.delivery.slots.delivery.slotsmodel;
public class DeliverySlotsCreateModel
{
        [Required]
    [StringLength(64, MinimumLength = 0)]
    public DateTime SlotDate { get; set; } = DateTime.MinValue;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public DateTime StartTime { get; set; } = DateTime.MinValue;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public DateTime EndTime { get; set; } = DateTime.MinValue;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public int MaxOrders { get; set; } = 0;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public int CurrentOrders { get; set; } = 0;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public bool IsAvailable { get; set; } = false;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string SlotName { get; set; } = string.Empty;


}

public class DeliverySlotsUpdateModel
{
        [Required]
    [StringLength(64, MinimumLength = 0)]
    public DateTime SlotDate { get; set; } = DateTime.MinValue;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public DateTime StartTime { get; set; } = DateTime.MinValue;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public DateTime EndTime { get; set; } = DateTime.MinValue;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public int MaxOrders { get; set; } = 0;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public int CurrentOrders { get; set; } = 0;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public bool IsAvailable { get; set; } = false;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string SlotName { get; set; } = string.Empty;


}

public class DeliverySlotsSearchFilters
{
        [StringLength(64, MinimumLength = 0)]
    public DateTime SlotDate { get; set; } = DateTime.MinValue;

    [StringLength(64, MinimumLength = 0)]
    public DateTime StartTime { get; set; } = DateTime.MinValue;

    [StringLength(64, MinimumLength = 0)]
    public DateTime EndTime { get; set; } = DateTime.MinValue;

    [StringLength(64, MinimumLength = 0)]
    public int MaxOrders { get; set; } = 0;

    [StringLength(64, MinimumLength = 0)]
    public int CurrentOrders { get; set; } = 0;

    [StringLength(64, MinimumLength = 0)]
    public bool IsAvailable { get; set; } = false;

    [StringLength(64, MinimumLength = 0)]
    public string SlotName { get; set; } = string.Empty;


}

public class ApiResponse
{
    [Required]
    public Dictionary<string, object>? Data { get; set; }

    [StringLength(500, MinimumLength = 2)]
    public string Message { get; set; } = string.Empty;

    public bool? Success { get; set; }
}

