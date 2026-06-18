from django.contrib import admin
from django.urls import path
from main import views # Импортируем наши функции из views.py

urlpatterns = [
    path('admin/', admin.site.urls), # Админка
    path('', views.index, name='index'), # http://127.0.0.1:8000/)
    path('index.html', views.index, name='index_html'),
    path('galary.html', views.gallery, name='gallery'),
    path('tuning.html', views.tuning, name='tuning'),
    path('guide.html', views.guide, name='guide'),
    path('registration.html', views.registration, name='registration'),
    path('authorization.html', views.authorization, name='authorization'),
]