# API keys

The customer API lets you control your services from scripts and other tools: servers, files, power, support and wallet.

## 1. Enable API access

In **Settings → API** turn on **Enable API access**. While it is off, keys are rejected.

**Allow purchases** additionally lets keys buy and renew servers from the wallet. Leave it off if a key should only manage what you already have.

![API settings](../assets/screens/settings-api.jpg)

## 2. Create a key

Create a new key and **copy it right away**: it is shown only once. Treat keys like passwords: do not paste them in chats or public repositories.

## 3. Use the key

The base URL is `https://cp.alfahost.eu/api/v1`. Pass the key with an `Authorization: Bearer` or `X-Api-Key` header:

```bash
curl -H "Authorization: Bearer YOUR_KEY" https://cp.alfahost.eu/api/v1/
```

Download the full endpoint reference with **Download documentation** on the same page.

!!! note "What a key cannot do"
    A key cannot change your password, disable the extra login code, manage devices or create new keys. You do those only in the panel.

!!! tip "Leaked key"
    Delete the key in the panel and create a new one. The old one stops working immediately.
