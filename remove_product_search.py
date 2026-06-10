#!/usr/bin/env python3
"""
Script to remove product search functionality from home_screen.dart
"""

# Read the file
with open('lib/screens/home_screen.dart', 'r', encoding='utf-8') as f:
    lines = f.readlines()

# Remove lines 1410-1660 (0-indexed: 1409-1659)
# Keep lines 0-1409 (lines 1-1410 in 1-indexed)
new_lines = lines[:1409]

# Write back
with open('lib/screens/home_screen.dart', 'w', encoding='utf-8') as f:
    f.writelines(new_lines)

print("✅ Removed product search classes from home_screen.dart")
print(f"   Deleted lines 1410-1660 ({1660-1410+1} lines)")
print(f"   New file has {len(new_lines)} lines")
