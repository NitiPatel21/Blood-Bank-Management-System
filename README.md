# 🩸 Blood Bank Management System

A Modern Full-Stack Web Application for Blood Donor Management, Blood Inventory Tracking, Donations, and Patient Blood Requests.

## 📌 Project Overview

The **Blood Bank Management System** is a full-stack web application developed to simplify and organize blood bank operations.

The system provides a centralized platform to manage blood donors, blood donations, available blood inventory, and patient blood requests.

It includes separate Admin and User dashboards with role-based access control, secure authentication, and a responsive medical-themed interface.

## 🎯 Project Objectives

- Simplify blood donor registration and management.
- Maintain accurate blood donation records.
- Monitor available blood units by blood group.
- Manage patient blood requests efficiently.
- Provide separate access for Admin and Users.
- Improve the organization of blood bank information.
- Provide a user-friendly and responsive web application.

## 🛠️ Technologies Used

| Component | Technologies |
|---|---|
| Frontend | React.js, Vite, JavaScript, CSS3 |
| Routing | React Router DOM |
| Backend | Python, Django |
| API | Django REST Framework |
| Database | MySQL-compatible Database (TiDB Cloud) |
| Authentication | SimpleJWT |
| Security | JWT Authentication, Environment Variables |
| API Communication | Fetch API |
| Frontend Deployment | GitHub Pages |
| Backend Deployment | Render |

## ✨ Main Features

### 1. Home Page

- Professional medical-themed landing page.
- Blood donation hero section.
- About Blood Bank information.
- Why Donate Blood section.
- All eight blood group categories.
- How the system works.
- Registration and login links.

### 2. User Authentication

- User Registration.
- User Login and Logout.
- JWT-based authentication.
- Protected routes.
- Forgot Password functionality.
- Security Question and Answer verification.
- Password reset functionality.

### 3. Role-Based Dashboard

**Admin Dashboard**
- View total donors.
- View available blood units.
- View total donations.
- View all blood requests.
- View approved, pending, and rejected requests.
- View recent donations and requests.

**User Dashboard**
- View available blood inventory.
- View personal blood request information.
- Track request status.
- Access only user-authorized features.

### 4. Donor Management

- Add New Donors.
- View Registered Donors.
- Update Donor Details.
- Deactivate Donors.
- Store donor information such as name, age, gender, blood group, phone, email, and address.
- Search and manage donor records.

### 5. Blood Inventory Management

- Manage all eight blood groups:
  - A+
  - A-
  - B+
  - B-
  - AB+
  - AB-
  - O+
  - O-
- Display available blood units.
- View blood group-wise inventory.
- Automatically update inventory after donations and approved requests.

### 6. Blood Donation Management

- Add New Donations.
- View Donation Records.
- Update Donation Details.
- Delete Donation Records.
- Search donations by Donor ID.
- Filter donations by Blood Group.
- Maintain donation dates and units.
- Automatically increase inventory when a donation is added.

### 7. Blood Request Management

- Add New Blood Requests.
- View Blood Requests.
- Edit and Delete Pending Requests.
- Approve or Reject Requests (Admin only).
- Search by Patient Name, Hospital, Blood Group, and Contact Number.
- Filter requests by Pending, Approved, and Rejected status.
- Automatically decrease inventory when a request is approved.

### 8. Contact Us

- Contact page for user communication.
- Submit contact messages.
- Store contact messages through the backend.

### 9. Admin and User Permissions

**Admin Permissions**
- Access Admin Dashboard.
- Manage donors and donations.
- View all blood requests.
- Approve or reject pending requests.
- View blood inventory.
- Manage administrative operations.

**User Permissions**
- Access User Dashboard.
- View blood inventory.
- Add new blood requests.
- View only their own blood requests.
- Edit or delete pending requests.
- Cannot edit or delete approved requests.
- Cannot access Admin-only features.

## 🎨 User Interface and Design

The application follows a Modern Professional Medical Design.

- Medical Red: `#DC2626`
- Dark Navy: `#14213D`
- White and light backgrounds.
- Professional medical images.
- Common sidebar navigation.
- Active navigation highlighting.
- Responsive desktop and mobile layouts.
- Separate Admin and User navigation.

## 🔐 Authentication and Security

- JWT-based authentication using SimpleJWT.
- Access Token lifetime: 30 minutes.
- Refresh Token lifetime: 7 days.
- Protected frontend routes.
- Role-based access control.
- Protected API endpoints.
- Environment variables for sensitive configuration.
- `.env` and private files excluded from GitHub.

## 🗄️ Database Tables

The database is named `blood_bank`.

Main database tables include:

1. `auth_user`
2. `donors`
3. `blood_groups`
4. `blood_inventory`
5. `donations`
6. `blood_requests`
7. `contact_messages`
8. `user_security_profiles`

## 🔗 Main API Endpoints

| API Endpoint | Method | Purpose |
|---|---|---|
| `/api/` | GET | Backend Home |
| `/api/register/` | POST | User Registration |
| `/api/login/` | POST | User Login |
| `/api/token/refresh/` | POST | Refresh JWT Token |
| `/api/donors/` | GET, POST | Donor Management |
| `/api/inventory/` | GET | Blood Inventory |
| `/api/donations/` | GET, POST | Donation Management |
| `/api/requests/` | GET, POST | Blood Request Management |
| `/api/contact/` | GET, POST | Contact Messages |

## ⚙️ Installation Guide

### 1. Clone Repository

```bash
git clone https://github.com/NitiPatel21/Blood-Bank-Management-System.git
```

### 2. Frontend Setup

```bash
cd Blood-Bank-Management-System/frontend
npm install
npm run dev
```

### 3. Backend Setup

Open another terminal:

```bash
cd Blood-Bank-Management-System/backend
python -m venv venv
```

Activate virtual environment:

**Windows:**

```bash
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Configure database credentials and environment variables.

Run Django server:

```bash
python manage.py runserver
```

## 🌐 Live Project Links

- **Frontend:** https://nitipatel21.github.io/Blood-Bank-Management-System/
- **Backend API:** https://blood-bank-backend-tp8x.onrender.com/api/
- **GitHub Repository:** https://github.com/NitiPatel21/Blood-Bank-Management-System

## 🔄 Project Workflow

1. Users register and log in.
2. Admin and Users are redirected to their respective dashboards.
3. Admin manages donors and donations.
4. Donation entries automatically increase blood inventory.
5. Users submit blood requests.
6. Admin approves or rejects pending requests.
7. Approved requests automatically decrease available inventory.
8. Users can track their own request status.

## ❤️ Project Purpose

The main purpose of this project is to make blood bank management easier, faster, and more organized through a digital platform.

---

**Developed with ❤️ using React.js, Django, and MySQL-compatible Database Technology.**
