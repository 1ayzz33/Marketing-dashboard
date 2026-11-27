#!/usr/bin/env bash
# ==============================================================================
# PROJECT 03 - MARKETING DASHBOARD
# Auto-Run Script (Bash - macOS / Linux)
# Double-click or run: ./RUN_PROJECT_03.sh
# ==============================================================================

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"

# --- Colors ---
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m'

echo ""
echo "================================================" -e
echo "  PROJECT 03 - MARKETING DASHBOARD" -e
echo "================================================" -e
echo ""

# --- Find Node.js ---
NODE_CMD=""
if command -v node &>/dev/null; then
    NODE_CMD="node"
else
    echo -e "${RED}[X] Node.js not found. Install Node.js 18+ from https://nodejs.org${NC}" >&2
    read -p "Press Enter to exit"
    exit 1
fi
echo -e "${GREEN}[OK] Node.js: $NODE_CMD${NC}"
$NODE_CMD --version

# --- Find pnpm or npm ---
PNPM_CMD=""
NPM_CMD=""
if command -v pnpm &>/dev/null; then
    PNPM_CMD="pnpm"
elif command -v npm &>/dev/null; then
    NPM_CMD="npm"
else
    echo -e "${RED}[X] Neither pnpm nor npm found. Cannot install dependencies.${NC}" >&2
    read -p "Press Enter to exit"
    exit 1
fi

if [ -n "$PNPM_CMD" ]; then
    echo -e "${GREEN}[OK] pnpm: $PNPM_CMD${NC}"
else
    echo -e "${GREEN}[OK] npm: $NPM_CMD${NC}"
fi

# --- Install dependencies ---
echo -e "${YELLOW}[*] Installing Node.js dependencies...${NC}"
if [ -n "$PNPM_CMD" ]; then
    $PNPM_CMD install 2>&1 | tail -5
else
    $NPM_CMD install 2>&1 | tail -5
fi
if [ $? -eq 0 ]; then
    echo -e "${GREEN}[OK] Dependencies installed${NC}"
else
    echo -e "${YELLOW}[!] Some dependencies may have failed (continuing anyway)${NC}"
fi

# --- Launch dev server ---
echo -e "${YELLOW}[*] Starting dev server on http://localhost:5173...${NC}"
if [ -n "$PNPM_CMD" ]; then
    $PNPM_CMD run dev &
else
    $NPM_CMD run dev &
fi
SERVER_PID=$!

sleep 3
if curl -s http://localhost:5173 >/dev/null 2>&1; then
    echo -e "${GREEN}[OK] Marketing Dashboard is ready at http://localhost:5173${NC}"
    open http://localhost:5173 2>/dev/null || xdg-open http://localhost:5173 2>/dev/null || true
else
    echo -e "${YELLOW}[!] Server may still be starting${NC}"
fi

echo ""
echo "================================================" -e
echo "  PROJECT 03 IS RUNNING!" -e
echo "  URL: http://localhost:5173" -e
echo "================================================" -e
echo ""
echo "  Keep this window open. Press Ctrl+C to stop." -e
echo ""

trap 'echo ""; echo "Stopping server..."; kill $SERVER_PID 2>/dev/null; echo "Server stopped."; exit' INT TERM
wait $SERVER_PID