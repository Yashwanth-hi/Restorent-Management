from django.urls import path
from .views import *

urlpatterns = [
    path('waiter-login/', waiter_login),
    path('menu/', menu_list),
    path('menu/bulk/',bulk_add_menu),
    path('tables/', table_list),
    path('tables/<int:id>/', update_table),
    
    path('order/', create_order),
    path('bill/<int:id>/', bill),
    path('orders/<int:id>/complete/', complete_order),
    
    
]