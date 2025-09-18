from django.urls import path
from django.conf import settings
from django.conf.urls.static import static
from .views import *


from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)

urlpatterns = [
    path('api/token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('api/token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),


    path('api/signup',register_user),
    path('api/login',login_user),
    path('api/admin_login',admin_login),
    path('api/fetchuser_data',fetchuser_data),
    path('api/update_profile',update_profile),

    path('api/get_revenue',get_revenue),

    path('api/add_product',add_product),
    path('api/getall_products',getall_products),
    path('api/getone_products',getone_products),
    path('api/updateproduct_details',updateproduct_details),
    path('api/update_product',update_product),
    path('api/delete_product',delete_product),
    path('api/handle_moreimages',handle_moreimages),
    path('api/fetch_moreimages',fetch_moreimages),
    path('api/fetchcategory_options',fetchcategory_options),
    path('api/fetchproduct_images',fetchproduct_images),
    path('api/uploadmore_images',uploadmore_images),
    path('api/deleteproduct_image',deleteproduct_image),
    path('api/handle_stock',handle_stock),

    path('api/add_category',add_category),
    path('api/getall_category',getall_category),
    path('api/updatecategory_details',updatecategory_details),
    path('api/update_category',update_category),
    path('api/delete_category',delete_category),


    path('api/addto_cart',addto_cart),
    path('api/fetch_cart',fetch_cart),
    path('api/fetcheach_cart',fetcheach_cart),
    path('api/handlequantity_change',handlequantity_change),
    path('api/handle_address',handle_address),
    path('api/fetchbuy_products',fetchbuy_products),
    path('api/buy_products',buy_products),
    path('api/setOrderDetails',setOrderDetails),
    path('api/fetchuser_orderdetails',fetchuser_orderdetails),
    path('api/fetch_orders',fetch_orders),
    path('api/approve_order',approve_order),


    path('api/fetch_coupen',fetch_coupen),
    path('api/add_coupen',add_coupen),
    path('api/delete_coupen',delete_coupen),
    path('api/updatecoupen_details',updatecoupen_details),
    path('api/update_coupen',update_coupen),
    path('api/handle_promocode',handle_promocode),


    path('api/reset_password_otp',reset_password_otp),
    path('api/reset_password',reset_password),
    path('api/verify_otp',verify_otp),


    path('api/setfavourite',setfavourite),
    path('api/fetchFavourite',fetchFavourite),
    path('api/add_review',add_review),
    path('api/fetch_review',fetch_review),


    path('api/maxmin_price',maxmin_price),


    path('api/getall_users',getall_users),
    path('api/block_unblockuser',block_unblockuser),

    
]+ static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)

