from django.contrib import admin
from django.urls import path
from django.conf import settings
from django.conf.urls.static import static
from exam.views import (
    signup,
    get_questions,
    submit_exam,
    get_exam_info,
    get_result,
    get_latest_result,
    get_profile,
)
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/signup/', signup),
    path('api/login/', TokenObtainPairView.as_view()),
    path('api/token/refresh/', TokenRefreshView.as_view()),
    path('api/exam-info/', get_exam_info),
    path('api/questions/', get_questions),
    path('api/submit/', submit_exam),
    path('api/result/<int:result_id>/', get_result),
    path('api/result/latest/', get_latest_result),
    path('api/profile/', get_profile),
]

# Serve media files in development
if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
