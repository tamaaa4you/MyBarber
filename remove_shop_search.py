#!/usr/bin/env python3
"""
Script to remove product search functionality from shop_screen.dart
"""

# Read the file
with open('lib/screens/shop_screen.dart', 'r', encoding='utf-8') as f:
    lines = f.readlines()

# Remove lines 849-1133 (0-indexed: 848-1132)
# Keep lines 0-848 (lines 1-849 in 1-indexed)
new_lines = lines[:848]

# Write back
with open('lib/screens/shop_screen.dart', 'w', encoding='utf-8') as f:
    f.writelines(new_lines)

print("✅ Removed product search class from shop_screen.dart")
print(f"   Deleted lines 849-1133 ({1133-849+1} lines)")
print(f"   New file has {len(new_lines)} lines")
