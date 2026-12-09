# CI/CD Portfolio Website

A beginner-friendly static website built with HTML, CSS and JavaScript. The included GitHub Actions workflow checks the required files and deploys the site to an Ubuntu EC2 instance using Nginx.

## Project files

- `index.html` — page structure
- `style.css` — styling
- `script.js` — button interaction
- `.github/workflows/deploy.yml` — CI/CD workflow

## Run locally

Open `index.html` in a web browser.

## GitHub setup

1. Create an empty GitHub repository.
2. Push this project to the `main` branch.
3. In **Settings → Secrets and variables → Actions**, add:
   - `EC2_HOST`: EC2 public IPv4 address
   - `EC2_USER`: `ubuntu`
   - `EC2_SSH_KEY`: complete contents of the EC2 private key file

Never commit your private key to the repository.

## EC2 preparation

Use Ubuntu 24.04 (or compatible Ubuntu release). Allow inbound SSH (port 22) from your trusted IP and HTTP (port 80) from the internet.

Install and start Nginx:

```bash
sudo apt update
sudo apt install nginx -y
sudo systemctl enable --now nginx
```

Create the deployment directory and allow the Ubuntu account to write to it:

```bash
sudo mkdir -p /var/www/cicd-portfolio
sudo chown -R ubuntu:ubuntu /var/www/cicd-portfolio
```

Create the Nginx site:

```bash
sudo nano /etc/nginx/sites-available/cicd-portfolio
```

Paste:

```nginx
server {
    listen 80;
    server_name _;
    root /var/www/cicd-portfolio;
    index index.html;

    location / {
        try_files $uri $uri/ =404;
    }
}
```

Enable the site and reload Nginx:

```bash
sudo ln -s /etc/nginx/sites-available/cicd-portfolio /etc/nginx/sites-enabled/cicd-portfolio
sudo rm -f /etc/nginx/sites-enabled/default
sudo nginx -t
sudo systemctl reload nginx
```

After the workflow succeeds, visit `http://YOUR_EC2_PUBLIC_IP`.

## Trigger deployment

Every push to `main` runs the checks. The deployment job runs only if the checks pass. You can also start it manually from the repository's **Actions** tab using **Run workflow**.

## Important security note

The workflow uses third-party SSH/SCP actions. For production use, review and pin actions to verified full commit SHAs, restrict SSH access, and consider a short-lived OIDC-based deployment approach where supported.
