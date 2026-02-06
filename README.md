# HRMS Lite
# This complete package of HRMS is built on Arch Linux to run on windows please check or contact
HRMS Lite is a lightweight, full-stack Human Resource Management System designed to streamline employee management and attendance tracking. It features a responsive React frontend and a robust FastAPI backend.

## Features

-   **Dashboard**: Real-time overview of total employees and daily attendance stats.
-   **Employee Management**: Add, view, and delete employee records.
-   **Attendance Tracking**: Mark daily attendance (Present/Absent) with date selection.
-   **Attendance History**: View historical attendance records for each employee.
-   **Dynamic Greeting**: Personalized greeting based on the time of day.
-   **Live Data**: "Who is Present Today" list on the dashboard.

## Tech Stack

### Frontend
-   **React** (Vite): Fast and modern UI library.
-   **Tailwind CSS**: Utility-first framework for styling.
-   **Axios**: HTTP client for API requests.
-   **Lucide React**: Clean and modern icons.
-   **React Router DOM**: Client-side routing.

### Backend
-   **FatAPI**: High-performance Python web framework.
-   **SQLAlchemy**: ORM for database management.
-   **SQLite**: Lightweight, serverless database for local persistence.
-   **Pydantic**: Data validation and serialization.
-   **Uvicorn**: ASGI web server implementation.

## Getting Started

### Prerequisites
-   Node.js (v18+ recommended)
-   Python (v3.8+)

### Installation & Running

1.  **Backend Setup**
    Navigate to the `backend` directory:
    ```bash
    cd backend
    ```
    Create a virtual environment (optional but recommended):
    ```bash
    python -m venv venv
    source venv/bin/activate  # On Windows: venv\Scripts\activate
    ```
    Install dependencies:
    ```bash
    pip install -r requirements.txt
    ```
    Start the server:
    ```bash
    uvicorn main:app --reload
    ```
    The backend API will run at `http://localhost:8000`.

2.  **Frontend Setup**
    Navigate to the `frontend` directory in a new terminal:
    ```bash
    cd frontend
    ```
    Install dependencies:
    ```bash
    npm install
    ```
    Start the development server:
    ```bash
    npm run dev
    ```
    The application will be accessible at `http://localhost:5173`.

## Assumptions & Limitations

-   **Database**: Uses SQLite for simplicity, which is stored locally in `backend/hrms.db`. Not suitable for large-scale concurrent writes without configuration tuning.
-   **Authentication**: No user authentication or role-based access control (RBAC) is implemented. The system assumes a single admin user.
-   **Validation**: Basic email uniqueness validation is implemented.
-   **Deployment**: This setup is intended for local development. Production deployment would require a robust database (PostgreSQL), strict CORS settings, and a production-grade server (Gunicorn/Nginx).

## Developer
Developed by **Harsh Kumar Singh**.
