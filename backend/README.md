Quick start (dev container / Ubuntu):

1. Install and run locally
   cd /workspaces/amfit/backend
   python -m pip install -r requirements.txt
   uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload

2. Test endpoint
   curl -s -X POST -H "Content-Type: application/json" http://localhost:8000/bmi -d '{"weight":70,"height_cm":175}' | jq

3. Frontend integration
   - Set frontend VITE_API_URL to point at the backend:
     /workspaces/amfit/frontend/.env
     VITE_API_URL=http://host.docker.internal:8000
     (or http://localhost:8000 if both run in same environment)
   - Restart the frontend dev server.

4. Open frontend
   $BROWSER http://localhost:5173