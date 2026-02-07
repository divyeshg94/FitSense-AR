using FitSense_AR.Server.Models;
using Microsoft.AspNetCore.Mvc;

namespace FitSense_AR.Server.Controllers
{
    [ApiController]
    [Route("[controller]")]
    public class FitsenseController : ControllerBase
    {
        [HttpGet("/products")]
        public async Task<List<ProductDto>> GetProducts()
        {
            return new List<ProductDto>
            {
                new ProductDto { Id = "1", Name = "Red Dress", Category = "Dresses", StyleTag = "Elegant", ColorTone = "Warm", ArAssetId = "red_dress_ar" },
                new ProductDto { Id = "2", Name = "Blue Jeans", Category = "Pants", StyleTag = "Casual", ColorTone = "Cool", ArAssetId = "blue_jeans_ar" },
                new ProductDto { Id = "3", Name = "White Shirt", Category = "Tops", StyleTag = "Classic", ColorTone = "Neutral", ArAssetId = "white_shirt_ar" },
                new ProductDto { Id = "4", Name = "Black Skirt", Category = "Skirts", StyleTag = "Chic", ColorTone = "Cool", ArAssetId = "black_skirt_ar" },
                new ProductDto { Id = "5", Name = "Green Jacket", Category = "Outerwear", StyleTag = "Trendy", ColorTone = "Warm", ArAssetId = "green_jacket_ar" },
                new ProductDto { Id = "6", Name = "Yellow Top", Category = "Tops", StyleTag = "Bright", ColorTone = "Warm", ArAssetId = "yellow_top_ar" },
                new ProductDto { Id = "7", Name = "Grey Sweater", Category = "Tops", StyleTag = "Cozy", ColorTone = "Neutral", ArAssetId = "grey_sweater_ar" },
                new ProductDto { Id = "8", Name = "Purple Scarf", Category = "Accessories", StyleTag = "Bold", ColorTone = "Cool", ArAssetId = "purple_scarf_ar" },
                new ProductDto { Id = "9", Name = "Brown Boots", Category = "Shoes", StyleTag = "Rustic", ColorTone = "Warm", ArAssetId = "brown_boots_ar" },
                new ProductDto { Id = "10", Name = "Orange Hat", Category = "Accessories", StyleTag = "Fun", ColorTone = "Warm", ArAssetId = "orange_hat_ar" },
                new ProductDto { Id = "11", Name = "Blue Blazer", Category = "Outerwear", StyleTag = "Professional", ColorTone = "Cool", ArAssetId = "blue_blazer_ar" },
                new ProductDto { Id = "12", Name = "Pink Handbag", Category = "Accessories", StyleTag = "Playful", ColorTone = "Warm", ArAssetId = "pink_handbag_ar" }
            };
        }

        [HttpGet("/health")]
        public async Task GetHealth()
        {

        }

        [HttpPost("/recommendations")]
        public async Task<RecommendationResponse> GetRecommendations([FromBody] RecommendationRequest request)
        {
            // Static, believable recommendations
            var bundle = new List<ProductDto>
            {
                new ProductDto { Id = "3", Name = "White Shirt", Category = "Tops", StyleTag = "Classic", ColorTone = "Neutral", ArAssetId = "white_shirt_ar" },
                new ProductDto { Id = "9", Name = "Brown Boots", Category = "Shoes", StyleTag = "Rustic", ColorTone = "Warm", ArAssetId = "brown_boots_ar" }
            };
            var reasons = new List<string>
            {
                "White Shirt balances the boldness of your selected item.",
                "Brown Boots add a rustic touch and match the warm color family."
            };
            return new RecommendationResponse { Bundle = bundle, Reasons = reasons };
        }

    }
}
