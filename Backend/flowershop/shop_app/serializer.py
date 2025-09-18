from rest_framework import serializers
from .models import *


class ProductSerializer(serializers.ModelSerializer):
    class Meta:
        model=Products
        fields='__all__'

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model=User
        fields='__all__'

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.fields.pop('password', None)


class CartSerializer(serializers.ModelSerializer):
    class Meta:
        model=Cart
        fields='__all__'


class CoupenSerializer(serializers.ModelSerializer):
    class Meta:
        model=Coupen
        fields='__all__'


class ReviewSerializer(serializers.ModelSerializer):
    class Meta:
        model=Reviews
        fields='__all__'


class ReviewSerializer(serializers.ModelSerializer):
    class Meta:
        model=Reviews
        fields='__all__'


class OrderSerializer(serializers.ModelSerializer):
    user=UserSerializer()
    class Meta:
        model=Orders
        fields = ['id', 'user', 'address', 'payment', 'total_price', 'coupen', 'discount_amount','final_amount','purchased_on']

class OrderDetailsSerializer(serializers.ModelSerializer):
    order=OrderSerializer()
    product=ProductSerializer()
    class Meta:
        model=OrderDetails
        fields = ['id', 'order', 'product', 'quantity','is_approved']

