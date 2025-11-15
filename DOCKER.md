# Docker Deployment Guide for Whiteboard App

This guide explains how to deploy the Whiteboard App using Docker.

## Prerequisites

- [Docker](https://docs.docker.com/get-docker/) installed on your machine
- [Docker Compose](https://docs.docker.com/compose/install/) (optional, but recommended)

## Option 1: Using Docker Compose (Recommended)

1. Navigate to the project root directory:

   ```bash
   cd /path/to/Whiteboard
   ```

2. Build and start the container using docker-compose:

   ```bash
   docker-compose up -d
   ```

3. Access the application in your browser:

   ```
   http://localhost:8080
   ```

4. To stop the container:
   ```bash
   docker-compose down
   ```

## Option 2: Using Docker without Compose

1. Navigate to the project root directory:

   ```bash
   cd /path/to/Whiteboard
   ```

2. Build the Docker image:

   ```bash
   docker build -t whiteboard-app .
   ```

3. Run the container:

   ```bash
   docker run -d -p 8080:80 --name whiteboard-app whiteboard-app
   ```

4. Access the application in your browser:

   ```
   http://localhost:8080
   ```

5. To stop the container:

   ```bash
   docker stop whiteboard-app
   ```

6. To remove the container:
   ```bash
   docker rm whiteboard-app
   ```

## Development Mode

If you want to develop with hot-reload while using Docker:

1. Modify the `docker-compose.yml` to uncomment the volumes section.
2. Use the following command:
   ```bash
   docker-compose -f docker-compose.dev.yml up
   ```

## Troubleshooting

- If you encounter permission issues, try running Docker commands with `sudo` (Linux/macOS).
- If the container fails to start, check logs with `docker logs whiteboard-app`.
- If you make changes to the Dockerfile, rebuild the image with `docker-compose build` or `docker build -t whiteboard-app .`.
