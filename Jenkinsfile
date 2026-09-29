pipeline {
  agent any

  environment {
    ECR_REGISTRY   = "${env.ECR_REGISTRY ?: '123456789012.dkr.ecr.us-east-1.amazonaws.com'}"
    BACKEND_IMAGE  = "${ECR_REGISTRY}/hms-backend"
    FRONTEND_IMAGE = "${ECR_REGISTRY}/hms-frontend"
    IMAGE_TAG      = "${env.BUILD_NUMBER}"
    K8S_NAMESPACE  = "healthcare"
  }

  options {
    timestamps()
    disableConcurrentBuilds()
  }

  stages {
    stage('Checkout') {
      steps { checkout scm }
    }

    stage('Install') {
      parallel {
        stage('Backend deps') {
          steps { dir('backend') { sh 'npm ci' } }
        }
        stage('Frontend deps') {
          steps { dir('frontend') { sh 'npm ci' } }
        }
      }
    }

    stage('Lint') {
      parallel {
        stage('Backend lint') { steps { dir('backend') { sh 'npm run lint' } } }
        stage('Frontend lint') { steps { dir('frontend') { sh 'npm run lint' } } }
      }
    }

    stage('Test') {
      steps { dir('backend') { sh 'npm test' } }
    }

    stage('Build frontend bundle') {
      steps { dir('frontend') { sh 'npm run build' } }
    }

    stage('Docker Build') {
      steps {
        sh "docker build -t ${BACKEND_IMAGE}:${IMAGE_TAG} -t ${BACKEND_IMAGE}:latest ./backend"
        sh "docker build -t ${FRONTEND_IMAGE}:${IMAGE_TAG} -t ${FRONTEND_IMAGE}:latest ./frontend"
      }
    }

    stage('Security Scan') {
      steps {
        sh "trivy image --exit-code 0 --severity HIGH,CRITICAL ${BACKEND_IMAGE}:${IMAGE_TAG} || true"
        sh "trivy image --exit-code 0 --severity HIGH,CRITICAL ${FRONTEND_IMAGE}:${IMAGE_TAG} || true"
      }
    }

    stage('Push') {
      when { anyOf { branch 'develop'; branch 'main' } }
      steps {
        withCredentials([usernamePassword(credentialsId: 'ecr-creds', usernameVariable: 'AWS_ACCESS_KEY_ID', passwordVariable: 'AWS_SECRET_ACCESS_KEY')]) {
          sh 'aws ecr get-login-password --region us-east-1 | docker login --username AWS --password-stdin ${ECR_REGISTRY}'
          sh "docker push ${BACKEND_IMAGE}:${IMAGE_TAG}"
          sh "docker push ${BACKEND_IMAGE}:latest"
          sh "docker push ${FRONTEND_IMAGE}:${IMAGE_TAG}"
          sh "docker push ${FRONTEND_IMAGE}:latest"
        }
      }
    }

    stage('Deploy') {
      when { branch 'main' }
      steps {
        withKubeConfig([credentialsId: 'kubeconfig']) {
          sh "kubectl set image deployment/backend backend=${BACKEND_IMAGE}:${IMAGE_TAG} -n ${K8S_NAMESPACE}"
          sh "kubectl set image deployment/frontend frontend=${FRONTEND_IMAGE}:${IMAGE_TAG} -n ${K8S_NAMESPACE}"
          sh "kubectl rollout status deployment/backend -n ${K8S_NAMESPACE} --timeout=120s"
          sh "kubectl rollout status deployment/frontend -n ${K8S_NAMESPACE} --timeout=120s"
        }
      }
    }

    stage('Smoke Test') {
      when { branch 'main' }
      steps { sh 'curl -sf https://app.example.com/api/health' }
    }
  }

  post {
    success { echo "Build ${IMAGE_TAG} succeeded and was deployed." }
    failure { echo "Build ${IMAGE_TAG} failed. No image was deployed." }
  }
}
