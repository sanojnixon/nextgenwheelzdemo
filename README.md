# NEXT GEN WHEELZ website

This is a static website served by Nginx in Docker. The website files are in `dist/`.

## Run locally

Install Docker Desktop or Docker Engine, then run from this directory:

```sh
docker compose up --build -d
```

Open http://localhost:8081 on the device running Docker. To stop the container, run `docker compose down`.

## Open from another device on the same network

Keep the container running and open `http://HOST_IP:8081` on the other device, replacing `HOST_IP` with the Docker host's local network address. On Windows, `ipconfig` shows the IPv4 address. If the page does not load, allow inbound TCP port 8081 in the host firewall. `localhost` always refers to the device where the browser is running.

## Run after cloning from GitHub

```sh
git clone YOUR_GITHUB_REPOSITORY_URL
cd next-gen-wheelz
docker compose up --build -d
```

Replace `YOUR_GITHUB_REPOSITORY_URL` with the repository's URL. Each device that runs its own container can open the website at http://localhost:8081.
