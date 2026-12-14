"""Start the stock Django admin on loopback with an isolated test database."""
import os
import secrets
from tempfile import TemporaryDirectory

import django
from django.conf import settings

with TemporaryDirectory() as tmp:
    settings.configure(
        SECRET_KEY=secrets.token_hex(32),
        DEBUG=True, ALLOWED_HOSTS=["127.0.0.1"], ROOT_URLCONF=__name__,
        STATIC_URL="/static/", LANGUAGE_CODE="en-us",
        DATABASES={"default": {"ENGINE": "django.db.backends.sqlite3",
                               "NAME": os.path.join(tmp, "lab.sqlite3")}},
        INSTALLED_APPS=["django.contrib." + app for app in
                        ["admin", "auth", "contenttypes", "sessions", "messages", "staticfiles"]],
        MIDDLEWARE=["django.contrib.sessions.middleware.SessionMiddleware",
                    "django.middleware.csrf.CsrfViewMiddleware",
                    "django.contrib.auth.middleware.AuthenticationMiddleware",
                    "django.contrib.messages.middleware.MessageMiddleware"],
        TEMPLATES=[{"BACKEND": "django.template.backends.django.DjangoTemplates",
                    "APP_DIRS": True, "OPTIONS": {"context_processors": [
                        "django.template.context_processors.request",
                        "django.contrib.auth.context_processors.auth",
                        "django.contrib.messages.context_processors.messages"]}}],
    )
    django.setup()
    from django.contrib import admin
    from django.contrib.auth.models import User, Group
    from django.core.management import call_command
    from django.urls import path

    urlpatterns = [path("admin/", admin.site.urls)]
    call_command("migrate", verbosity=0)
    User.objects.create_superuser("tester", password=os.environ["LAB_PASSWORD"])
    for name in ["Editors", "Managers"]:
        Group.objects.create(name=name)
    call_command("runserver", "127.0.0.1:8765", use_reloader=False)
