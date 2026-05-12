"""Vistes de l'API per a Mercat Local."""
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from django.contrib.auth.hashers import make_password, check_password
from .models import User, Product, Review
from .serializers import UserSerializer, ProfileSerializer, ProductSerializer, ReviewSerializer


# POST /api/register - Crear compte d'usuari
class RegisterView(APIView):
    def post(self, request):
        serializer = UserSerializer(data=request.data)
        if serializer.is_valid():
            # Hash de la contrasenya abans de guardar
            serializer.validated_data['password'] = make_password(serializer.validated_data['password'])
            user = serializer.save()
            return Response({
                'id': user.id,
                'message': 'Usuari registrat correctament'
            }, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


# POST /api/login - Autenticar usuari
class LoginView(APIView):
    def post(self, request):
        email = request.data.get('email')
        password = request.data.get('password')

        try:
            user = User.objects.get(email=email)
        except User.DoesNotExist:
            return Response({'error': 'Credencials incorrectes'}, status=status.HTTP_401_UNAUTHORIZED)

        # Verificar contrasenya
        if check_password(password, user.password):
            return Response({
                'id': user.id,
                'name': user.name,
                'email': user.email,
                'role': user.role,
                'city': user.city,
                'message': 'Login correcte'
            })
        return Response({'error': 'Credencials incorrectes'}, status=status.HTTP_401_UNAUTHORIZED)


# GET /api/profile?user_id=X - Obtenir perfil
# PUT /api/profile?user_id=X - Actualitzar perfil
class ProfileView(APIView):
    def get(self, request):
        user_id = request.query_params.get('user_id')
        try:
            user = User.objects.get(id=user_id)
        except User.DoesNotExist:
            return Response({'error': 'Usuari no trobat'}, status=status.HTTP_404_NOT_FOUND)

        serializer = ProfileSerializer(user)
        return Response(serializer.data)

    def put(self, request):
        user_id = request.query_params.get('user_id')
        try:
            user = User.objects.get(id=user_id)
        except User.DoesNotExist:
            return Response({'error': 'Usuari no trobat'}, status=status.HTTP_404_NOT_FOUND)

        # Només es pot editar name, phone, city
        serializer = ProfileSerializer(user, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


# GET /api/products - Llistar tots els productes
# GET /api/products?owner_id=X - Productes d'un venedor
# POST /api/products - Crear producte (només sellers)
class ProductListView(APIView):
    def get(self, request):
        owner_id = request.query_params.get('owner_id')
        if owner_id:
            # Filtrar productes per venedor
            products = Product.objects.filter(owner_id=owner_id)
        else:
            products = Product.objects.all()

        serializer = ProductSerializer(products, many=True)
        return Response(serializer.data)

    def post(self, request):
        serializer = ProductSerializer(data=request.data)
        if serializer.is_valid():
            product = serializer.save()
            return Response(ProductSerializer(product).data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


# GET /api/products/:id - Detall d'un producte
class ProductDetailView(APIView):
    def get(self, request, pk):
        try:
            product = Product.objects.get(id=pk)
        except Product.DoesNotExist:
            return Response({'error': 'Producte no trobat'}, status=status.HTTP_404_NOT_FOUND)

        serializer = ProductSerializer(product)
        return Response(serializer.data)


# GET /api/reviews?store_id=X - Ressenyes d'una botiga
# POST /api/reviews - Crear ressenya
class ReviewListView(APIView):
    def get(self, request):
        store_id = request.query_params.get('store_id')
        if store_id:
            reviews = Review.objects.filter(store_id=store_id).order_by('-fecha')
        else:
            reviews = Review.objects.all().order_by('-fecha')

        serializer = ReviewSerializer(reviews, many=True)
        return Response(serializer.data)

    def post(self, request):
        serializer = ReviewSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
