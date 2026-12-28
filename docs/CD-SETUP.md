# CD to Azure with Jenkins, Terraform and Ansible

## Two separate pipelines

| Jenkins job | Script Path | Does |
|---|---|---|
| `hms-pipeline` (CI) | `Jenkinsfile` | test, build, push images, then start the CD job |
| `hms-cd-pipeline` (CD) | `Jenkinsfile.cd` | Terraform, Ansible, smoke test |

Create the CD job once: **New Item → `hms-cd-pipeline` → Pipeline → Pipeline script from SCM → Git**, with the same repository and branch as `hms-pipeline`, and Script Path `Jenkinsfile.cd`. Create it **before** the next CI build, or the *Trigger CD* stage fails.

The CD job has two parameters: `IMAGE_TAG` (CI passes its build number) and `AZURE_LOCATION`. CI passes only `IMAGE_TAG`, so CD builds started by CI use the job's saved default for `AZURE_LOCATION`. To change region, edit the default in `Jenkinsfile.cd`, push, then run `hms-cd-pipeline` once with **Build with Parameters** and the new region (Jenkins saves a changed default only when a build runs). To see the regions your subscription allows, run this in Cloud Shell:

    az policy assignment list --query "[].parameters.listOfAllowedLocations.value" -o tsv

## What happens in the stages

| Stage | Tool | What it does |
|---|---|---|
| Checkout, Backend, Frontend | Jenkins + `node:20` containers | **CI:** install, lint, test, build |
| Docker build, Push to Docker Hub | Docker | **CI:** build `hms-backend` and `hms-frontend`, push them tagged with the build number and `latest` |
| Trigger CD | Jenkins | **CI:** queue `hms-cd-pipeline` with this build number as `IMAGE_TAG`. CI doesn't wait for it, so a green CI build doesn't mean the deployment succeeded |
| CD 1: Provision Azure VM | Terraform (container) | Create or update the resource group `hms-rg`, network, firewall (ports 22 and 80), public IP and one Ubuntu 22.04 VM. Terraform also generates the VM's SSH key. |
| CD 2: Configure and deploy | Ansible (container) | SSH into the VM, install Docker, copy `docker-compose.prod.yml` and the database files, write `.env` from Jenkins credentials, pull **this build's** image tag and start the app |
| Smoke test | curl | `http://<vm-ip>/api/health` must return 200 (API and database), and the web page must load |

Terraform builds the machine, Ansible sets it up and deploys, and Jenkins runs everything in order. If a stage fails, the later stages don't run.

Terraform and Ansible run in containers on the lab machine's **rootless** Docker, so nothing is installed on the lab machine. The folder `~/hms-cd` on the lab machine keeps the Terraform state, the VM's SSH key and its IP between builds. It's owner-only (`chmod 700`) because the state contains the private key.

## One-time setup

### 1. Check the lab machine

On the lab machine, as your normal user, from the repository folder:

    bash scripts/cd-preflight.sh

Every line should say PASS. If something fails because of lab permissions (rootless Docker, blocked port 22), stop and tell the instructor.

### 2. Azure account and service principal

1. Activate **Azure for Students** at https://portal.azure.com using your university email.
2. Open **Cloud Shell** (the `>_` icon at the top of the portal) and choose **Bash**. If it asks about storage, choose *No storage account required*.
3. Run:

       SUB=$(az account show --query id -o tsv)
       for ns in Microsoft.Compute Microsoft.Network; do az provider register --namespace $ns --wait; done
       az ad sp create-for-rbac --name hms-jenkins --role Contributor --scopes /subscriptions/$SUB
       echo "subscription id: $SUB"

4. The output shows `appId`, `password` and `tenant`. The password is shown **only once**. Type the values straight into Jenkins (step 3). Don't paste them into files, chat or screenshots.

If `create-for-rbac` fails with **"Insufficient privileges"**, your university tenant blocks students from creating app registrations. The options are (a) ask the instructor, (b) use AWS instead, or (c) show CI with a local deployment and present the cloud stages as the designed deployment. Decide with your group or instructor before changing anything.

### 3. Jenkins credentials

Go to **Manage Jenkins → Credentials → System → Global credentials → Add Credentials**, and create each one with Kind **Secret text**. The IDs must match exactly.

| ID | Secret (type it yourself) |
|---|---|
| `azure-client-id` | `appId` from step 2 |
| `azure-client-secret` | `password` from step 2 |
| `azure-tenant-id` | `tenant` from step 2 |
| `azure-subscription-id` | the subscription id from step 2 |
| `hms-db-password` | a new MySQL password, at least 16 characters, with **no single quote `'`** |
| `hms-jwt-secret` | a long random string (32+ characters), with **no single quote `'`** |

`dockerhub-creds` already exists. One way to make random values is `openssl rand -hex 24` in Cloud Shell.

### 4. Make the Docker Hub repositories public

The VM downloads the images without logging in. At https://hub.docker.com, open **Repositories**, then **hms-backend → Settings → Visibility settings → Make public** and confirm. Do the same for **hms-frontend**.

## Run it

Commit, push to `main`, then click **Build Now** on `hms-pipeline`. CI then starts `hms-cd-pipeline`; open that job to follow the deployment. Jenkins learns a job's parameters only from its first build, so the very first CD build may deploy `latest` instead of the CI build number. The first deployment takes longer (about 10–15 minutes), because of creating the VM and installing Docker. The CD console ends with `Deployed: http://<ip>`. Log in with `patient@hms.local` / `Password@123` (all demo accounts use that password).

## Cost control: delete the resource group when you finish

The VM costs money from your student credit for as long as it exists. When you're done, delete the resource group **`hms-rg`**:

- **Portal:** Resource groups → `hms-rg` → *Delete resource group* → type the name → Delete.
- **Cloud Shell:** `az group delete --name hms-rg --yes`

Every CD build (also the one CI starts) applies Terraform, so **the next build creates the VM again** (with an empty database). Don't run either pipeline after deleting unless you want the VM back.

## Changes made to the bundle before using it

- **Jenkinsfile:** keeps the working CI settings (`rootless-docker` agent label, `node:20` container options). The old local "Deploy" stage and its smoke test were replaced by the *Trigger CD* stage; the Azure stages are in `Jenkinsfile.cd`.
- **`~/hms-cd` is owner-only (`chmod 700`)**, because the Terraform state inside it contains the VM's private key.
- **Terraform image pinned** to `hashicorp/terraform:1.9.8`, the exact version that was validated.
- **`ansible/deploy.yml`:** `gather_facts: false`. Ansible would otherwise try to connect before *Wait for the VM to accept SSH*, and fail on a VM that is still booting. It now also waits for the VM's first-boot setup (cloud-init) and retries the Docker install if apt is busy.
- **`ansible/templates/env.j2`:** the secrets are in single quotes. Tested: without quotes, Compose turned `pa$$word #9` into `pa$word` and `jwt-$x-test` into `jwt--test`.
- **`docker-compose.prod.yml`:** the MySQL health check quotes the password, uses `127.0.0.1`, and allows a 60-second start period for the first database load.
- **Smoke test:** also checks that the web page loads, not only the API.
- **Frontend:** the API default is `/api`. Nginx forwards it in Docker and in the cloud, and the Vite dev proxy forwards it to `http://localhost:5000` during `npm run dev`.

## Known limits

- The Terraform state lives on the lab machine (`~/hms-cd`). If that folder is deleted, Terraform forgets the VM: delete `hms-rg` by hand, then build again. A production setup would use a remote backend (Azure Storage).
- SSH (port 22) is open to the internet. Login is by key only, which is acceptable for a demo; in real use, restrict it to known IPs in `main.tf`.
- The site uses plain HTTP and public demo accounts, so don't enter real patient data.
- The MySQL root password is derived from `hms-db-password`, to keep the number of credentials small.
- **Don't change the Jenkins credential `hms-db-password` after the first deployment.** MySQL reads its passwords only on its very first start and then keeps them in the `mysql_data` volume. After a change, the backend would get the new password while MySQL still expects the old one, so the backend can't connect and CD 2 fails at *Wait until the API reports healthy*. (MySQL itself still looks healthy, because `mysqladmin ping` succeeds even when the password is refused.) To change it anyway, either:
  - **update it inside MySQL as well:** change both `hms_user` (new password) and `root` (`root-` + new password), because both come from this one credential; or
  - **start with a fresh database:** run `cd /opt/hms && sudo docker compose -f docker-compose.prod.yml down -v` on the VM to delete the volume, or delete the VM (`hms-rg`), then build again. This **erases all data**; the next deploy loads only the demo data again.

## Troubleshooting (read the first red error in the console)

| Error | Fix |
|---|---|
| `Could not find credentials entry with ID '...'` | A credential ID is misspelled (step 3). |
| `RequestDisallowedByAzure` / "disallowed by policy" | Your subscription doesn't allow that region. Set the `AZURE_LOCATION` parameter (and its default in `Jenkinsfile.cd`) to an allowed region. |
| `SkuNotAvailable` | That VM size isn't available in the region. Change `vm_size` in `terraform/azure/variables.tf`, or the region (`AZURE_LOCATION`, see *Two separate pipelines*). |
| `MissingSubscriptionRegistration` | Run the `az provider register` line from step 2. |
| `AuthorizationFailed` / `AADSTS7000215` | The service principal is wrong: check the four azure-* credentials. |
| CD 2 stops at *Wait for the VM to accept SSH* | Port 22 out of the lab is blocked. Run `scripts/cd-preflight.sh` and tell the instructor. |
| `pull access denied` | The Docker Hub repositories are private (step 4). |
| *Wait until the API reports healthy* fails | SSH into the VM and run `cd /opt/hms && sudo docker compose -f docker-compose.prod.yml logs --tail 50`. |
