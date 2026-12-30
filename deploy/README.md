# Deploying the portfolio

```text
Browser -> edge Caddy (80/443, HTTPS) -> portfolio container (8080, static files)
```

- `deploy/edge/`: the shared proxy. The only thing on the server that opens public ports.
- `compose.yaml`, `Dockerfile`, `deploy/site.Caddyfile`: the portfolio itself.
- `.github/workflows/deploy.yml`: checks every pull request, and deploys `main`.
- `deploy/redeploy.sh`: builds and starts a version. Used by GitHub Actions and by hand.
- `deploy/ci-deploy.sh`: the only script the GitHub Actions SSH key can run.
- `deploy/rollback.sh`: goes back to an earlier version.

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

1. Push a branch and open a pull request. Biome and the production build run.
2. Merge when both are green. The checks run again on `main`, then the site deploys.
3. The Deploy job is green only when the live site serves the new commit. To check it yourself:

   ```bash
   curl https://www.mohammadahmermalick.com/version.txt
   ```

Only one run on `main` is active at a time. If several are waiting, GitHub keeps only the newest.

To deploy the latest `main` again, use Actions > Check and deploy > Run workflow, or run `./deploy/redeploy.sh` on the server.

## Roll back a bad deploy

1. On the server, list the versions, then switch to a good one. It reuses a saved image, so it takes seconds.

   ```bash
   cd ~/portfolio
   ./deploy/rollback.sh
   ./deploy/rollback.sh <commit>
   ```

2. Revert the bad pull request on GitHub and merge the revert. Until then, the next deploy brings the bad version back.

The server keeps the last 5 versions that started correctly.

## Set up automatic deploys

Needed only for a new server or a new key. Keep one SSH session open while editing `authorized_keys`.

1. On your computer, create a key with no passphrase, then print its line for the server:

   ```bash
   ssh-keygen -t ed25519 -N "" -C "github-actions-deploy" -f ~/.ssh/portfolio_deploy
   echo "restrict,command=\"/home/malick/portfolio/deploy/ci-deploy.sh\" $(cat ~/.ssh/portfolio_deploy.pub)"
   ```

2. On the server, add that line to `~/.ssh/authorized_keys`, replacing any old deploy key. Then print the host key:

   ```bash
   echo "www.mohammadahmermalick.com $(cut -d' ' -f1,2 /etc/ssh/ssh_host_ed25519_key.pub)"
   ```

3. In GitHub, open Settings > Environments > `production`, allow only the `main` branch, and add:

   | Type     | Name                 | Value                                   |
   | -------- | -------------------- | --------------------------------------- |
   | Secret   | `DEPLOY_SSH_KEY`     | Contents of `~/.ssh/portfolio_deploy`   |
   | Variable | `DEPLOY_KNOWN_HOSTS` | The host key line printed by the server |

4. In Settings > Branches, the rule for `main` requires a pull request and the `Biome` and `Production build` checks.
5. Run the workflow by hand. When it is green, delete the key files from your computer.

The key can only deploy commits that are already on `main`. Code on `main` runs through Docker on the server, so anyone who can push there effectively controls the server.

## When something breaks

| Deploy job error                                        | Check                                                         |
| ------------------------------------------------------- | ------------------------------------------------------------- |
| `Host key verification failed`                          | `DEPLOY_KNOWN_HOSTS`. It changes if the server is reinstalled |
| `Permission denied (publickey)` or `error in libcrypto` | `DEPLOY_SSH_KEY`, and the key's line in `authorized_keys`     |
| `Connection timed out`                                  | The server is up and port 22 is open                          |
| `The server already has a newer commit`                 | An old run was started again. Run the workflow on `main`      |

On the server:

```bash
docker compose ps
docker compose logs --tail 50
docker compose -f deploy/edge/compose.yaml logs --tail 50   # HTTPS and certificate errors
```
