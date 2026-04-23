from django.db import models;
from django.contrib.auth.models import AbstractUser


class User(AbstractUser):
    ROLE_CHOICES = (
        ('admin', 'Admin'),
        ('waiter', 'Waiter'),
    )
    role = models.CharField(max_length=10, choices=ROLE_CHOICES)
    
class Menu(models.Model):
    id = models.IntegerField(primary_key=True)
    name = models.CharField(max_length=100)
    price = models.DecimalField(max_digits=10, decimal_places=2)
    category = models.CharField(max_length=50)
    image=models.ImageField(upload_to='menu_images/',max_length=500, null=True,blank=True)

    def __str__(self):
        return self.name


class Table(models.Model):
    table_no = models.PositiveIntegerField(unique=True)
    status = models.CharField(max_length=20, default="Available")

    def __str__(self):
        return f"Table {self.table_no}"


class Order(models.Model):
    table = models.ForeignKey(Table, on_delete=models.CASCADE)
    total = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    status = models.CharField(max_length=20, default="Active")
    created_at = models.DateTimeField(auto_now_add=True)
    
    def save(self, *args,**kwargs):
        super().save(*args,**kwargs)
        
        if self.status.lower()=="active":
            self.table.status="Occupied"
        else:
            self.table.status = "Available"
            
            self.table.save()


class OrderItem(models.Model):
    order = models.ForeignKey(Order, on_delete=models.CASCADE)
    menu = models.ForeignKey(Menu, on_delete=models.CASCADE)
    quantity = models.PositiveIntegerField()