# Server panel: console, start, stop, files

Click a server under **Servers** to open its panel. At the top you see its name, status, address and power buttons.

## Power

- **Start** - starts the server,
- **Restart** - stops and starts it again,
- **Stop** - graceful shutdown (the server saves its data),
- **Kill** - immediately terminates the process. Use only when the server hangs; it may corrupt the game world.

Below are the counters: CPU, memory, disk, network and uptime.

## Console

The **Console** tab shows live logs. Type a command in the box at the bottom (e.g. `say Hello`, `op Nick`) and click **Send**.

![Server console](../assets/screens/server-console.jpg)

!!! warning "Minecraft EULA"
    On a new Minecraft server the panel shows a yellow **Minecraft EULA required** banner. Click **Review EULA** and accept it, otherwise the server will not start.

## Files

In the **Files** tab you browse the server directory, create folders, upload files (the **Upload** button or drag and drop), compress and delete selected items. For larger transfers use the **SFTP** button, which shows the connection details (see [SFTP](sftp.md)).

![File manager](../assets/screens/server-files.jpg)

## Other tabs

| Tab | Purpose |
|---|---|
| Plugins | installing plugins (servers with a `plugins` directory) |
| Network | server address and ports |
| Startup | startup variables, e.g. version |
| Backups | [backups](backups.md) |
| Databases | [MySQL databases](databases.md) |
| Schedules | recurring tasks (e.g. nightly restart) |
| Subusers | access for other people without sharing your password |
| Activity | history of actions on the server |
