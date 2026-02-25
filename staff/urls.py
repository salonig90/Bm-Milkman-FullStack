from django.urls import path
from .views import StaffListCreateView, StaffDetailView, StaffLoginView

urlpatterns = [
    path('', StaffListCreateView.as_view(), name='staff-list-create'),
    path('<int:pk>/', StaffDetailView.as_view(), name='staff-detail'),
    path('login/', StaffLoginView.as_view(), name='staff-login'),
]
