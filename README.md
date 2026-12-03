# 🩸 Blood Bank Management System

A Modern Full-Stack Web Application for Blood Donor Management, Blood Inventory Tracking, Donations, and Patient Blood Requests.

## 📌 Project Overview

The **Blood Bank Management System** is a full-stack web application developed to simplify and organize blood bank operations.

The system provides a centralized platform to manage blood donors, blood donations, available blood inventory, and patient blood requests.

It is designed with a modern, professional medical theme using red, white, and dark navy colors. The application includes a responsive user interface, secure authentication, and database connectivity.

## 🎯 Project Objectives

- Simplify blood donor registration and management.
- Maintain accurate blood donation records.
- Monitor available blood units by blood group.
- Manage patient blood requests efficiently.
- Improve the organization of blood bank information.
- Provide a user-friendly and responsive web application.

## 🛠️ Technologies Used

| Component | Technologies |
|---|---|
| Frontend | React.js, Vite, JavaScript, CSS3 |
| Routing | React Router DOM |
| Backend | Python, Django |
| API | Django REST Framework |
| Database | MySQL 8.0 |
| Authentication | SimpleJWT |
| Security | Environment Variables, JWT Authentication |
| API Communication | Fetch API |

## ✨ Main Features

### 1. Home Page
- Professional medical-themed landing page.
- Blood donation hero section with an image.
- About Blood Bank information.
- Why Donate Blood section.
- All eight blood group categories.
- How the system works.
- Project features and registration links.

### 2. User Authentication
- User Registration.
- User Login and Logout.
- JWT-based authentication.
- Protected routes.
- Forgot Password functionality.
- Security Question and Security Answer verification.
- Password reset functionality.

### 3. Dashboard
- Total Donors.
- Available Blood Units.
- Total Donations.
- Total Blood Requests.
- Approved Requests.
- Pending Requests.
- Rejected Requests.
- Blood Group Wise Inventory.
- Recent Donations.
- Recent Blood Requests.

### 4. Donor Management
- Add New Donors.
- View Registered Donors.
- Update Donor Details.
- Deactivate Donors.
- Store donor information such as name, age, gender, blood group, phone, email, and address.
- Responsive donor table and mobile cards.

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

### 6. Blood Donation Management
- Add New Donations.
- View Donation Records.
- Update Donation Details.
- Delete Donation Records.
- Search donations by Donor ID.
- Filter donations by Blood Group.
- Maintain donation dates and units.

### 7. Blood Request Management
- Add New Blood Requests.
- View Patient Requests.
- Update Request Details.
- Delete Requests.
- Approve Requests.
- Reject Requests.
- Search by Patient Name, Hospital, Blood Group, and Contact Number.
- Filter requests by Pending, Approved, and Rejected status.

### 8. Contact Us
- Contact page for user communication.
- Contact message management through the backend.

### 9. Admin Panel
- Django Administration Panel.
- Backend data management.

## 🎨 User Interface and Design

The application follows a **Modern Professional Medical Design**.

- Medical Red: `#DC2626`
- Dark Navy: `#14213D`
- White and light backgrounds.
- Different medical images on individual pages.
- Large right-side images on informational and management pages.
- Common fixed sidebar across protected pages.
- Active navigation highlighting.
- Responsive layouts for desktop and mobile devices.
- Separate mobile cards and desktop tables where applicable.

### Common Sidebar Navigation

- Dashboard
- Donors
- Blood Inventory
- Donations
- Blood Requests
- Logout

The sidebar stays fixed while the main page content scrolls.

## 🔐 Authentication and Security

- JWT-based authentication using SimpleJWT.
- Access Token lifetime: 30 minutes.
- Refresh Token lifetime: 7 days.
- Protected API endpoints.
- Environment variables used for sensitive configuration.
- `.env` and other private files excluded from GitHub.

**Note:** The backend includes a JWT token refresh endpoint. Automatic frontend token refresh can be added as a further enhancement.

## 🗄️ Database Tables

The MySQL database is named `blood_bank`.

Main database tables include:

1. `donors`
2. `blood_groups`
3. `blood_inventory`
4. `donations`
5. `blood_requests`
6. `contact_messages`

## 🔗 Main API Endpoints

| API Endpoint | Method | Purpose |
|---|---|---|
| `/api/` | GET
