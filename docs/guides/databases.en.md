# MySQL databases

Plans include a set number of MySQL databases (shown in the plan description). You can create them yourself in the server panel.

## Creating a database

1. Open the server and the **Databases** tab.
2. Enter a name (letters, digits and `_`) and click **Create database**.
3. The panel shows the **password only once**: database name, user, host and password. Save it right away with **Copy password**.

![Database list](../assets/screens/server-databases.jpg)

![New database and one-time password](../assets/screens/server-databases-created.jpg)

## Connecting

Use the values from the table: **Host** (address and port), **User** and the password. Terminal example:

```bash
mysql -h HOST_ADDRESS -P 3306 -u USER -p DATABASE_NAME
```

In an application (e.g. a Minecraft plugin or a bot) enter the same values in the database configuration.

## New password and deleting

- **New password** - generates a new password (the old one stops working). Update it in your application config.
- **Delete** - removes the database and **all its data**. This cannot be undone.

!!! info "Database limit"
    When the plan limit is used up, the panel returns an error when creating another database. Delete an unused one or choose a larger plan.
