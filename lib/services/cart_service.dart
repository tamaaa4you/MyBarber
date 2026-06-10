import '../models/barber_model.dart';

/// Global Cart Service - Singleton pattern
/// Menyimpan cart data yang persisten across screens
class CartService {
  // Singleton instance
  static final CartService _instance = CartService._internal();
  factory CartService() => _instance;
  CartService._internal();

  // Cart items storage
  final List<Map<String, dynamic>> _cartItems = [];

  // Get cart items
  List<Map<String, dynamic>> get cartItems => _cartItems;

  // Get cart count
  int get cartCount => _cartItems.fold(0, (sum, item) => sum + (item['qty'] as int));

  // Add product to cart
  void addToCart(ProductModel product) {
    final existing = _cartItems.indexWhere((item) => item['product'].id == product.id);
    if (existing >= 0) {
      _cartItems[existing]['qty'] = (_cartItems[existing]['qty'] as int) + 1;
    } else {
      _cartItems.add({'product': product, 'qty': 1});
    }
  }

  // Remove product from cart
  void removeFromCart(ProductModel product) {
    _cartItems.removeWhere((item) => item['product'].id == product.id);
  }

  // Update quantity
  void updateQuantity(ProductModel product, int qty) {
    final existing = _cartItems.indexWhere((item) => item['product'].id == product.id);
    if (existing >= 0) {
      if (qty <= 0) {
        _cartItems.removeAt(existing);
      } else {
        _cartItems[existing]['qty'] = qty;
      }
    }
  }

  // Clear cart
  void clearCart() {
    _cartItems.clear();
  }

  // Get total price
  double getTotalPrice() {
    return _cartItems.fold(0.0, (sum, item) {
      final product = item['product'] as ProductModel;
      final qty = item['qty'] as int;
      return sum + (product.price * qty);
    });
  }
}
