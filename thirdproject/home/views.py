from django.shortcuts import HttpResponse 
def home(request):
    return HttpResponse("<h1>hello,this is home</h1>")


