
from django.urls import path
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from . import views


class CustomTokenObtainPairSerializer(TokenObtainPairSerializer):

    @classmethod
    def get_token(cls, user):
        token = super().get_token(user)
        token['is_staff'] = user.is_staff
        token['username'] = user.username
        return token

    def validate(self, attrs):
        data = super().validate(attrs)
        data['is_staff'] = self.user.is_staff
        data['username'] = self.user.username
        return data


class CustomTokenObtainPairView(TokenObtainPairView):
    serializer_class = CustomTokenObtainPairSerializer


urlpatterns = [
    path('', views.home, name='home'),

    path('register/', views.register_user, name='register'),

    path('login/', CustomTokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),

    path('donors/', views.donor_list, name='donor_list'),
    path('donors/<int:donor_id>/', views.donor_detail, name='donor_detail'),

    path('inventory/', views.inventory_list, name='inventory_list'),

    path('donations/', views.donation_list, name='donation_list'),
    path('donations/<int:donation_id>/', views.donation_detail, name='donation_detail'),

    path('requests/', views.blood_request_list, name='blood_request_list'),
    path('requests/<int:request_id>/', views.blood_request_detail, name='blood_request_detail'),

    path('contact/', views.contact_message_list, name='contact_message_list'),

    path('forgot-password/question/', views.get_security_question, name='get_security_question'),
    path('forgot-password/reset/', views.reset_password, name='reset_password'),
]
