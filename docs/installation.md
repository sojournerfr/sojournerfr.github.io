# Installation and startup

## Requirements

Docker with Docker Compose.

**Linux**, using Docker's official install script:

```
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh
sudo usermod -aG docker $USER
```

Log out and back in for the last command to apply, then check with `docker compose version`.

**macOS, Windows or a specific Linux distribution**: follow the [Docker documentation](https://docs.docker.com/get-started/get-docker/).

## 1. Environment variables

```
cp .env.example .env
```

Then fill in `.env`:

| Variable | Description | Local example |
|---|---|---|
| `POSTGRES_USER` | Database user | any name |
| `POSTGRES_PASSWORD` | Database password | any password |
| `POSTGRES_DB` | Database name | any name |
| `PORTFOLIO_PORT` | Host port the website is bound to | `80` |
| `API_PORT` | Host port the API is bound to | `1997` |
| `PORTFOLIO_URL` | Public URL of the website, as seen by the browser | `http://localhost` |
| `API_URL` | Public URL of the API, as seen by the browser | `http://localhost:1997` |

The two URLs must match the ports above. Leave the port out of a URL when it is 80 (HTTP) or 443 (HTTPS).

## 2. Start

Everything at once (`web`, `api` and `db`):

```
docker compose up --build
```

Or only part of it:

```
docker compose up --build web      # website only
docker compose up --build api db   # backend only
```

- Website: `PORTFOLIO_URL`
- API: `API_URL` + `/sojourner`

## 3. Stop

```
docker compose down
```

Add `-v` to also delete the database data.

## Good to know

- `API_URL` is compiled into the website: rebuild with `--build` after changing it.
- After adding or removing a dependency in `api/`, run `docker compose up --build --renew-anon-volumes`.
