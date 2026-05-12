"""Models per a l'aplicació Mercat Local."""
from django.db import models


# Model d'usuari amb rols client i seller
class User(models.Model):
    ROLE_CHOICES = [
        ('client', 'Client'),
        ('seller', 'Seller'),
    ]

    name = models.CharField(max_length=100)
    email = models.EmailField(unique=True)
    password = models.CharField(max_length=255)
    phone = models.CharField(max_length=20)
    city = models.CharField(max_length=100)
    role = models.CharField(max_length=10, choices=ROLE_CHOICES, default='client')

    def __str__(self):
        return f"{self.name} ({self.role})"


# Model de producte vinculat a un venedor
class Product(models.Model):
    CATEGORY_CHOICES = [
        ('Fruits', 'Fruits'),
        ('Vegetables', 'Vegetables'),
        ('Dairy', 'Dairy'),
        ('Bakery', 'Bakery'),
    ]

    title = models.CharField(max_length=200)
    description = models.TextField()
    image = models.ImageField(upload_to='products/')
    price = models.DecimalField(max_digits=10, decimal_places=2)
    category = models.CharField(max_length=20, choices=CATEGORY_CHOICES)
    # Relació: un venedor pot tenir molts productes
    owner = models.ForeignKey(User, on_delete=models.CASCADE, related_name='products')
    # La ciutat s'assigna automàticament des de owner.city
    city = models.CharField(max_length=100)

    def save(self, *args, **kwargs):
        # Assignar ciutat automàticament del propietari
        if self.owner:
            self.city = self.owner.city
        super().save(*args, **kwargs)

    def __str__(self):
        return self.title


# Model de ressenya vinculat a una botiga (venedor)
class Review(models.Model):
    estrellas = models.IntegerField()  # 1-5
    comentario = models.TextField()
    fecha = models.DateField(auto_now_add=True)
    # Relació: un venedor pot tenir moltes ressenyes
    store = models.ForeignKey(User, on_delete=models.CASCADE, related_name='reviews')

    def __str__(self):
        return f"Review {self.estrellas} stars - {self.store.name}"
