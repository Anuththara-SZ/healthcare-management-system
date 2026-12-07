pipeline {
  agent { label 'rootless-docker' }

  environment {
    DOCKERHUB_USER = 'anuththarasz'
    BACKEND_IMAGE  = "${DOCKERHUB_USER}/hms-backend"
    FRONTEND_IMAGE = "${DOCKERHUB_USER}/hms-frontend"
    IMAGE_TAG      = "${env.BUILD_NUMBER}"
    // Node containers use -u 0:0: in rootless Docker, container root is the normal Linux user outside.
  }

  options {
    timestamps()
    disableConcurrentBuilds()
  }

  stages {
    stage('Checkout') {
      steps { checkout scm }
    }

    stage('Backend: install, lint, test') {
      agent { docker { image 'node:20'; args '-u 0:0 -e HOME=/tmp -e npm_config_cache=/tmp/.npm'; reuseNode true } }
      steps {
        dir('backend') {
          sh 'npm ci'
          sh 'npm run lint'
          sh 'NODE_ENV=test npm test'
        }
      }
    }

    stage('Frontend: install, lint, build') {
      agent { docker { image 'node:20'; args '-u 0:0 -e HOME=/tmp -e npm_config_cache=/tmp/.npm'; reuseNode true } }
      steps {
        dir('frontend') {
          sh 'npm ci'
          sh 'npm run lint'
          sh 'npm run build'
        }
      }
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
    always  { sh 'docker logout || true' }
    success { echo "Build ${env.BUILD_NUMBER} passed: tested, pushed to Docker Hub and deployed." }
    failure { echo "Build ${env.BUILD_NUMBER} failed. Check the stage marked red." }
  }
}
