from django.contrib import admin
from .models import *

# Register your models here.

class ProjectImageInline(admin.TabularInline):
    model = Project
    extra = 1
    

@admin.register(ProjectHead)
class ProjectAdmin(admin.ModelAdmin):
    list_display = ("title", "category")
    inlines = [ProjectImageInline]

@admin.register(ui)
class uiAdmin(admin.ModelAdmin):
    list_display = ("project_name",)