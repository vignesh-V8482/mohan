from django.shortcuts import render,redirect
from .models import *
from collections import OrderedDict
from django.core.mail import send_mail
from django.http import JsonResponse
from django.utils import timezone
from django.views.decorators.csrf import csrf_exempt
from django.core.mail import EmailMessage
from django.conf import settings


def home(request):
    slides = [
        {"image": "assets/designarena_image.png", "author": "SETHU", "title": "SENIOR DESIGNER", "topic": "PROJECT_1","slug": "branding"},
        {"image": "assets/slide2.jpg", "author": "SETHU", "title": "SENIOR DESIGNER", "topic": "PROJECT_2","slug": "banner design"},
        {"image": "assets/slide3.jpg", "author": "SETHU", "title": "SENIOR DESIGNER", "topic": "PROJECT_3","slug": "visiting card"},
        {"image": "assets/slide4.jpg", "author": "SETHU", "title": "SENIOR DESIGNER", "topic": "PROJECT_4","slug": "posters"},
        {"image": "assets/slide5.jpg", "author": "SETHU", "title": "SENIOR DESIGNER", "topic": "PROJECT_5","slug": "thumbnail"},
        {"image": "assets/slide6.jpg", "author": "SENIOR DESIGNER", "title": "SENIOR DESIGNER", "topic": "PROJECT_6","slug": "logo"},
        {"image": "assets/slide7.jpg", "author": "SETHU", "title": "SENIOR DESIGNER", "topic": "PROJECT_7","slug": "ui-ux"},
    ]

    slides1 = [
    
        {"image": "assets/slide2.jpg", "author": "SETHU", "title": "SENIOR DESIGNER", "topic": "PROJECT_2"},
        {"image": "assets/slide3.jpg", "author": "SETHU", "title": "SENIOR DESIGNER", "topic": "PROJECT_3"},
        {"image": "assets/slide4.jpg", "author": "SETHU", "title": "SENIOR DESIGNER", "topic": "PROJECT_4"},
        {"image": "assets/slide5.jpg", "author": "SETHU", "title": "SENIOR DESIGNER", "topic": "PROJECT_5"},
        {"image": "assets/slide6.jpg", "author": "SENIOR DESIGNER", "title": "SENIOR DESIGNER", "topic": "PROJECT_6"},
        {"image": "assets/slide7.jpg", "author": "SETHU", "title": "SENIOR DESIGNER", "topic": "PROJECT_7"},
        {"image": "assets/slide1.jpg", "author": "SETHU", "title": "SENIOR DESIGNER", "topic": "PROJECT_1"},
    ]

    return render(request, 'home.html',{"slides": slides, "slides1": slides1})

def about(request):
    return render(request, 'about.html')

def animation(request):
    videos = ui.objects.all()
    return render(request, 'animation.html', {'videos': videos})


# def contact_view(request):

#     if request.method == "POST":

#         files = request.FILES.getlist('files')

#         # 🔴 Max 10 files
#         if len(files) > 10:
#             return render(request, "contact.html", {
#                 "error": "Maximum 10 files allowed"
#             })

#         # 🔴 Each ≤ 5 MB
#         for f in files:
#             if f.size > 5 * 1024 * 1024:
#                 return render(request, "contact.html", {
#                     "error": f"{f.name} exceeds 5 MB"
#                 })

#         # ✅ Save contact
#         contact = Contact.objects.create(
#             first_name=request.POST.get("first_name"),
#             last_name=request.POST.get("last_name"),
#             email_id=request.POST.get("email_id"),
#             subject=request.POST.get("subject"),
#             message=request.POST.get("message"),
#             number=request.POST.get("number"),
#         )

#         saved_paths = []

#         # ✅ Save files
#         for f in files:
#             obj = ContactFile.objects.create(contact=contact, file=f)
#             saved_paths.append(obj.file.path)

#         # ✅ Send email with attachments
#         email = EmailMessage(
#             subject=f"New Contact: {contact.subject}",
#             body=f"""
# Name: {contact.first_name} {contact.last_name}
# Email: {contact.email_id}
# Phone: {contact.number}

# Message:
# {contact.message}
# """,
#             to=["contact.griddezign@gmail.com"],
#         )

#         for path in saved_paths:
#             email.attach_file(path)

#         email.send()

#         return render(request, "contact.html", {
#             "success": "Message sent successfully"
#         })

#     return render(request, "contact.html")













def contact_view(request):
    if request.method == 'POST':

                # Save contact info
        try:
            contact = Contact.objects.create(
                first_name=request.POST.get('first_name'),
                last_name=request.POST.get('last_name'),
                email_id=request.POST.get('email_id'),
                subject=request.POST.get('subject'),
                message=request.POST.get('message'),
                number=request.POST.get('number')
            )
        except Exception as e:
            print("ERROR:", e)

    
       

       

        # Save files to DB
        files = request.FILES.getlist('files')
        unique_files = []
        print(files)
        if len(files) > 10:
            return render(request, 'contact.html', {
                'error': 'Maximum 10 files allowed'
            })

        for f in files:
            if f.name not in [u.name for u in unique_files]:
                unique_files.append(f)

        for f in unique_files:
            ContactFile.objects.create(contact_file=contact, file=f)
        # 📧 Create email
        email = EmailMessage(
            subject=f"New Contact: {contact.subject}",
            body=f"""
Name: {contact.first_name} {contact.last_name}
Email: {contact.email_id}
Phone: {contact.number}

Message:
{contact.message}
            """,
            from_email=settings.EMAIL_HOST_USER,
            to=["contact.griddezign@gmail.com"], 
        )

        # 📎 Attach uploaded files
        for f in files:
            f.seek(0)
            email.attach(f.name, f.read(), f.content_type)

        email.send()
        
        # return JsonResponse({"status": "ok"})


    return render(request, 'contact.html')


















def graphical_design(request):
    category_order = [
    'branding',
    'banner design',
    'visiting card',
    'posters',
    'thumbnail',
    'logo',
    'ui-ux',
    'others',
]


    grouped = OrderedDict()

    for cat in category_order:
        qs = ProjectHead.objects.filter(category=cat)
        if qs.exists():
            grouped[cat] = qs
    return render(request, 'graphical_design.html', {'grouped': grouped})

def services(request):
    return render(request, 'services.html')

def Contest_page(request):
    return render(request, 'contest_page.html')
