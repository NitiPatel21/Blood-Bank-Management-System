
from django.urls import path
from rest_framework_simplejwt.views import TokenRefreshView
from . import views

urlpatterns = [
    path('', views.home, name='home'),

    # Registration
    path('register/', views.register_user, name='register'),

    # Custom Login
    path(
        'login/',
        views.CustomTokenObtainPairView.as_view(),
        name='token_obtain_pair'
    ),

    # Token Refresh
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),

    # Donors
    path('donors/', views.donor_list, name='donor_list'),
    path('donors/<int:donor_id>/', views.donor_detail, name='donor_detail'),

    # Inventory
    path('inventory/', views.inventory_list, name='inventory_list'),

    # Donations
    path('donations/', views.donation_list, name='donation_list'),
    path('donations/<int:donation_id>/', views.donation_detail, name='donation_detail'),

    # Blood Requests
    path('requests/', views.blood_request_list, name='blood_request_list'),
    path('requests/<int:request_id>/', views.blood_request_detail, name='blood_request_detail'),

    # Contact Messages
    path('contact/', views.contact_message_list, name='contact_message_list'),

    # Forgot Password
    path('forgot-password/question/', views.get_security_question, name='get_security_question'),
    path('forgot-password/reset/', views.reset_password, name='reset_password'),
]
