pipeline {
  agent any

  environment {
    DOCKERHUB_USER = 'anuththarasz'
    BACKEND_IMAGE  = "${DOCKERHUB_USER}/hms-backend"
    FRONTEND_IMAGE = "${DOCKERHUB_USER}/hms-frontend"
    IMAGE_TAG      = "${env.BUILD_NUMBER}"
  }

  options {
    timestamps()
    disableConcurrentBuilds()
  }

  stages {
    stage('Checkout') {
      steps { checkout scm }
    }

    stage('Install dependencies') {
      parallel {
        stage('Backend') { steps { dir('backend') { sh 'npm ci' } } }
        stage('Frontend') { steps { dir('frontend') { sh 'npm ci' } } }
      }
    }

    stage('Lint') {
      parallel {
        stage('Backend') { steps { dir('backend') { sh 'npm run lint' } } }
        stage('Frontend') { steps { dir('frontend') { sh 'npm run lint' } } }
      }
    }

    stage('Test') {
      steps { dir('backend') { sh 'NODE_ENV=test npm test' } }
    }

    stage('Build frontend bundle') {
      steps { dir('frontend') { sh 'npm run build' } }
    }

    stage('Docker build') {
      steps {
        sh "docker build -t ${BACKEND_IMAGE}:${IMAGE_TAG} -t ${BACKEND_IMAGE}:latest ./backend"
        sh "docker build -t ${FRONTEND_IMAGE}:${IMAGE_TAG} -t ${FRONTEND_IMAGE}:latest ./frontend"
      }
    }

    stage('Push to Docker Hub') {
      steps {
        withCredentials([usernamePassword(credentialsId: 'dockerhub-creds', usernameVariable: 'DH_USER', passwordVariable: 'DH_PASS')]) {
          sh 'echo "$DH_PASS" | docker login -u "$DH_USER" --password-stdin'
          sh "docker push ${BACKEND_IMAGE}:${IMAGE_TAG}"
          sh "docker push ${BACKEND_IMAGE}:latest"
          sh "docker push ${FRONTEND_IMAGE}:${IMAGE_TAG}"
          sh "docker push ${FRONTEND_IMAGE}:latest"
        }
      }
    }

    stage('Deploy') {
      steps { sh 'docker compose up -d --build' }
    }

    stage('Smoke test') {
      steps {
        sh '''
          for i in $(seq 1 20); do
            curl -sf http://localhost:5000/api/health && exit 0
            sleep 5
          done
          exit 1
        '''
      }
    }
  }

  post {
    success { echo "Build ${env.BUILD_NUMBER} passed: tested, pushed to Docker Hub and deployed." }
    failure { echo "Build ${env.BUILD_NUMBER} failed. Check the stage marked red." }
  }
}
