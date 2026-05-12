"""Serializers per convertir models a JSON."""
from rest_framework import serializers
from .models import User, Product, Review


# Serializer per al model User
class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'name', 'email', 'password', 'phone', 'city', 'role']
        extra_kwargs = {
            'password': {'write_only': True}
        }


# Serializer per al perfil (sense password)
class ProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'name', 'email', 'phone', 'city', 'role']
        read_only_fields = ['email', 'role']


# Serializer per al model Product
class ProductSerializer(serializers.ModelSerializer):
    # Nom de la botiga (venedor)
    owner_name = serializers.CharField(source='owner.name', read_only=True)
    owner_phone = serializers.CharField(source='owner.phone', read_only=True)

    class Meta:
        model = Product
        fields = ['id', 'title', 'description', 'image', 'price', 'category', 'owner', 'owner_name', 'owner_phone', 'city']
        read_only_fields = ['city']


# Serializer per al model Review
class ReviewSerializer(serializers.ModelSerializer):
    class Meta:
        model = Review
        fields = ['id', 'estrellas', 'comentario', 'fecha', 'store']
        read_only_fields = ['fecha']
