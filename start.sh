#!/bin/bash
# Launch the offline Cork7 mirror (reachable from other machines on the network).
set -e
cd "$(dirname "$0")"
PORT="${1:-8080}"
echo "Starting Cork7 offline mirror on port $PORT (listening on all interfaces)."
echo "On this VM:      http://localhost:$PORT/"
echo "From your PC:    http://$(hostname -I 2>/dev/null | awk '{print $1}'):$PORT/"
echo "Press Ctrl+C to stop."
python3 serve.py "$PORT"
