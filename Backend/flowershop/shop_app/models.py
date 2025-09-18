from django.db import models
from django.contrib.auth.hashers import make_password
from django.contrib.auth.models import BaseUserManager,AbstractBaseUser,PermissionsMixin,Permission
# Create your models here.

class UserAccountManager(BaseUserManager):
    def create_user(self,email,password=None):
        user=self.model(
            email=email,
        )
        user.set_password(password)
        user.save(using=self._db)

        return user
    def create_superuser(self,email,password=None):
        super_user=self.model(
            email=email,
        )

        super_user.set_password(password)
        super_user.is_admin=True
        super_user.is_staff=True
        super_user.is_superuser=True
        super_user.save(using=self._db)
        return  super_user
    
    def update_user_password(self,email,password=None):
        user=self.get(
            email=email,
        )
        user.set_password(password)
        user.save(using=self._db)
 


class User(AbstractBaseUser):
    name=models.CharField(max_length=20)
    username = models.CharField(max_length=50,unique=True)
    email=models.CharField(max_length=50, unique=True)
    created_at=models.DateTimeField(auto_now=True)
    is_blocked=models.BooleanField(default=False)
    is_active = models.BooleanField(default=True)
    is_staff = models.BooleanField(default=False)
    is_admin= models.BooleanField(default=False)
    is_superuser = models.BooleanField(default=False)
    username=models.CharField(max_length=50)


    USERNAME_FIELD='email'
    REQUIRED_FIELDS=[]

    objects = UserAccountManager()


class ResetPassword(models.Model):
    email=models.CharField(max_length=50, )
    otp=models.BigIntegerField()
    last_generated = models.DateTimeField(auto_now=True) 


class Products(models.Model):
    product_name=models.CharField(max_length=40)
    product_description=models.TextField(max_length=190)
    product_category=models.CharField(max_length=30)
    product_price=models.FloatField(max_length=10)
    product_stock=models.IntegerField()
    product_image=models.ImageField(upload_to='images/' )


class ProductImages(models.Model):
    product=models.ForeignKey(Products,related_name='images', on_delete=models.CASCADE)
    image = models.ImageField(upload_to='product_images/')

class Category(models.Model):
    category_name=models.CharField(max_length=40)
    category_image=models.ImageField(upload_to='images/', null=True, blank=True)


class Cart(models.Model):
    user=models.ForeignKey(User,on_delete=models.CASCADE)
    product=models.ForeignKey(Products,on_delete=models.CASCADE)
    quantity=models.PositiveBigIntegerField()
    total_price=models.PositiveBigIntegerField()
    

class Favourite(models.Model):
    user=models.ForeignKey(User,on_delete=models.CASCADE)
    product=models.ForeignKey(Products,on_delete=models.SET_NULL,null=True)
    isFavourite=models.BooleanField(default=False)


class Address(models.Model):
    user=models.ForeignKey(User,on_delete=models.CASCADE)
    user_name=models.CharField(max_length=20)
    address_pincode=models.BigIntegerField()
    state_dist=models.CharField(max_length=50)
    address=models.TextField(max_length=200)
    selectedAddress=models.BooleanField(default=False)


class Coupen(models.Model):
    coupen_code=models.TextField(max_length=15)
    percentage=models.PositiveBigIntegerField()


class Reviews(models.Model):
    user=models.ForeignKey(User,on_delete=models.CASCADE)
    product=models.ForeignKey(Products,on_delete=models.SET_NULL,null=True)
    comment=models.CharField(max_length=300)
    rating=models.BigIntegerField()
    created_at= models.DateTimeField(auto_now_add=True)


class Orders(models.Model):
    user=models.ForeignKey(User,on_delete=models.CASCADE)
    address=models.TextField(max_length=200)
    payment=models.CharField(max_length=30)
    total_price=models.PositiveBigIntegerField()
    coupen=models.CharField(max_length=100)
    discount_amount=models.PositiveBigIntegerField()
    final_amount=models.PositiveBigIntegerField()
    purchased_on=models.DateField(auto_now_add=True)


class OrderDetails(models.Model):
    order=models.ForeignKey(Orders  ,on_delete=models.CASCADE)
    product=models.ForeignKey(Products,on_delete=models.SET_NULL,null=True)
    quantity=models.PositiveBigIntegerField()
    is_approved=models.BooleanField()


class MoreImages(models.Model):
    product=models.ForeignKey(Products ,on_delete=models.CASCADE)
    product_image=models.ImageField(upload_to='images/' )