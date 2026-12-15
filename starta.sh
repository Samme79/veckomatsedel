#!/bin/bash
# Startar en lokal server på nätverket. Öppna adressen nedan på mobilen.
cd "$(dirname "$0")"
IP=$(ipconfig getifaddr en0 2>/dev/null || echo "localhost")
echo "Öppna http://$IP:8000 på mobilen"
/opt/homebrew/bin/python3.14 -m http.server 8000 --bind 0.0.0.0
