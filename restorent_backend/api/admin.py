from django.contrib import admin
from .models import *
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin

admin.site.register(Menu)
admin.site.register(Table)
admin.site.register(Order)
admin.site.register(OrderItem)

class UserAdmin(BaseUserAdmin):
    model = User

    # show fields in list
    list_display = ('username', 'email', 'role', 'is_staff')

    # add role field in form
    fieldsets = BaseUserAdmin.fieldsets + (
        ('Role Info', {'fields': ('role',)}),
    )

    add_fieldsets = BaseUserAdmin.add_fieldsets + (
        ('Role Info', {'fields': ('role',)}),
    )

admin.site.register(User, UserAdmin)