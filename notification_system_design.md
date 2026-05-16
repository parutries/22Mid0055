# Stage 1

## Notification Platform Overview

The campus notification platform enables students to receive real-time updates related to:

- Placements
- Events
- Results
- Announcements

The platform provides REST APIs for notification management and uses real-time communication mechanisms to instantly deliver notifications to connected users.

---

# REST API Design

## 1. Get All Notifications

### Endpoint

```http
GET /api/v1/notifications
```

### Headers

```http
Authorization: Bearer JWT_TOKEN
Content-Type: application/json
```

### Response (200 OK)

```json
{
  "success": true,
  "count": 2,
  "notifications": [
    {
      "id": "N101",
      "title": "Placement Drive",
      "message": "Google is hiring SDE interns",
      "type": "placement",
      "isRead": false,
      "createdAt": "2025-05-12T10:00:00Z"
    },
    {
      "id": "N102",
      "title": "Exam Results",
      "message": "Semester results published",
      "type": "result",
      "isRead": true,
      "createdAt": "2025-05-11T08:30:00Z"
    }
  ]
}
```

---

## 2. Create Notification

### Endpoint

```http
POST /api/v1/notifications
```

### Headers

```http
Authorization: Bearer JWT_TOKEN
Content-Type: application/json
```

### Request Body

```json
{
  "title": "Placement Drive",
  "message": "Microsoft hiring for SDE roles",
  "type": "placement"
}
```

### Response (201 Created)

```json
{
  "success": true,
  "message": "Notification created successfully",
  "notificationId": "N103"
}
```

---

## 3. Mark Notification as Read

### Endpoint

```http
PUT /api/v1/notifications/:id/read
```

### Headers

```http
Authorization: Bearer JWT_TOKEN
Content-Type: application/json
```

### Response (200 OK)

```json
{
  "success": true,
  "message": "Notification marked as read"
}
```

---

## 4. Delete Notification

### Endpoint

```http
DELETE /api/v1/notifications/:id
```

### Headers

```http
Authorization: Bearer JWT_TOKEN
Content-Type: application/json
```

### Response (200 OK)

```json
{
  "success": true,
  "message": "Notification deleted successfully"
}
```

---

# Notification JSON Schema

```json
{
  "id": "string",
  "title": "string",
  "message": "string",
  "type": "placement | result | event | announcement",
  "isRead": "boolean",
  "createdAt": "timestamp"
}
```

---

# Real-Time Notification Mechanism

The platform uses Socket.IO for real-time communication.

Whenever a new notification is created:

1. Backend stores notification in database
2. Socket.IO emits event to connected clients
3. Frontend instantly displays notification without page refresh

### Real-Time Event Example

```js
io.emit("new_notification", notificationData);
```

---

# Error Handling

## Invalid Request Response

### Response (400 Bad Request)

```json
{
  "success": false,
  "message": "Title and message are required"
}
```

---

## Unauthorized Response

### Response (401 Unauthorized)

```json
{
  "success": false,
  "message": "Invalid authentication token"
}
```

---

# Stage 2

# Database Design and Scalability

## Recommended Database

MongoDB is recommended for the notification platform.

### Reasons

- Flexible schema
- High write performance
- Easy horizontal scaling
- JSON-like document structure
- Suitable for real-time applications

---

# Notification Collection Schema

```json
{
  "_id": "ObjectId",
  "userId": "U101",
  "title": "Placement Drive",
  "message": "Amazon hiring for SDE role",
  "type": "placement",
  "isRead": false,
  "createdAt": "2025-05-12T10:00:00Z",
  "updatedAt": "2025-05-12T10:00:00Z"
}
```

---

# Scaling Challenges

As the number of users increases, the system may face:

- Large notification volume
- Slow database queries
- Increased storage requirements
- High concurrent writes
- Delay in real-time delivery

---

# Optimization Techniques

## 1. Database Indexing

Indexes can be added on:

- userId
- createdAt
- isRead

Example:

```js
db.notifications.createIndex({ userId: 1 });
```

---

## 2. Pagination

Notifications should be fetched using pagination to reduce payload size.

Example:

```http
GET /api/v1/notifications?page=1&limit=20
```

---

## 3. Redis Caching

Frequently accessed unread notifications can be cached using Redis to reduce database load.

---

## 4. Database Sharding

MongoDB sharding can distribute notifications across multiple servers for better scalability.

---

## 5. Archiving Old Notifications

Old notifications can be moved to archive collections to improve query performance.

---

# SQL vs NoSQL Comparison

| SQL Database | NoSQL Database |
| --- | --- |
| Fixed schema | Flexible schema |
| Vertical scaling | Horizontal scaling |
| Complex joins | Faster writes |
| Structured data | Semi-structured data |
| Harder to scale | Easy distributed scaling |

---

# Final Decision

MongoDB is preferred because the notification system handles large volumes of semi-structured data and requires high scalability with fast real-time writes.

---

# Conclusion

The proposed notification system provides:

- RESTful API architecture
- Real-time notifications using Socket.IO
- Scalable MongoDB database design
- Efficient handling of high notification traffic
- Optimized querying and storage strategies

The architecture ensures reliability, scalability, and real-time communication for campus-wide notifications.

![   
](image-1.png)

