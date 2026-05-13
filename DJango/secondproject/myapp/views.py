from django.shortcuts import render
from django.http import HttpResponse

#def home(request):
   # return(HttpResponse("hello,student"))
# Create your views here.
def home(request):
    return render(request,'myapp/home.html')

