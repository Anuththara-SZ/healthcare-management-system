// CI pipeline: test, build and push the Docker images. CD is in Jenkinsfile.cd.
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

    // CI ends here. Deployment lives in its own pipeline (Jenkinsfile.cd); start it with the tag just pushed.
    stage('Trigger CD') {
      steps {
        build job: 'hms-cd-pipeline', parameters: [string(name: 'IMAGE_TAG', value: env.IMAGE_TAG)], wait: false
      }
    }
  }

  post {
    always  { sh 'docker logout || true' }
    success { echo "Build ${env.BUILD_NUMBER} passed: tested and pushed to Docker Hub. CD pipeline queued." }
    failure { echo "Build ${env.BUILD_NUMBER} failed. Check the stage marked red." }
  }
}
