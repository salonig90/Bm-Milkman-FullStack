from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status, permissions
from django.shortcuts import get_object_or_404
from .models import Staff
from .serializers import StaffSerializer
from .auth import create_token, StaffTokenAuthentication

class StaffListCreateView(APIView):
    authentication_classes = [StaffTokenAuthentication]
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        staff = Staff.objects.all()
        serializer = StaffSerializer(staff, many=True)
        return Response(serializer.data)

    def post(self, request):
        data = request.data
        print("line33", data)
        serializer = StaffSerializer(data=data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class StaffDetailView(APIView):
    authentication_classes = [StaffTokenAuthentication]
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request, pk):
        staff = get_object_or_404(Staff, pk=pk)
        serializer = StaffSerializer(staff)
        return Response(serializer.data)

    def put(self, request, pk):
        staff = get_object_or_404(Staff, pk=pk)
        serializer = StaffSerializer(staff, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def delete(self, request, pk):
        staff = get_object_or_404(Staff, pk=pk)
        staff.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)

class StaffLoginView(APIView):
    def post(self, request):
        data = request.data
        email = data.get('email')
        password = data.get('password')
        staff = get_object_or_404(Staff, email=email)
        
        # Simple string comparison since password is stored as plain text
        if staff.password == password:
            token = create_token(staff)
            serializer = StaffSerializer(staff)
            return Response({
                'message': 'Login successful',
                'token': token,
                'staff': serializer.data
            }, status=status.HTTP_200_OK)
        return Response({'message': 'Invalid credentials'}, status=status.HTTP_401_UNAUTHORIZED)