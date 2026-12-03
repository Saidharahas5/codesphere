import { DjangoInterviewQuestion } from './djangoInterviewQuestions';

export const DJANGO_QUESTIONS_PART_3: DjangoInterviewQuestion[] = [
  // ==========================================
  // ROUND 8: Security & Best Practices
  // ==========================================
  {
    id: 'dj_sec_1',
    round: 8,
    roundTitle: 'Round 8 — Security & Best Practices',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What security features are built into Django?',
    expectedKeypoints: [
      'CSRF protection via middleware and tokens',
      'SQL injection prevention via ORM parameterization',
      'XSS protection via automated template escaping',
      'Clickjacking defense with X-Frame-Options',
      'Strong password hashing using PBKDF2/SHA256',
      'SSL/HTTPS enforcement headers',
    ],
    modelAnswer:
      'Django incorporates automated protections against OWASP top vulnerabilities: CSRF middleware, SQL injection prevention via parameterized ORM queries, XSS protection with automatic HTML template escaping, clickjacking defense via X-Frame-Options, and secure PBKDF2 password hashing.',
  },
  {
    id: 'dj_sec_2',
    round: 8,
    roundTitle: 'Round 8 — Security & Best Practices',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'How does Django protect against Cross-Site Scripting (XSS)?',
    expectedKeypoints: [
      'Templates automatically escape dangerous HTML characters (<, >, &, \', ")',
      'Requires explicit use of safe filter or mark_safe() to bypass',
    ],
    modelAnswer:
      'Django automatically escapes potentially harmful characters like `<`, `>`, `&`, and `"` in template variables, rendering them as safe HTML entities unless explicitly marked with `|safe` or `mark_safe()`.',
  },
  {
    id: 'dj_sec_3',
    round: 8,
    roundTitle: 'Round 8 — Security & Best Practices',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'How does Django protect against Cross-Site Request Forgery (CSRF)?',
    expectedKeypoints: [
      'CsrfViewMiddleware enabled by default',
      'Generates unique secret cookie and hidden input in forms',
      'Rejects unsafe requests (POST, PUT, DELETE) without matching valid token',
    ],
    modelAnswer:
      'Django uses `CsrfViewMiddleware` to generate a random masked CSRF token per session. Forms submit this token with `{% csrf_token %}`, and Django verifies it against the user’s cookie on all state-altering requests (POST, PUT, DELETE).',
  },
  {
    id: 'dj_sec_4',
    round: 8,
    roundTitle: 'Round 8 — Security & Best Practices',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'How does Django prevent SQL Injection?',
    expectedKeypoints: [
      'Django ORM uses parameterized SQL queries',
      'Inputs passed as query parameters rather than direct string interpolation',
      'Raw queries must use params tuple rather than % formatting',
    ],
    modelAnswer:
      'Django ORM constructs parameterized queries where user inputs are escaped and passed as parameters to the database driver, never interpolated as raw strings into SQL statements.',
  },
  {
    id: 'dj_sec_5',
    round: 8,
    roundTitle: 'Round 8 — Security & Best Practices',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'How does Django store and hash passwords?',
    expectedKeypoints: [
      'Uses PBKDF2 algorithm with SHA256 hash by default',
      'Includes cryptographically random salt per user',
      'Argon2 and BCrypt also supported via PASSWORD_HASHERS setting',
    ],
    modelAnswer:
      'Django never stores plain-text passwords. It hashes passwords using PBKDF2 with SHA-256 and a unique random salt per user, stored in the format `algorithm$iterations$salt$hash`. It automatically upgrades work factors as security guidelines evolve.',
  },
  {
    id: 'dj_sec_6',
    round: 8,
    roundTitle: 'Round 8 — Security & Best Practices',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is Clickjacking protection in Django?',
    expectedKeypoints: [
      'XFrameOptionsMiddleware sets X-Frame-Options: DENY or SAMEORIGIN header',
      'Prevents malicious sites from embedding the app inside hidden iframes',
    ],
    modelAnswer:
      'Clickjacking occurs when an attacker renders a site inside a transparent iframe to hijack clicks. Django’s `XFrameOptionsMiddleware` sets the `X-Frame-Options: DENY` (or `SAMEORIGIN`) HTTP header to forbid unauthorized iframe embedding.',
  },
  {
    id: 'dj_sec_7',
    round: 8,
    roundTitle: 'Round 8 — Security & Best Practices',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is SECRET_KEY in settings.py and why must it be kept secret?',
    expectedKeypoints: [
      'Cryptographic salt used for signing sessions, CSRF tokens, and password reset tokens',
      'Compromising SECRET_KEY allows attackers to forge sessions and impersonate users',
      'Must be loaded from environment variables in production',
    ],
    modelAnswer:
      '`SECRET_KEY` is a secret cryptographic key used for signing session cookies, CSRF tokens, and password reset tokens. If exposed, attackers can forge credentials and achieve full system takeover. It must always be stored in environment variables.',
  },
  {
    id: 'dj_sec_8',
    round: 8,
    roundTitle: 'Round 8 — Security & Best Practices',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Why should DEBUG = False be set in production?',
    expectedKeypoints: [
      'DEBUG=True displays detailed tracebacks, settings, environment secrets, and raw database queries',
      'Huge security leak if exposed to public internet',
    ],
    modelAnswer:
      '`DEBUG = False` must be set in production because `DEBUG = True` exposes sensitive server internals, configuration variables, database queries, and environment details in browser traceback screens upon any error.',
  },
  {
    id: 'dj_sec_9',
    round: 8,
    roundTitle: 'Round 8 — Security & Best Practices',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What are ALLOWED_HOSTS?',
    expectedKeypoints: [
      'List of domain/host names that the Django site can serve',
      'Defense against HTTP Host header poisoning attacks',
      'Required when DEBUG=False',
    ],
    modelAnswer:
      '`ALLOWED_HOSTS` is a security whitelist in `settings.py` specifying domain names or IP addresses that Django will serve. It prevents HTTP Host header manipulation attacks and is mandatory when `DEBUG = False`.',
  },
  {
    id: 'dj_sec_10',
    round: 8,
    roundTitle: 'Round 8 — Security & Best Practices',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is Django permissions and groups system (RBAC)?',
    expectedKeypoints: [
      'Built into django.contrib.auth',
      'Permissions generated per model: add, change, delete, view',
      'Users can belong to Groups with shared permission sets',
      'Checked via user.has_perm() or @permission_required decorator',
    ],
    modelAnswer:
      'Django includes Role-Based Access Control (RBAC). It generates default permissions (add, change, delete, view) for every model. Administrators can assign permissions directly to users or aggregate them into reusable Groups.',
  },

  // ==========================================
  // ROUND 9: Django Admin Panel
  // ==========================================
  {
    id: 'dj_adm_1',
    round: 9,
    roundTitle: 'Round 9 — Django Admin Panel',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is the Django Admin site?',
    expectedKeypoints: [
      'Built-in web-based CRUD administrative dashboard (django.contrib.admin)',
      'Reads model metadata to provide immediate data management UI',
    ],
    modelAnswer:
      'The Django Admin site is an automatic, production-ready administrative web interface generated directly from model definitions. It allows authorized staff members to manage database records with zero custom UI coding.',
  },
  {
    id: 'dj_adm_2',
    round: 9,
    roundTitle: 'Round 9 — Django Admin Panel',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'How do you access the Django Admin panel?',
    expectedKeypoints: [
      'Navigate to /admin/ in browser',
      'Requires staff or superuser account created via python manage.py createsuperuser',
    ],
    modelAnswer:
      'You access the admin by starting the server and navigating to `/admin/` in the browser, then logging in with a superuser account created via `python manage.py createsuperuser`.',
  },
  {
    id: 'dj_adm_3',
    round: 9,
    roundTitle: 'Round 9 — Django Admin Panel',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'How do you register a model with the Admin panel?',
    expectedKeypoints: [
      'In app’s admin.py file',
      'admin.site.register(MyModel) or @admin.register(MyModel) decorator',
    ],
    modelAnswer:
      'In your app’s `admin.py`, import the model and register it using `admin.site.register(MyModel)` or use the decorator syntax `@admin.register(MyModel) class MyModelAdmin(admin.ModelAdmin): pass`.',
  },
  {
    id: 'dj_adm_4',
    round: 9,
    roundTitle: 'Round 9 — Django Admin Panel',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is ModelAdmin class?',
    expectedKeypoints: [
      'Customization class for how a model appears and behaves in the admin interface',
      'Configures list display, filters, searching, ordering, and editable fields',
    ],
    modelAnswer:
      '`ModelAdmin` is a class in `django.contrib.admin` that represents the model in the admin interface. Overriding its attributes allows customization of column displays, search queries, filtering sidebars, and form layouts.',
  },
  {
    id: 'dj_adm_5',
    round: 9,
    roundTitle: 'Round 9 — Django Admin Panel',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is list_display?',
    expectedKeypoints: [
      'Tuple of field names to display as columns in the admin change list table',
      'Example: list_display = ("title", "author", "created_at", "status")',
    ],
    modelAnswer:
      '`list_display` is a tuple of field names in `ModelAdmin` that dictates which fields appear as columns in the admin list view for that model, rather than just displaying `__str__()`.',
  },
  {
    id: 'dj_adm_6',
    round: 9,
    roundTitle: 'Round 9 — Django Admin Panel',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is search_fields?',
    expectedKeypoints: [
      'Tuple of fields that the admin search bar queries against',
      'Supports relational lookups like author__username',
    ],
    modelAnswer:
      '`search_fields` enables a search box at the top of the admin change list page. Setting `search_fields = ("title", "content", "author__username")` performs case-insensitive database lookups on those fields.',
  },
  {
    id: 'dj_adm_7',
    round: 9,
    roundTitle: 'Round 9 — Django Admin Panel',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is list_filter?',
    expectedKeypoints: [
      'Tuple of fields that generate a filter sidebar on the right',
      'Commonly used for boolean flags, status choices, and date hierarchies',
    ],
    modelAnswer:
      '`list_filter` activates a right-hand sidebar filter in the admin list view. Specifying fields like `list_filter = ("status", "is_active", "created_at")` allows staff to filter rows by specific criteria.',
  },
  {
    id: 'dj_adm_8',
    round: 9,
    roundTitle: 'Round 9 — Django Admin Panel',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What are TabularInline and StackedInline?',
    expectedKeypoints: [
      'Allows editing related child models directly inside parent model’s change page',
      'TabularInline displays related items in a compact horizontal table',
      'StackedInline displays related items vertically with full form layout',
    ],
    modelAnswer:
      'Inlines allow managing related ForeignKey child models directly within the parent model edit form. `TabularInline` presents children as compact rows in a table, while `StackedInline` stacks each child record vertically.',
  },

  // ==========================================
  // ROUND 10: Django REST Framework (DRF) & APIs
  // ==========================================
  {
    id: 'dj_drf_1',
    round: 10,
    roundTitle: 'Round 10 — Django REST Framework (DRF) & APIs',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is Django REST Framework (DRF)?',
    expectedKeypoints: [
      'Toolkit for building RESTful Web APIs on top of Django',
      'Provides serializers, viewsets, browsable API, authentication, and pagination',
    ],
    modelAnswer:
      'Django REST Framework (DRF) is an open-source toolkit built on top of Django that makes building robust, scalable REST APIs easy. It provides serialization, authentication policies, generic views, and a web-browsable API.',
  },
  {
    id: 'dj_drf_2',
    round: 10,
    roundTitle: 'Round 10 — Django REST Framework (DRF) & APIs',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Why do we use DRF over standard Django?',
    expectedKeypoints: [
      'Standard Django is geared toward HTML template rendering',
      'DRF provides native JSON serialization, validation, status codes, and token authentication for mobile/SPA frontends',
    ],
    modelAnswer:
      'While standard Django is optimized for server-side HTML rendering, DRF provides specialized tools for RESTful APIs: automatic JSON serialization, viewsets, authentication schemes (JWT, Token), request parsing, and rate limiting for mobile apps and single-page applications.',
  },
  {
    id: 'dj_drf_3',
    round: 10,
    roundTitle: 'Round 10 — Django REST Framework (DRF) & APIs',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is a Serializer?',
    expectedKeypoints: [
      'Converts complex Django model instances/QuerySets to native Python datatypes that easily serialize into JSON',
      'Deserializes and validates incoming JSON payloads back into Python dictionaries',
    ],
    modelAnswer:
      'A Serializer converts complex data like QuerySets and model instances into Python datatypes that can be rendered into JSON or XML. It also handles deserialization—validating incoming JSON payloads before saving them to models.',
  },
  {
    id: 'dj_drf_4',
    round: 10,
    roundTitle: 'Round 10 — Django REST Framework (DRF) & APIs',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is a ModelSerializer?',
    expectedKeypoints: [
      'Shortcut serializer class that automatically creates fields based on a model',
      'Auto-generates validators and default create() and update() implementations',
    ],
    modelAnswer:
      '`ModelSerializer` is a shortcut that automatically generates serializer fields based on a model’s schema, includes default validators, and implements `.create()` and `.update()` methods out of the box.',
  },
  {
    id: 'dj_drf_5',
    round: 10,
    roundTitle: 'Round 10 — Django REST Framework (DRF) & APIs',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'Difference between Serializer and ModelSerializer?',
    expectedKeypoints: [
      'Serializer requires explicitly declaring every field and implementing create/update methods manually',
      'ModelSerializer introspects the model schema to auto-generate fields and CRUD persistence logic',
    ],
    modelAnswer:
      'A standard `Serializer` requires declaring all fields manually and writing custom `.create()` and `.update()` logic. A `ModelSerializer` introspects a Django model, automatically defines corresponding fields, and provides built-in CRUD operations.',
  },
  {
    id: 'dj_drf_6',
    round: 10,
    roundTitle: 'Round 10 — Django REST Framework (DRF) & APIs',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is APIView?',
    expectedKeypoints: [
      'Base class for DRF views, subclasses Django View',
      'Provides methods corresponding to HTTP verbs (get, post, put, patch, delete)',
      'Handles authentication, permissions, and request parsing',
    ],
    modelAnswer:
      '`APIView` is the base class for DRF views. It wraps Django’s standard `View`, parsing incoming requests into DRF `Request` objects and handling HTTP method dispatching (e.g. `get()`, `post()`, `delete()`) with integrated authentication and permission checks.',
  },
  {
    id: 'dj_drf_7',
    round: 10,
    roundTitle: 'Round 10 — Django REST Framework (DRF) & APIs',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What are ViewSets (ModelViewSet, ReadOnlyModelViewSet)?',
    expectedKeypoints: [
      'Combines logic for standard CRUD operations (list, create, retrieve, update, destroy) into a single class',
      'ModelViewSet provides full CRUD; ReadOnlyModelViewSet provides list and retrieve only',
    ],
    modelAnswer:
      'A `ViewSet` combines the logic for a set of related views into a single class. `ModelViewSet` provides default implementations for all standard actions: `list`, `create`, `retrieve`, `update`, `partial_update`, and `destroy`.',
  },
  {
    id: 'dj_drf_8',
    round: 10,
    roundTitle: 'Round 10 — Django REST Framework (DRF) & APIs',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is a Router in DRF?',
    expectedKeypoints: [
      'Automatically generates URL configurations for ViewSets',
      'Examples: DefaultRouter, SimpleRouter',
      'Eliminates repetitive URL pattern boilerplate',
    ],
    modelAnswer:
      'A Router (such as `DefaultRouter`) automatically wires standard URL patterns for ViewSets. Registering a ViewSet with a router automatically creates routes for list, detail, and custom actions.',
  },
  {
    id: 'dj_drf_9',
    round: 10,
    roundTitle: 'Round 10 — Django REST Framework (DRF) & APIs',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What are common HTTP methods (GET, POST, PUT, PATCH, DELETE)?',
    expectedKeypoints: [
      'GET: Retrieve resources',
      'POST: Create new resource',
      'PUT: Replace entire resource',
      'PATCH: Partially update fields of an existing resource',
      'DELETE: Remove resource',
    ],
    modelAnswer:
      'REST APIs use HTTP verbs semantically: `GET` reads data, `POST` creates records, `PUT` updates the complete resource, `PATCH` modifies specific fields, and `DELETE` removes the resource.',
  },
  {
    id: 'dj_drf_10',
    round: 10,
    roundTitle: 'Round 10 — Django REST Framework (DRF) & APIs',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What are common HTTP status codes?',
    expectedKeypoints: [
      '200 OK, 201 Created, 204 No Content',
      '400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found',
      '500 Internal Server Error',
    ],
    modelAnswer:
      'Standard HTTP response codes indicate outcome: 200 (Success), 201 (Created), 204 (No Content), 400 (Validation failure), 401 (Unauthenticated), 403 (Unauthorized/Forbidden), 404 (Resource Not Found), and 500 (Server Error).',
  },
  {
    id: 'dj_drf_11',
    round: 10,
    roundTitle: 'Round 10 — Django REST Framework (DRF) & APIs',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'How do you connect a Django backend with a React frontend?',
    expectedKeypoints: [
      'Django serves REST/JSON endpoints via DRF',
      'React consumes APIs via fetch() or axios with async/await',
      'Configure CORS via django-cors-headers',
      'Authenticate requests with JWT or Token bearer headers',
    ],
    modelAnswer:
      'Django and DRF act as a headless backend exposing REST endpoints. The React frontend fetches data using `fetch` or `axios`, passes auth tokens in `Authorization: Bearer <token>` headers, and renders dynamic UI components.',
  },
  {
    id: 'dj_drf_12',
    round: 10,
    roundTitle: 'Round 10 — Django REST Framework (DRF) & APIs',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is CORS and how do you configure django-cors-headers?',
    expectedKeypoints: [
      'Cross-Origin Resource Sharing security mechanism in browsers',
      'Install django-cors-headers, add to INSTALLED_APPS and MIDDLEWARE',
      'Configure CORS_ALLOWED_ORIGINS = ["http://localhost:3000"]',
    ],
    modelAnswer:
      'CORS is a browser security mechanism that restricts cross-origin HTTP requests. To allow a React app on a different port/domain to communicate with Django, install `django-cors-headers`, add its middleware, and configure `CORS_ALLOWED_ORIGINS`.',
  },
  {
    id: 'dj_drf_13',
    round: 10,
    roundTitle: 'Round 10 — Django REST Framework (DRF) & APIs',
    category: 'Technical',
    difficulty: 'Hard',
    question: 'How do you implement Token / JWT authentication in DRF?',
    expectedKeypoints: [
      'Install djangorestframework-simplejwt',
      'Configure REST_FRAMEWORK DEFAULT_AUTHENTICATION_CLASSES with JWTAuthentication',
      'Wire TokenObtainPairView and TokenRefreshView endpoints in urls.py',
    ],
    modelAnswer:
      'Using `djangorestframework-simplejwt`, clients POST credentials to an endpoint to receive an Access and Refresh token. Subsequent requests send the access token in `Authorization: Bearer <token>` headers.',
  },

  // ==========================================
  // ROUND 11: Middleware, Signals & Caching
  // ==========================================
  {
    id: 'dj_mid_1',
    round: 11,
    roundTitle: 'Round 11 — Middleware, Signals & Caching',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is Middleware in Django?',
    expectedKeypoints: [
      'Pluggable hook framework that processes requests and responses globally',
      'Executes before view is called and after view returns response',
    ],
    modelAnswer:
      'Middleware is a lightweight plugin system that processes requests and responses globally in Django. Each middleware component inspects or modifies requests before they reach views, and responses before they reach clients.',
  },
  {
    id: 'dj_mid_2',
    round: 11,
    roundTitle: 'Round 11 — Middleware, Signals & Caching',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'How does the middleware pipeline work?',
    expectedKeypoints: [
      'Top-to-bottom on incoming request',
      'Bottom-to-top on outgoing response',
      'Listed in MIDDLEWARE setting in settings.py',
    ],
    modelAnswer:
      'The middleware pipeline executes top-to-bottom for incoming requests (e.g., Security, Session, CSRF, Auth), calls the resolved view, and executes bottom-to-top for the outgoing response.',
  },
  {
    id: 'dj_mid_3',
    round: 11,
    roundTitle: 'Round 11 — Middleware, Signals & Caching',
    category: 'Technical',
    difficulty: 'Hard',
    question: 'How do you write custom middleware?',
    expectedKeypoints: [
      'Callable class with __init__(self, get_response) and __call__(self, request)',
      'Performs pre-processing before response = self.get_response(request)',
      'Performs post-processing on response before returning it',
    ],
    modelAnswer:
      'A custom middleware class implements `__init__(self, get_response)` and `__call__(self, request)`. You execute pre-view logic before calling `response = self.get_response(request)`, and post-view logic before returning `response`.',
  },
  {
    id: 'dj_mid_4',
    round: 11,
    roundTitle: 'Round 11 — Middleware, Signals & Caching',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What are Django Signals?',
    expectedKeypoints: [
      'Event notification dispatch system',
      'Allows decoupled applications to get notified when model actions occur elsewhere',
    ],
    modelAnswer:
      'Django Signals are an event dispatcher that allows decoupled applications to be notified when actions take place elsewhere in the framework (such as saving a model or user login).',
  },
  {
    id: 'dj_mid_5',
    round: 11,
    roundTitle: 'Round 11 — Middleware, Signals & Caching',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What are common built-in signals?',
    expectedKeypoints: [
      'django.db.models.signals: pre_save, post_save, pre_delete, post_delete, m2m_changed',
      'django.contrib.auth.signals: user_logged_in, user_logged_out',
    ],
    modelAnswer:
      'Common built-in signals include `pre_save`, `post_save` (frequently used to create user profiles), `pre_delete`, `post_delete`, `m2m_changed`, and auth events like `user_logged_in`.',
  },
  {
    id: 'dj_mid_6',
    round: 11,
    roundTitle: 'Round 11 — Middleware, Signals & Caching',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'How do you connect a receiver function to a signal using @receiver?',
    expectedKeypoints: [
      'Import receiver decorator and target signal',
      '@receiver(post_save, sender=User)',
      'def create_profile(sender, instance, created, **kwargs): ...',
    ],
    modelAnswer:
      'Decorate a function with `@receiver(post_save, sender=User)`. When a `User` instance is saved, the receiver is triggered with arguments including `sender`, `instance`, and a boolean `created` flag.',
  },
  {
    id: 'dj_mid_7',
    round: 11,
    roundTitle: 'Round 11 — Middleware, Signals & Caching',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'When should you use Signals vs overriding model save()?',
    expectedKeypoints: [
      'Use save() for internal logic specific to the model itself',
      'Use Signals when notifications span different apps or third-party packages where models cannot be modified directly',
    ],
    modelAnswer:
      'Override `save()` when the logic directly pertains to the model itself. Use signals when the action needs to notify decoupled external apps or third-party packages where modifying the source model is not possible.',
  },
  {
    id: 'dj_mid_8',
    round: 11,
    roundTitle: 'Round 11 — Middleware, Signals & Caching',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is caching in Django?',
    expectedKeypoints: [
      'Storing expensive computed results to serve subsequent requests faster',
      'Levels: Per-site, per-view, template fragment caching, and low-level cache API',
    ],
    modelAnswer:
      'Caching saves computationally expensive results (database queries, rendered HTML) in fast in-memory storage. Django supports whole-site caching, per-view caching with `@cache_page`, template fragment caching, and the low-level Cache API.',
  },
  {
    id: 'dj_mid_9',
    round: 11,
    roundTitle: 'Round 11 — Middleware, Signals & Caching',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What cache backends does Django support?',
    expectedKeypoints: [
      'Redis (django.core.cache.backends.redis.RedisCache)',
      'Memcached',
      'Database caching',
      'Filesystem caching',
      'Local-memory caching (LocMemCache)',
    ],
    modelAnswer:
      'Django supports Redis, Memcached, database-backed caching, filesystem caching, and in-memory (`LocMemCache`) backends configured in the `CACHES` dictionary in `settings.py`.',
  },
  {
    id: 'dj_mid_10',
    round: 11,
    roundTitle: 'Round 11 — Middleware, Signals & Caching',
    category: 'Technical',
    difficulty: 'Hard',
    question: 'What is select_related vs prefetch_related and how do they optimize queries?',
    expectedKeypoints: [
      'select_related: Performs SQL JOIN for single-valued relationships (ForeignKey, OneToOne)',
      'prefetch_related: Executes separate query and joins in Python for multi-valued relationships (ManyToMany, reverse ForeignKey)',
      'Prevents N+1 query performance disasters',
    ],
    modelAnswer:
      '`select_related` creates an SQL `JOIN` to retrieve related ForeignKey or OneToOne objects in a single query. `prefetch_related` executes a separate lookup and joins results in Python memory for ManyToMany and reverse ForeignKeys. Both solve the N+1 query bottleneck.',
  },
  {
    id: 'dj_mid_11',
    round: 11,
    roundTitle: 'Round 11 — Middleware, Signals & Caching',
    category: 'Technical',
    difficulty: 'Hard',
    question: 'What is the N+1 query problem and how does Django solve it?',
    expectedKeypoints: [
      'Occurs when fetching N child records inside a loop causes N additional queries after 1 initial parent query',
      'Solved by eager-loading related objects using select_related() and prefetch_related()',
    ],
    modelAnswer:
      'The N+1 query problem happens when an initial query fetches N objects, and iterating over them fires N additional queries to fetch related objects. Django solves this by eager loading related records using `select_related()` and `prefetch_related()`.',
  },
];
