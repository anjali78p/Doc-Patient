FROM python:3.11-slim
WORKDIR /app
COPY . .
ENV PORT=8080
# Uses the environment variable PORT provided by Cloud Run
CMD python -m http.server ${PORT}
