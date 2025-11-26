# Atelier 10 — Examen blanc pratique

This repository contains a minimal Node.js example application and the supporting
files for the workshop exercises: `Dockerfile`, `Jenkinsfile`, and an Ansible playbook
to install Docker and deploy the container.

**Included files**
- `app.js` — minimal Express app
- `package.json` — dependencies and scripts
- `test.js` — minimal test run by CI (`npm test`)
- `Dockerfile` — container image definition
- `Jenkinsfile` — pipeline: test, build image, push to registry
- `ansible/deploy-docker.yml` — installs Docker and runs container
- `ansible/inventory.ini` — sample inventory

**Quick local steps (PowerShell)**

Install dependencies and run locally:
```powershell
cd app-simple
npm install
npm start
# Open http://localhost:3000
```

Build and run the Docker image locally:
```powershell
cd app-simple
docker build -t app-simple:local .
docker run -p 3000:3000 --name app-simple-local app-simple:local
# Visit http://localhost:3000
```

Run tests (local):
```powershell
cd app-simple
npm test
```

Ansible usage (example)
- Edit `ansible/inventory.ini` to set your target host(s).
- Ensure you have SSH access to the target host and `ansible` installed on the control machine.

Example command (control machine):
```powershell
cd app-simple/ansible
ansible-playbook -i inventory.ini deploy-docker.yml --extra-vars "docker_image_name=mydockerregistry.com/app-simple"
```

Notes:
- Replace `mydockerregistry.com` and credentials as appropriate for your Docker registry.
- The `Jenkinsfile` expects Jenkins to have Docker installed and a credential with id `docker-credentials`.
