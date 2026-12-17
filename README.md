# Event Booking System

## Project Description
The Event Booking System is a web application built using Node.js, Express.js, MongoDB, and React.js. It allows users to view upcoming events, book tickets, check booking details, and cancel bookings.

## Technologies Used
- Node.js
- Express.js
- MongoDB
- Mongoose
- React.js
- JavaScript

## Features
- View all events
- View event details
- Create, update, and delete events
- Search events by title
- Filter events by location
- View upcoming events
- Check available seats
- Book event tickets
- Generate unique booking references
- View booking details
- Cancel bookings
- Restore available seats after cancellation
- Input validation and error handling

## Project Structure

```text
Event-Booking-System/
│
├── config/
│   └── db.js
│
├── controllers/
│   ├── eventController.js
│   └── bookingController.js
│
├── models/
│   ├── Event.js
│   └── Booking.js
│
├── routes/
│   ├── eventRoutes.js
│   └── bookingRoutes.js
│
├── middleware/
│   ├── errorMiddleware.js
│   └── notFoundMiddleware.js
│
├── utils/
│   └── generateReference.js
│
├── .env
├── .gitignore
├── server.js
└── package.json
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone <your-github-repository-url>
```

### 2. Navigate to the Project

```bash
cd Event-Booking-System
```

### 3. Backend Setup

```bash
cd backend
npm install
```

### 4. Configure Environment Variables

Create a `.env` file inside the backend folder.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

### 5. Start the Backend Server

```bash
npm start
```

### 6. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

## API Endpoints

### Event APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/events | Get all events |
| GET | /api/events/:id | Get event details |
| POST | /api/events | Create an event |
| PUT | /api/events/:id | Update an event |
| DELETE | /api/events/:id | Delete an event |

### Booking APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/bookings | Book tickets |
| GET | /api/bookings | Get all bookings |
| GET | /api/bookings/:id | Get booking details |
| GET | /api/bookings/reference/:reference | Find booking by reference |
| PUT | /api/bookings/:id/cancel | Cancel a booking |

## Database
MongoDB is used to store event and booking information.

## Testing
All backend API endpoints can be tested using Postman.

## Conclusion
This project provides a simple way to manage events and ticket bookings. It demonstrates REST API development, MongoDB operations, CRUD functionality, and frontend-backend integration.