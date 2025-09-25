# 🏛️ Function Hall Management System

A complete function hall booking management system with a modern, responsive frontend and robust backend API.

## ✨ Features

### For Customers
- **Easy Booking**: Simple form to book the function hall
- **Real-time Validation**: Form validation with helpful error messages
- **Responsive Design**: Works perfectly on desktop and mobile devices
- **Live Statistics**: View hall usage statistics on the homepage

### For Administrators
- **Admin Dashboard**: Complete booking management interface
- **CRUD Operations**: Create, read, update, and delete bookings
- **Real-time Updates**: Live data refresh and status updates
- **Statistics View**: Comprehensive hall usage analytics
- **Secure Login**: Protected admin panel with authentication

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MySQL Server
- npm or yarn

### Installation

1. **Clone or download the project**
   ```bash
   cd function-hall
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Setup database**
   ```bash
   npm run setup
   ```
   This will:
   - Create the `function_hall` database
   - Create necessary tables
   - Insert default admin credentials

4. **Start the server**
   ```bash
   npm start
   ```

5. **Access the application**
   - Homepage: http://localhost:3000
   - Booking Form: http://localhost:3000/booking.html
   - Admin Panel: http://localhost:3000/login.html

## 🔐 Default Admin Credentials

- **Username**: `admin`
- **Password**: `admin123`

## 📁 Project Structure

```
function-hall/
├── backend/
│   ├── server.js          # Express.js server with API endpoints
│   └── db.js              # MySQL database connection and operations
├── frontend/
│   ├── index.html         # Homepage with statistics
│   ├── booking.html       # Customer booking form
│   ├── admin.html         # Admin dashboard
│   ├── login.html         # Admin login page
│   └── style.css          # Modern CSS styling
├── setup.js               # Database setup script
├── package.json           # Dependencies and scripts
└── README.md              # This file
```

## 🛠️ API Endpoints

### Booking Endpoints
- `POST /book` - Create a new booking
- `GET /bookings` - Get all bookings (admin)
- `GET /bookings/:id` - Get single booking
- `PUT /bookings/:id` - Update booking
- `DELETE /bookings/:id` - Delete booking

### Admin Endpoints
- `POST /login` - Admin authentication

### Statistics Endpoints
- `GET /stats` - Get hall usage statistics

## 🎨 Features Overview

### Frontend Features
- **Modern UI**: Beautiful gradient design with glassmorphism effects
- **Responsive Layout**: Mobile-first design that works on all devices
- **Form Validation**: Client-side validation with real-time feedback
- **Loading States**: Visual feedback during API calls
- **Status Messages**: Success, error, and info notifications
- **Statistics Dashboard**: Live data display on homepage

### Backend Features
- **RESTful API**: Clean, well-structured API endpoints
- **Data Validation**: Server-side validation for all inputs
- **Error Handling**: Comprehensive error handling and responses
- **Database Integration**: MySQL database with automatic setup
- **CORS Support**: Cross-origin resource sharing enabled
- **Static File Serving**: Serves frontend files directly

### Database Schema

#### Bookings Table
- `id` - Primary key (auto-increment)
- `name` - Customer name
- `date` - Event date
- `guests` - Number of guests
- `created_at` - Timestamp

#### Admins Table
- `id` - Primary key (auto-increment)
- `username` - Admin username
- `password` - Admin password
- `created_at` - Timestamp

## 🔧 Configuration

### Database Configuration
Update the database connection details in `backend/db.js`:

```javascript
const connection = mysql.createConnection({
  host: "localhost",
  user: "root",           // Your MySQL username
  password: "",           // Your MySQL password
  database: "function_hall"
});
```

### Server Configuration
The server runs on port 3000 by default. To change this, update the port in `backend/server.js`:

```javascript
app.listen(3000, () => {
  console.log("🚀 Server running at http://localhost:3000");
});
```

## 🚀 Deployment

### Local Development
```bash
npm run dev  # Uses nodemon for auto-restart
```

### Production
```bash
npm start
```

## 🐛 Troubleshooting

### Common Issues

1. **Database Connection Error**
   - Ensure MySQL is running
   - Check connection credentials in `backend/db.js`
   - Run `npm run setup` to initialize the database

2. **Port Already in Use**
   - Change the port in `backend/server.js`
   - Kill any process using port 3000

3. **Module Not Found**
   - Run `npm install` to install dependencies
   - Check Node.js version (requires v14+)

## 📝 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

If you encounter any issues or have questions, please create an issue in the project repository.

---

**Happy Booking! 🎉**
