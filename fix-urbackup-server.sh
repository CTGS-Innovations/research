#!/bin/bash

echo "=== Restarting UrBackup Server Cleanly ==="

sudo systemctl stop urbackupsrv

echo "Ensuring Internet/Active mode disabled in database..."

# Disable internet mode flag in DB safely
sudo sqlite3 /var/urbackup/backup_server_settings.db \
"UPDATE settings SET value='0' WHERE key LIKE '%internet%';"

echo "Restarting service..."
sudo systemctl start urbackupsrv

echo "Checking listener..."
sudo ss -tulnp | grep 55415

echo "Opening firewall ports..."
sudo ufw allow 55414 >/dev/null 2>&1
sudo ufw allow 55415 >/dev/null 2>&1

echo "=== Done ==="

