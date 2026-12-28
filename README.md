
# Multi-Industry Website Builder Platform

## About the Project

The Multi-Industry Website Builder Platform is a web application that helps businesses create their own websites without needing technical or coding knowledge.

Users can register, log in, enter their business information, upload images, add services and projects, and choose from different website templates. The platform provides industry-specific designs and pricing plans so users can select an option that suits their business.

Once the required details are added and the payment process is completed, users can publish their website using a unique public URL. They can also return to their dashboard whenever they need to update their website content.

## Features

- User registration and login
- OTP-based email verification
- Business profile creation and management
- Uploading founder photos and gallery images
- Adding services, projects, statistics and customer reviews
- Google Maps integration for business locations
- Four industry-specific website templates
- Different pricing plans
- Live website preview
- Razorpay payment integration with test mode
- Unique public website URL generation
- Dashboard to edit and manage website details
- Mobile-responsive design

## Technology Stack

### Frontend
- React.js
- Vite
- HTML
- CSS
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

- Frontend: React.js application that handles the user interface and dashboard.
- Backend: Flask application that manages authentication, business details, APIs, image uploads and payment operations.
- Database: MySQL stores user accounts, business information, templates and related application data.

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

Follow these steps to run the project on your local machine.

### Prerequisites

Make sure the following tools are installed:

- Python
- Node.js and npm
- MySQL
- Git
- Visual Studio Code

### 1. Clone the Repository

```bash
git clone https://github.com/Gayathri8642/Multi-Industry-Website-Builder.git
```

Move into the project folder:

```bash
cd Multi-Industry-Website-Builder
```

### 2. Set Up the Database

1. Open MySQL Workbench or your preferred MySQL client.
2. Create the required database.
3. Import `database/schema.sql`.
4. Run `database/seed_data.sql` to insert the initial data.

Update the database configuration in the backend environment settings.

### 3. Set Up the Backend

Open the backend folder:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv venv
```

Activate the virtual environment on Windows:

```bash
.\venv\Scripts\Activate.ps1
```

Install the required packages:

```bash
pip install -r requirements.txt
```

Create a `.env` file using `.env.example` as a reference. Add the required database, email and payment configuration values.

Start the Flask server:

```bash
python app.py
```

### 4. Set Up the Frontend

Open another terminal and move into the frontend folder:

```bash
cd frontend
```

Install the dependencies:

```bash
npm install
```

Create a `.env` file using `.env.example` as a reference.

For local development, configure the frontend API URL:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Open the application in your browser:

```text
http://localhost:5173
```

### 5. Build the Frontend

To create a production build:

```bash
npm run build
```

## How to Use the Application

1. Open the application and create a new account.
2. Verify your email using the OTP sent to your registered email address.
3. Log in to access the dashboard.
4. Enter your business information, including the business name, industry, description and contact details.
5. Upload images and add services, projects and customer reviews.
6. Add your business location using the Google Maps integration.
7. Explore the available website templates and select a suitable pricing plan.
8. Complete the payment process.
9. Publish your website and access it through the generated public URL.
10. Return to the dashboard whenever you want to edit your business information or website content.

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

Razorpay test mode is used during development and testing. Test credentials should be configured through environment variables and should not be committed to the GitHub repository.

## Deployment

The application is deployed using the following services:

| Component | Hosting |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| Database | Railway |

### Deployed Application

Frontend:

https://multi-industry-website-builder.vercel.app

Backend:

https://multi-industry-website-builder-ny0j.onrender.com

Database connection health check:

https://multi-industry-website-builder-ny0j.onrender.com/health/db

## Team Contributions

This project was developed as a group project, with each member handling a different part of the application.

| Team Member | Role | Responsibilities |
|---|---|---|
| Balaga Nikhil | Member 1 – Platform Frontend | Worked on the sign-up and login interface, protected dashboard, business details form, form validation, editing workflow and Google Maps preview. |
| Nandigam Badrinadh | Member 2 – Templates & Theming | Worked on the four pricing-based templates, industry-specific themes, live preview and mobile responsiveness. |
| Vuddagiri Gayathri Twisha | Member 3 – Backend & APIs | Worked on authentication, REST APIs, CRUD operations, image upload handling, payment checkout and unique custom URL generation. |
| Pothanapalli Pravalika | Member 4 – Database & Deployment | Worked on database schema, seed data, frontend-backend integration, GitHub collaboration, deployment and testing. |

## Future Improvements

Some improvements that can be considered in future versions include:

- Adding more industry-specific templates.
- Providing more website customization options.
- Adding advanced analytics for business owners.
- Improving website performance and loading speed.
- Introducing additional payment options.

## Demo Video

A demonstration video of the application will be added here.

---

## Repository

GitHub: https://github.com/Gayathri8642/Multi-Industry-Website-Builder
