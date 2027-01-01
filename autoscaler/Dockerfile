FROM python:3.12-slim
WORKDIR /srv
COPY autoscaler/requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY autoscaler ./autoscaler
# GET /status for the dashboard (STATUS_PORT)
EXPOSE 8080
CMD ["python", "-m", "autoscaler.controller"]
