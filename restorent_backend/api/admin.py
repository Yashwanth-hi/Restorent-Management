from django.contrib import admin
from .models import *

admin.site.register(Menu)
admin.site.register(Table)
admin.site.register(Order)
admin.site.register(OrderItem)