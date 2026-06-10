# 🏗️ Cart System Architecture

## 📊 System Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                         MyBarberApp                         │
│                  (ChangeNotifierProvider)                   │
│                                                             │
│  ┌───────────────────────────────────────────────────────┐ │
│  │                    CartProvider                       │ │
│  │  ┌─────────────────────────────────────────────────┐ │ │
│  │  │  State:                                         │ │ │
│  │  │  • Map<String, CartItem> _items                 │ │ │
│  │  │  • int totalItems                               │ │ │
│  │  │  • double totalPrice                            │ │ │
│  │  │  • bool isEmpty                                 │ │ │
│  │  └─────────────────────────────────────────────────┘ │ │
│  │  ┌─────────────────────────────────────────────────┐ │ │
│  │  │  Methods:                                       │ │ │
│  │  │  • addItem(product)                             │ │ │
│  │  │  • removeItem(productId)                        │ │ │
│  │  │  • deleteItem(productId)                        │ │ │
│  │  │  • clearCart()                                  │ │ │
│  │  │  • updateQuantity(productId, qty)               │ │ │
│  │  └─────────────────────────────────────────────────┘ │ │
│  └───────────────────────────────────────────────────────┘ │
│                              │                              │
│                              │ notifyListeners()            │
│                              ↓                              │
│  ┌───────────────────────────────────────────────────────┐ │
│  │                      MainScreen                       │ │
│  │  ┌─────────────────────────────────────────────────┐ │ │
│  │  │              IndexedStack                       │ │ │
│  │  │  ┌──────────┐  ┌──────────┐  ┌──────────┐     │ │ │
│  │  │  │   Home   │  │   Shop   │  │ Profile  │     │ │ │
│  │  │  │  Screen  │  │  Screen  │  │  Screen  │     │ │ │
│  │  │  └──────────┘  └──────────┘  └──────────┘     │ │ │
│  │  └─────────────────────────────────────────────────┘ │ │
│  │  ┌─────────────────────────────────────────────────┐ │ │
│  │  │          BottomCartBar (Positioned)             │ │ │
│  │  │  Consumer<CartProvider>                         │ │ │
│  │  │  • Shows when cart.isEmpty == false             │ │ │
│  │  │  • Displays: totalItems, totalPrice             │ │ │
│  │  │  • Button: Navigate to CartScreen               │ │ │
│  │  └─────────────────────────────────────────────────┘ │ │
│  │  ┌─────────────────────────────────────────────────┐ │ │
│  │  │           BottomNavigationBar                   │ │ │
│  │  │  [Home] [Shop] [Profile]                        │ │ │
│  │  └─────────────────────────────────────────────────┘ │ │
│  └───────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
```

## 🔄 Data Flow Diagram

### Add Item Flow:
```
┌──────────────┐
│  ShopScreen  │
│              │
│  User clicks │
│  "+" button  │
└──────┬───────┘
       │
       ↓
┌──────────────────────────────────┐
│  Provider.of<CartProvider>       │
│  .addItem(product)                │
└──────┬───────────────────────────┘
       │
       ↓
┌──────────────────────────────────┐
│  CartProvider                     │
│  • Check if product exists        │
│  • If yes: increment quantity     │
│  • If no: add new CartItem        │
│  • notifyListeners()              │
└──────┬───────────────────────────┘
       │
       ├─────────────────┬─────────────────┬──────────────┐
       ↓                 ↓                 ↓              ↓
┌─────────────┐  ┌──────────────┐  ┌──────────┐  ┌──────────┐
│ ShopScreen  │  │BottomCartBar │  │CartScreen│  │HomeScreen│
│ Cart Badge  │  │   Appears    │  │  Updates │  │Cart Badge│
│   Updates   │  │   (if new)   │  │          │  │  Updates │
└─────────────┘  └──────────────┘  └──────────┘  └──────────┘
```

### Checkout Flow:
```
┌──────────────┐
│  CartScreen  │
│              │
│ User clicks  │
│  "Checkout"  │
└──────┬───────┘
       │
       ↓
┌──────────────────────────────────┐
│  Prepare Order Data               │
│  • Get all cart items             │
│  • Calculate total                │
└──────┬───────────────────────────┘
       │
       ↓
┌──────────────────────────────────┐
│  OrderService.addOrder()          │
│  • Generate Order ID              │
│  • Save order with items          │
│  • Add to order history           │
└──────┬───────────────────────────┘
       │
       ↓
┌──────────────────────────────────┐
│  CartProvider.clearCart()         │
│  • Remove all items               │
│  • notifyListeners()              │
└──────┬───────────────────────────┘
       │
       ├─────────────────┬──────────────┐
       ↓                 ↓              ↓
┌─────────────┐  ┌──────────────┐  ┌──────────┐
│BottomCartBar│  │ Success      │  │CartScreen│
│   Hides     │  │ Dialog       │  │  Empty   │
│             │  │              │  │  State   │
└─────────────┘  └──────────────┘  └──────────┘
```

## 🎯 Component Hierarchy

```
MyBarberApp (ChangeNotifierProvider<CartProvider>)
│
└── MaterialApp
    │
    ├── OnboardingScreen
    ├── LoginScreen
    ├── RegisterScreen
    │
    └── MainScreen (/home route)
        │
        ├── Stack
        │   │
        │   ├── IndexedStack (index: _currentIndex)
        │   │   │
        │   │   ├── [0] HomeScreen
        │   │   │     └── Consumer<CartProvider> (optional)
        │   │   │
        │   │   ├── [1] ShopScreen
        │   │   │     ├── Consumer<CartProvider> (cart badge)
        │   │   │     └── Provider.of<CartProvider> (add item)
        │   │   │
        │   │   └── [2] ProfileScreen
        │   │         └── Consumer<CartProvider> (optional)
        │   │
        │   └── Positioned (bottom: 56)
        │       └── BottomCartBar
        │           └── Consumer<CartProvider>
        │               ├── if (cart.isEmpty) → SizedBox.shrink()
        │               └── else → Show cart bar
        │
        └── BottomNavigationBar
            ├── Home Tab
            ├── Shop Tab
            └── Profile Tab

CartScreen (/cart route)
│
└── Scaffold
    ├── AppBar
    │   └── Consumer<CartProvider> (clear all button)
    │
    └── Body
        └── Consumer<CartProvider>
            ├── if (cart.isEmpty) → Empty State
            └── else
                ├── ListView (cart items)
                └── Checkout Section
```

## 📦 State Management Pattern

### Provider Pattern:
```
┌─────────────────────────────────────────┐
│         ChangeNotifier Pattern          │
├─────────────────────────────────────────┤
│                                         │
│  1. CartProvider extends ChangeNotifier │
│     ↓                                   │
│  2. State changes (add/remove item)     │
│     ↓                                   │
│  3. notifyListeners() called            │
│     ↓                                   │
│  4. All Consumer<CartProvider> rebuild  │
│     ↓                                   │
│  5. UI updates automatically            │
│                                         │
└─────────────────────────────────────────┘
```

### Consumer vs Provider.of:
```
┌──────────────────────────────────────────┐
│  Consumer<CartProvider>                  │
│  • Listens to changes                    │
│  • Rebuilds when notifyListeners()       │
│  • Use for: UI that needs updates        │
│  • Example: Cart badge, cart bar         │
└──────────────────────────────────────────┘

┌──────────────────────────────────────────┐
│  Provider.of<CartProvider>(listen:false) │
│  • Does NOT listen to changes            │
│  • One-time access                       │
│  • Use for: Actions (add, remove)        │
│  • Example: Add to cart button           │
└──────────────────────────────────────────┘
```

## 🔐 State Persistence

### Current Implementation (In-Memory):
```
App Start → CartProvider created → Empty cart
    ↓
User adds items → Cart populated
    ↓
User navigates tabs → Cart persists (same instance)
    ↓
User closes app → Cart cleared (memory released)
```

### Future Enhancement (Persistent Storage):
```
App Start → Load cart from SharedPreferences
    ↓
User adds items → Save to SharedPreferences
    ↓
User closes app → Cart saved
    ↓
App Restart → Cart restored
```

## 🎨 UI Layer Structure

```
┌─────────────────────────────────────────┐
│           Presentation Layer            │
├─────────────────────────────────────────┤
│                                         │
│  Screens:                               │
│  • MainScreen (layout)                  │
│  • ShopScreen (add items)               │
│  • CartScreen (view/edit cart)          │
│                                         │
│  Widgets:                               │
│  • BottomCartBar (cart summary)         │
│  • _CartItemCard (cart item display)    │
│  • _ProductGridCard (product display)   │
│                                         │
└─────────────────────────────────────────┘
                    ↕
┌─────────────────────────────────────────┐
│           Business Logic Layer          │
├─────────────────────────────────────────┤
│                                         │
│  Providers:                             │
│  • CartProvider (cart state)            │
│                                         │
│  Services:                              │
│  • OrderService (order management)      │
│  • BookingService (booking management)  │
│                                         │
└─────────────────────────────────────────┘
                    ↕
┌─────────────────────────────────────────┐
│              Data Layer                 │
├─────────────────────────────────────────┤
│                                         │
│  Models:                                │
│  • ProductModel                         │
│  • CartItem                             │
│  • Order                                │
│                                         │
│  Data Sources:                          │
│  • AppData (mock data)                  │
│  • Future: API, Database                │
│                                         │
└─────────────────────────────────────────┘
```

## 🚀 Performance Optimization

### IndexedStack Benefits:
```
Without IndexedStack:          With IndexedStack:
┌──────────────────┐          ┌──────────────────┐
│ Tab Switch       │          │ Tab Switch       │
│   ↓              │          │   ↓              │
│ Dispose Widget   │          │ Keep Widget      │
│   ↓              │          │   ↓              │
│ Lose State       │          │ Preserve State   │
│   ↓              │          │   ↓              │
│ Rebuild Widget   │          │ Show Widget      │
│   ↓              │          │   ↓              │
│ Fetch Data Again │          │ Instant Display  │
│   ↓              │          │                  │
│ Slow & Janky     │          │ Fast & Smooth    │
└──────────────────┘          └──────────────────┘
```

### Provider Optimization:
```
✅ Good Practice:
Provider.of<CartProvider>(context, listen: false).addItem(product);
// Only access, no rebuild

❌ Bad Practice:
Provider.of<CartProvider>(context).addItem(product);
// Unnecessary rebuild on every change
```

---

**Architecture Type:** MVVM (Model-View-ViewModel)  
**State Management:** Provider Pattern  
**Navigation:** IndexedStack + Named Routes  
**Data Flow:** Unidirectional (Top-Down)
