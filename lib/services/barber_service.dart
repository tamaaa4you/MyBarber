import 'package:flutter/foundation.dart';
import 'api_service.dart';
import '../models/barber_model.dart';

class BarberService {
  // Fetch all barbers from the API
  static Future<List<BarberModel>> fetchBarbers() async {
    try {
      debugPrint('📡 Fetching barbers from API...');
      
      final response = await ApiService.get('/barbers');
      
      debugPrint('📥 Raw response: $response');
      
      // Handle different response structures
      List<dynamic> barbersData;
      
      if (response is List) {
        // Direct array response
        debugPrint('📦 Response is direct array');
        barbersData = response;
      } else if (response is Map) {
        debugPrint('📦 Response is map, checking keys...');
        // Check various possible keys - data comes FIRST since that's what backend returns
        if (response.containsKey('data')) {
          debugPrint('   Found "data" key');
          barbersData = response['data'];
        } else if (response.containsKey('barbers')) {
          debugPrint('   Found "barbers" key');
          barbersData = response['barbers'];
        } else if (response['success'] == true) {
          debugPrint('   Success=true, but no data/barbers key');
          barbersData = [];
        } else {
          debugPrint('❌ Unknown response structure: ${response.keys.toList()}');
          throw Exception('Unknown response structure');
        }
      } else {
        debugPrint('❌ Invalid response type: ${response.runtimeType}');
        throw Exception('Invalid response type');
      }
      
      if (barbersData.isEmpty) {
        debugPrint('⚠️ No barbers found in response');
        return [];
      }
      
      // Convert each barber JSON to BarberModel
      final barbers = barbersData.map((json) {
        try {
          return BarberModel.fromJson(json);
        } catch (e) {
          debugPrint('❌ Error parsing barber: $json');
          debugPrint('   Error: $e');
          return null;
        }
      }).whereType<BarberModel>().toList();
      
      debugPrint('✅ Successfully fetched ${barbers.length} barbers');
      return barbers;
    } catch (e) {
      debugPrint('❌ Error fetching barbers: $e');
      throw Exception('Failed to fetch barbers: $e');
    }
  }
  
  // Fetch a single barber by ID
  static Future<BarberModel> fetchBarberById(String id) async {
    try {
      debugPrint('📡 Fetching barber with ID: $id');
      
      final response = await ApiService.get('/barbers/$id');
      
      if (response['success'] == true && response['data'] != null) {
        final barber = BarberModel.fromJson(response['data']);
        
        debugPrint('✅ Successfully fetched barber: ${barber.name}');
        return barber;
      } else {
        debugPrint('❌ Invalid response format from API');
        throw Exception('Invalid response format');
      }
    } catch (e) {
      debugPrint('❌ Error fetching barber: $e');
      throw Exception('Failed to fetch barber: $e');
    }
  }
}
