FROM python:3.12-slim
WORKDIR /srv
COPY autoscaler/requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY autoscaler ./autoscaler
CMD ["python", "-m", "autoscaler.controller"]
