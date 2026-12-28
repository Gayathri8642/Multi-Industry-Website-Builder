
# Multi-Industry Website Builder Platform

## About the Project

The Multi-Industry Website Builder Platform is a full-stack web application that helps businesses create their own professional websites without requiring coding knowledge.

Users can register, log in, provide their business information, upload images, add services and projects, and choose from different website templates. The platform offers industry-specific designs and pricing plans to help businesses select a website that suits their needs.

After completing the required details and payment process, users can publish their websites using unique public URLs. They can also access their dashboard whenever they need to update their website information.

## Features

- User registration and login
- OTP-based email verification
- Business profile creation and management
- Uploading founder photos and gallery images
- Adding services, projects and business statistics
- Customer reviews management
- Google Maps integration for business locations
- Four industry-specific website templates
- Multiple website pricing plans
- Live website preview
- Razorpay payment integration with test mode
- Unique public URL generation
- Dashboard to edit and manage website details
- Mobile-responsive user interface

## Technology Stack

### Frontend
- React.js
- Vite
- HTML5
- CSS3
- JavaScript
- Axios

### Backend
- Python
- Flask
- REST APIs

### Database
- MySQL

### Integrations
- Gmail SMTP for OTP verification
- Razorpay for payment processing
- Google Maps for location preview

### Tools
- Git
- GitHub
- Visual Studio Code

## Project Architecture

The application follows a frontend-backend architecture.

- Frontend: React.js application that manages the user interface, login, dashboard and website templates.
- Backend: Flask application that handles authentication, business information, APIs, image uploads and payment operations.
- Database: MySQL stores user accounts, business details, templates and other application data.

## Project Structure

```text
Multi-Industry-Website-Builder/
│
├── backend/
│   ├── routes/
│   │   ├── auth.py
│   │   ├── business.py
│   │   ├── media.py
│   │   ├── notifications.py
│   │   ├── payment.py
│   │   ├── public.py
│   │   ├── razorpay_payment.py
│   │   └── themes.py
│   │
│   ├── services/
│   │   └── email_service.py
│   │
│   ├── app.py
│   ├── db_config.py
│   ├── requirements.txt
│   └── .env.example
│
├── database/
│   ├── README.md
│   ├── schema.sql
│   └── seed_data.sql
│
├── frontend/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── context/
│   │   ├── data/
│   │   ├── pages/
│   │   ├── routes/
│   │   ├── services/
│   │   └── utils/
│   │
│   ├── package.json
│   ├── package-lock.json
│   ├── vite.config.js
│   ├── vercel.json
│   └── .env.example
│
├── .gitignore
└── README.md
```

## Getting Started

Follow these steps to run the application locally.

### Prerequisites

Make sure you have installed:

- Python
- Node.js and npm
- MySQL
- Git
- Visual Studio Code

### 1. Clone the Repository

```bash
git clone https://github.com/Gayathri8642/Multi-Industry-Website-Builder.git
```

Navigate to the project folder:

```bash
cd Multi-Industry-Website-Builder
```

### 2. Set Up the Database

1. Open MySQL Workbench or your preferred MySQL client.
2. Create the required database.
3. Import `database/schema.sql`.
4. Execute `database/seed_data.sql` to insert the initial data.

Configure the database connection details in the backend environment file.

### 3. Set Up the Backend

Open a terminal and navigate to the backend folder:

```bash
cd backend
```

Create a Python virtual environment:

```bash
python -m venv venv
```

Activate the virtual environment on Windows:

```bash
.\venv\Scripts\Activate.ps1
```

Install the required Python packages:

```bash
pip install -r requirements.txt
```

Create a `.env` file using `.env.example` as a reference.

Add the required configuration values for:

- Database connection
- Email SMTP settings
- Razorpay test credentials
- Other backend environment settings

Start the Flask server:

```bash
python app.py
```

### 4. Set Up the Frontend

Open another terminal and navigate to the frontend folder:

```bash
cd frontend
```

Install the required dependencies:

```bash
npm install
```

Create a `.env` file using `.env.example` as a reference.

For local development, configure the backend API URL:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend development server:

```bash
npm run dev
```

Open the application in your browser:

```text
http://localhost:5173
```

### 5. Create a Production Build

To generate the frontend production build, run:

```bash
npm run build
```

## How to Use the Application

1. Open the application and create a new account.
2. Verify your email using the OTP sent to your registered email address.
3. Log in to access the dashboard.
4. Enter your business information, including the business name, industry, description and contact details.
5. Upload founder photos and gallery images.
6. Add business services, projects, statistics and customer reviews.
7. Add your business location using the Google Maps integration.
8. Explore the available website templates and choose a suitable pricing plan.
9. Complete the payment process.
10. Publish your website and access it through the generated public URL.
11. Return to the dashboard whenever you want to edit your website information.

## Website Pricing Plans

The platform provides four pricing plans:

| Plan | Price |
|---|---:|
| Basic | ₹999 |
| Standard | ₹1,999 |
| Professional | ₹2,999 |
| Premium | ₹3,999 |

Each plan provides a different website design option for businesses.

## Payment Integration

The application uses Razorpay for payment processing.

Razorpay test mode is used for development and testing purposes. Test credentials should be configured through environment variables and must not be uploaded to GitHub.

## Deployment

The application is deployed using the following services:

| Component | Hosting Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |

### Live Application

Frontend:

https://multi-industry-website-builder-2.vercel.app/login

Backend:

https://multi-industry-website-builder-91k6.onrender.com

## Team Contributions

This project was developed as a group project. Each team member was assigned responsibilities for a different part of the application.

| Team Member | Role | Responsibilities |
|---|---|---|
| Balaga Nikhil | Member 1 – Platform Frontend | Worked on the sign-up and login interface, protected dashboard, business details form, form validation, editing workflow and Google Maps preview. |
| Nandigam Badrinadh | Member 2 – Templates & Theming | Worked on the four pricing-based templates, industry-specific themes, live preview and mobile responsiveness. |
| Vuddagiri Gayathri Twisha | Member 3 – Backend & APIs | Worked on authentication, REST APIs, CRUD operations, image upload handling, payment checkout and unique custom URL generation. |
| Pothanapalli Pravalika | Member 4 – Database & Deployment | Worked on database schema, seed data, frontend-backend integration, GitHub collaboration, deployment and testing. |

## Future Improvements

Some improvements that can be considered in future versions include:

- Adding more industry-specific templates.
- Providing additional website customization options.
- Introducing advanced analytics for business owners.
- Improving website performance and loading speed.
- Adding more payment options.

## Demo Video

A demonstration video of the application will be added here.

## GitHub Repository

https://github.com/Gayathri8642/Multi-Industry-Website-Builder
