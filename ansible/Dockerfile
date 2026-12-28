# Small image that contains Ansible + an SSH client, so the lab machine needs neither installed.
FROM python:3.12-slim
RUN apt-get update \
 && apt-get install -y --no-install-recommends openssh-client \
 && rm -rf /var/lib/apt/lists/* \
 && pip install --no-cache-dir "ansible-core>=2.16,<2.18"
WORKDIR /work
