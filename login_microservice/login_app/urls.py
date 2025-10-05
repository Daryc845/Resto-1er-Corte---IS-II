from django.urls import path
from .views import UserRegistrationView, UserAuthView

urlpatterns = [
    path('Createuser', UserRegistrationView.as_view(), name='register_user'),
    path('Authuser', UserAuthView.as_view(), name='authenticate_user'),
]