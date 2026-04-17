SHELL := /bin/bash
.DEFAULT_GOAL := help

COMPOSE := docker compose

.PHONY: help up down logs ps rebuild seed lint test-unit test-e2e-up test-e2e-down test-e2e test clean

help: ## Lista os alvos disponiveis
	@grep -E '^[a-zA-Z_-]+:.*?## ' $(MAKEFILE_LIST) | awk 'BEGIN {FS=":.*?## "}; {printf "  \033[36m%-12s\033[0m %s\n", $$1, $$2}'

up: ## Sobe todo o stack (mysql + 2 APIs + frontend) e mostra status
	@test -f .env || cp .env.example .env
	$(COMPOSE) up --build -d
	@$(COMPOSE) ps

down: ## Derruba o stack (mantem volumes)
	$(COMPOSE) down

logs: ## Segue os logs agregados (100 linhas de historico)
	$(COMPOSE) logs -f --tail=100

ps: ## Lista containers e status dos healthchecks
	$(COMPOSE) ps

rebuild: ## Rebuild completo sem cache
	$(COMPOSE) build --no-cache

seed: ## Recria schema + seeds do MySQL (derruba o volume)
	$(COMPOSE) down -v
	$(COMPOSE) up --build -d mysql

lint: ## Lint em todos os servicos (frontend + 2 backends)
	$(COMPOSE) exec -T app npm run lint
	$(COMPOSE) exec -T backendjs npm run lint
	$(COMPOSE) exec -T backendphp vendor/bin/php-cs-fixer fix --dry-run --diff

test-unit: ## Testes unitarios + integracao (Vitest + Pest + Testcontainers)
	$(COMPOSE) exec -T app npm test -- --run
	$(COMPOSE) exec -T backendjs npm test
	$(COMPOSE) exec -T backendphp vendor/bin/pest

test-e2e-up: ## Sobe o stack de teste (profile test) em portas separadas
	$(COMPOSE) --profile test up --build -d

test-e2e-down: ## Derruba apenas o stack de teste
	$(COMPOSE) --profile test down

test-e2e: test-e2e-up ## Testes end-to-end (Playwright rodando no host contra o stack test)
	cd app && npx playwright test

test: test-unit test-e2e ## Roda todos os testes (unit + e2e)

clean: ## Derruba o stack, remove volumes e imagens locais
	$(COMPOSE) down -v --rmi local
