import 'package:flutter/foundation.dart';
import 'api_service.dart';
import '../models/barber_model.dart';

class ProductService {
  // Fetch all products from the API
  static Future<List<ProductModel>> fetchProducts() async {
    try {
      debugPrint('📡 Fetching products from API...');
      
      final response = await ApiService.get('/products');
      
      debugPrint('📥 Raw response: $response');
      
      // Handle different response structures
      List<dynamic> productsData;
      
      if (response is List) {
        // Direct array response
        debugPrint('📦 Response is direct array');
        productsData = response;
      } else if (response is Map) {
        debugPrint('📦 Response is map, checking keys...');
        // Check various possible keys - products comes FIRST since that's what backend returns
        if (response.containsKey('products')) {
          debugPrint('   Found "products" key');
          productsData = response['products'];
        } else if (response.containsKey('data')) {
          debugPrint('   Found "data" key');
          productsData = response['data'];
        } else if (response['success'] == true) {
          debugPrint('   Success=true, but no products/data key');
          productsData = [];
        } else {
          debugPrint('❌ Unknown response structure: ${response.keys.toList()}');
          throw Exception('Unknown response structure');
        }
      } else {
        debugPrint('❌ Invalid response type: ${response.runtimeType}');
        throw Exception('Invalid response type');
      }
      
      if (productsData.isEmpty) {
        debugPrint('⚠️ No products found in response');
        return [];
      }
      
      // Convert each product JSON to ProductModel
      final products = productsData.map((json) {
        try {
          return ProductModel.fromJson(json);
        } catch (e) {
          debugPrint('❌ Error parsing product: $json');
          debugPrint('   Error: $e');
          return null;
        }
      }).whereType<ProductModel>().toList();
      
      debugPrint('✅ Successfully fetched ${products.length} products');
      return products;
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
