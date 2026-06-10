import 'package:flutter/foundation.dart';
import 'api_service.dart';
import '../models/barber_model.dart';

class BarberService {
  // Fetch all barbers from the API
  static Future<List<BarberModel>> fetchBarbers() async {
    try {
      debugPrint('📡 Fetching barbers from API...');
      
      final response = await ApiService.get('/barbers');
      
      if (response['success'] == true && response['data'] != null) {
        final List<dynamic> barbersData = response['data'];
        
        // Convert each barber JSON to BarberModel
        final barbers = barbersData.map((json) => BarberModel.fromJson(json)).toList();
        
        debugPrint('✅ Successfully fetched ${barbers.length} barbers');
        return barbers;
      } else {
        debugPrint('❌ Invalid response format from API');
        throw Exception('Invalid response format');
      }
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
