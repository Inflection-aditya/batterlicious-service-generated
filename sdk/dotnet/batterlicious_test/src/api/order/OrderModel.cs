
using System.ComponentModel.DataAnnotations;

namespace batterlicious_test.src.api.order.ordermodel;
public class OrderCreateModel
{
        [Required]
    [StringLength(64, MinimumLength = 0)]
    public string UserId { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string OrderNumber { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string DeliveryAddressId { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string OrderStatus { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string PaymentMethod { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public float DeliveryCharges { get; set; } = 0f;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public float TotalAmount { get; set; } = 0f;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string PaymentStatus { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public float TaxAmount { get; set; } = 0f;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public float DiscountAmount { get; set; } = 0f;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public float SubTotal { get; set; } = 0f;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public DateTime EstimateddeliveryTime { get; set; } = DateTime.MinValue;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public DateTime ActualDeliveryTime { get; set; } = DateTime.MinValue;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string CancellationReason { get; set; } = string.Empty;


}

public class OrderUpdateModel
{
        [Required]
    [StringLength(64, MinimumLength = 0)]
    public string UserId { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string OrderNumber { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string DeliveryAddressId { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string OrderStatus { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string PaymentMethod { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public float DeliveryCharges { get; set; } = 0f;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public float TotalAmount { get; set; } = 0f;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string PaymentStatus { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public float TaxAmount { get; set; } = 0f;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public float DiscountAmount { get; set; } = 0f;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public float SubTotal { get; set; } = 0f;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public DateTime EstimateddeliveryTime { get; set; } = DateTime.MinValue;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public DateTime ActualDeliveryTime { get; set; } = DateTime.MinValue;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string CancellationReason { get; set; } = string.Empty;


}

public class OrderSearchFilters
{
        [StringLength(64, MinimumLength = 0)]
    public string UserId { get; set; } = string.Empty;

    [StringLength(64, MinimumLength = 0)]
    public string OrderNumber { get; set; } = string.Empty;

    [StringLength(64, MinimumLength = 0)]
    public string DeliveryAddressId { get; set; } = string.Empty;

    [StringLength(64, MinimumLength = 0)]
    public string OrderStatus { get; set; } = string.Empty;

    [StringLength(64, MinimumLength = 0)]
    public string PaymentMethod { get; set; } = string.Empty;

    [StringLength(64, MinimumLength = 0)]
    public float DeliveryCharges { get; set; } = 0f;

    [StringLength(64, MinimumLength = 0)]
    public float TotalAmount { get; set; } = 0f;

    [StringLength(64, MinimumLength = 0)]
    public string PaymentStatus { get; set; } = string.Empty;

    [StringLength(64, MinimumLength = 0)]
    public float TaxAmount { get; set; } = 0f;

    [StringLength(64, MinimumLength = 0)]
    public float DiscountAmount { get; set; } = 0f;

    [StringLength(64, MinimumLength = 0)]
    public float SubTotal { get; set; } = 0f;

    [StringLength(64, MinimumLength = 0)]
    public DateTime EstimateddeliveryTime { get; set; } = DateTime.MinValue;

    [StringLength(64, MinimumLength = 0)]
    public DateTime ActualDeliveryTime { get; set; } = DateTime.MinValue;

    [StringLength(64, MinimumLength = 0)]
    public string CancellationReason { get; set; } = string.Empty;


}

public class ApiResponse
{
    [Required]
    public Dictionary<string, object>? Data { get; set; }

    [StringLength(500, MinimumLength = 2)]
    public string Message { get; set; } = string.Empty;

    public bool? Success { get; set; }
}

