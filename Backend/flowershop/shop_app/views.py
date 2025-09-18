from rest_framework.response import Response
from django.http import JsonResponse
from django.utils.text import slugify
from rest_framework import status
from rest_framework.decorators import api_view,permission_classes
from rest_framework.permissions import AllowAny,IsAuthenticated
from .models import *
from django.contrib.auth import authenticate, login
from .serializer import *
from django.db.models import Max,Min,Sum,Avg
from django.core.mail import send_mail, EmailMessage
from rest_framework.permissions import IsAuthenticated
from flowershop.settings import EMAIL_HOST_USER
from django.utils.html import format_html
import random
from datetime import timedelta
from django.utils import timezone



  
    

    
    
    


@api_view(['POST'])
@permission_classes([AllowAny])
def admin_login(request):
    data=request.data.get("formData")
    rec_email=data['email']
    rec_password=data['password']
    try:
        admin = authenticate(request, email=rec_email, password=rec_password)
    except:
        return Response({"messsage":"Admin not found"},status=status.HTTP_404_NOT_FOUND)
    if admin is not None:
        login(request, admin)
        if admin.is_admin:
            return Response({"message": "Login successful"}, status=status.HTTP_200_OK)
        else:
            return Response({"message":"Only admin can login"},status=status.HTTP_403_FORBIDDEN)
    else:
        return Response({"message": "Invalid credentials"}, status=status.HTTP_400_BAD_REQUEST)
    

@api_view(['POST'])
@permission_classes([AllowAny])
def register_user(request):
    data=request.data.get("formData")
    rec_email=data['email']
    rec_password=data['password']
    rec_name=data['name']
    if User.objects.filter(email=rec_email).exists():
        return Response(status=status.HTTP_400_BAD_REQUEST)
    else:
        user=User.objects.create_user(email=rec_email,password=rec_password)    
        user.name=rec_name
        user.save()
        return Response({"msg":"user registration succesful"},status=status.HTTP_200_OK)


@api_view(['POST']) 
@permission_classes([IsAuthenticated])
def login_user(request):
    data=request.user
    serialized_user=UserSerializer(data)
    return Response(serialized_user.data,status=status.HTTP_200_OK)



@api_view(['POST'])
@permission_classes([AllowAny])
def reset_password_otp(request):
    rec_email=request.data.get("email")

    if User.objects.filter(email=rec_email).exists():

        user=User.objects.get(email=rec_email)

        
        current_otp = (random.randint(100000, 999999))

        subject="Reset Password of Your Account "
        recipient_list=rec_email
        name = user.name if hasattr(user, 'name') else "User"

        html_content=format_html(
            """<!DOCTYPE html>
            <html>
            <head>
            <meta charset="UTF-8">
            <title>Password Reset OTP</title>
            </head>
            <body style="font-family: Arial, sans-serif; background-color: #f4f4f4; padding: 20px; color: #333;">
            <div style="max-width: 600px; margin: auto; background-color: #ffffff; padding: 30px; border-radius: 10px; text-align: center; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
                
                <h2 style="color: #333;">Password Reset Verification</h2>
                
                <p>Hello {},</p>
                
                <p style="font-size: 16px;">Use the following OTP to reset your password. It is valid for 10 minutes:</p>
                
                <div style="font-size: 28px; font-weight: bold; letter-spacing: 8px; background-color: #f0f0f0; padding: 15px 20px; border-radius: 8px; display: inline-block; margin: 20px 0;">
                {}
                </div>
                
                <p>If you didn't request this, you can safely ignore this email.</p>
                
                <p style="font-size: 12px; color: #888; margin-top: 40px;">&copy; 2025 FlowerShop. All rights reserved.</p>
                
            </div>
            </body>
            </html>""",name,current_otp
        )


        send_mail(subject,'',f"{subject} Flower shop <noreplyblackeye0265@gmail.com>",
                [recipient_list],html_message=html_content, fail_silently=False)

        
        if ResetPassword.objects.filter(email=rec_email).exists():
            ResetPassword.objects.filter(email=rec_email).update(
                otp=current_otp,
                last_generated= timezone.now()
            )
        else:
            ResetPassword.objects.create(email=rec_email,otp=current_otp)

        return Response({"msg":"ok email send succesfull"},status=status.HTTP_200_OK)
    else:
        return Response({"msg":"Email Not Found Please Check the Given Email"},status=status.HTTP_400_BAD_REQUEST)

    

@api_view(['POST'])
@permission_classes([AllowAny])
def verify_otp(request):
    rec_otp = request.data.get("otp")
    rec_email = request.data.get("email")
    try:
        data = ResetPassword.objects.get(email=rec_email)
    except ResetPassword.DoesNotExist:
        return Response({"msg": "No OTP found for this email"}, status=status.HTTP_400_BAD_REQUEST)

    now = timezone.now()
    expiry_time = data.last_generated + timedelta(minutes=5)

    if now > expiry_time:
        return Response({"msg": "OTP expired. Please request a new one."}, status=status.HTTP_400_BAD_REQUEST)

    if str(data.otp) == str(rec_otp):
        return Response({"msg": "Entered OTP is valid"}, status=status.HTTP_200_OK)
    
    else:
        return Response({"msg": "Entered OTP is invalid"}, status=status.HTTP_400_BAD_REQUEST)
    

@api_view(['POST'])
@permission_classes([AllowAny])
def reset_password(request):
    rec_password=request.data.get("password")
    email=request.data.get("email")
    User.objects.update_user_password(email=email,password=rec_password)
    ResetPassword.objects.get(email=email).delete()
    return Response(status=status.HTTP_200_OK)

@api_view(['POST']) 
@permission_classes([AllowAny])
def fetchuser_data(request):
    user=request.data.get("user_id")
    data=User.objects.get(id=user)
    serialized_user=UserSerializer(data)
    return Response(serialized_user.data,status=status.HTTP_200_OK)


@api_view(['POST']) 
@permission_classes([AllowAny])
def update_profile(request):
    print("first")
    formdata=request.data.get("userdata")
    user_id=request.data.get("user_id")
    if formdata:
        email=formdata["email"]
        name=formdata["name"]
        if User.objects.filter(email=email).exists():
            return Response({"msg":"Email Already Exists"},status=status.HTTP_400_BAD_REQUEST)
        else :
            user=User.objects.get(id=user_id)
            user.email=email
            user.name=name
            user.save()
            return Response({"msg":"Profile updated succesfully"},status=status.HTTP_200_OK)
        

    else:
        print("not have an formdata")

    return Response(status=status.HTTP_200_OK)



@api_view(['GET'])
@permission_classes([AllowAny])
def get_revenue(request):
    data=Orders.objects.all()
    count=Products.objects.all().count()
    serializer=ProductSerializer(data, many=True) 
    return JsonResponse({"count":count,"ser":serializer.data},status=status.HTTP_200_OK)


@api_view(['GET'])
@permission_classes([AllowAny])
def getall_products(request):
    data=Products.objects.all().order_by("id")
    count=Products.objects.all().count()
    serializer=ProductSerializer(data, many=True) 
    return JsonResponse({"count":count,"ser":serializer.data},status=status.HTTP_200_OK)



@api_view(['POST'])
@permission_classes([AllowAny])
def getone_products(request):
    product_name=request.data.get("product_name")
    data=Products.objects.get(product_name=product_name)
    serializer=ProductSerializer(data)
    return Response({"ser":serializer.data},status=status.HTTP_200_OK)


@api_view(['POST'])
@permission_classes([AllowAny])
def add_product(request):
    data=request.data
    rec_image=request.FILES.get("image")
    rec_name=slugify(data.get("name"))
    rec_price=data.get("price")
    rec_description=data.get("description") 
    rec_category=data.get("category")
    rec_stock=request.data.get("stock")
    print(rec_stock)

    if Products.objects.filter(product_name=rec_name).exists():
        return Response(status=status.HTTP_400_BAD_REQUEST)
    else:
        new_product=Products(
        product_name=rec_name,
        product_category=rec_category,
        product_description=rec_description,
        product_price=rec_price,
        product_stock=rec_stock,
        product_image=rec_image,)

        new_product.save()
        return Response({"msg":"user registration succesful"},status=status.HTTP_200_OK)

@api_view(['POST'])
@permission_classes([AllowAny])
def handle_moreimages(request):
    files = request.FILES.getlist("file")
    urls = request.POST.getlist("url")  # getlist here, not from FILES
    operation = request.POST.get("operation")
    product_id = request.POST.get("id")

    product = Products.objects.get(id=product_id)

    if operation == "add":
        for file in files:
            MoreImages.objects.create(product=product, product_image=file)
        return Response(status=status.HTTP_200_OK)

    if operation == "update":
        existing_images = MoreImages.objects.filter(product=product)
        temp = "http://localhost:8000/media/"

        for image in existing_images:
            full_url = temp + str(image.product_image)
            if full_url not in urls:
                image.delete()

        for file in files:
            MoreImages.objects.create(product=product, product_image=file)

        return Response(status=status.HTTP_200_OK)

    return Response(status=status.HTTP_400_BAD_REQUEST)


@api_view(['POST'])
@permission_classes([AllowAny])
def fetch_moreimages(request):
    product_id=request.POST.get("product_id")
    id=request.POST.get("id")
    if product_id == "number":
        data=MoreImages.objects.filter(product=id)
        images=[]
        if data:
            for image in data:
                images.append({
                    "url":image.product_image.url if image.product_image else ""
                })


    if product_id == "name":
        product=Products.objects.get(product_name=id)
        data=MoreImages.objects.filter(product=product.id)
        images=[]
        if data:
            for image in data:
                images.append({
                    "url":image.product_image.url if image.product_image else ""
                })
  

    return Response({"image":images},status=status.HTTP_200_OK)


        

@api_view(['POST'])
@permission_classes([AllowAny])
def delete_product(request):
    product_id=request.data.get("product_id")
    print(product_id)
    Products.objects.get(id=product_id).delete()
    data=Products.objects.all().order_by("id")
    serializer=ProductSerializer(data, many=True)
    return Response(serializer.data,status=status.HTTP_200_OK)


@api_view(['POST'])
@permission_classes([AllowAny])
def update_product(request):
    product_id=request.data.get("product_id")
    rec_name=request.data.get("name")
    rec_price=request.data.get("price")
    rec_description=request.data.get("description")
    rec_image=request.FILES.get("image")
    rec_category=request.data.get("category")
    rec_stock=request.data.get("stock")


    data=Products.objects.get(id=product_id)

    
    data.product_name=rec_name
    data.product_category=rec_category
    data.product_description=rec_description
    data.product_price=rec_price
    data.product_stock=rec_stock

    if rec_image:
            data.product_image = rec_image

    data.save()
    
    return Response({"msg":"Update Done"},status=status.HTTP_200_OK)


@api_view(['POST'])
@permission_classes([AllowAny])
def updateproduct_details(request):
    product_id=request.data.get("product_id")
    product_details=Products.objects.get(id=product_id)
    serializer=ProductSerializer(product_details)
    return Response(serializer.data,status=status.HTTP_200_OK)


@api_view(['GET'])
@permission_classes([AllowAny])
def fetchcategory_options(request):
    data=Category.objects.all().order_by("id")
    categories=[]
    for category in data:
        categories.append({
            "name":category.category_name,
        })

    return Response({"ser":categories},status=status.HTTP_200_OK)







@api_view(['POST'])
@permission_classes([AllowAny])
def fetchproduct_images(request):
    product_id = request.data.get("product_id")
    product = Products.objects.get(id=product_id)
    images = product.images.all()  
    image_data = [
            {
                "id": img.id,
                "image_url": img.image.url,
            }
            for img in images
        ]
    

    return Response({"images": image_data}, status=200)


@api_view(['POST'])
@permission_classes([AllowAny])
def uploadmore_images(request):
    product_id = request.POST.get("product_id")
    files = request.FILES.getlist("images")
    product = Products.objects.get(id=product_id)
    for file in files:
        ProductImages.objects.create(product=product, image=file)

    return Response({"msg": "Images uploaded successfully"}, status=status.HTTP_200_OK)   


@api_view(['POST'])
@permission_classes([AllowAny])
def deleteproduct_image(request):
    image_id = request.data.get("image_id")
    image = ProductImages.objects.get(id=image_id)
    image.delete()

    return Response({"msg": "Image deleted"}, status=status.HTTP_200_OK)   








@api_view(['GET'])
@permission_classes([AllowAny])
def getall_category(request):
    data=Category.objects.all().order_by("id")
    count=Category.objects.all().count()
    categorys=[]
    for category in data:

        categorys.append({
            "name":category.category_name,
            "image": category.category_image.url if category.category_image else "",
            "id":category.id,
        })
    
    return JsonResponse({"ser":categorys},status=status.HTTP_200_OK)



@api_view(['POST'])
@permission_classes([AllowAny])
def add_category(request):
    rec_image=request.FILES.get("image")
    rec_name=request.data.get("name")

    if Category.objects.filter(category_name=rec_name).exists():
        return JsonResponse(status=status.HTTP_400_BAD_REQUEST)
    else:
        new_category=Category(
        category_name=rec_name,
        category_image=rec_image
        )

        new_category.save()
        return Response({"msg":"category register  succesful"},status=status.HTTP_200_OK)



@api_view(['POST'])
@permission_classes([AllowAny])
def delete_category(request):
    category_id=request.data.get("category_id")
    Category.objects.get(id=category_id).delete()
    data=Category.objects.all()

    categorys=[]
    for category in data:
        categorys.append({
            "name":category.category_name,
            "image":category.category_image.url if category.category_image else "",
            "id":category.id,
        })
 
    return Response({"ser":categorys},status=status.HTTP_200_OK)


@api_view(['POST'])
@permission_classes([AllowAny])
def updatecategory_details(request):
    category_id=request.data.get("category_id")
    data=Category.objects.get(id=category_id)
    categories=[]
    categories.append({
       "name":data.category_name,
       "image":data.category_image.url if data.category_image else "",
    })
 
    return Response({"ser":categories},status=status.HTTP_200_OK)


@api_view(['POST'])
@permission_classes([AllowAny])
def update_category(request):
    category_id=request.data.get("category_id")

    rec_name = request.data.get("name")  
    rec_image = request.FILES.get("image")

    data=Category.objects.get(id=category_id)

    data.category_name=rec_name
    if rec_image:
            data.category_image = rec_image

    data.save()
    return Response({"msg":"Update Done"},status=status.HTTP_200_OK)





@api_view(['GET'])
@permission_classes([AllowAny])
def maxmin_price(request):
    max_value = Products.objects.aggregate(Max('product_price'))['product_price__max']
    min_value = Products.objects.aggregate(Min('product_price'))['product_price__min']

    return Response({"max":max_value,"min":min_value},status=status.HTTP_200_OK)








@api_view(['GET'])
@permission_classes([AllowAny])
def getall_users(request):
    data=User.objects.filter(is_admin=False)

    users=[]
    for user in data:
        users.append({
            "name":user.name,
            "email":user.email,
            "id":user.id,
            "is_blocked":user.is_blocked
        })

    return Response({"ser":users},status=status.HTTP_200_OK)


@api_view(['POST'])
@permission_classes([AllowAny])
def block_unblockuser(request):
    user_id=request.data.get("user_id")
    user=User.objects.get(id=user_id)
    if user.is_blocked==True:
        user.is_blocked=False
    else:
        user.is_blocked=True

    user.save()
    
    return Response(status=status.HTTP_200_OK)


@api_view(['POST'])
@permission_classes([AllowAny])
def addto_cart(request):
    user_id=request.data.get("user_id")
    product_id=request.data.get("product_id")
    quantity=request.data.get("quantity")
    price=request.data.get("price")

    product=Products.objects.get(id=product_id)
    product.product_stock -= quantity
    product.save()

    data=Cart.objects.filter(product=product_id,user=user_id).first()

    if data:
        data.quantity=data.quantity+quantity
        data.total_price=data.quantity*price
        data.save()
        
    else:
        new_cart=Cart(
            quantity=quantity,
            product=Products.objects.get(id=product_id),
            user=User.objects.get(id=user_id),
            total_price=quantity*price
        )
        
        new_cart.save()


    return Response(status=status.HTTP_200_OK)



@api_view(['POST'])
@permission_classes([AllowAny])
def fetcheach_cart(request):
    user_id=request.data.get("user")
    print(user_id)
    product_id=request.data.get("product")
    print(product_id)
    data=Cart.objects.filter(product=product_id,user=user_id).first()
    return Response(status=status.HTTP_200_OK)




@api_view(['GET'])
@permission_classes([AllowAny])
def fetch_cart(request):
    datas=Cart.objects.all().order_by("id")
    products=[]

    for data in datas:
        checkout_total=Cart.objects.aggregate(total=Sum('total_price'))
        product=data.product
       
        products.append({
            "id":data.id,
            "name":product.product_name,
            "quantity":data.quantity,
            "price":product.product_price,
            "total":data.total_price,
            "image":product.product_image.url if product.product_image else "",   
        })

    if datas:
        return Response({"cart":products,"total":checkout_total['total']}, status=status.HTTP_200_OK)
    else:
        return Response( status=status.HTTP_400_BAD_REQUEST)


@api_view(['POST'])
@permission_classes([AllowAny])
def handlequantity_change(request):
    cart_id=request.data.get("id")
    opr=request.data.get("opr")

    data=Cart.objects.get(id=cart_id)
    product=data.product
    price=product.product_price
    product_id=product.id
    data_product=Products.objects.get(id=product_id)
    

    if opr=="+":    
        if data_product.product_stock > 0:
            data.quantity+=1
            data.total_price=data.quantity*price
            data.save()
            data_product.product_stock-=1
            data_product.save()
        else:
            return Response(status=status.HTTP_304_NOT_MODIFIED)
        
        return Response( status=status.HTTP_200_OK)
        

    elif opr=="-":
        

        data.quantity-=1
        data.total_price=data.quantity*price
        data.save()
        data_product.product_stock+=1
        data_product.save()
        return Response( status=status.HTTP_200_OK)
    
    elif opr=="del":
        data_product.product_stock+=data.quantity
        data_product.save()
        Cart.objects.get(id=cart_id).delete()
        return Response( status=status.HTTP_200_OK)


@api_view(['POST'])
@permission_classes([AllowAny])
def handle_address(request):
    try:
        user_id = request.data.get("id")
        address = request.data.get("address")
        name = request.data.get("name")
        pincode = request.data.get("pincode")
        state_dist = request.data.get("state_dist")
        opr = request.data.get("opr")
        address_id = request.data.get("address_id")


        if opr == "add":
            user = User.objects.get(id=user_id)
            Address.objects.create(
                user=user,
                address=address,
                user_name=name,
                address_pincode=pincode,
                state_dist=state_dist,
            )
            return Response({"message": "Address added"}, status=status.HTTP_200_OK)

        elif opr == "get":
            data = Address.objects.filter(user_id=user_id)
            addresses = [
                {
                    "id": addr.id,
                    "address": addr.address,
                    "name": addr.user_name,
                    "pincode": addr.address_pincode,
                    "state_dist": addr.state_dist,
                    "selected": addr.selectedAddress,
                }
                for addr in data
            ]
            return Response({"addresses": addresses}, status=status.HTTP_200_OK)

        elif opr == "delete":
            Address.objects.get(id=address_id).delete()
            data = Address.objects.filter(user_id=user_id)
            addresses = [
                {"id": addr.id, "address": addr.address}
                for addr in data
            ]
            return Response({"addresses": addresses}, status=status.HTTP_200_OK)

        elif opr == "fetch":
            data = Address.objects.get(id=address_id)
            return Response({
                "data": {
                    "id": data.id,
                    "address": data.address,
                    "name": data.user_name,
                    "pincode": data.address_pincode,
                    "state_dist": data.state_dist
                }
            }, status=status.HTTP_200_OK)

        elif opr == "update":
            data = Address.objects.get(id=address_id)
            data.address = address
            data.user_name = name
            data.adress_pincode = pincode
            data.state_dist = state_dist
            data.save()
            return Response({"message": "Address updated"}, status=status.HTTP_200_OK)

        elif opr == "defualtaddress":
            addr = Address.objects.get(id=address)
            addr.selectedAddress = True
            addr.save()
            Address.objects.filter(user=addr.user).exclude(id=address).update(selectedAddress=False)
            return Response({"message": "Default address set"}, status=status.HTTP_200_OK)

        else:
            return Response({"error": "Invalid operation"}, status=status.HTTP_400_BAD_REQUEST)

    except User.DoesNotExist:
        return Response({"error": "User not found"}, status=status.HTTP_404_NOT_FOUND)
    except Address.DoesNotExist:
        return Response({"error": "Address not found"}, status=status.HTTP_404_NOT_FOUND)
    except Exception as e:
        print("Error in handle_address:", str(e))
        return Response({"error": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
    


@api_view(['POST'])
@permission_classes([AllowAny])
def handle_stock(request):
    product_name=request.data.get("id")
    data=Products.objects.get(product_name=product_name)
    return Response({"stock":data.product_stock},status=status.HTTP_200_OK)




@api_view(['POST'])
@permission_classes([AllowAny])
def fetchbuy_products(request):
    product_id=request.data.get("id")
    data=Cart.objects.get(id=product_id)
    temp=data.product
    product=[]
    product.append({
        "price":temp.product_price,
        "name":temp.product_name,
        "image":temp.product_image.url if temp.product_image else ""

    })

    serializer=CartSerializer(data)
    return Response({"cart":serializer.data,"product":product},status=status.HTTP_200_OK)


@api_view(['POST'])
@permission_classes([AllowAny])
def buy_products(request):
    user=request.data.get("user_id")
    address=request.data.get("delivery_address")
    payment=request.data.get("payment_mode")
    total_price=request.data.get("total_price")
    coupen=request.data.get("coupen")
    discount_amount=request.data.get("discount_amount")
    final_amount=request.data.get("final_price")

    data=Orders()
  
    if coupen:
        data.coupen=coupen
        data.discount_amount=discount_amount
        data.final_amount=final_amount
    else:
        data.coupen=""
        data.discount_amount=0
        data.final_amount=total_price

    data.user=User.objects.get(id=user)
    data.address=address
    data.payment=payment
    data.total_price=total_price
    data.save()
   
    return Response({"order_id":data.id},status=status.HTTP_200_OK)


@api_view(['POST'])
@permission_classes([AllowAny])
def setOrderDetails(request):
    print("okok")
    order=request.data.get("order_id")
    product=request.data.get("product_id")
    payment=request.data.get("payment")
    cart_id=request.data.get("cart_id")
    quantity=request.data.get("quantity")

    data=OrderDetails()
    data.order=Orders.objects.get(id=order)
    data.product=Products.objects.get(id=product)
    data.quantity=quantity
    if payment=="razorpay":
        data.is_approved=False

    if payment=="cod":
        data.is_approved=True

    if payment=="confirm":
        data.is_approved=True


    data.save()

    order_details=Orders.objects.get(id=order)
    user=order_details.user
    name=user.name
    address=order_details.address
    purchased_date=order_details.purchased_on
    total_price=order_details.final_amount
    product_details=Products.objects.get(id=product)
    product_name=product_details.product_name
    estimated_date = purchased_date + timedelta(days=3)

  
    subject="Product purchased succesfully "
    recipient_list=user.email
    name = user.name if hasattr(user, 'name') else "User"

    html_content=format_html(
            """<!DOCTYPE html>
            <html>
    <head>
    <meta charset="UTF-8" />
    <title>Order Confirmation</title>
    </head>
    <body style="font-family: Arial, sans-serif; background-color: #f6f6f6; color: #333; padding: 20px;">
    <div style="background-color: #ffffff; padding: 20px; max-width: 600px; margin: auto; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">

      <div style="text-align: center; color: #4CAF50;">
        <h2 style="margin-bottom: 5px;">Thank you for your purchase, {}!</h2>
        <p style="margin-top: 0;">Your order has been confirmed.</p>
      </div>

      <div style="margin-top: 20px;">
        <h3 style="border-bottom: 1px solid #ddd; padding-bottom: 5px;">Order Details</h3>
        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <th style="padding: 10px; border: 1px solid #ddd; text-align: left;">Product Name</th>
            <th style="padding: 10px; border: 1px solid #ddd; text-align: left;">Quantity</th>
          </tr>
          <tr>
            <td style="padding: 10px; border: 1px solid #ddd;">{}</td>
            <td style="padding: 10px; border: 1px solid #ddd;">{}</td>
          </tr>
        </table>
        <p style="margin-top: 10px;"><strong>Total:</strong> ₹{}</p>
        <p><strong>Estimated Delivery:</strong> {}</p>
      </div>

      <div style="margin-top: 20px;">
        <h3 style="border-bottom: 1px solid #ddd; padding-bottom: 5px;">Shipping Address</h3>
        <p>{}</p>
      </div>

      <div style="margin-top: 20px;">
        <h3 style="border-bottom: 1px solid #ddd; padding-bottom: 5px;">Need Help?</h3>
        <p>If you have any questions, feel free to reply to this email or contact our support team.</p>
      </div>

      <div style="margin-top: 30px; font-size: 14px; color: #777; text-align: center;">
        <p>Thank you for shopping with us!</p>
        <p>&copy; 2025 Your Store Name</p>
      </div>

    </div>
    </body>
    </html>""",name,product_name,quantity,total_price,estimated_date,address
        )
    

    if payment=="cod":
        send_mail(subject,'',f"{subject} Flower shop <noreplyblackeye0265@gmail.com>",
                [recipient_list],html_message=html_content, fail_silently=False)        

        
    if payment=="confirm":
        send_mail(subject,'',f"{subject} Flower shop <noreplyblackeye0265@gmail.com>",
                [recipient_list],html_message=html_content, fail_silently=False)


    if payment=="cod" or payment=="razorpay":
        Cart.objects.get(id=cart_id).delete()


    return Response(status=status.HTTP_200_OK)
            
    


@api_view(['POST'])
@permission_classes([AllowAny])
def approve_order(request):

    order=request.data.get("order_id")
    product=request.data.get("product_id")
    quantity=request.data.get("quantity")
    order_detail=request.data.get("orderdetails")

    data=OrderDetails.objects.get(id=order_detail)
    data.is_approved=True
    data.save()

    order_details=Orders.objects.get(id=order)
    user=order_details.user
    name=user.name
    address=order_details.address
    purchased_date=order_details.purchased_on
    total_price=order_details.final_amount
    product_details=Products.objects.get(id=product)
    product_name=product_details.product_name
    estimated_date = purchased_date + timedelta(days=3)

  
    subject="Product purchased succesfully "
    recipient_list=user.email
    name = user.name if hasattr(user, 'name') else "User"

    html_content=format_html(
            """<!DOCTYPE html>
            <html>
    <head>
    <meta charset="UTF-8" />
    <title>Order Confirmation</title>
    </head>
    <body style="font-family: Arial, sans-serif; background-color: #f6f6f6; color: #333; padding: 20px;">
    <div style="background-color: #ffffff; padding: 20px; max-width: 600px; margin: auto; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">

      <div style="text-align: center; color: #4CAF50;">
        <h2 style="margin-bottom: 5px;">Thank you for your purchase, {}!</h2>
        <p style="margin-top: 0;">Your order has been confirmed.</p>
      </div>

      <div style="margin-top: 20px;">
        <h3 style="border-bottom: 1px solid #ddd; padding-bottom: 5px;">Order Details</h3>
        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <th style="padding: 10px; border: 1px solid #ddd; text-align: left;">Product Name</th>
            <th style="padding: 10px; border: 1px solid #ddd; text-align: left;">Quantity</th>
          </tr>
          <tr>
            <td style="padding: 10px; border: 1px solid #ddd;">{}</td>
            <td style="padding: 10px; border: 1px solid #ddd;">{}</td>
          </tr>
        </table>
        <p style="margin-top: 10px;"><strong>Total:</strong> ₹{}</p>
        <p><strong>Estimated Delivery:</strong> {}</p>
      </div>

      <div style="margin-top: 20px;">
        <h3 style="border-bottom: 1px solid #ddd; padding-bottom: 5px;">Shipping Address</h3>
        <p>{}</p>
      </div>

      <div style="margin-top: 20px;">
        <h3 style="border-bottom: 1px solid #ddd; padding-bottom: 5px;">Need Help?</h3>
        <p>If you have any questions, feel free to reply to this email or contact our support team.</p>
      </div>

      <div style="margin-top: 30px; font-size: 14px; color: #777; text-align: center;">
        <p>Thank you for shopping with us!</p>
        <p>&copy; 2025 Your Store Name</p>
      </div>

    </div>
    </body>
    </html>""",name,product_name,quantity,total_price,estimated_date,address
        )
    

    send_mail(subject,'',f"{subject} Flower shop <noreplyblackeye0265@gmail.com>",
            [recipient_list],html_message=html_content, fail_silently=False)        

  
    return Response(status=status.HTTP_200_OK)
            
    


@api_view(['POST']) 
@permission_classes([AllowAny])
def fetchuser_orderdetails(request):
    user=request.data.get("user_id")
    data=OrderDetails.objects.filter(order__user=user)
    orders=[]
    for order in data:
        orders.append({
            "order_no":order.id,
            "product":order.product.product_name,
            "quantity":order.quantity,
            "final_amount":order.order.final_amount

        })
    return Response({"ser":orders},status=status.HTTP_200_OK)       


     
@api_view(['GET'])
@permission_classes([AllowAny])
def fetch_orders(request):
    data=OrderDetails.objects.filter(order__payment='razorpay')
    serializer=OrderDetailsSerializer(data,many=True)
    return Response(serializer.data,status=status.HTTP_200_OK)






@api_view(['POST'])
@permission_classes([AllowAny])
def setfavourite(request):
    user_id=request.data.get("user_id")
    product_id=request.data.get("product_id")
    data=Favourite.objects.filter(product=product_id,user=user_id).first()

    if data:
        temp=data.isFavourite
        data.isFavourite= not temp
        data.save()   
    else:
        new_favourite=Favourite(
            isFavourite=True,
            product=Products.objects.get(id=product_id),
            user=User.objects.get(id=user_id)
        )
        
        new_favourite.save()

    return Response({"isFavourite":data.isFavourite},status=status.HTTP_200_OK)


@api_view(['POST'])
@permission_classes([AllowAny])
def fetchFavourite(request):
    user_id=request.data.get("user_id")
    product_id=request.data.get("product_id")
    data=Favourite.objects.filter(product=product_id,user=user_id).first()
    if data:
        return Response({"isFavourite": data.isFavourite}, status=status.HTTP_200_OK)
    else:
        return Response({"isFavourite": False}, status=status.HTTP_200_OK)




     
@api_view(['GET'])
@permission_classes([AllowAny])
def fetch_coupen(request):
    data=Coupen.objects.all()
    serializer=CoupenSerializer(data,many=True)
    return Response(serializer.data,status=status.HTTP_200_OK)


     
@api_view(['POST'])
@permission_classes([AllowAny])
def add_coupen(request):
    coupen=request.data.get("coupen")
    discount=request.data.get("discount")

    if Coupen.objects.filter(coupen_code=coupen).exists():
        return Response(status=status.HTTP_400_BAD_REQUEST)
    new_coupen=Coupen(
        coupen_code=coupen,
        percentage=discount
    )
    new_coupen.save()
    return Response(status=status.HTTP_200_OK)

     
@api_view(['POST'])
@permission_classes([AllowAny])
def delete_coupen(request):
    id=request.data.get("id")
    Coupen.objects.get(id=id).delete()
    return Response(status=status.HTTP_200_OK)



@api_view(['POST'])
@permission_classes([AllowAny])
def updatecoupen_details(request):
    id=request.data.get("id")
    data=Coupen.objects.get(id=id)
    temp=[]
    temp.append({
       "coupen":data.coupen_code,
       "percentage":data.percentage,
    })
 
    return Response({"ser":temp},status=status.HTTP_200_OK)


@api_view(['POST'])
@permission_classes([AllowAny])
def update_coupen(request):
    id=request.data.get("id")
    coupen=request.data.get("coupen")
    discount=request.data.get("discount")

    data=Coupen.objects.get(id=id)
    data.coupen_code=coupen
    data.percentage=discount
    data.save()
    
    return Response(status=status.HTTP_200_OK)



@api_view(['POST'])
@permission_classes([AllowAny])
def handle_promocode(request):
    coupen=request.data.get("coupen")

    if Coupen.objects.filter(coupen_code=coupen).exists():
        data=Coupen.objects.get(coupen_code=coupen)
        cart_product_id=request.data.get("cart_product_id")
        product=Cart.objects.get(id=cart_product_id)
        total=product.total_price
        discount_amount=int((total/100)*data.percentage)
        final_price=total-discount_amount
        return Response({"final_price":final_price,"discount_amount":discount_amount,"coupen":coupen},status=status.HTTP_200_OK)
    else:
        return Response(status=status.HTTP_400_BAD_REQUEST)



@api_view(['POST'])
@permission_classes([AllowAny])
def add_review(request):
    user=request.data.get("user_id")
    product=request.data.get("product_id")
    comment=request.data.get("comment")
    rating=request.data.get("rating")

    data=Reviews()

    data.user=User.objects.get(id=user)
    data.product=Products.objects.get(product_name=product)
    if comment :
        data.comment=comment
    else:
        data.comment=""

    data.rating=rating
    data.save()

    return Response(status=status.HTTP_200_OK)



@api_view(['POST'])
@permission_classes([AllowAny])
def fetch_review(request):
    product=request.data.get("product_id")

    try:
        product = Products.objects.get(product_name=product)
    except Products.DoesNotExist:
        return Response({"error": "Product not found"}, status=status.HTTP_404_NOT_FOUND)
    
    data=Reviews.objects.filter(product=product.id).order_by("?")[:3]
    avg_review=Reviews.objects.aggregate(Avg('rating'))
    reviews=[]
    for review in data:
        reviews.append({
            "rating":review.rating,
            "comment":review.comment,
            "user_name":review.user.name
        })

    return Response({"ser":reviews,"avg":avg_review},status=status.HTTP_200_OK)






    

     




    





