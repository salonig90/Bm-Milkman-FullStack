from django.db import models

# Create your models here.
class Subscription(models.Model):
    user = models.ForeignKey('customer.Customer', on_delete=models.CASCADE)
    category = models.ForeignKey('category.Category', on_delete=models.CASCADE)
    product = models.ForeignKey('product.Product', on_delete=models.CASCADE, null=True, blank=True)
    quantity_type = models.CharField(max_length=50, default="1 lit")
    start_date = models.DateField()
    end_date = models.DateField()

    def __str__(self):
        return f"{self.user.name} - {self.category.name}"