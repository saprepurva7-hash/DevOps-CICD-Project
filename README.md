# Automated Code Deployment Using CI/CD Pipeline

## Project Overview
This project demonstrates an automated CI/CD pipeline using GitHub Actions and Docker. A simple Node.js web application is built, tested, containerized, and pushed to Docker Hub whenever code is pushed to the `main` branch.

## Technologies Used
- Node.js – Web application
- Git and GitHub – Version control
- GitHub Actions – CI/CD automation
- Docker – Application containerization
- Docker Hub – Docker image repository

## Project Workflow
1. Develop the Node.js application.
2. Push source code to GitHub.
3. GitHub Actions automatically triggers the workflow.
4. Install dependencies and test the application.
5. Build the Docker image.
6. Push the Docker image to Docker Hub.

## Docker Hub Repository
[View Docker Image](https://hub.docker.com/r/purvasapre21/devops-demo)

## Run the Application Locally

Pull the Docker image:

```bash
docker pull purvasapre21/devops-demo:latest
```

Run the container:

```bash
docker run -d -p 3000:3000 --name devops-container purvasapre21/devops-demo:latest
```

Open in your browser:

`http://localhost:3000`

## GitHub Actions
The workflow is located at:

`.github/workflows/main.yml`

It automatically builds and pushes the Docker image whenever changes are pushed to the `main` branch.

## Project Outcome
Successfully implemented and tested an automated CI/CD pipeline that builds and publishes Docker images using GitHub Actions and Docker Hub.