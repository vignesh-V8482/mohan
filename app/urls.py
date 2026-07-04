# myapp/urls.py
from django.urls import path
from .views import *

urlpatterns = [
    path('', home, name='home'),
    path('about/', about, name='about'),
    path('animation/', animation, name='animation'),
    path('contact/', contact_view, name='contact'),
    path('design/', graphical_design, name='graphical_design'),
    path('services/', services, name='services'),
    path('contest/', Contest_page, name='contest_page'),
]