from django.urls import path
from .views import SignupView, LoginView   # LoginView will be added in Step 8

urlpatterns = [
    path('signup/', SignupView.as_view(), name='signup'),
    path('login/', LoginView.as_view(), name='login'),
]
