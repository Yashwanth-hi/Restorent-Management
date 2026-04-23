from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import *
from .serializers import *
from django.contrib.auth import authenticate

@api_view(['POST'])
def waiter_login(request):
    username = request.data.get("username")
    password = request.data.get("password")

    user = authenticate(username=username, password=password)

    if user and user.role == "waiter":
        return Response({
            "message": "Login successful",
            "user_id": user.id,
            "role": user.role
        })
    return Response({"error": "Invalid credentials"}, status=400)


# 🍔 MENU
@api_view(['GET'])
def menu_list(request):
    menu = Menu.objects.all()
    return Response(MenuSerializer(menu, many=True).data)

@api_view(['POST'])
def bulk_add_menu(request):
    items = request.data
    added = 0

    for item in items:
        exists = Menu.objects.filter(name=item['name']).exists()

        if not exists:
            Menu.objects.create(
                name=item['name'],
                price=item['price'],
                category=item['category']
            )
            added += 1

    return Response({
        "message": f"{added} new items added, duplicates skipped"
    })


# 🪑 TABLES
@api_view(['GET'])
def table_list(request):
    tables = Table.objects.all()
    return Response(TableSerializer(tables, many=True).data)

@api_view(['PUT'])
def update_table(request, id):
    try:
        table = Table.objects.get(id=id)

        table.status = request.data.get('status', table.status)
        table.save()

        return Response({"message": "Table updated successfully"})

    except Table.DoesNotExist:
        return Response({"error": "Table not found"}, status=404)


# 🧾 CREATE ORDER
@api_view(['POST'])
def create_order(request):
    table = Table.objects.get(id=request.data['table_id'])
    items = request.data['items']

    order = Order.objects.create(table=table)
    total = 0

    for item in items:
        menu = Menu.objects.get(id=item['menu_id'])
        subtotal = menu.price * item['quantity']
        total += subtotal

        OrderItem.objects.create(
            order=order,
            menu=menu,
            quantity=item['quantity']
        )

    order.total = total
    order.save()

    table.status = "Occupied"
    table.save()

    return Response({
        "order_id": order.id,
        "total": total
    })
    
@api_view(['PUT'])
def complete_order(request, id): 
    try:
        order = Order.objects.get(id=id)

        order.status = "Completed"
        order.save(update_fields=['status'])

        # ✅ Make table available
        table = order.table
        table.status = "Available"
        table.save(update_fields=['status'])

        return Response({"message": "Order completed"})

    except Order.DoesNotExist:
        return Response({"error": "Order not found"}, status=404)


# 💰 BILL
@api_view(['GET'])
def bill(request, id):
    order = Order.objects.get(id=id)
    items = OrderItem.objects.filter(order=order)

    data = []
    for item in items:
        data.append({
            "name": item.menu.name,
            "qty": item.quantity,
            "price": item.menu.price
        })

    return Response({
        "table": order.table.table_no,
        "items": data,
        "total": order.total
    })