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

    // ---------------- CD (Azure) ----------------
    // Terraform and Ansible run inside containers on rootless Docker, so nothing is installed on the lab machine.
    // $HOME/hms-cd on the lab machine keeps the Terraform state and the VM's SSH key between builds.

    stage('CD 1: Provision Azure VM (Terraform)') {
      steps {
        withCredentials([
          string(credentialsId: 'azure-client-id',       variable: 'ARM_CLIENT_ID'),
          string(credentialsId: 'azure-client-secret',   variable: 'ARM_CLIENT_SECRET'),
          string(credentialsId: 'azure-tenant-id',       variable: 'ARM_TENANT_ID'),
          string(credentialsId: 'azure-subscription-id', variable: 'ARM_SUBSCRIPTION_ID')
        ]) {
          sh '''
            CD_DIR="$HOME/hms-cd"
            mkdir -p "$CD_DIR"
            chmod 700 "$CD_DIR"   # the state file contains the VM's SSH private key, so owner-only
            TF="docker run --rm -v $WORKSPACE/terraform/azure:/tf -v $CD_DIR:/state -w /tf \
                -e ARM_CLIENT_ID -e ARM_CLIENT_SECRET -e ARM_TENANT_ID -e ARM_SUBSCRIPTION_ID \
                hashicorp/terraform:1.9.8"
            $TF init -input=false
            $TF apply -auto-approve -input=false
            $TF output -raw public_ip > "$CD_DIR/public_ip.txt"
            $TF output -raw ssh_private_key > "$CD_DIR/ssh_key.pem"
            chmod 600 "$CD_DIR/ssh_key.pem"
            echo "VM public IP: $(cat "$CD_DIR/public_ip.txt")"
          '''
        }
      }
    }

    stage('CD 2: Configure and deploy (Ansible)') {
      steps {
        withCredentials([
          string(credentialsId: 'hms-db-password', variable: 'DB_PASSWORD'),
          string(credentialsId: 'hms-jwt-secret',  variable: 'JWT_SECRET')
        ]) {
          sh '''
            CD_DIR="$HOME/hms-cd"
            docker build -t hms-ansible ./ansible
            IP=$(cat "$CD_DIR/public_ip.txt")
            docker run --rm \
              -v "$WORKSPACE":/work \
              -v "$CD_DIR":/state:ro \
              -e ANSIBLE_HOST_KEY_CHECKING=False \
              -e DB_PASSWORD -e JWT_SECRET -e DOCKERHUB_USER -e IMAGE_TAG \
              hms-ansible \
              ansible-playbook -i "$IP," -u azureuser --private-key /state/ssh_key.pem /work/ansible/deploy.yml
          '''
        }
      }
    }

    stage('Smoke test') {
      steps {
        sh '''
          IP=$(cat "$HOME/hms-cd/public_ip.txt")
          for i in $(seq 1 20); do
            if curl -sf "http://$IP/api/health"; then
              echo
              curl -sf "http://$IP/" | grep -q '<div id="root">' || { echo "FAIL: the web page did not load"; exit 1; }
              echo "Deployed: http://$IP"
              exit 0
            fi
            sleep 5
          done
          echo "FAIL: http://$IP/api/health did not return 200"
          exit 1
        '''
      }
    }
  }

  post {
    always  { sh 'docker logout || true' }
    success { echo "Build ${env.BUILD_NUMBER} passed: tested, pushed to Docker Hub and deployed to Azure." }
    failure { echo "Build ${env.BUILD_NUMBER} failed. Check the stage marked red." }
  }
}
