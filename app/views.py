from django.shortcuts import render

def index(request):
    return render(request, 'app/index.html')

def yes_view(request):
    return render(request, 'app/yes.html')

def no_view(request):
    return render(request, 'app/no.html')
