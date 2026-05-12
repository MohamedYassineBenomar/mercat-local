"""URL configuration per a l'API."""
from django.urls import path
from .views import RegisterView, LoginView, ProfileView, ProductListView, ProductDetailView, ReviewListView

urlpatterns = [
    # Auth endpoints (Yassin)
    path('register', RegisterView.as_view(), name='register'),
    path('login', LoginView.as_view(), name='login'),
    path('profile', ProfileView.as_view(), name='profile'),

    # Product endpoints (Adam)
    path('products', ProductListView.as_view(), name='product-list'),
    path('products/<int:pk>', ProductDetailView.as_view(), name='product-detail'),

    # Review endpoints (Adam)
    path('reviews', ReviewListView.as_view(), name='review-list'),
]
