import 'package:flutter/foundation.dart';
import 'api_service.dart';
import '../models/barber_model.dart';

class ProductService {
  // Fetch all products from the API
  static Future<List<ProductModel>> fetchProducts() async {
    try {
      debugPrint('📡 Fetching products from API...');
      
      final response = await ApiService.get('/products');
      
      if (response['success'] == true && response['data'] != null) {
        final List<dynamic> productsData = response['data'];
        
        // Convert each product JSON to ProductModel
        final products = productsData.map((json) => ProductModel.fromJson(json)).toList();
        
        debugPrint('✅ Successfully fetched ${products.length} products');
        return products;
      } else {
        debugPrint('❌ Invalid response format from API');
        throw Exception('Invalid response format');
      }
    } catch (e) {
      debugPrint('❌ Error fetching products: $e');
      throw Exception('Failed to fetch products: $e');
    }
  }
  
  // Fetch products by category
  static Future<List<ProductModel>> fetchProductsByCategory(String category) async {
    try {
      debugPrint('📡 Fetching products for category: $category');
      
      final response = await ApiService.get('/products?category=$category');
      
      if (response['success'] == true && response['data'] != null) {
        final List<dynamic> productsData = response['data'];
        
        final products = productsData.map((json) => ProductModel.fromJson(json)).toList();
        
        debugPrint('✅ Successfully fetched ${products.length} products for category: $category');
        return products;
      } else {
        debugPrint('❌ Invalid response format from API');
        throw Exception('Invalid response format');
      }
    } catch (e) {
      debugPrint('❌ Error fetching products: $e');
      throw Exception('Failed to fetch products: $e');
    }
  }
  
  // Fetch a single product by ID
  static Future<ProductModel> fetchProductById(String id) async {
    try {
      debugPrint('📡 Fetching product with ID: $id');
      
      final response = await ApiService.get('/products/$id');
      
      if (response['success'] == true && response['data'] != null) {
        final product = ProductModel.fromJson(response['data']);
        
        debugPrint('✅ Successfully fetched product: ${product.name}');
        return product;
      } else {
        debugPrint('❌ Invalid response format from API');
        throw Exception('Invalid response format');
      }
    } catch (e) {
      debugPrint('❌ Error fetching product: $e');
      throw Exception('Failed to fetch product: $e');
    }
  }
}
