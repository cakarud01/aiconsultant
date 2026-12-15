.PHONY: up down build dev check codex logs health
up:      ; docker compose up -d --build
down:    ; docker compose down
build:   ; docker compose build
dev:     ; docker compose --profile dev up dev
check:   ; docker compose --profile check run --rm check
codex:   ; docker compose --profile codex run --rm codex
logs:    ; docker compose logs -f web
health:  ; curl -fs http://localhost:$${PORT:-8080}/healthz
