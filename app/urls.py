from django.urls import path
from .views import index, yes_view, no_view

urlpatterns = [
    path('', index, name='index'),
    path('yes/', yes_view, name='yes'),
    path('no/', no_view, name='no'),
]
