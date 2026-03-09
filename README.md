# Hospital Management System Backend

## Overview
This project is the backend of a Hospital Management System built using Node.js, Express, and MongoDB. It manages Patients, Doctors, Appointments, and dashboard statistics.

## Features
- Add/Edit/Delete Patients
- Add/Edit/Delete Doctors
- Manage Doctor Availability
- Book Appointments
- Dashboard for counts of Patients, Doctors, Appointments

## Tech Stack
- Node.js
- Express.js
- MongoDB
- Mongoose

## Installation
1. Clone the repo:https://github.com/Gayathrigithub16/hospital-management-system-backend.git
2. Go to project folder:
   cd hospital-management-system-backend
3. Install dependencies:
   npm install
4. Create a `.env` file in root with:
   MONGO_URI=your_mongodb_connection_string
   PORT=5000
5. Start the server:
   npm start

## API Endpoints Examples
# Patients API Example
GET /patients
Response:
[
  {
    "_id": "69ad7f25f6b1bc1137a18db6",
    "name": "Rahul",
    "age": 30,
    "gender": "Male",
    "disease": "Fever",
    "phone": "9876543210",
    "createdAt": "2026-03-08T13:52:37.552Z",
    "__v": 0
  }
]

POST /patients
Request Body:
{
  "name": "Rahul",
  "age": 30,
  "gender": "Male",
  "disease": "Fever",
  "phone": "9876543210"
}
Response:
{
    "message": "Patient added successfully",
    "patient": {
        "name": "Rahul",
        "age": 30,
        "gender": "Male",
        "disease": "Fever",
        "phone": "9876543210",
        "_id": "69ae6de04d3260a3bf351903",
        "createdAt": "2026-03-09T06:51:12.633Z",
        "__v": 0
    }
}

# Doctors API Example
GET /doctors
Response:

    {
        "availability": {
            "days": [
                "Monday",
                "Wednesday",
                "Friday"
            ],
            "startTime": "10:00 AM",
            "endTime": "2:00 PM"
        },
        "_id": "69ad80fcf6b1bc1137a18dc6",
        "name": "Dr. Ravi",
        "specialization": "Cardiologist",
        "experience": 10,
        "phone": "9876543210",
        "createdAt": "2026-03-08T14:00:28.592Z",
        "__v": 0
    },

POST /doctors
Request Body:
{
"name": "Dr. Ravi",
"specialization": "Cardiologist",
"experience": 10,
"phone": "9876543210"
}

Response:
{
    "message": "Doctor added successfully",
    "doctor": {
        "name": "Dr. Ravi",
        "specialization": "Cardiologist",
        "experience": 10,
        "phone": "9876543210",
        "availability": {
            "days": []
        },
        "_id": "69ae6f874d3260a3bf351906",
        "createdAt": "2026-03-09T06:58:15.413Z",
        "__v": 0
    }
}

# Appointments API Example
GET /appointments
Response:

    "total": 15,
    "appointments": 
        {
            "_id": "69ad7c5ff6b1bc1137a18d83",
            "patientId": null,
            "doctorId": null,
            "date": "2026-03-10",
            "time": "10:30 AM",
            "status": "Scheduled",
            "createdAt": "2026-03-08T13:40:47.325Z",
            "__v": 0
        },

POST /appointments
Request Body:
{
  "patientId": "69abeda8fef2e7692e8982dd",
  "doctorId": "69abe9baf500a4d425e479e5",
  "date": "2026-03-10",
  "time": "10:30 AM"
}

Response:
{
    "message": "Appointment booked successfully",
    "appointment": {
        "patientId": "69abeda8fef2e7692e8982dd",
        "doctorId": "69abe9baf500a4d425e479e5",
        "date": "2026-03-10",
        "time": "10:30 AM",
        "status": "Scheduled",
        "_id": "69ae706d4d3260a3bf35190b",
        "createdAt": "2026-03-09T07:02:05.815Z",
        "__v": 0
    }
}
# Dashboard API Example
GET /dashboard
Response:
{
    "patients": 3,
    "doctors": 4,
    "appointments": 16
}

## Project Structure
hospital-management-system-backend/
├── server.js
├── package.json
├── routes/
│   ├── patients.js
│   ├── doctors.js
│   ├── appointments.js
│   └── dashboard.js
├── models/
│   ├── Patient.js
│   ├── Doctor.js
│   └── Appointment.js
├── .env
└── .gitignore
