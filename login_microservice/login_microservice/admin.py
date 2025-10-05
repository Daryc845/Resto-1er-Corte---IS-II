from django.contrib import admin
from .models import Users

# Registrar el modelo para que aparezca en el Panel Admin
admin.site.register(Users)