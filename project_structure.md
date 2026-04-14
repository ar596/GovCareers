# PublicServiceJob Project Structure

Here is a clean, professional, and scalable directory structure for your Java Spring Boot + HTML/CSS/JavaScript application using Supabase. 

The project is divided cleanly into a `backend` and a `frontend` folder to keep the codebases separate, which makes it easier to scale, test, and deploy.

```text
PublicServiceJob/
├── backend/                             # Spring Boot Application
│   ├── pom.xml                          # Maven dependencies (Spring web, Supabase/Postgres, etc.)
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/
│   │   │   │   └── com/publicservice/
│   │   │   │       ├── PublicServiceApplication.java   # Spring Boot Entry Point
│   │   │   │       ├── config/                         # Configuration (CORS, Supabase client, Security)
│   │   │   │       │   ├── CorsConfig.java
│   │   │   │       │   └── SecurityConfig.java
│   │   │   │       ├── controller/                     # REST API endpoints
│   │   │   │       │   ├── JobController.java
│   │   │   │       │   └── AuthController.java
│   │   │   │       ├── service/                        # Business logic layer
│   │   │   │       │   ├── JobService.java
│   │   │   │       │   └── SupabaseAuthService.java
│   │   │   │       ├── model/                          # Domain Models & DTOs
│   │   │   │       │   ├── Job.java
│   │   │   │       │   ├── User.java
│   │   │   │       │   └── dto/
│   │   │   │       │       ├── JobRequestDTO.java
│   │   │   │       │       └── AuthResponseDTO.java
│   │   │   │       ├── repository/                     # Database access interfaces
│   │   │   │       │   └── JobRepository.java
│   │   │   │       ├── exception/                      # Custom exception handling
│   │   │   │       │   ├── GlobalExceptionHandler.java
│   │   │   │       │   └── ResourceNotFoundException.java
│   │   │   │       └── security/                       # Security & Auth components
│   │   │   │           └── SupabaseJwtFilter.java      # To validate Supabase JWT tokens natively
│   │   │   └── resources/
│   │   │       └── application.yml                     # App configs (DB URL, Supabase keys, ports)
│   │   └── test/
│   │       └── java/
│   │           └── com/publicservice/
│   │               ├── controller/                     # Integration tests for API
│   │               └── service/                        # Unit tests for services
│   └── .gitignore
├── frontend/                            # Vanilla Web Application
│   ├── index.html                       # Main entry HTML file (Landing / Home)
│   ├── src/
│   │   ├── css/
│   │   │   ├── style.css                # Global base styles
│   │   │   ├── variables.css            # CSS custom properties (colors, typography, spacing)
│   │   │   └── components/              
│   │   │       ├── buttons.css          # Button styles
│   │   │       ├── cards.css            # Job card styles
│   │   │       └── navbar.css           # Navigation styling
│   │   ├── js/
│   │   │   ├── main.js                  # Entry point for general JavaScript
│   │   │   ├── api.js                   # Handles fetch() requests to Spring Boot Backend
│   │   │   ├── supabaseClient.js        # Supabase JS setup (used for login/auth on frontend)
│   │   │   ├── ui.js                    # Functions updating the DOM (e.g., renderJobs())
│   │   │   └── auth.js                  # Handles login, registration, tracking user session
│   │   ├── pages/
│   │   │   ├── login.html               # Login page
│   │   │   ├── register.html            # Registration page
│   │   │   ├── dashboard.html           # User dashboard (for applicants or admins)
│   │   │   └── jobs.html                # Page to browse public service jobs
│   │   └── assets/
│   │       ├── images/                  # Photographs, logo, static images
│   │       └── icons/                   # SVG icons usage (menu, search, checkmarks)
│   └── .gitignore
└── README.md                            # Guide to building and running both parts of the app
```

## Detailed Explanations

### Backend Folder (`backend/`)
The `backend` is organized using a standardized **Domain-Driven or Layered Architecture** typical for professional Spring Boot applications.

- **`config/`**: Contains files that boot-strap fundamental rules. E.g., `CorsConfig.java` to make sure your front-end on a different port can communicate securely with the Spring boot backend.
- **`controller/`**: The endpoints that the `frontend` calls (e.g. GET `/api/jobs`). Controllers shouldn't do heavy lifting; they just take requests, call on the `service/`, and return responses.
- **`service/`**: The "brains" of the application. Contains all business logic (e.g., formatting job data, validating user permissions via Supabase).
- **`model/`**: Houses both basic Data structures mapping to your Supabase Postgres Database (like `Job.java`), and Data Transfer Objects (`DTO`s) which are tailored classes designed to just send the required info to the frontend without exposing secure database structures.
- **`repository/`**: Interfaces extending `JpaRepository` mapping directly to tables hosted on Supabase (running Postgres). Spring Data will auto-generate the SQL query implementation.
- **`security/`**: A crucial folder for Supabase implementation. This holds the code (like `SupabaseJwtFilter.java`) that intercepts any API call to your backend, reads the JSON Web Token (JWT) sent by Supabase from the frontend, and verifies the user securely.

### Frontend Folder (`frontend/`)
The `frontend` is a Vanilla client. It keeps the core trio (HTML, CSS, JS) tightly organized without needing frameworks like React, but follows component-like patterns for easy maintainability.

- **`src/css/`**: Separates styling into logical files instead of one giant file. `variables.css` stores global colors and fonts to keep themes cohesive (which will help immensely with making your UI look premium). `components/` allows you to break down specific styles.
- **`src/js/`**: 
    - `api.js` keeps all your backend endpoint locations together so you only have to update a URL in one spot.
    - `supabaseClient.js` utilizes Supabase's JS library directly to authenticate users quickly without routing user credentials manually through your Java server. Once logged in, it catches the Access Token.
    - `ui.js` handles all dynamic manipulation (displaying a list of jobs retrieved from `api.js`).
- **`src/pages/`**: Holds additional `.html` structure to handle distinct pages of your site, keeping `index.html` from getting too cluttered. 
- **`assets/`**: Central folder preventing static media from bloating your codebase root.
