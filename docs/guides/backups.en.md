# Backups

A backup is a snapshot of the whole server at a given moment. Make one before an update, a plugin change or a bigger rebuild.

## Creating a backup

1. Open the server and go to the **Backups** tab.
2. Click **Create backup** and enter a name (e.g. "Before update").
3. Wait until the status changes to **Completed**.

![Backup list](../assets/screens/server-backups.jpg)

## Restoring

Click **Restore** next to a backup. The server is rolled back to the backup state and **current files are overwritten**. Stop the server before restoring.

## Deleting

The **Delete** button removes the backup and frees a slot in your limit.

!!! info "Limits"
    The number of backups depends on the plan (e.g. 3). When the limit is reached, delete an old backup to create a new one.

!!! tip "Good practice"
    - Make a backup before every major change.
    - Keep important data on your side too (download it via [SFTP](sftp.md)).
    - You can automate backups in the **Schedules** tab.
