#!/usr/bin/env bash
# CD pre-flight check for the LAB machine. Run it as the normal user (the one that runs rootless
# Docker and the Jenkins agent), from the repository root:
#
#     bash scripts/cd-preflight.sh
#
# It only reads things, pulls/builds two images (hashicorp/terraform, hms-ansible), and writes two
# small test files into ~/hms-cd that it removes again. It never uses sudo, the docker group or
# /var/run/docker.sock. Paste the whole output back if anything says FAIL.

TF_IMAGE="hashicorp/terraform:1.9.8"
CD_DIR="$HOME/hms-cd"
pass=0
fail=0
ok()  { echo "PASS  $*"; pass=$((pass + 1)); }
bad() { echo "FAIL  $*"; fail=$((fail + 1)); }

if [ ! -f Jenkinsfile ] || [ ! -d terraform/azure ]; then
  echo "Run this from the repository root (the folder with the Jenkinsfile)."
  exit 1
fi

echo "== 1. Rootless Docker"
ctx="$(docker context show 2>&1)"
if [ "$ctx" = "rootless" ]; then ok "docker context show = rootless"; else bad "docker context show = '$ctx' (expected: rootless)"; fi
if docker info --format '{{.SecurityOptions}}' 2>/dev/null | grep -q rootless; then
  ok "the Docker daemon reports rootless mode"
else
  bad "docker info does not report rootless mode"
fi

echo "== 2. Terraform container"
if docker pull -q "$TF_IMAGE" > /dev/null && docker run --rm "$TF_IMAGE" version | head -1; then
  ok "$TF_IMAGE pulls and runs"
else
  bad "could not pull or run $TF_IMAGE"
fi

echo "== 3. Ansible container"
if docker build -q -t hms-ansible ./ansible > /dev/null && docker run --rm hms-ansible ansible --version | head -1; then
  ok "hms-ansible image builds and runs"
else
  bad "could not build or run the hms-ansible image (ansible/Dockerfile)"
fi

echo "== 4. State folder $CD_DIR"
mkdir -p "$CD_DIR" && chmod 700 "$CD_DIR"
me="$(id -un)"
# A container (root inside) writes a file into the mounted folder; on the host it must belong to you.
docker run --rm --entrypoint sh -v "$CD_DIR":/state "$TF_IMAGE" -c 'echo written-by-container > /state/.preflight-test'
owner="$(stat -c %U "$CD_DIR/.preflight-test" 2>/dev/null)"
if [ "$owner" = "$me" ] && grep -q written-by-container "$CD_DIR/.preflight-test" 2>/dev/null; then
  ok "a file written by a container is owned by $me and readable"
else
  bad "a file written by a container is owned by '${owner:-?}', not $me (or is unreadable)"
fi
# The other way round: a 600 key file written by you must be readable inside the Ansible container.
( umask 077; echo dummy-key > "$CD_DIR/.preflight-key" )
if docker run --rm -v "$CD_DIR":/state:ro hms-ansible test -r /state/.preflight-key; then
  ok "a 600 file in $CD_DIR is readable inside the Ansible container"
else
  bad "the Ansible container cannot read a 600 file from $CD_DIR"
fi
rm -f "$CD_DIR/.preflight-test" "$CD_DIR/.preflight-key"

echo "== 5. CD files"
tmp="$(mktemp -d)"
cp terraform/azure/*.tf "$tmp/"
if docker run --rm -v "$tmp":/tf -w /tf "$TF_IMAGE" init -backend=false -input=false > /dev/null \
   && docker run --rm -v "$tmp":/tf -w /tf "$TF_IMAGE" validate; then
  ok "terraform validate"
else
  bad "terraform validate"
fi
rm -rf "$tmp"
if docker run --rm -v "$PWD":/work hms-ansible ansible-playbook -i "203.0.113.10," --syntax-check /work/ansible/deploy.yml; then
  ok "ansible-playbook --syntax-check"
else
  bad "ansible-playbook --syntax-check"
fi
if DOCKERHUB_USER=anuththarasz IMAGE_TAG=check DB_PASSWORD=check JWT_SECRET=check PUBLIC_IP=203.0.113.10 \
   docker compose -f docker-compose.prod.yml config -q; then
  ok "docker compose -f docker-compose.prod.yml config"
else
  bad "docker compose -f docker-compose.prod.yml config"
fi

echo "== 6. Network from the lab"
if timeout 5 bash -c '</dev/tcp/github.com/22' 2> /dev/null; then
  ok "outgoing SSH (port 22) works: Ansible can reach the Azure VM"
else
  bad "outgoing port 22 looks blocked: Ansible needs it to reach the VM. Tell the instructor."
fi
for host in login.microsoftonline.com management.azure.com; do
  code="$(curl -s -o /dev/null -w '%{http_code}' --max-time 10 "https://$host/")"
  if [ "$code" != "000" ]; then ok "https://$host reachable (HTTP $code)"; else bad "https://$host not reachable"; fi
done

echo "== 7. Docker Hub repositories are public (the VM pulls without logging in)"
for repo in hms-backend hms-frontend; do
  private="$(curl -s --max-time 10 "https://hub.docker.com/v2/repositories/anuththarasz/$repo/" \
    | grep -o '"is_private": *[a-z]*' | grep -o '[a-z]*$')"
  if [ "$private" = "false" ]; then ok "anuththarasz/$repo is public"; else bad "anuththarasz/$repo is private or missing"; fi
done

echo
echo "Result: $pass passed, $fail failed"
