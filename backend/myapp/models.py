from django.db import models


# Create your models here.
# TODO: studnet user
class StudentUser(models.Model):
    name = models.CharField(max_Length=50)
    dob = models.DateField()
    # TODO: School should be from a Enum set OR foreign key to university model
    # TODO: Major should be from Enum set OR foreign key to major model
