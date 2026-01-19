# Employee Management Dashboard

A comprehensive React-based employee management system with authentication, CRUD operations, search/filter functionality, and modern UI/UX.

## Features

### Authentication
- Login page with mock authentication
- Protected routes for dashboard access
- Logout functionality

### Employee Management Dashboard
- **Dashboard Summary**: Display total employees, active/inactive counts
- **Employee List**: Table view with all employee details
- **Employee Form**: Add/Edit employee with validation
- **Search & Filter**: Search by name, filter by gender and status
- **Actions**: Edit, Delete (with confirmation), Toggle active/inactive status
- **Print**: Print employee list functionality

### Technical Features
- Form validation using React Hook Form
- Image upload with preview
- Local storage for data persistence
- Responsive design with Tailwind CSS
- Clean component architecture

## Tech Stack

- **Frontend**: React 19
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM
- **Forms**: React Hook Form
- **Icons**: Lucide React
- **State Management**: React Context + Local Storage

## Project Structure

```
src/
├── components/
│   ├── EmployeeForm.jsx      # Add/Edit employee form
│   ├── EmployeeList.jsx      # Employee table component
│   └── SearchFilter.jsx      # Search and filter controls
├── contexts/
│   ├── AuthContext.jsx       # Authentication context
│   └── EmployeeContext.jsx   # Employee data context
├── pages/
│   ├── Dashboard.jsx         # Main dashboard page
│   └── Login.jsx             # Login page
├── App.jsx                   # Root component (not used with routing)
├── index.css                 # Global styles with Tailwind
└── main.jsx                  # Application entry point with routing
```

## Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd employement-management
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   - Navigate to `http://localhost:5174`
   - Login with credentials: `admin` / `password`

## Usage

### Login
- Use username: `admin` and password: `password`
- After successful login, you'll be redirected to the dashboard

### Dashboard
- View employee statistics in the summary cards
- Use search bar to find employees by name
- Apply filters for gender and active/inactive status
- Click "Add Employee" to create new employees
- Use action buttons to edit, delete, or toggle employee status
- Click "Print" to print the employee list

### Adding/Editing Employees
- Fill in all required fields (*)
- Upload profile image (optional)
- Select gender, date of birth, and state
- Toggle active status
- Form includes validation and image preview

## API/Data Storage

- **Mock Authentication**: Simple username/password check
- **Data Persistence**: Local Storage (JSON format)
- **Initial Data**: Pre-populated with 2 sample employees

## Assumptions & Design Decisions

- **Authentication**: Mock implementation for demo purposes
- **Data Storage**: Local Storage instead of real API for simplicity
- **Image Upload**: Base64 encoding for local storage compatibility
- **State Management**: Context API for global state
- **UI/UX**: Clean, modern design with Tailwind CSS
- **Validation**: Client-side validation with React Hook Form
- **Print**: Basic browser print functionality

## Browser Support

- Modern browsers with ES6+ support
- Tested on Chrome, Firefox, Safari, Edge

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is for educational purposes.
