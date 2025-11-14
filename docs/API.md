# EventHub API Documentation

API REST completa per la piattaforma di gestione eventi EventHub.

## Base URL

```
http://localhost:5000/api
```

## Autenticazione

Usa JWT token negli header Authorization:

```
Authorization: Bearer <token>
```

## Risposta Standard

### Success (2xx)
```json
{
  "message": "Operation successful",
  "data": {}
}
```

### Error (4xx, 5xx)
```json
{
  "message": "Error description",
  "errors": []
}
```

---

## 🔐 Auth Endpoints

### Registrazione
```
POST /auth/register

Body:
{
  "username": "johndoe",
  "email": "john@example.com",
  "password": "password123",
  "firstName": "John",
  "lastName": "Doe"
}

Response (201):
{
  "message": "User registered successfully",
  "token": "jwt_token",
  "user": { ... }
}
```

### Login
```
POST /auth/login

Body:
{
  "email": "john@example.com",
  "password": "password123"
}

Response (200):
{
  "message": "Login successful",
  "token": "jwt_token",
  "user": { ... }
}
```

### Get Current User
```
GET /auth/me
Headers: Authorization: Bearer <token>

Response (200):
{
  "_id": "user_id",
  "username": "johndoe",
  "email": "john@example.com",
  "role": "user",
  ...
}
```

### Request Password Reset
```
POST /auth/request-reset

Body:
{
  "email": "john@example.com"
}

Response (200):
{
  "message": "Password reset email sent"
}
```

### Reset Password
```
POST /auth/reset-password

Body:
{
  "token": "reset_token",
  "password": "newpassword123"
}

Response (200):
{
  "message": "Password reset successfully"
}
```

---

## 👥 User Endpoints

### Get All Users (Admin)
```
GET /users?search=john&role=user&page=1&limit=10
Headers: Authorization: Bearer <token>

Response (200):
{
  "users": [...],
  "pagination": {
    "total": 50,
    "page": 1,
    "pages": 5
  }
}
```

### Get User Profile
```
GET /users/:id
Headers: Authorization: Bearer <token>

Response (200):
{
  "_id": "user_id",
  "username": "johndoe",
  "email": "john@example.com",
  ...
}
```

### Update Profile
```
PUT /users/profile
Headers: Authorization: Bearer <token>

Body:
{
  "firstName": "John",
  "lastName": "Doe",
  "bio": "Event enthusiast",
  "avatar": "https://..."
}

Response (200):
{
  "message": "Profile updated successfully",
  "user": { ... }
}
```

### Block/Unblock User (Admin)
```
PATCH /users/:userId/block
Headers: Authorization: Bearer <token>

Response (200):
{
  "message": "User has been blocked",
  "user": { ... }
}
```

### Change User Role (Admin)
```
PATCH /users/:userId/role
Headers: Authorization: Bearer <token>

Body:
{
  "role": "admin"
}

Response (200):
{
  "message": "User role updated successfully",
  "user": { ... }
}
```

---

## 🎉 Event Endpoints

### Get All Events
```
GET /events?category=sport&city=Roma&search=football&page=1&limit=10&sortBy=createdAt
Headers: Authorization: Bearer <token> (optional)

Response (200):
{
  "events": [...],
  "pagination": { ... }
}
```

Query Parameters:
- `category`: sport, music, technology, business, art, food, education, other
- `city`: filter by city
- `search`: search in title and description
- `page`: page number (default 1)
- `limit`: items per page (default 10)
- `sortBy`: createdAt, popularity, startDate

### Get Event Details
```
GET /events/:id
Headers: Authorization: Bearer <token> (optional)

Response (200):
{
  "_id": "event_id",
  "title": "Football Match",
  "description": "...",
  "startDate": "2024-12-20T10:00:00Z",
  "endDate": "2024-12-20T12:00:00Z",
  "creator": { ... },
  "registrations": [...],
  "registrationCount": 45,
  "capacity": 100,
  ...
}
```

### Create Event
```
POST /events
Headers: Authorization: Bearer <token>
Content-Type: application/json

Body:
{
  "title": "Football Tournament",
  "description": "Summer football tournament in Rome",
  "category": "sport",
  "startDate": "2024-12-20T10:00:00Z",
  "endDate": "2024-12-20T18:00:00Z",
  "location": {
    "address": "Via Roma 123",
    "city": "Roma",
    "state": "Lazio",
    "country": "Italia",
    "zipCode": "00100"
  },
  "capacity": 100,
  "image": "https://...",
  "tags": ["football", "summer", "tournament"]
}

Response (201):
{
  "message": "Event created successfully",
  "event": { ... }
}
```

### Update Event
```
PUT /events/:id
Headers: Authorization: Bearer <token>

Body: (same as create)

Response (200):
{
  "message": "Event updated successfully",
  "event": { ... }
}
```

### Delete Event
```
DELETE /events/:id
Headers: Authorization: Bearer <token>

Response (200):
{
  "message": "Event deleted successfully"
}
```

### Get My Events
```
GET /events/user/created
Headers: Authorization: Bearer <token>

Response (200):
[
  { ... event objects ... }
]
```

### Get Registered Events
```
GET /events/user/registered
Headers: Authorization: Bearer <token>

Response (200):
[
  { ... event objects ... }
]
```

### Register for Event
```
POST /events/:eventId/register
Headers: Authorization: Bearer <token>

Response (200):
{
  "message": "Registered successfully",
  "event": { ... }
}
```

### Cancel Registration
```
POST /events/:eventId/cancel-registration
Headers: Authorization: Bearer <token>

Response (200):
{
  "message": "Cancelled registration successfully",
  "event": { ... }
}
```

### Approve Event (Admin)
```
PATCH /events/:eventId/approve
Headers: Authorization: Bearer <token>

Response (200):
{
  "message": "Event approved successfully",
  "event": { ... }
}
```

### Reject Event (Admin)
```
PATCH /events/:eventId/reject
Headers: Authorization: Bearer <token>

Body:
{
  "reason": "Violates terms of service"
}

Response (200):
{
  "message": "Event rejected and deleted"
}
```

---

## 💬 Message Endpoints

### Get Event Messages
```
GET /messages/event/:eventId?page=1&limit=50
Headers: Authorization: Bearer <token>

Response (200):
{
  "messages": [...],
  "pagination": { ... }
}
```

### Send Message
```
POST /messages/event/:eventId
Headers: Authorization: Bearer <token>

Body:
{
  "content": "Looking forward to this event!",
  "image": "https://..." (optional)
}

Response (201):
{
  "message": "Message sent successfully",
  "data": { ... }
}
```

### Edit Message
```
PUT /messages/:messageId
Headers: Authorization: Bearer <token>

Body:
{
  "content": "Updated message content"
}

Response (200):
{
  "message": "Message updated successfully",
  "data": { ... }
}
```

### Delete Message
```
DELETE /messages/:messageId
Headers: Authorization: Bearer <token>

Response (200):
{
  "message": "Message deleted successfully"
}
```

---

## 🔔 Notification Endpoints

### Get Notifications
```
GET /notifications?page=1&limit=20
Headers: Authorization: Bearer <token>

Response (200):
{
  "notifications": [...],
  "unreadCount": 5,
  "pagination": { ... }
}
```

### Mark as Read
```
PATCH /notifications/:notificationId/read
Headers: Authorization: Bearer <token>

Response (200):
{
  "message": "Notification marked as read",
  "notification": { ... }
}
```

### Mark All as Read
```
PATCH /notifications/read-all
Headers: Authorization: Bearer <token>

Response (200):
{
  "message": "All notifications marked as read"
}
```

### Delete Notification
```
DELETE /notifications/:notificationId
Headers: Authorization: Bearer <token>

Response (200):
{
  "message": "Notification deleted"
}
```

---

## Socket.io Events

### Join Event Chat
```javascript
socket.emit('join-event', eventId);
```

### Send Message
```javascript
socket.emit('send-message', {
  eventId: 'event_id',
  messageId: 'message_id',
  content: 'Message text',
  senderName: 'John Doe'
});
```

### Listen to Messages
```javascript
socket.on('message', (data) => {
  console.log(data.content, data.senderName);
});
```

### Typing Indicator
```javascript
socket.emit('typing', { eventId: 'event_id', userName: 'John' });
socket.emit('stop-typing', { eventId: 'event_id', userName: 'John' });

socket.on('user-typing', (data) => console.log(data.userName + ' is typing'));
socket.on('user-stop-typing', (data) => console.log(data.userName + ' stopped'));
```

---

## Error Codes

```
400 - Bad Request
401 - Unauthorized
403 - Forbidden
404 - Not Found
409 - Conflict
422 - Unprocessable Entity
500 - Internal Server Error
```

---

## Rate Limiting

- 100 requests per 15 minutes per IP
- 50 requests per 15 minutes per user

---

## Versioning

API Version: v1
Last Updated: December 2024
