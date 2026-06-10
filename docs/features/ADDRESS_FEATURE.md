# Address Feature - Complete Implementation

## Overview
Successfully implemented a complete Address Management system that allows users to add their address during Sign Up and manage multiple addresses in the Profile screen with full CRUD (Create, Read, Update, Delete) functionality.

## Features Implemented

### 1. **Address Field in Sign Up**
- ✅ Added optional address field in Register screen
- ✅ Multiline text input (2 lines) for full address
- ✅ Address automatically saved as "Alamat Utama" (Main Address)
- ✅ Address synced with UserData on registration
- ✅ First address automatically set as default

### 2. **UserData Class Enhancement**
- ✅ Added `address` field (String?) for single address
- ✅ Added `addresses` list (List<Address>) for multiple addresses
- ✅ Added `addAddress()` method - Add new address
- ✅ Added `updateAddress()` method - Update existing address
- ✅ Added `deleteAddress()` method - Remove address
- ✅ Added `getDefaultAddress()` method - Get default address
- ✅ Auto-management of default address (only one can be default)

### 3. **Address Model**
- ✅ Created `Address` class with properties:
  - `id` - Unique identifier (timestamp-based)
  - `label` - Address label (e.g., "Rumah", "Kantor")
  - `fullAddress` - Complete address text
  - `recipientName` - Recipient's name
  - `recipientPhone` - Recipient's phone number
  - `notes` - Optional delivery notes
  - `isDefault` - Default address flag

### 4. **Address Management in Profile**
- ✅ View all saved addresses
- ✅ Add new address with full form
- ✅ Edit existing address
- ✅ Delete address with confirmation
- ✅ Set/change default address
- ✅ Empty state when no addresses
- ✅ Visual indicator for default address

### 5. **UI Components**
- ✅ Address list modal with bottom sheet
- ✅ Add address form modal
- ✅ Edit address form modal
- ✅ Address card with actions menu
- ✅ Delete confirmation dialog
- ✅ Success/error messages

## User Flow

### Registration with Address
```
1. User opens Register screen
2. Fills: Name, Email, Phone, Address (optional), Password
3. Clicks "SIGN UP"
4. UserData.saveUser() called with address parameter
5. If address provided:
   - Creates Address object with label "Alamat Utama"
   - Adds to UserData.addresses list
   - Sets as default address
6. Navigate to Login screen
7. User logs in
8. Address available in Profile → Addresses
```

### View Addresses
```
1. User navigates to Profile screen
2. Clicks "Addresses" menu item
3. Bottom sheet opens showing all addresses
4. Each address card shows:
   - Label badge (colored)
   - "UTAMA" badge if default
   - Recipient name and phone
   - Full address
   - Delivery notes (if any)
   - Three-dot menu (Edit, Delete, Set Default)
5. Empty state if no addresses
```

### Add New Address
```
1. User clicks "Tambah Alamat Baru" button
2. Form modal opens with fields:
   - Label (required)
   - Full Address (required, 3 lines)
   - Recipient Name (required, pre-filled with user name)
   - Recipient Phone (required, pre-filled with user phone)
   - Delivery Notes (optional, 2 lines)
   - "Jadikan alamat utama" checkbox
3. User fills form and clicks "SIMPAN ALAMAT"
4. Validation runs
5. If valid:
   - Creates new Address object with unique ID
   - Calls UserData.addAddress()
   - If marked as default, unsets other defaults
   - Adds to addresses list
   - Shows success message
   - Closes modal and refreshes list
```

### Edit Address
```
1. User clicks three-dot menu on address card
2. Selects "Edit"
3. Edit form modal opens with pre-filled data
4. User modifies fields
5. Clicks "SIMPAN PERUBAHAN"
6. Validation runs
7. If valid:
   - Updates Address object
   - Calls UserData.updateAddress(id, updatedAddress)
   - If marked as default, unsets other defaults
   - Updates in addresses list
   - Shows success message
   - Closes modal and refreshes list
```

### Delete Address
```
1. User clicks three-dot menu on address card
2. Selects "Hapus"
3. Confirmation dialog appears
4. User clicks "Hapus" to confirm
5. UserData.deleteAddress(id) called
6. Address removed from list
7. If deleted address was default:
   - First remaining address set as default
8. Shows success message
9. Refreshes list
```

### Set Default Address
```
1. User clicks three-dot menu on non-default address
2. Selects "Jadikan Utama"
3. All addresses set to isDefault = false
4. Selected address set to isDefault = true
5. UI refreshes showing new default
6. "UTAMA" badge moves to new default address
```

## Code Structure

### UserData Class (login_screen.dart)
```dart
class UserData {
  static String? address;
  static List<Address> addresses = [];
  
  static void saveUser({
    required String name,
    required String email,
    required String phone,
    required String password,
    String? address,
  }) {
    // Save user data
    // If address provided, create default Address object
    if (address != null && address.isNotEmpty) {
      addresses.clear();
      addresses.add(Address(
        id: DateTime.now().millisecondsSinceEpoch.toString(),
        label: 'Alamat Utama',
        fullAddress: address,
        recipientName: name,
        recipientPhone: phone,
        isDefault: true,
      ));
    }
  }
  
  static void addAddress(Address address) {
    if (addresses.isEmpty || address.isDefault) {
      for (var addr in addresses) {
        addr.isDefault = false;
      }
    }
    addresses.add(address);
  }
  
  static void updateAddress(String id, Address updatedAddress) {
    final index = addresses.indexWhere((addr) => addr.id == id);
    if (index != -1) {
      if (updatedAddress.isDefault) {
        for (var addr in addresses) {
          addr.isDefault = false;
        }
      }
      addresses[index] = updatedAddress;
    }
  }
  
  static void deleteAddress(String id) {
    addresses.removeWhere((addr) => addr.id == id);
    if (addresses.isNotEmpty && !addresses.any((addr) => addr.isDefault)) {
      addresses.first.isDefault = true;
    }
  }
  
  static Address? getDefaultAddress() {
    try {
      return addresses.firstWhere((addr) => addr.isDefault);
    } catch (e) {
      return addresses.isNotEmpty ? addresses.first : null;
    }
  }
}
```

### Address Model (login_screen.dart)
```dart
class Address {
  String id;
  String label;
  String fullAddress;
  String recipientName;
  String recipientPhone;
  String? notes;
  bool isDefault;
  
  Address({
    required this.id,
    required this.label,
    required this.fullAddress,
    required this.recipientName,
    required this.recipientPhone,
    this.notes,
    this.isDefault = false,
  });
}
```

### Register Screen (register_screen.dart)
```dart
// Added address controller
final _addressController = TextEditingController();

// Added address field
AppTextField(
  hint: 'Full Address (Optional)',
  controller: _addressController,
  prefixIcon: Icons.location_on_outlined,
  maxLines: 2,
),

// Save with address
UserData.saveUser(
  name: _nameController.text,
  email: _emailController.text,
  phone: _phoneController.text,
  password: _passwordController.text,
  address: _addressController.text.isNotEmpty ? _addressController.text : null,
);
```

### Profile Screen Methods
- `_showAddresses()` - Show address list modal
- `_showAddAddressDialog()` - Show add address form
- `_showEditAddressDialog(Address)` - Show edit address form

### Address Card Widget (_AddressCard)
- Displays address information
- Shows label badge (colored)
- Shows "UTAMA" badge for default
- Three-dot menu with actions:
  - "Jadikan Utama" (if not default)
  - "Edit"
  - "Hapus"
- Delete confirmation dialog

## UI Design

### Address List Modal
- **Header**: "Alamat Pengiriman" with add icon button
- **Empty State**: Location icon + "Belum ada alamat tersimpan"
- **Address Cards**: List of all addresses
- **Footer Button**: "Tambah Alamat Baru" (outlined)

### Address Card
- **Label Badge**: Colored pill with address label
- **Default Badge**: Red "UTAMA" badge (if default)
- **Recipient Info**: Name (bold) + Phone
- **Address**: Full address text (multiline)
- **Notes**: Gray box with note icon (if provided)
- **Menu**: Three-dot icon with popup menu

### Add/Edit Address Form
- **Title**: "Tambah Alamat Baru" / "Edit Alamat"
- **Fields**:
  1. Label (single line, required)
  2. Full Address (3 lines, required)
  3. Recipient Name (single line, required)
  4. Recipient Phone (single line, required)
  5. Delivery Notes (2 lines, optional)
- **Checkbox**: "Jadikan alamat utama"
- **Button**: "SIMPAN ALAMAT" / "SIMPAN PERUBAHAN"

## Color Scheme
- **Default Address Border**: Red accent (#E74C3C)
- **Non-Default Border**: Light gray divider
- **Label Badge**: Primary color background (15% opacity)
- **Default Badge**: Red accent background
- **Notes Background**: Input background color (#F8F9FA)

## Validation Rules

### Add/Edit Address Form
- **Label**: Required, not empty
- **Full Address**: Required, not empty
- **Recipient Name**: Required, not empty
- **Recipient Phone**: Required, not empty
- **Delivery Notes**: Optional

### Default Address Logic
- Only one address can be default at a time
- When setting new default, all others become non-default
- First address is automatically default
- If default address deleted, first remaining becomes default
- If no addresses, no default

## Testing Checklist

### Registration Flow
- ✅ Register without address → No address in profile
- ✅ Register with address → Address appears in profile as "Alamat Utama"
- ✅ Address marked as default automatically
- ✅ Recipient name/phone pre-filled from registration

### Add Address
- ✅ Click "Tambah Alamat Baru" → Form opens
- ✅ Fill all required fields → Success
- ✅ Leave required field empty → Validation error
- ✅ Check "Jadikan alamat utama" → Becomes default
- ✅ Add multiple addresses → All appear in list

### Edit Address
- ✅ Click Edit → Form opens with pre-filled data
- ✅ Modify fields → Changes saved
- ✅ Change default status → Updates correctly
- ✅ Validation works on edit

### Delete Address
- ✅ Click Delete → Confirmation dialog
- ✅ Confirm delete → Address removed
- ✅ Delete default address → Next address becomes default
- ✅ Delete last address → Empty state shown

### Default Address
- ✅ Only one address marked as default
- ✅ "UTAMA" badge shows on default
- ✅ "Jadikan Utama" option hidden for default
- ✅ Setting new default unsets previous

### UI/UX
- ✅ Empty state shows when no addresses
- ✅ Address cards display all information
- ✅ Notes section only shows if notes exist
- ✅ Success messages appear after actions
- ✅ Modals close after successful action

## Files Modified
1. `d:\Flutter\lib\screens\login_screen.dart` - Added Address model and UserData methods
2. `d:\Flutter\lib\screens\register_screen.dart` - Added address field
3. `d:\Flutter\lib\screens\profile_screen.dart` - Implemented address management
4. `d:\Flutter\lib\widgets\common_widgets.dart` - Added maxLines support to AppTextField

## Future Enhancements (Optional)
- [ ] Add address search/autocomplete (Google Places API)
- [ ] Add map picker for address selection
- [ ] Add address validation (postal code, city, etc.)
- [ ] Add address categories (Home, Office, Other)
- [ ] Add GPS coordinates for delivery
- [ ] Add address sharing functionality
- [ ] Add import from contacts
- [ ] Add address history/recent addresses
- [ ] Add bulk address import
- [ ] Add address export (CSV, PDF)

## Status
✅ **COMPLETED** - Address feature fully implemented with Sign Up integration and complete CRUD functionality in Profile.

---
*Last Updated: May 18, 2026*
*MyBarber App - Modern Barbershop Style*
