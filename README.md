# Amfit BMI Calculator

This project is a simple BMI calculator with a React frontend and a FastAPI backend.

## How to run the application

### Backend (FastAPI)

1.  Navigate to the `backend` directory:
    ```bash
    cd amfit/backend
    ```

2.  Create a virtual environment and activate it:
    ```bash
    python -m venv venv
    .\venv\Scripts\activate
    ```

3.  Install the dependencies:
    ```bash
    pip install -r requirements.txt
    ```

4.  Run the backend server:
    ```bash
    uvicorn app.main:app --reload
    ```
    The backend will be running at `http://127.0.0.1:8000`.

### Frontend (React)

1.  Navigate to the `frontend` directory:
    ```bash
    cd amfit/frontend
    ```

2.  Install the dependencies:
    ```bash
    npm install
    ```

3.  Run the frontend development server:
    ```bash
    npm run dev
    ```
    The frontend will be running at `http://localhost:5173`.

4.  Open your browser and go to `http://localhost:5173` to use the BMI calculator.

## How to run with Docker

1.  Make sure you have Docker and Docker Compose installed.

2.  From the `amfit` directory, run the following command:
    ```bash
    docker-compose up --build
    ```

3.  The frontend will be available at `http://localhost:5173` and the backend at `http://localhost:8000`.

## API Endpoint

The backend exposes the following API endpoint:

*   `POST /api/v1/bmi`: Calculate BMI.

    Request body:
    ```json
    {
      "weight": 70,
      "height_cm": 170
    }
    ```

    Response:
    ```json
    {
      "bmi": 24.22,
      "category": "Normal weight"
    }
    ```