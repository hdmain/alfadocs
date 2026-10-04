# Pierwsze kroki na serwerze

Po pierwszym zalogowaniu przez [SSH](ssh.md) warto zrobić kilka podstawowych rzeczy.

## 1. Zaktualizuj system

**Debian / Ubuntu**

```bash
apt update && apt upgrade -y
```

**Rocky / Alma / Fedora**

```bash
dnf update -y
```

## 2. Utwórz użytkownika (opcjonalnie)

Praca na co dzień jako `root` nie jest najlepszym pomysłem. Przykład na Ubuntu/Debian:

```bash
adduser deploy
usermod -aG sudo deploy
```

Potem loguj się jako `deploy` i używaj `sudo` do zadań administratorskich.

## 3. Ustaw strefę czasową

```bash
timedatectl set-timezone Europe/Warsaw
timedatectl
```

## 4. Firewall (podstawy)

Jeśli włączasz firewall, **nie zablokuj sobie SSH** (port 22).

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

## 5. Klucze SSH zamiast hasła

Patrz sekcja o kluczach w poradniku [Logowanie przez SSH](ssh.md#logowanie-kluczem-ssh). Po działającym kluczu możesz wyłączyć logowanie hasłem w `/etc/ssh/sshd_config` - tylko jeśli masz pewność, że klucz działa.

## 6. Sprawdź zasoby

```bash
df -h      # dysk
free -h    # RAM
htop       # procesy (zainstaluj: apt install htop)
```

## Co dalej?

- Wrzuć pliki przez [SFTP](sftp.md)
- Na Windowsie połącz się przez [RDP](rdp.md)
- Postaw aplikację / serwer gry według swojego stacku
