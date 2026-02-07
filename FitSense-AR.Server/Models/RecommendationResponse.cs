namespace FitSense_AR.Server.Models
{
    public class RecommendationResponse
    {
        public List<ProductDto> Bundle { get; set; }
        public List<string> Reasons { get; set; }
    }
}
