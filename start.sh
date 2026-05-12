#!/bin/bash
# Script per iniciar tot el projecte Mercat Local

echo "=== Mercat Local - Iniciant projecte ==="

# 1. Iniciar Backend
echo "[1/2] Iniciant Backend (Django)..."
cd back
python manage.py migrate --run-syncdb 2>&1
python manage.py runserver &
BACK_PID=$!
cd ..

# 2. Iniciar Frontend
echo "[2/2] Iniciant Frontend (React)..."
cd front
npm install --silent 2>&1
npm start &
FRONT_PID=$!
cd ..

echo ""
echo "=== Tot en marxa! ==="
echo "Frontend: http://localhost:3000"
echo "Backend:  http://localhost:8000"
echo ""
echo "Per aturar tot: ./stop.sh"

# Esperar que acabin els processos
wait $BACK_PID $FRONT_PID
