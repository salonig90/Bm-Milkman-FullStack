import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'milkman_day2.settings')
django.setup()

from django.contrib.auth.models import User
from category.models import Category

print("--- Existing Users ---")
users = User.objects.all()
if not users:
    print("No users found.")
for user in users:
    print(f"ID: {user.id}, Username: {user.username}")

print("\n--- Existing Categories ---")
categories = Category.objects.all()
if not categories:
    print("No categories found.")
for cat in categories:
    print(f"ID: {cat.id}, Name: {cat.name}")
