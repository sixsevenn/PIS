from django.shortcuts import render, get_object_or_404, redirect
from django.contrib.auth.decorators import login_required
from .models import Article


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

