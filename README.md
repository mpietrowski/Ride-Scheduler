# Smart Ride Scheduler

Michael Pietrowski  
CIS 325 – Web Application Development  
Term Project – Deliverable 3  

## Project Overview
The Smart Ride Scheduler is designed to modernize demand response transit scheduling. The system allows riders to create accounts, request rides, track ride status, and manage their account information. This also provides an administrator dashboard to review, approve, deny, and manage ride requests.

## How To Run The Application

## Step 1 Install Dependencies
Open a terminal in the project root folder and run:
    npm install

## Step 2 Start The Backend Server
Run the backend server:
    node src/Backend/server.js

You should see:
    Connected to SQLite database  
    Server running on port 3000  

## Step 3 Start The Frontend
In the same project root folder, run:
    npm run dev
Open your browser and go to:
    http://localhost:5173

## How To Test The Application

## Create Account
Click Create Account  
Enter a username and password  
Enter rider details. You will also add any notes if needed here.  
Click Register  
You should see a success message  

## Login
Enter username and password  
Click Login  
You will be taken to the rider dashboard  

## Forgot Password
Click Forgot Password  
Enter username and new password  
Submit  
Login using the new password  

## Rider Features

## Request A Ride
Click Request Ride  
Fill out all required fields  
Choose a payment method PayPal or Venmo optional  
Submit the request  

## View My Rides
Click My Rides  
View all rides  
See the ride status including pending, confirmed, denied, in progress, completed, and cancelled  

## Cancel A Ride
Cancel rides that are pending or confirmed  

## Account Management
Click My Account  
Update rider details  
Add notes such as wheelchair use or assistance needs  
Save changes  

## Notifications
Click Notifications  
View ride updates such as approved, denied, en route, and completed  
Mark notifications as read  

## Admin Dispatcher Features

## How To Access Admin
Create a user account  
Open the database file at src/Backend/database/rideScheduler.db  
Change the user role to admin  

## Admin Dashboard Features
View all ride requests  
Filter rides by status including pending, confirmed, denied, in progress, completed, and cancelled  

## Manage Ride Requests
Approve rides  
Deny rides  
Mark rides as in progress or completed  

## Features Implemented

## User Features
Account creation and login  
Password reset  
Password change  
Rider account management  
Ride request submission  
Ride cancellation  
Ride status tracking  
Notifications for ride updates  
Payment method selection without storing payment data  

## Admin Features
Admin dashboard  
View all ride requests  
Filter rides by status  
Approve or deny rides  
Update ride status  
View rider information  

## Submission
This repository includes backend and frontend code, schema.md, and README.md  