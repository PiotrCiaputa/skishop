using Core.Entities;

namespace Core.Specifications;

public class ProductSpecification : BaseSpecification<Product>
{
    public ProductSpecification(string? brand, string? type) :
        base(p => (string.IsNullOrWhiteSpace(brand) || p.Brand == brand) 
        && (string.IsNullOrWhiteSpace(type) || p.Type == type))
    { 
    }
}
