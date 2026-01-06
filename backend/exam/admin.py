from django.contrib import admin
from .models import Question, Result, Exam, UserProfile

# Register your models here.
admin.site.register(Exam)
admin.site.register(Question)
admin.site.register(Result)
admin.site.register(UserProfile)
