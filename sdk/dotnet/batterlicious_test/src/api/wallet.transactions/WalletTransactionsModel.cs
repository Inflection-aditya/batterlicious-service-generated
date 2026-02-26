
using System.ComponentModel.DataAnnotations;

namespace batterlicious_test.src.api.wallet.transactions.wallet.transactionsmodel;
public class WalletTransactionsCreateModel
{
        [Required]
    [StringLength(64, MinimumLength = 0)]
    public string TransactionType { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public float Amount { get; set; } = 0f;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string Description { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string ReferenceOrderId { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string PaymentMethod { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string TransactionStatus { get; set; } = string.Empty;


}

public class WalletTransactionsUpdateModel
{
        [Required]
    [StringLength(64, MinimumLength = 0)]
    public string TransactionType { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public float Amount { get; set; } = 0f;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string Description { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string ReferenceOrderId { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string PaymentMethod { get; set; } = string.Empty;

    [Required]
    [StringLength(64, MinimumLength = 0)]
    public string TransactionStatus { get; set; } = string.Empty;


}

public class WalletTransactionsSearchFilters
{
        [StringLength(64, MinimumLength = 0)]
    public string TransactionType { get; set; } = string.Empty;

    [StringLength(64, MinimumLength = 0)]
    public float Amount { get; set; } = 0f;

    [StringLength(64, MinimumLength = 0)]
    public string Description { get; set; } = string.Empty;

    [StringLength(64, MinimumLength = 0)]
    public string ReferenceOrderId { get; set; } = string.Empty;

    [StringLength(64, MinimumLength = 0)]
    public string PaymentMethod { get; set; } = string.Empty;

    [StringLength(64, MinimumLength = 0)]
    public string TransactionStatus { get; set; } = string.Empty;


}

public class ApiResponse
{
    [Required]
    public Dictionary<string, object>? Data { get; set; }

    [StringLength(500, MinimumLength = 2)]
    public string Message { get; set; } = string.Empty;

    public bool? Success { get; set; }
}

