# First steps on the server

After your first [SSH](ssh.md) login, a few basics go a long way.

## 1. Update the system

**Debian / Ubuntu**

```bash
apt update && apt upgrade -y
```

**Rocky / Alma / Fedora**

```bash
dnf update -y
```

## 2. Create a user (optional)

Working as `root` day-to-day isn’t ideal. Example on Ubuntu/Debian:

```bash
adduser deploy
usermod -aG sudo deploy
```

Then log in as `deploy` and use `sudo` for admin tasks.

## 3. Set the timezone

```bash
timedatectl set-timezone Europe/Warsaw
timedatectl
```

## 4. Firewall basics

If you enable a firewall, **don’t lock yourself out of SSH** (port 22).

**UFW (Ubuntu)**

```bash
ufw allow OpenSSH
ufw enable
ufw status
```

**firewalld**

```bash
firewall-cmd --permanent --add-service=ssh
firewall-cmd --reload
```

## 5. Prefer SSH keys over passwords

See the key section in [SSH login](ssh.md#ssh-key-login). Once the key works, you can disable password login in `/etc/ssh/sshd_config` — only if you’re sure the key works.

## 6. Check resources

```bash
df -h      # disk
free -h    # RAM
htop       # processes (install: apt install htop)
```

## What’s next?

- Upload files with [SFTP](sftp.md)
- On Windows, connect with [RDP](rdp.md)
- Deploy your app or game server stack
