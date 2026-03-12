# Retail Analysis Backend

A robust FastAPI backend for processing retail data, performing machine learning analysis, and providing API endpoints for the frontend.

## 🚀 Tech Stack

- **Framework:** FastAPI
- **Server:** Uvicorn
- **Database:** MongoDB (via Motor/Pymongo)
- **Data Processing:** Pandas, NumPy
- **Machine Learning:** Scikit-learn
- **Validation:** Pydantic

## 🛠️ Setup & Installation

1. **Navigate to the backend directory:**
   ```bash
   cd backend
   ```

2. **Create a virtual environment:**
   ```bash
   python -m venv venv
   ```

3. **Activate the virtual environment:**
   - **Windows:**
     ```bash
     .\venv\Scripts\activate
     ```
   - **macOS/Linux:**
     ```bash
     source venv/bin/activate
     ```

4. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

5. **Environment Configuration:**
   Copy the `.env.example` file to a new file named `.env` and fill in the necessary environment variables (e.g., MongoDB URI, Secret Keys).
   ```bash
   cp .env.example .env
   ```

## 💻 Running the Application

### Start the Development Server
```bash
uvicorn app.main:app --reload
```
The API will be available at `http://localhost:8000`.

### API Documentation
FastAPI automatically generates interactive API documentation:
- **Swagger UI:** `http://localhost:8000/docs`
- **ReDoc:** `http://localhost:8000/redoc`

## 📁 Project Structure

- `app/main.py`: Entry point of the application.
- `app/routes/`: API endpoint definitions.
- `app/models/`: Pydantic models for data validation.
- `app/services/`: Business logic and external service integrations.
- `app/db/`: Database connection and configuration.
- `app/ml_models/`: Machine learning model implementations.
