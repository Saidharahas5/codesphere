import { DjangoInterviewQuestion } from './djangoInterviewQuestions';

export const DJANGO_QUESTIONS_PART_2: DjangoInterviewQuestion[] = [
  // ==========================================
  // ROUND 4: Migrations — Repeated Questions ⭐⭐⭐
  // ==========================================
  {
    id: 'dj_mig_1',
    round: 4,
    roundTitle: 'Round 4 — Migrations',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What are migrations in Django?',
    expectedKeypoints: [
      'Django’s system for propagating model changes into database schema',
      'Acts as Git / version control for database schemas',
      'Stored as Python files in the migrations/ folder of each app',
    ],
    modelAnswer:
      'Migrations are Django’s way of propagating changes you make to your models (adding fields, deleting models, changing constraints) into your database schema. They act as version control for your database, creating Python files in each app’s `migrations/` directory.',
  },
  {
    id: 'dj_mig_2',
    round: 4,
    roundTitle: 'Round 4 — Migrations',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Why are migrations used?',
    expectedKeypoints: [
      'Automates schema evolution without manual SQL DDL commands',
      'Maintains consistent database structure across development, staging, and production',
      'Provides reversible rollback capability',
      'Tracks schema history in team version control',
    ],
    modelAnswer:
      'Migrations allow developers to modify database schemas declaratively in Python rather than writing manual SQL scripts. They ensure that all team members and deployment environments have identical database structures that evolve predictably over time.',
  },
  {
    id: 'dj_mig_3',
    round: 4,
    roundTitle: 'Round 4 — Migrations',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is makemigrations?',
    expectedKeypoints: [
      'Command: python manage.py makemigrations',
      'Inspects current models.py and compares with existing migrations',
      'Creates new migration Python files (does NOT touch the database)',
    ],
    modelAnswer:
      '`makemigrations` inspects your model definitions in `models.py`, detects new changes since the last migration, and writes new migration recipe files (e.g., `0002_add_field.py`). It does not modify the database itself.',
  },
  {
    id: 'dj_mig_4',
    round: 4,
    roundTitle: 'Round 4 — Migrations',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is migrate?',
    expectedKeypoints: [
      'Command: python manage.py migrate',
      'Executes pending migration scripts against the actual database',
      'Records applied migrations in django_migrations table',
    ],
    modelAnswer:
      '`migrate` reads all unapplied migration files and executes the appropriate SQL statements on your database to synchronize the database schema with your models. It records which migrations have run in the `django_migrations` table.',
  },
  {
    id: 'dj_mig_5',
    round: 4,
    roundTitle: 'Round 4 — Migrations',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Difference between makemigrations and migrate? ⭐',
    expectedKeypoints: [
      'makemigrations prepares the migration blueprint (creates Python files in migrations/)',
      'migrate executes that blueprint (runs SQL DDL commands against the database)',
      'makemigrations does not modify the database; migrate does',
    ],
    modelAnswer:
      '`makemigrations` creates the migration files based on changes detected in your models. `migrate` applies those migration files to the database, altering tables and schema in SQL. In short: `makemigrations` generates the plan; `migrate` executes it.',
  },
  {
    id: 'dj_mig_6',
    round: 4,
    roundTitle: 'Round 4 — Migrations',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is sqlmigrate?',
    expectedKeypoints: [
      'Command: python manage.py sqlmigrate <app_name> <migration_number>',
      'Prints the exact SQL statements that a migration will execute without applying them',
      'Crucial for DBA reviews and production safety audits',
    ],
    modelAnswer:
      '`sqlmigrate` outputs the raw SQL statements that Django would execute for a specific migration. It is used to inspect and verify SQL queries before applying changes to production databases.',
  },
  {
    id: 'dj_mig_7',
    round: 4,
    roundTitle: 'Round 4 — Migrations',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is showmigrations?',
    expectedKeypoints: [
      'Command: python manage.py showmigrations',
      'Lists all apps, their migration files, and status ([X] for applied, [ ] for unapplied)',
    ],
    modelAnswer:
      '`showmigrations` lists all migrations in the project and indicates their current status with `[X]` for applied and `[ ]` for unapplied migrations.',
  },
  {
    id: 'dj_mig_8',
    round: 4,
    roundTitle: 'Round 4 — Migrations',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'How do you undo or rollback a migration in Django?',
    expectedKeypoints: [
      'Run python manage.py migrate <app_name> <target_migration_number>',
      'To revert all migrations in an app: python manage.py migrate <app_name> zero',
      'Django executes unapply SQL operations',
    ],
    modelAnswer:
      'To roll back a migration, run `python manage.py migrate <app_name> <previous_migration_name>`. Django will execute the reverse operations. To rollback all migrations for an app, use `python manage.py migrate <app_name> zero`.',
  },
  {
    id: 'dj_mig_9',
    round: 4,
    roundTitle: 'Round 4 — Migrations',
    category: 'Technical',
    difficulty: 'Hard',
    question: 'What causes migration conflicts and how do you resolve them?',
    expectedKeypoints: [
      'Occurs when two developers branch from the same migration and create new ones',
      'Error: Conflicting migrations detected',
      'Resolution command: python manage.py makemigrations --merge',
      'Creates a merge migration joining both branch heads',
    ],
    modelAnswer:
      'Migration conflicts occur when different Git branches add migrations with the same parent. Django warns that conflicting migrations exist. You resolve this by running `python manage.py makemigrations --merge`, which creates a merge migration linking both branches.',
  },

  // ==========================================
  // ROUND 5: Views, URLs & Routing
  // ==========================================
  {
    id: 'dj_view_1',
    round: 5,
    roundTitle: 'Round 5 — Views, URLs & Routing',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is a View in Django?',
    expectedKeypoints: [
      'Python function or class that receives an HttpRequest and returns an HttpResponse',
      'Coordinates business logic between models and presentation templates / JSON',
    ],
    modelAnswer:
      'A View is a callable Python function or class that accepts an `HttpRequest` object as its first argument and returns an `HttpResponse` object. It executes the core business logic of an endpoint.',
  },
  {
    id: 'dj_view_2',
    round: 5,
    roundTitle: 'Round 5 — Views, URLs & Routing',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'Difference between Function-Based Views (FBV) and Class-Based Views (CBV)?',
    expectedKeypoints: [
      'FBV: Simple, explicit, uses Python functions, straightforward control flow',
      'CBV: Object-oriented, code reuse via inheritance, built-in generic views (ListView, DetailView, CreateView)',
      'CBVs require .as_view() in urls.py',
    ],
    modelAnswer:
      'Function-Based Views (FBVs) are simple and explicit Python functions, ideal for custom or straightforward logic. Class-Based Views (CBVs) leverage OOP inheritance to avoid boilerplate, providing built-in generic views like `ListView` and `DetailView`.',
  },
  {
    id: 'dj_view_3',
    round: 5,
    roundTitle: 'Round 5 — Views, URLs & Routing',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is HttpResponse?',
    expectedKeypoints: [
      'Fundamental response class in django.http',
      'Carries HTTP body, status code (e.g. 200), and content type (e.g. text/html)',
    ],
    modelAnswer:
      '`HttpResponse` is the basic response object returned by views. It contains the response body content (strings, byte arrays), HTTP status code, and response headers.',
  },
  {
    id: 'dj_view_4',
    round: 5,
    roundTitle: 'Round 5 — Views, URLs & Routing',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is render()?',
    expectedKeypoints: [
      'Shortcut function in django.shortcuts',
      'Combines a template with a context dictionary and returns an HttpResponse',
      'Syntax: render(request, "template.html", context)',
    ],
    modelAnswer:
      '`render()` is a shortcut function that takes the request, a template name, and an optional context dictionary, compiles the template with data, and returns an `HttpResponse` with the rendered HTML.',
  },
  {
    id: 'dj_view_5',
    round: 5,
    roundTitle: 'Round 5 — Views, URLs & Routing',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is redirect()?',
    expectedKeypoints: [
      'Shortcut in django.shortcuts that returns an HttpResponseRedirect',
      'Accepts model instance, view name, or URL string',
      'Returns HTTP 302 (or 301 if permanent=True)',
    ],
    modelAnswer:
      '`redirect()` returns an `HttpResponseRedirect` to a specified URL, view name, or model instance. It is typically used after successful POST requests (Post/Redirect/Get pattern).',
  },
  {
    id: 'dj_view_6',
    round: 5,
    roundTitle: 'Round 5 — Views, URLs & Routing',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is JsonResponse?',
    expectedKeypoints: [
      'Subclass of HttpResponse that serializes data to JSON',
      'Sets Content-Type: application/json',
      'safe parameter defaults to True (requires dict)',
    ],
    modelAnswer:
      '`JsonResponse` is an `HttpResponse` subclass that automatically serializes Python dictionaries or lists into JSON format and sets the `Content-Type` header to `application/json`.',
  },
  {
    id: 'dj_view_7',
    round: 5,
    roundTitle: 'Round 5 — Views, URLs & Routing',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What are URL patterns in urls.py?',
    expectedKeypoints: [
      'List named urlpatterns containing path() or re_path() instances',
      'Matched in top-down sequential order',
    ],
    modelAnswer:
      'URL patterns are entries inside the `urlpatterns` list in `urls.py`. Django compares the requested URL path sequentially against these patterns to route requests to the correct view.',
  },
  {
    id: 'dj_view_8',
    round: 5,
    roundTitle: 'Round 5 — Views, URLs & Routing',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is path() and re_path()?',
    expectedKeypoints: [
      'path(): Uses simplified route string with path converters (<int:id>, <slug:slug>)',
      're_path(): Uses complex regular expressions for URL matching',
    ],
    modelAnswer:
      '`path()` matches standard route strings with built-in converters (e.g. `path("post/<int:id>/", view)`). `re_path()` is used when regex matching is needed for custom URL formats.',
  },
  {
    id: 'dj_view_9',
    round: 5,
    roundTitle: 'Round 5 — Views, URLs & Routing',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is include() in urls.py?',
    expectedKeypoints: [
      'Enables modular URL routing by including app-level urls.py files',
      'Example: path("api/", include("api.urls"))',
      'Encourages decoupled, reusable applications',
    ],
    modelAnswer:
      '`include()` allows the project’s root `urls.py` to reference application-level `urls.py` modules. This keeps URL routing clean and modular across different apps.',
  },
  {
    id: 'dj_view_10',
    round: 5,
    roundTitle: 'Round 5 — Views, URLs & Routing',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'How do you pass parameters in a URL?',
    expectedKeypoints: [
      'Using path converters: <type:name> (e.g., <int:pk>, <str:username>, <slug:slug>)',
      'Passed as keyword arguments directly to the view function/class',
    ],
    modelAnswer:
      'You pass parameters using angle brackets in `path()` with a converter and variable name, such as `path("users/<int:user_id>/", user_detail)`. The view function receives `user_id` as a keyword argument.',
  },
  {
    id: 'dj_view_11',
    round: 5,
    roundTitle: 'Round 5 — Views, URLs & Routing',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is the name parameter in path()? What is reverse() and {% url %}?',
    expectedKeypoints: [
      'name provides a unique identifier for URL reversing',
      'Prevents hardcoding URLs in templates and views',
      'reverse("name", args=[...]) in Python code, {% url "name" %} in templates',
    ],
    modelAnswer:
      'The `name` argument assigns an identifier to a URL pattern for reverse resolution. Using `reverse("profile", args=[user.id])` in Python or `{% url "profile" user.id %}` in templates eliminates hardcoded URL strings.',
  },
  {
    id: 'dj_view_12',
    round: 5,
    roundTitle: 'Round 5 — Views, URLs & Routing',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is get_object_or_404()?',
    expectedKeypoints: [
      'Shortcut in django.shortcuts',
      'Calls Model.objects.get() and raises Http404 exception if DoesNotExist occurs',
      'Eliminates repetitive try/except blocks in views',
    ],
    modelAnswer:
      '`get_object_or_404()` attempts to retrieve an object matching query parameters. If the object does not exist, it automatically raises an `Http404` exception instead of letting `DoesNotExist` crash the view.',
  },

  // ==========================================
  // ROUND 6: Django Templates & DTL
  // ==========================================
  {
    id: 'dj_tmpl_1',
    round: 6,
    roundTitle: 'Round 6 — Django Templates & DTL',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is Django Template Language (DTL)?',
    expectedKeypoints: [
      'Built-in template engine for rendering dynamic HTML',
      'Designed to keep presentation logic decoupled from business logic',
      'Uses variables {{ }}, tags {% %}, and filters |',
    ],
    modelAnswer:
      'The Django Template Language (DTL) is Django’s built-in templating system. It allows developers to output dynamic values into HTML using variables, control logic using tags, and transform data using filters.',
  },
  {
    id: 'dj_tmpl_2',
    round: 6,
    roundTitle: 'Round 6 — Django Templates & DTL',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What are template variables {{ }}?',
    expectedKeypoints: [
      'Double curly braces syntax: {{ variable }}',
      'Outputs value passed from view context dictionary',
      'Supports dot notation for dictionary lookups, attribute lookups, and method calls',
    ],
    modelAnswer:
      'Template variables output data passed from the view context using `{{ variable_name }}`. Dot notation (`{{ user.profile.bio }}`) is used to access object attributes, dictionary keys, or method return values.',
  },
  {
    id: 'dj_tmpl_3',
    round: 6,
    roundTitle: 'Round 6 — Django Templates & DTL',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What are template tags {% %}?',
    expectedKeypoints: [
      'Curly brace percent syntax: {% tag %}',
      'Executes logic such as loops ({% for %}), conditions ({% if %}), and URL resolution ({% url %})',
    ],
    modelAnswer:
      'Template tags perform control logic inside templates using `{% tag %}` syntax. Common tags include `{% for %}`, `{% if %}`, `{% block %}`, `{% extends %}`, and `{% csrf_token %}`.',
  },
  {
    id: 'dj_tmpl_4',
    round: 6,
    roundTitle: 'Round 6 — Django Templates & DTL',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What are template filters |? Give examples.',
    expectedKeypoints: [
      'Pipes output through formatting functions: {{ value|filter }}',
      'Examples: {{ name|lower }}, {{ date|date:"Y-m-d" }}, {{ text|truncatewords:20 }}, {{ list|length }}',
    ],
    modelAnswer:
      'Template filters modify or format variable output using the pipe `|` symbol. Examples include `{{ title|title }}`, `{{ date|date:"M d, Y" }}`, `{{ text|truncatewords:30 }}`, and `{{ items|length }}`.',
  },
  {
    id: 'dj_tmpl_5',
    round: 6,
    roundTitle: 'Round 6 — Django Templates & DTL',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is template inheritance?',
    expectedKeypoints: [
      'DRY principle for HTML templates',
      'Base skeleton layout (base.html) with customizable content blocks',
      'Child templates extend base and override specific blocks',
    ],
    modelAnswer:
      'Template inheritance allows you to create a parent `base.html` skeleton containing shared elements (headers, navigation, footers), and define blocks that child templates override.',
  },
  {
    id: 'dj_tmpl_6',
    round: 6,
    roundTitle: 'Round 6 — Django Templates & DTL',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is {% extends %}?',
    expectedKeypoints: [
      'Must be the first tag in a child template',
      'Specifies which parent template to inherit from (e.g., {% extends "base.html" %})',
    ],
    modelAnswer:
      '`{% extends "base.html" %}` tells the template engine that the current template inherits structure and layout from the specified parent template. It must be the first tag in the file.',
  },
  {
    id: 'dj_tmpl_7',
    round: 6,
    roundTitle: 'Round 6 — Django Templates & DTL',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is {% block %}?',
    expectedKeypoints: [
      'Defines a placeholder section that child templates can override',
      'Syntax: {% block content %} ... {% endblock %}',
    ],
    modelAnswer:
      '`{% block name %}` defines a placeholder region in a parent template that child templates can populate with unique markup, such as `{% block content %}` and `{% block title %}`.',
  },
  {
    id: 'dj_tmpl_8',
    round: 6,
    roundTitle: 'Round 6 — Django Templates & DTL',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is {% include %}?',
    expectedKeypoints: [
      'Embeds another template fragment directly into the current template',
      'Useful for reusable components like navbar, pagination, or cards',
    ],
    modelAnswer:
      '`{% include "partials/navbar.html" %}` loads and renders a partial template directly into the current template. It is ideal for reusable UI components.',
  },
  {
    id: 'dj_tmpl_9',
    round: 6,
    roundTitle: 'Round 6 — Django Templates & DTL',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is {% static %} and how do you handle static files?',
    expectedKeypoints: [
      'Loads static asset URLs (CSS, JS, images)',
      'Requires {% load static %} at top of template',
      'Configured via STATIC_URL, STATICFILES_DIRS, and STATIC_ROOT in settings.py',
    ],
    modelAnswer:
      '`{% static "css/style.css" %}` generates the absolute URL for static files. Templates must include `{% load static %}` at the top, and settings must configure `STATIC_URL` and `STATICFILES_DIRS`. In production, `collectstatic` gathers files into `STATIC_ROOT`.',
  },
  {
    id: 'dj_tmpl_10',
    round: 6,
    roundTitle: 'Round 6 — Django Templates & DTL',
    category: 'Technical',
    difficulty: 'Hard',
    question: 'What is a context processor in Django?',
    expectedKeypoints: [
      'Python function that takes request and returns a dictionary',
      'Injected into every template context automatically',
      'Configured in TEMPLATES OPTIONS context_processors in settings.py',
    ],
    modelAnswer:
      'A context processor is a Python function that takes the current `request` and returns a dictionary. Its contents are automatically merged into the context of every rendered template across the entire project (e.g., `request`, `user`, cart items).',
  },

  // ==========================================
  // ROUND 7: Forms & Authentication
  // ==========================================
  {
    id: 'dj_form_1',
    round: 7,
    roundTitle: 'Round 7 — Forms & Authentication',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is a Django Form?',
    expectedKeypoints: [
      'Subclasses django.forms.Form',
      'Handles HTML form generation, data parsing, and server-side validation',
      'Prevents malicious inputs and cleans data',
    ],
    modelAnswer:
      'A Django Form is a Python class subclassing `forms.Form`. It handles rendering HTML form widgets, parsing incoming POST data, enforcing validation rules, and converting valid input into Python datatypes.',
  },
  {
    id: 'dj_form_2',
    round: 7,
    roundTitle: 'Round 7 — Forms & Authentication',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is a ModelForm?',
    expectedKeypoints: [
      'Subclasses django.forms.ModelForm',
      'Automatically generates form fields based on a model definition',
      'Meta class specifies model and fields',
    ],
    modelAnswer:
      'A `ModelForm` is a specialized form subclassing `forms.ModelForm` that automatically maps form fields directly to fields in a database model. You define `model` and `fields` in its inner `Meta` class.',
  },
  {
    id: 'dj_form_3',
    round: 7,
    roundTitle: 'Round 7 — Forms & Authentication',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Difference between Form and ModelForm?',
    expectedKeypoints: [
      'Form: General-purpose, fields defined manually, not bound directly to database',
      'ModelForm: Directly mirrors a model schema, can save data directly with form.save()',
    ],
    modelAnswer:
      'A standard `Form` is general-purpose where fields and types are specified manually (useful for search filters or contact forms). A `ModelForm` is directly tied to a model, auto-generates fields, and can save directly to the database via `.save()`.',
  },
  {
    id: 'dj_form_4',
    round: 7,
    roundTitle: 'Round 7 — Forms & Authentication',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is is_valid()?',
    expectedKeypoints: [
      'Executes form validation routines',
      'Populates form.cleaned_data if valid and returns True',
      'Populates form.errors if invalid and returns False',
    ],
    modelAnswer:
      '`form.is_valid()` executes all validation logic for each form field and custom clean methods. It returns `True` and populates `form.cleaned_data` if validation passes, or `False` and populates `form.errors`.',
  },
  {
    id: 'dj_form_5',
    round: 7,
    roundTitle: 'Round 7 — Forms & Authentication',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is cleaned_data?',
    expectedKeypoints: [
      'Dictionary on bound form instance',
      'Contains validated and normalized Python values after form.is_valid() passes',
    ],
    modelAnswer:
      '`cleaned_data` is a dictionary containing validated, sanitized, and type-converted form data accessible after `form.is_valid()` returns `True`.',
  },
  {
    id: 'dj_form_6',
    round: 7,
    roundTitle: 'Round 7 — Forms & Authentication',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is CSRF and why is {% csrf_token %} required?',
    expectedKeypoints: [
      'Cross-Site Request Forgery attack prevention',
      '{% csrf_token %} generates hidden token verified by CsrfViewMiddleware on POST requests',
    ],
    modelAnswer:
      'CSRF attacks trick authenticated users into submitting unauthorized requests. Django requires `{% csrf_token %}` inside POST forms to send a unique security token matching the user’s session cookie, verified by `CsrfViewMiddleware`.',
  },
  {
    id: 'dj_form_7',
    round: 7,
    roundTitle: 'Round 7 — Forms & Authentication',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is the built-in Django User model?',
    expectedKeypoints: [
      'Provided in django.contrib.auth.models.User',
      'Fields: username, password (hashed), email, first_name, last_name, is_staff, is_active, is_superuser',
    ],
    modelAnswer:
      'The built-in `User` model is the core of Django’s authentication system. It includes standard fields like `username`, `password` (securely hashed), `email`, `is_staff`, and methods for checking permissions.',
  },
  {
    id: 'dj_form_8',
    round: 7,
    roundTitle: 'Round 7 — Forms & Authentication',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'How do you create a superuser?',
    expectedKeypoints: [
      'Command: python manage.py createsuperuser',
      'Prompts for username, email, and password',
      'Sets is_staff=True and is_superuser=True',
    ],
    modelAnswer:
      'Run `python manage.py createsuperuser` in the terminal. You will be prompted for username, email, and password. This creates an administrator account with all permissions.',
  },
  {
    id: 'dj_form_9',
    round: 7,
    roundTitle: 'Round 7 — Forms & Authentication',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'How does user authentication work (authenticate() and login())?',
    expectedKeypoints: [
      'authenticate(request, username=..., password=...): verifies credentials and returns User instance or None',
      'login(request, user): persists user ID in session and attaches user to request.user',
    ],
    modelAnswer:
      '`authenticate()` verifies user credentials against database password hashes and returns the `User` object if valid. If successful, `login(request, user)` writes user session data and attaches the authenticated user to `request.user`.',
  },
  {
    id: 'dj_form_10',
    round: 7,
    roundTitle: 'Round 7 — Forms & Authentication',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'How do you log out a user with logout()?',
    expectedKeypoints: [
      'Function: django.contrib.auth.logout(request)',
      'Flushes session data and resets request.user to AnonymousUser',
    ],
    modelAnswer:
      'Calling `logout(request)` flushes the current session, deletes session cookies, and sets `request.user` back to an `AnonymousUser`.',
  },
  {
    id: 'dj_form_11',
    round: 7,
    roundTitle: 'Round 7 — Forms & Authentication',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is the @login_required decorator?',
    expectedKeypoints: [
      'Decorator from django.contrib.auth.decorators',
      'Restricts view access to authenticated users',
      'Redirects unauthenticated visitors to LOGIN_URL with next parameter',
    ],
    modelAnswer:
      '`@login_required` is a view decorator that ensures only authenticated users can access the view. Unauthenticated users are redirected to the login page specified by `LOGIN_URL`.',
  },
  {
    id: 'dj_form_12',
    round: 7,
    roundTitle: 'Round 7 — Forms & Authentication',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'Difference between sessions and cookies in Django?',
    expectedKeypoints: [
      'Cookies: Small data stored client-side in the browser',
      'Sessions: State stored server-side (in database, cache), referenced by a session ID cookie in the browser',
      'Security: Sensitive data should always live in server-side session, never raw cookies',
    ],
    modelAnswer:
      'Cookies are stored directly in the client’s browser and sent with HTTP headers. Sessions store state server-side (in database or Redis) and only send an encrypted session ID cookie (`sessionid`) to the client, preventing tampering.',
  },
];
