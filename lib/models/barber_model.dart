class BarberModel {
  final String id;
  final String name;
  final String specialty;
  final String imageUrl;
  final double rating;
  final int reviewCount;
  final int experience;
  final String location;
  final List<String> portfolioImages;
  final List<ServiceModel> services;

  const BarberModel({
    required this.id,
    required this.name,
    required this.specialty,
    required this.imageUrl,
    required this.rating,
    required this.reviewCount,
    required this.experience,
    required this.location,
    required this.portfolioImages,
    required this.services,
  });

  // Factory method to create BarberModel from JSON
  factory BarberModel.fromJson(Map<String, dynamic> json) {
    return BarberModel(
      id: json['id'].toString(),
      name: json['name'] ?? '',
      specialty: json['specialty'] ?? '',
      imageUrl: json['imageUrl'] ?? '',
      rating: (json['rating'] ?? 0).toDouble(),
      reviewCount: json['reviewCount'] ?? 0,
      experience: json['experience'] ?? 0,
      location: json['location'] ?? '',
      portfolioImages: json['portfolioImages'] != null 
          ? List<String>.from(json['portfolioImages']) 
          : [],
      services: json['services'] != null
          ? (json['services'] as List)
              .map((service) => ServiceModel.fromJson(service))
              .toList()
          : [],
    );
  }

  // Method to convert BarberModel to JSON
  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'name': name,
      'specialty': specialty,
      'imageUrl': imageUrl,
      'rating': rating,
      'reviewCount': reviewCount,
      'experience': experience,
      'location': location,
      'portfolioImages': portfolioImages,
      'services': services.map((s) => s.toJson()).toList(),
    };
  }
}

class ServiceModel {
  final String id;
  final String name;
  final int durationMinutes;
  final double price;

  const ServiceModel({
    required this.id,
    required this.name,
    required this.durationMinutes,
    required this.price,
  });

  // Factory method to create ServiceModel from JSON
  factory ServiceModel.fromJson(Map<String, dynamic> json) {
    return ServiceModel(
      id: json['id'].toString(),
      name: json['name'] ?? '',
      durationMinutes: json['durationMinutes'] ?? json['duration'] ?? 0,
      price: (json['price'] ?? 0).toDouble(),
    );
  }

  // Method to convert ServiceModel to JSON
  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'name': name,
      'durationMinutes': durationMinutes,
      'price': price,
    };
  }
}

class ProductModel {
  final String id;
  final String name;
  final String category;
  final String imageUrl;
  final double price;
  final double? originalPrice;
  final double rating;
  final bool isFeatured;

  const ProductModel({
    required this.id,
    required this.name,
    required this.category,
    required this.imageUrl,
    required this.price,
    this.originalPrice,
    required this.rating,
    this.isFeatured = false,
  });

  // Factory method to create ProductModel from JSON
  factory ProductModel.fromJson(Map<String, dynamic> json) {
    return ProductModel(
      id: json['id'].toString(),
      name: json['name'] ?? '',
      category: json['category'] ?? '',
      imageUrl: json['imageUrl'] ?? '',
      price: (json['price'] ?? 0).toDouble(),
      originalPrice: json['originalPrice'] != null 
          ? (json['originalPrice']).toDouble() 
          : null,
      rating: (json['rating'] ?? 0).toDouble(),
      isFeatured: json['isFeatured'] == 1 || json['isFeatured'] == true,
    );
  }

  // Method to convert ProductModel to JSON
  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'name': name,
      'category': category,
      'imageUrl': imageUrl,
      'price': price,
      'originalPrice': originalPrice,
      'rating': rating,
      'isFeatured': isFeatured,
    };
  }
}

// Sample Data
class AppData {
  static const List<BarberModel> barbers = [
    BarberModel(
      id: '1',
      name: 'Ryan Adi',
      specialty: 'Senior Master & Creative Director',
      imageUrl: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400',
      rating: 4.9,
      reviewCount: 240,
      experience: 8,
      location: 'Jakarta Selatan',
      portfolioImages: [
        'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=400',
        'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=400',
        'https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=400',
        'https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=400',
      ],
      services: [
        ServiceModel(id: 's1', name: 'Executive Signature Cut', durationMinutes: 45, price: 80000),
        ServiceModel(id: 's2', name: 'Traditional Hot Towel Shave', durationMinutes: 30, price: 60000),
        ServiceModel(id: 's3', name: 'Beard Sculpting & Lining', durationMinutes: 35, price: 40000),
        ServiceModel(id: 's4', name: 'Hair Coloring', durationMinutes: 90, price: 150000),
      ],
    ),
    BarberModel(
      id: '2',
      name: 'Anggiena',
      specialty: 'Senior Specialist',
      imageUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400',
      rating: 4.7,
      reviewCount: 180,
      experience: 5,
      location: 'Jakarta Pusat',
      portfolioImages: [
        'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=400',
        'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=400',
      ],
      services: [
        ServiceModel(id: 's1', name: 'Executive Signature Cut', durationMinutes: 45, price: 75000),
        ServiceModel(id: 's2', name: 'Traditional Hot Towel Shave', durationMinutes: 30, price: 55000),
        ServiceModel(id: 's3', name: 'Beard Sculpting & Lining', durationMinutes: 35, price: 35000),
      ],
    ),
    BarberModel(
      id: '3',
      name: 'Dimas Pratama',
      specialty: 'Color Specialist',
      imageUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400',
      rating: 4.8,
      reviewCount: 210,
      experience: 6,
      location: 'Jakarta Barat',
      portfolioImages: [
        'https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=400',
        'https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=400',
      ],
      services: [
        ServiceModel(id: 's1', name: 'Executive Signature Cut', durationMinutes: 45, price: 85000),
        ServiceModel(id: 's4', name: 'Hair Coloring', durationMinutes: 90, price: 160000),
      ],
    ),
    BarberModel(
      id: '4',
      name: 'Budi Santoso',
      specialty: 'Classic Barber Expert',
      imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
      rating: 4.6,
      reviewCount: 150,
      experience: 7,
      location: 'Jakarta Timur',
      portfolioImages: [
        'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=400',
        'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=400',
        'https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=400',
      ],
      services: [
        ServiceModel(id: 's1', name: 'Executive Signature Cut', durationMinutes: 45, price: 70000),
        ServiceModel(id: 's2', name: 'Traditional Hot Towel Shave', durationMinutes: 30, price: 50000),
        ServiceModel(id: 's3', name: 'Beard Sculpting & Lining', durationMinutes: 35, price: 35000),
        ServiceModel(id: 's5', name: 'Hair Treatment', durationMinutes: 60, price: 120000),
      ],
    ),
    BarberModel(
      id: '5',
      name: 'Eko Wijaya',
      specialty: 'Modern Style Specialist',
      imageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400',
      rating: 4.8,
      reviewCount: 195,
      experience: 6,
      location: 'Jakarta Selatan',
      portfolioImages: [
        'https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=400',
        'https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=400',
        'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=400',
      ],
      services: [
        ServiceModel(id: 's1', name: 'Executive Signature Cut', durationMinutes: 45, price: 80000),
        ServiceModel(id: 's2', name: 'Traditional Hot Towel Shave', durationMinutes: 30, price: 55000),
        ServiceModel(id: 's3', name: 'Beard Sculpting & Lining', durationMinutes: 35, price: 40000),
        ServiceModel(id: 's6', name: 'Fade Haircut', durationMinutes: 50, price: 90000),
      ],
    ),
    BarberModel(
      id: '6',
      name: 'Fajar Ramadhan',
      specialty: 'Beard & Mustache Expert',
      imageUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400',
      rating: 4.7,
      reviewCount: 165,
      experience: 5,
      location: 'Jakarta Pusat',
      portfolioImages: [
        'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=400',
        'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=400',
      ],
      services: [
        ServiceModel(id: 's1', name: 'Executive Signature Cut', durationMinutes: 45, price: 75000),
        ServiceModel(id: 's2', name: 'Traditional Hot Towel Shave', durationMinutes: 30, price: 60000),
        ServiceModel(id: 's3', name: 'Beard Sculpting & Lining', durationMinutes: 35, price: 45000),
        ServiceModel(id: 's7', name: 'Mustache Styling', durationMinutes: 25, price: 35000),
      ],
    ),
    BarberModel(
      id: '7',
      name: 'Gilang Permana',
      specialty: 'Premium Grooming Specialist',
      imageUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400',
      rating: 4.9,
      reviewCount: 220,
      experience: 9,
      location: 'Jakarta Barat',
      portfolioImages: [
        'https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=400',
        'https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=400',
        'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=400',
        'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=400',
      ],
      services: [
        ServiceModel(id: 's1', name: 'Executive Signature Cut', durationMinutes: 45, price: 90000),
        ServiceModel(id: 's2', name: 'Traditional Hot Towel Shave', durationMinutes: 30, price: 65000),
        ServiceModel(id: 's3', name: 'Beard Sculpting & Lining', durationMinutes: 35, price: 45000),
        ServiceModel(id: 's4', name: 'Hair Coloring', durationMinutes: 90, price: 170000),
        ServiceModel(id: 's5', name: 'Hair Treatment', durationMinutes: 60, price: 130000),
      ],
    ),
    BarberModel(
      id: '8',
      name: 'Hendra Kusuma',
      specialty: 'Traditional Barber Master',
      imageUrl: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=400',
      rating: 4.5,
      reviewCount: 135,
      experience: 10,
      location: 'Jakarta Timur',
      portfolioImages: [
        'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=400',
        'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=400',
      ],
      services: [
        ServiceModel(id: 's1', name: 'Executive Signature Cut', durationMinutes: 45, price: 65000),
        ServiceModel(id: 's2', name: 'Traditional Hot Towel Shave', durationMinutes: 30, price: 50000),
        ServiceModel(id: 's3', name: 'Beard Sculpting & Lining', durationMinutes: 35, price: 30000),
      ],
    ),
  ];

  static const List<ProductModel> products = [
    // Pomade Category
    ProductModel(
      id: 'p1',
      name: 'American Pomade Classic',
      category: 'Pomade',
      imageUrl: 'https://images.unsplash.com/photo-1585751119414-ef2636f8aede?w=400',
      price: 142000,
      originalPrice: 180000,
      rating: 4.8,
      isFeatured: true,
    ),
    ProductModel(
      id: 'p6',
      name: 'Clay Matte Wax',
      category: 'Pomade',
      imageUrl: 'https://images.unsplash.com/photo-1621607512022-6aecc4fed814?w=400',
      price: 110000,
      originalPrice: 135000,
      rating: 4.7,
    ),
    ProductModel(
      id: 'p13',
      name: 'Strong Hold Pomade',
      category: 'Pomade',
      imageUrl: 'https://images.unsplash.com/photo-1585751119414-ef2636f8aede?w=400',
      price: 135000,
      rating: 4.6,
    ),
    ProductModel(
      id: 'p14',
      name: 'Water Based Pomade',
      category: 'Pomade',
      imageUrl: 'https://images.unsplash.com/photo-1621607512022-6aecc4fed814?w=400',
      price: 125000,
      originalPrice: 155000,
      rating: 4.8,
    ),
    ProductModel(
      id: 'p15',
      name: 'Fiber Wax Premium',
      category: 'Pomade',
      imageUrl: 'https://images.unsplash.com/photo-1585751119414-ef2636f8aede?w=400',
      price: 145000,
      rating: 4.9,
    ),
    
    // Shave Category
    ProductModel(
      id: 'p2',
      name: 'Precision Shave Gel',
      category: 'Shave',
      imageUrl: 'https://images.unsplash.com/photo-1621607512022-6aecc4fed814?w=400',
      price: 98000,
      rating: 4.6,
    ),
    ProductModel(
      id: 'p16',
      name: 'Shaving Cream Luxury',
      category: 'Shave',
      imageUrl: 'https://images.unsplash.com/photo-1621607512022-6aecc4fed814?w=400',
      price: 115000,
      originalPrice: 140000,
      rating: 4.7,
    ),
    ProductModel(
      id: 'p17',
      name: 'After Shave Balm',
      category: 'Shave',
      imageUrl: 'https://images.unsplash.com/photo-1621607512022-6aecc4fed814?w=400',
      price: 95000,
      rating: 4.5,
    ),
    ProductModel(
      id: 'p18',
      name: 'Pre-Shave Oil',
      category: 'Shave',
      imageUrl: 'https://images.unsplash.com/photo-1621607512022-6aecc4fed814?w=400',
      price: 105000,
      rating: 4.8,
    ),
    
    // Hair Care Category
    ProductModel(
      id: 'p3',
      name: 'Revitalizing Hair Tonic',
      category: 'Hair Care',
      imageUrl: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400',
      price: 125000,
      originalPrice: 150000,
      rating: 4.7,
    ),
    ProductModel(
      id: 'p19',
      name: 'Anti-Dandruff Shampoo',
      category: 'Hair Care',
      imageUrl: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400',
      price: 89000,
      rating: 4.6,
    ),
    ProductModel(
      id: 'p20',
      name: 'Hair Growth Serum',
      category: 'Hair Care',
      imageUrl: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400',
      price: 175000,
      originalPrice: 210000,
      rating: 4.9,
      isFeatured: true,
    ),
    ProductModel(
      id: 'p21',
      name: 'Conditioner Premium',
      category: 'Hair Care',
      imageUrl: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400',
      price: 95000,
      rating: 4.5,
    ),
    ProductModel(
      id: 'p22',
      name: 'Hair Mask Treatment',
      category: 'Hair Care',
      imageUrl: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400',
      price: 135000,
      rating: 4.7,
    ),
    
    // Beard Care Category
    ProductModel(
      id: 'p5',
      name: 'Beard Oil Premium',
      category: 'Beard Care',
      imageUrl: 'https://images.unsplash.com/photo-1585751119414-ef2636f8aede?w=400',
      price: 89000,
      rating: 4.9,
    ),
    ProductModel(
      id: 'p23',
      name: 'Beard Balm Natural',
      category: 'Beard Care',
      imageUrl: 'https://images.unsplash.com/photo-1585751119414-ef2636f8aede?w=400',
      price: 95000,
      originalPrice: 120000,
      rating: 4.8,
    ),
    ProductModel(
      id: 'p24',
      name: 'Beard Wash Shampoo',
      category: 'Beard Care',
      imageUrl: 'https://images.unsplash.com/photo-1585751119414-ef2636f8aede?w=400',
      price: 75000,
      rating: 4.6,
    ),
    ProductModel(
      id: 'p25',
      name: 'Beard Growth Oil',
      category: 'Beard Care',
      imageUrl: 'https://images.unsplash.com/photo-1585751119414-ef2636f8aede?w=400',
      price: 125000,
      rating: 4.9,
    ),
    ProductModel(
      id: 'p26',
      name: 'Mustache Wax',
      category: 'Beard Care',
      imageUrl: 'https://images.unsplash.com/photo-1585751119414-ef2636f8aede?w=400',
      price: 65000,
      rating: 4.5,
    ),
    
    // Accessories Category
    ProductModel(
      id: 'p4',
      name: 'Sandalwood Pocket Comb',
      category: 'Accessories',
      imageUrl: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400',
      price: 45000,
      rating: 4.5,
    ),
    ProductModel(
      id: 'p27',
      name: 'Professional Scissors',
      category: 'Accessories',
      imageUrl: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400',
      price: 185000,
      originalPrice: 225000,
      rating: 4.8,
    ),
    ProductModel(
      id: 'p28',
      name: 'Barber Brush Premium',
      category: 'Accessories',
      imageUrl: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400',
      price: 75000,
      rating: 4.6,
    ),
    ProductModel(
      id: 'p29',
      name: 'Straight Razor Classic',
      category: 'Accessories',
      imageUrl: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400',
      price: 295000,
      rating: 4.9,
      isFeatured: true,
    ),
    ProductModel(
      id: 'p30',
      name: 'Grooming Kit Complete',
      category: 'Accessories',
      imageUrl: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400',
      price: 450000,
      originalPrice: 550000,
      rating: 5.0,
    ),
    ProductModel(
      id: 'p31',
      name: 'Travel Grooming Bag',
      category: 'Accessories',
      imageUrl: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400',
      price: 125000,
      rating: 4.7,
    ),
    ProductModel(
      id: 'p32',
      name: 'Hair Dryer Professional',
      category: 'Accessories',
      imageUrl: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400',
      price: 385000,
      rating: 4.8,
    ),
  ];
}
