from django.db import models 
from django.contrib.auth.models import User

class UserProfile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='profile')
    full_name = models.CharField(max_length=255)
    email = models.EmailField()
    phone_number = models.CharField(max_length=20)
    id_card_front = models.ImageField(upload_to='id_cards/', null=True, blank=True)
    id_card_back = models.ImageField(upload_to='id_cards/', null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user.username} - {self.full_name}"

class Exam(models.Model):
    name = models.CharField(max_length=255)
    duration_minutes = models.IntegerField(default=60)  # Exam duration in minutes
    
    def __str__(self):
        return self.name

class Question(models.Model):
    exam = models.ForeignKey(Exam, on_delete=models.CASCADE, related_name='questions', null=True, blank=True)
    question = models.CharField(max_length=255)
    option_a = models.CharField(max_length=100)
    option_b = models.CharField(max_length=100)
    option_c = models.CharField(max_length=100)
    option_d = models.CharField(max_length=100)
    # Single-correct answer (for simple questions)
    correct_answer = models.CharField(max_length=1)  # A, B, C, D
    # Multiple-answer support
    is_multiple = models.BooleanField(default=False)
    # Store list of correct options e.g. ["A", "C"]
    correct_answers = models.JSONField(default=list, blank=True)

    def __str__(self):
        return self.question

class Result(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    exam = models.ForeignKey(Exam, on_delete=models.CASCADE, null=True, blank=True)
    score = models.IntegerField()
    total_questions = models.IntegerField()
    percentage = models.FloatField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user.username} - {self.score}/{self.total_questions}"
