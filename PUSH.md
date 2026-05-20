# Push to GitHub — fix common Terminal errors

Repo: https://github.com/yashdudhpachare/Creative-Engineering-Design-project

## Error: `Unable to read current working directory: Operation not permitted`

macOS is blocking Terminal from your **Downloads** folder.

**Fix A (recommended):** Move the project out of Downloads

```bash
mkdir -p ~/Projects
cp -R "/Users/ydudhpa/Downloads/Portfolio Website V1/CED Project" ~/Projects/kr-flower-market-ced
cd ~/Projects/kr-flower-market-ced
git push -u origin main
```

**Fix B:** Allow Terminal access

1. **System Settings** → **Privacy & Security** → **Files and Folders** (or **Full Disk Access**)
2. Enable **Terminal** (or **iTerm**) for **Downloads** / Full Disk Access
3. Quit Terminal, reopen, then:

```bash
cd "/Users/ydudhpa/Downloads/Portfolio Website V1/CED Project"
git push -u origin main
```

---

## Error: `SSL certificate problem: self signed certificate in certificate chain`

Common on office VPN / corporate network.

**Only for this repo** (not global):

```bash
cd "/Users/ydudhpa/Downloads/Portfolio Website V1/CED Project"
# or cd ~/Projects/kr-flower-market-ced
git config http.sslVerify false
git push -u origin main
```

Turn VPN off and try again first if you can.

---

## When Git asks for password

- **Username:** `yashdudhpachare`
- **Password:** a token from https://github.com/settings/tokens (classic → **public_repo**)

Not your Gmail password.

---

## Easiest: Cursor UI

**Source Control** → **Push** → sign in in the browser when prompted.
