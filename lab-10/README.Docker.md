# Running Lab 10 with Docker

## Build and run the backend image standalone
```bash
docker build -t lab-10-api .
docker run --env-file .env -p 5000:5000 lab-10-api
```

## Run the backend + MongoDB with Docker Compose
```bash
docker compose up --build
```

The API will be reachable at `http://localhost:5000/api/health` and `http://localhost:5000/api/courses`.
