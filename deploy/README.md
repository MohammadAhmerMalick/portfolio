# Deploying the portfolio

```text
Browser -> edge Caddy (80/443, HTTPS) -> portfolio container (8080, static files)
```

- `deploy/edge/`: the shared proxy. The only thing on the server that opens public ports.
- `compose.yaml`, `Dockerfile`, `deploy/site.Caddyfile`: the portfolio itself.

## First setup

1. In DNS, point the domain to the server. Leave MX and TXT alone, because email uses them.

   | Name  | Change                                               |
   | ----- | ---------------------------------------------------- |
   | `@`   | `A` record -> server IP                              |
   | `www` | Delete the old CNAME, add an `A` record -> server IP |

2. Wait until both commands print only the server IP. Caddy can't get certificates before that.

   ```bash
   dig +short mohammadahmermalick.com
   dig +short www.mohammadahmermalick.com
   ```

3. On the server, check that ports 80 and 443 are free. If this prints anything, stop that service first.

   ```bash
   sudo ss -tlnp | grep -E ':(80|443)\s'
   ```

4. Get the code and start the proxy, then the site. The proxy goes first because it creates the `edge` network.

   ```bash
   git clone https://github.com/MohammadAhmerMalick/portfolio.git
   cd portfolio
   docker compose -f deploy/edge/compose.yaml up -d
   docker compose up -d --build --wait
   ```

5. Open https://www.mohammadahmermalick.com and check every page.

## Every update after that

Push, then on the server run `./deploy/redeploy.sh`.

## When something breaks

```bash
docker compose ps
docker compose logs --tail 50
docker compose -f deploy/edge/compose.yaml logs --tail 50   # HTTPS and certificate errors
```
