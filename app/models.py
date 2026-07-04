from django.db import models

# Create your models here.

def projecthead_upload_path(instance, filename):
    return f"projects/{instance.category}/{filename}"
def project_upload_path(instance, filename):
    return f"projects/{instance.project.category}/{filename}"
def ui_upload_path(instance, filename):
    return f"ui/{instance.project_name}/{filename}"
def contact_file_upload_path(instance, filename):
    return f"contact_files/{instance.contact.first_name}/{filename}"

class ProjectHead(models.Model):
    CATEGORY_CHOICES = [
    ('logo','Logo'),
    ('thumbnail','Thumbnail'),
    ('posters','Posters'),
    ('branding','Branding'),
    ('visiting card','Visiting Card'),
    ('banner design','Banner Design'),
    ('ui-ux','UI-UX'),
    ('others','Others')
]
    title=models.CharField(max_length=250,null=True,blank=True,unique=True)
    category=models.CharField(max_length=100,choices=CATEGORY_CHOICES,default='others')
    main_image= models.ImageField(
        upload_to=projecthead_upload_path,
        blank=True,
        null=True
    )

    def __str__(self):
        return self.title + " " + self.category
    
    
class Project(models.Model):
    project=models.ForeignKey(ProjectHead,related_name='images',on_delete=models.CASCADE)
    project_name=models.CharField(max_length=250,null=True,blank=True)
    project_image= models.ImageField(
        upload_to=project_upload_path,
        blank=True,
        null=True
    )
    description=models.CharField(max_length=300,null=True,blank=True,)

    def __str__(self):
        return f'Image for {self.project}'
    

class ui(models.Model):
    project_name=models.CharField(max_length=250,null=True,blank=True)
    video_file= models.FileField(
        upload_to=ui_upload_path,
        blank=True,
        null=True
    )
    thumbnail= models.ImageField(
        upload_to=ui_upload_path,
        blank=True,
        null=True
    )

    def __str__(self):
        return f'Video for {self.project_name}'



class Contact(models.Model):
    first_name = models.CharField(max_length=100,null=True, blank=True)
    last_name = models.CharField(max_length=100,null=True, blank=True)
    email_id = models.EmailField(null=True, blank=True)
    subject = models.CharField(max_length=100 ,null=True, blank=True)
    message = models.TextField(null=True, blank=True)
    number = models.CharField(max_length=15,null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True, null=True, blank=True)

    def __str__(self):
        return f"{self.first_name} {self.last_name}"


class ContactFile(models.Model):

    contact_file = models.ForeignKey(Contact, on_delete=models.CASCADE, related_name='files')
    file = models.FileField(upload_to='contact_files/', null=True, blank=True)
