from django.shortcuts import render, get_object_or_404, redirect
from django.contrib.auth.decorators import login_required
from .models import Article
from django.contrib.auth import authenticate, login, logout
from django.contrib.auth.models import User


def archive(request):
    return render(request, 'archive.html', {
        "posts": Article.objects.all().order_by('-created_date')
    })


def get_article(request, article_id):
    post = get_object_or_404(Article, id=article_id)
    return render(request, 'article.html', {"post": post})


@login_required(login_url='/login/')
def create_post(request):
    if request.method == "POST":
        title = request.POST.get("title", "").strip()
        text = request.POST.get("text", "").strip()
        errors = {}

        if not title or not text:
            errors['general'] = "Не все поля заполнены"
        elif Article.objects.filter(title=title).exists():
            errors['title'] = "Статья с таким названием уже существует"

        if errors:
            return render(request, 'create_post.html', {
                'form': {'title': title, 'text': text},
                'errors': errors
            })

        article = Article.objects.create(
            text=text,
            title=title,
            author=request.user
        )
        return redirect('get_article', article_id=article.id)

    return render(request, 'create_post.html', {})


def register_view(request):
    if request.method == "POST":
        username = request.POST.get("username", "").strip()
        password = request.POST.get("password", "").strip()
        email = request.POST.get("email", "").strip()
        errors = {}

        if not username or not password:
            errors['general'] = "Не все поля заполнены"
        elif User.objects.filter(username=username).exists():
            errors['username'] = "Пользователь с таким именем уже существует"

        if errors:
            return render(request, 'registration.html', {'errors': errors})

        User.objects.create_user(username, email, password)
        return redirect('login_view')

    return render(request, 'registration.html', {})


def login_view(request):
    if request.method == "POST":
        username = request.POST.get("username", "").strip()
        password = request.POST.get("password", "").strip()

        if not username or not password:
            return render(request, 'login.html', {
                'error': "Не все поля заполнены"
            })

        user = authenticate(request, username=username, password=password)
        if user is not None:
            login(request, user)
            return redirect('archive')
        else:
            return render(request, 'login.html', {
                'error': "Нет аккаунта с таким сочетанием логина и пароля"
            })

    return render(request, 'login.html', {})


def logout_view(request):
    logout(request)
    return redirect('archive')
