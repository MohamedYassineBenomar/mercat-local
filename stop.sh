#!/bin/bash
# Script per aturar tot el projecte Mercat Local

echo "=== Aturant Mercat Local ==="
pkill -f "manage.py runserver" 2>/dev/null
pkill -f "react-scripts start" 2>/dev/null
docker compose down
echo "=== Tot aturat ==="
