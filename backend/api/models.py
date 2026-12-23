from django.db import models
from django.conf import settings

class Donor(models.Model):
    id = models.AutoField(primary_key=True)
    name = models.CharField(max_length=100)
    age = models.IntegerField(null=True, blank=True)
    gender = models.CharField(max_length=10, null=True, blank=True)
    blood_group = models.CharField(max_length=5, null=True, blank=True)
    phone = models.CharField(max_length=15, null=True, blank=True)
    email = models.EmailField(max_length=100, null=True, blank=True)
    address = models.TextField(null=True, blank=True)
    is_active = models.BooleanField(default=True)
    user_id = models.IntegerField(null=True, blank=True)

    class Meta:
        db_table = 'donors'
        managed = False


class BloodInventory(models.Model):
    id = models.AutoField(primary_key=True)
    blood_group = models.CharField(max_length=5)
    units = models.IntegerField(default=0, null=True, blank=True)

    class Meta:
        db_table = 'blood_inventory'
        managed = False

    def __str__(self):
        return self.blood_group
        

class Donation(models.Model):
    id = models.AutoField(primary_key=True)
    donor_id = models.IntegerField(null=True, blank=True)
    blood_group = models.CharField(max_length=5, null=True, blank=True)
    units = models.IntegerField()
    donation_date = models.DateField(null=True, blank=True)

    class Meta:
        db_table = 'donations'
        managed = False

    def __str__(self):
        return self.blood_group


class BloodRequest(models.Model):
    id = models.AutoField(primary_key=True)
    patient_name = models.CharField(max_length=100)
    blood_group = models.CharField(max_length=5)
    units_required = models.IntegerField()
    hospital_name = models.CharField(
        max_length=150, null=True, blank=True
    )
    contact_number = models.CharField(
        max_length=15, null=True, blank=True
    )
    request_date = models.DateField(null=True, blank=True)
    status = models.CharField(
        max_length=20, default='Pending', null=True, blank=True
    )

    class Meta:
        db_table = 'blood_requests'
        managed = False

    def __str__(self):
        return self.patient_name

class ContactMessage(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField()
    subject = models.CharField(max_length=200)
    message = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'contact_messages'

    def __str__(self):
        return self.name
        
class UserSecurityProfile(models.Model):

    SECURITY_QUESTIONS = [
        ("city", "What is your favourite city?"),
        ("school", "What was your first school name?"),
        ("friend", "What is your childhood friend's name?"),
        ("food", "What is your favourite food?"),
    ]

    user = models.OneToOneField(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE
    )

    security_question = models.CharField(
        max_length=20,
        choices=SECURITY_QUESTIONS
    )

    security_answer_hash = models.CharField(max_length=255)

    class Meta:
        db_table = 'user_security_profiles'

    def __str__(self):
        return self.user.username
