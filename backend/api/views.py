
from django.http import JsonResponse
from django.db.models import F
from django.db import transaction

from django.contrib.auth import get_user_model
from django.contrib.auth.hashers import check_password
from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError

from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from rest_framework_simplejwt.views import TokenObtainPairView

from .models import (
    Donor, BloodInventory, Donation,
    BloodRequest, ContactMessage, UserSecurityProfile
)

from .serializers import (
    RegisterSerializer,
    DonorSerializer,
    BloodInventorySerializer,
    DonationSerializer,
    BloodRequestSerializer,
    ContactMessageSerializer
)

User = get_user_model()


# CUSTOM LOGIN SERIALIZER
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


# CUSTOM LOGIN VIEW
class CustomTokenObtainPairView(TokenObtainPairView):
    serializer_class = CustomTokenObtainPairSerializer


# HOME PAGE
def home(request):
    return JsonResponse({
        'message': 'Welcome to Blood Bank Management System',
        'status': 'success'
    })


# ADMIN PERMISSION CHECK
def is_admin(user):
    return user.is_authenticated and user.is_staff


def admin_permission_error():
    return Response(
        {"error": "Only Admin can perform this action"},
        status=403
    )


# DONOR LIST - ADMIN ONLY
@api_view(['GET', 'POST'])
@permission_classes([IsAuthenticated])
def donor_list(request):

    if not is_admin(request.user):
        return admin_permission_error()

    if request.method == 'GET':
        donors = Donor.objects.filter(is_active=True)
        serializer = DonorSerializer(donors, many=True)
        return Response(serializer.data)

    elif request.method == 'POST':
        serializer = DonorSerializer(data=request.data)

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=201)

        return Response(serializer.errors, status=400)


# INVENTORY LIST - ADMIN AND USER
@api_view(['GET'])
@permission_classes([IsAuthenticated])
def inventory_list(request):

    inventory = BloodInventory.objects.all()
    serializer = BloodInventorySerializer(inventory, many=True)

    return Response(serializer.data)


# DONATION LIST - ADMIN ONLY
@api_view(['GET', 'POST'])
@permission_classes([IsAuthenticated])
def donation_list(request):

    if not is_admin(request.user):
        return admin_permission_error()

    if request.method == 'GET':
        donations = Donation.objects.all()
        serializer = DonationSerializer(donations, many=True)
        return Response(serializer.data)

    elif request.method == 'POST':

        serializer = DonationSerializer(data=request.data)

        if serializer.is_valid():

            donor_id = serializer.validated_data.get('donor_id')
            blood_group = serializer.validated_data.get('blood_group')
            donation_date = serializer.validated_data.get('donation_date')

            # DUPLICATE CHECK
            duplicate = Donation.objects.filter(
                donor_id=donor_id,
                blood_group=blood_group,
                donation_date=donation_date
            ).exists()

            if duplicate:
                return Response(
                    {
                        "error": "This donor already has a donation record for this date!"
                    },
                    status=400
                )

            with transaction.atomic():

                donation = serializer.save()

                BloodInventory.objects.filter(
                    blood_group=donation.blood_group
                ).update(
                    units=F('units') + donation.units
                )

            return Response(
                DonationSerializer(donation).data,
                status=201
            )

        return Response(serializer.errors, status=400)


# EDIT AND DELETE DONATION - ADMIN ONLY
@api_view(['PUT', 'DELETE'])
@permission_classes([IsAuthenticated])
def donation_detail(request, donation_id):

    if not is_admin(request.user):
        return admin_permission_error()

    try:
        donation = Donation.objects.get(id=donation_id)

    except Donation.DoesNotExist:
        return Response(
            {"error": "Donation not found"},
            status=404
        )

    if request.method == 'PUT':

        serializer = DonationSerializer(
            donation,
            data=request.data
        )

        if not serializer.is_valid():
            return Response(serializer.errors, status=400)

        with transaction.atomic():

            old_group = donation.blood_group
            old_units = donation.units

            new_donor_id = serializer.validated_data.get(
                'donor_id', donation.donor_id
            )

            new_group = serializer.validated_data.get(
                'blood_group', old_group
            )

            new_units = serializer.validated_data.get(
                'units', old_units
            )

            new_date = serializer.validated_data.get(
                'donation_date', donation.donation_date
            )

            # DUPLICATE CHECK EXCLUDING CURRENT RECORD
            duplicate = Donation.objects.filter(
                donor_id=new_donor_id,
                blood_group=new_group,
                donation_date=new_date
            ).exclude(
                id=donation.id
            ).exists()

            if duplicate:
                return Response(
                    {
                        "error": "This donor already has a donation record for this date!"
                    },
                    status=400
                )

            inventories = {
                item.blood_group: item
                for item in BloodInventory.objects.select_for_update().filter(
                    blood_group__in=[old_group, new_group]
                ).order_by('blood_group')
            }

            old_inventory = inventories.get(old_group)
            new_inventory = inventories.get(new_group)

            if not old_inventory or not new_inventory:
                return Response(
                    {"error": "Blood inventory record not found"},
                    status=400
                )

            if old_group == new_group:

                difference = new_units - old_units

                if difference < 0 and old_inventory.units < abs(difference):
                    return Response(
                        {
                            "error": "Not enough available units to reduce"
                        },
                        status=400
                    )

                old_inventory.units += difference
                old_inventory.save()

            else:

                if old_inventory.units < old_units:
                    return Response(
                        {
                            "error": "Not enough available units in old blood group"
                        },
                        status=400
                    )

                old_inventory.units -= old_units
                old_inventory.save()

                new_inventory.units += new_units
                new_inventory.save()

            serializer.save()

        return Response(serializer.data)

    elif request.method == 'DELETE':

        with transaction.atomic():

            inventory = BloodInventory.objects.select_for_update().filter(
                blood_group=donation.blood_group
            ).first()

            if not inventory:
                return Response(
                    {"error": "Blood inventory record not found"},
                    status=400
                )

            if inventory.units < donation.units:
                return Response(
                    {
                        "error": "Cannot delete: these blood units may already have been used"
                    },
                    status=400
                )

            inventory.units -= donation.units
            inventory.save()

            donation.delete()

        return Response(
            {"message": "Donation deleted successfully"}
        )


# BLOOD REQUEST LIST - ADMIN AND USER
@api_view(['GET', 'POST', 'PATCH'])
@permission_classes([IsAuthenticated])
def blood_request_list(request):

    if request.method == 'GET':

        if is_admin(request.user):
            requests = BloodRequest.objects.all()
        else:
            requests = BloodRequest.objects.filter(
                user_id=request.user.id
            )

        serializer = BloodRequestSerializer(requests, many=True)
        return Response(serializer.data)

    elif request.method == 'POST':

        serializer = BloodRequestSerializer(data=request.data)

        if serializer.is_valid():

            # User ID and status are controlled by backend
            blood_request = serializer.save(
                user_id=request.user.id,
                status='Pending'
            )

            return Response(
                BloodRequestSerializer(blood_request).data,
                status=201
            )

        return Response(serializer.errors, status=400)

    elif request.method == 'PATCH':

        # Only Admin can approve or reject
        if not is_admin(request.user):
            return admin_permission_error()

        request_id = request.data.get('id')
        new_status = request.data.get('status')

        if not request_id:
            return Response(
                {"error": "Request ID is required"},
                status=400
            )

        if new_status not in ['Approved', 'Rejected']:
            return Response(
                {"error": "Invalid status"},
                status=400
            )

        try:
            with transaction.atomic():

                blood_request = BloodRequest.objects.select_for_update().get(
                    id=request_id
                )

                if blood_request.status != 'Pending':
                    return Response(
                        {"error": "This request is already processed"},
                        status=400
                    )

                if new_status == 'Approved':

                    inventory = BloodInventory.objects.select_for_update().filter(
                        blood_group=blood_request.blood_group
                    ).first()

                    if not inventory:
                        return Response(
                            {"error": "Blood inventory record not found"},
                            status=404
                        )

                    if (
                        inventory.units is None
                        or inventory.units < blood_request.units_required
                    ):
                        return Response(
                            {"error": "Not enough blood units available"},
                            status=400
                        )

                    inventory.units -= blood_request.units_required

                    if inventory.units < 0:
                        return Response(
                            {"error": "Inventory cannot be negative"},
                            status=400
                        )

                    inventory.save()

                blood_request.status = new_status
                blood_request.save()

            return Response({
                "message": f"Request {new_status} successfully",
                "status": blood_request.status
            })

        except BloodRequest.DoesNotExist:
            return Response(
                {"error": "Request not found"},
                status=404
            )


# EDIT AND DELETE BLOOD REQUEST
@api_view(['PUT', 'DELETE'])
@permission_classes([IsAuthenticated])
def blood_request_detail(request, request_id):

    # User can access only their own requests
    queryset = BloodRequest.objects.all()

    if not is_admin(request.user):
        queryset = queryset.filter(user_id=request.user.id)

    try:
        blood_request = queryset.get(id=request_id)

    except BloodRequest.DoesNotExist:
        return Response(
            {"error": "Request not found"},
            status=404
        )

    if request.method == 'DELETE':

        if blood_request.status == 'Approved':
            return Response(
                {
                    "error": "Approved request cannot be deleted because blood units have already been used."
                },
                status=400
            )

        blood_request.delete()

        return Response({
            "message": "Blood Request deleted successfully"
        })

    elif request.method == 'PUT':

        if blood_request.status != 'Pending':
            return Response(
                {"error": "Only Pending requests can be edited"},
                status=400
            )

        serializer = BloodRequestSerializer(
            blood_request,
            data=request.data
        )

        if serializer.is_valid():

            # Keep original owner and status
            serializer.save(
                user_id=blood_request.user_id,
                status=blood_request.status
            )

            return Response(serializer.data)

        return Response(serializer.errors, status=400)


# EDIT AND DELETE DONOR - ADMIN ONLY
@api_view(['PUT', 'DELETE'])
@permission_classes([IsAuthenticated])
def donor_detail(request, donor_id):

    if not is_admin(request.user):
        return admin_permission_error()

    try:
        donor = Donor.objects.get(id=donor_id)

    except Donor.DoesNotExist:
        return Response(
            {"error": "Donor not found"},
            status=404
        )

    if request.method == 'PUT':

        serializer = DonorSerializer(donor, data=request.data)

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)

        return Response(serializer.errors, status=400)

    elif request.method == 'DELETE':

        donor.is_active = False
        donor.save()

        return Response({
            "message": "Donor deactivated successfully"
        })


# USER REGISTRATION
@api_view(['POST'])
@permission_classes([AllowAny])
def register_user(request):

    serializer = RegisterSerializer(data=request.data)

    if serializer.is_valid():
        serializer.save()

        return Response({
            "message": "Registration successful!",
            "username": serializer.data['username']
        }, status=201)

    return Response(serializer.errors, status=400)


# CONTACT MESSAGE API
@api_view(['GET', 'POST'])
@permission_classes([AllowAny])
def contact_message_list(request):

    if request.method == 'POST':

        serializer = ContactMessageSerializer(data=request.data)

        if serializer.is_valid():
            serializer.save()

            return Response({
                "message": "Your message has been sent successfully!"
            }, status=201)

        return Response(serializer.errors, status=400)

    elif request.method == 'GET':

        if not request.user.is_authenticated or not request.user.is_staff:
            return Response(
                {"error": "Only Admin can view contact messages"},
                status=403
            )

        messages = ContactMessage.objects.all().order_by('-created_at')
        serializer = ContactMessageSerializer(messages, many=True)

        return Response(serializer.data)


# GET SECURITY QUESTION
@api_view(['POST'])
@permission_classes([AllowAny])
def get_security_question(request):

    username = request.data.get('username', '').strip()

    try:
        user = User.objects.get(username=username)
        profile = UserSecurityProfile.objects.get(user=user)

        return Response({
            "security_question": profile.get_security_question_display()
        })

    except (User.DoesNotExist, UserSecurityProfile.DoesNotExist):
        return Response({
            "error": "Username not found or security question not set."
        }, status=404)


# RESET PASSWORD
@api_view(['POST'])
@permission_classes([AllowAny])
def reset_password(request):

    username = request.data.get('username', '').strip()
    answer = request.data.get('security_answer', '').strip().casefold()
    new_password = request.data.get('new_password', '')

    try:
        user = User.objects.get(username=username)
        profile = UserSecurityProfile.objects.get(user=user)

    except (User.DoesNotExist, UserSecurityProfile.DoesNotExist):
        return Response({
            "error": "Invalid username or security answer."
        }, status=400)

    if not check_password(answer, profile.security_answer_hash):
        return Response({
            "error": "Incorrect security answer."
        }, status=400)

    if len(new_password) < 8:
        return Response({
            "error": "Password must contain at least 8 characters."
        }, status=400)

    try:
        validate_password(new_password, user)

    except ValidationError as error:
        return Response({
            "error": list(error.messages)
        }, status=400)

    user.set_password(new_password)
    user.save(update_fields=['password'])

    return Response({
        "message": "Password reset successful! You can now Login."
    })
