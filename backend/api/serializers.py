
from django.contrib.auth import get_user_model
from django.contrib.auth.hashers import make_password
from rest_framework import serializers

from .models import (
    Donor,
    BloodInventory,
    Donation,
    BloodRequest,
    ContactMessage,
    UserSecurityProfile
)

User = get_user_model()


class RegisterSerializer(serializers.ModelSerializer):
    full_name = serializers.CharField(write_only=True)
    password = serializers.CharField(write_only=True, min_length=8)

    security_question = serializers.ChoiceField(
        choices=UserSecurityProfile.SECURITY_QUESTIONS,
        write_only=True
    )

    security_answer = serializers.CharField(
        write_only=True,
        min_length=2
    )

    class Meta:
        model = User
        fields = [
            'full_name',
            'username',
            'email',
            'password',
            'security_question',
            'security_answer'
        ]

    def validate_email(self, value):
        if User.objects.filter(email__iexact=value).exists():
            raise serializers.ValidationError(
                "This email is already registered."
            )
        return value

    def create(self, validated_data):
        full_name = validated_data.pop('full_name')
        security_question = validated_data.pop('security_question')
        security_answer = validated_data.pop('security_answer')

        user = User.objects.create_user(
            username=validated_data['username'],
            email=validated_data['email'],
            password=validated_data['password'],
            first_name=full_name
        )

        UserSecurityProfile.objects.create(
            user=user,
            security_question=security_question,
            security_answer_hash=make_password(
                security_answer.strip().casefold()
            )
        )

        return user


class DonorSerializer(serializers.ModelSerializer):
    class Meta:
        model = Donor
        fields = '__all__'


class BloodInventorySerializer(serializers.ModelSerializer):
    class Meta:
        model = BloodInventory
        fields = '__all__'


class DonationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Donation
        fields = '__all__'


class BloodRequestSerializer(serializers.ModelSerializer):
    class Meta:
        model = BloodRequest
        fields = '__all__'


class ContactMessageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactMessage
        fields = '__all__'
        read_only_fields = ['id', 'created_at']
