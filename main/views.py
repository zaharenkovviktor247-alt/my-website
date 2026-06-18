from django.shortcuts import render

# Отображение главной страницы
def index(request):
    return render(request, 'index.html')

# Отображение галереи
def gallery(request):
    return render(request, 'galary.html')

# Отображение выбора тюнинга
def tuning(request):
    return render(request, 'tuning.html')

# Отображение статьи-руководства
def guide(request):
    return render(request, 'guide.html')

# Отображение регистрации
def registration(request):
    return render(request, 'registration.html')

# Отображение авторизации
def authorization(request):
    return render(request, 'authorization.html')