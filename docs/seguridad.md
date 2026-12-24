# Revisión de seguridad antes de cada commit

Dos capas, que se complementan:

| Capa | Qué revisa | Cuándo corre |
| --- | --- | --- |
| Hook de git `.githooks/pre-commit` | Vulnerabilidades de las dependencias (`pnpm audit`) y archivos que nunca deben subirse (`.env*` salvo `.env.example`, `.claude/`) | Solo, en **cada** `git commit`, lo haga quien lo haga. Si algo falla, el commit no se hace |
| Agente `revisor-seguridad` de Claude Code (`.claude/agents/revisor-seguridad.md`) | Lo mismo, más el **código** del commit: secretos escritos, variables `NEXT_PUBLIC_` con secretos, Route Handlers y Server Actions sin `safeParse` de Zod, errores que filtran detalles, CSP debilitada, `dangerouslySetInnerHTML`, dependencias nuevas | Antes de un commit pedido a Claude (lo indica `CLAUDE.md`), o a pedido: «usa el agente revisor-seguridad» |

El hook es automático y rápido, pero solo sigue reglas fijas. El agente lee y entiende el código, pero hay que llamarlo.

## Activarlo

El proyecto todavía no es un repositorio git. Al crearlo:

```bash
git init
pnpm install   # el script "prepare" ejecuta: git config core.hooksPath .githooks
```

`core.hooksPath` le dice a git que busque sus hooks en `.githooks/`, una carpeta que sí se sube al repositorio (la carpeta normal, `.git/hooks/`, no se sube). Así, cualquiera que clone el proyecto y corra `pnpm install` tiene el hook. Para comprobarlo: `git config core.hooksPath` debe responder `.githooks`.

## Qué pasa en un commit

```text
$ git commit -m "…"
Revisando vulnerabilidades de las dependencias (pnpm audit)…
No known vulnerabilities found
✔ Sin vulnerabilidades conocidas: sigue el commit.
```

Si encuentra algo, se detiene y explica qué hacer:

- **Un `.env` o algo de `.claude/` en el commit**: sácalo con `git restore --staged <archivo>`.
- **Vulnerabilidades** (moderadas, altas o críticas): pídele a Claude «usa el agente revisor-seguridad». Te dice de dónde viene cada una y cómo arreglarla (actualizar una dependencia o un `overrides` en `pnpm-workspace.yaml`).
- **Sin internet**, `pnpm audit` no puede revisar y el commit también se detiene. Para hacerlo igual, a conciencia: `git commit --no-verify`.

## A mano

```bash
pnpm seguridad   # pnpm audit --audit-level=moderate
```

## Archivos

| Archivo | Qué es |
| --- | --- |
| `.githooks/pre-commit` | El hook (un script de shell) |
| `package.json` → `scripts.seguridad` | `pnpm audit --audit-level=moderate` |
| `package.json` → `scripts.prepare` | Activa el hook al instalar, solo si el proyecto es un repositorio git |
| `.claude/agents/revisor-seguridad.md` | El agente. Como todo `.claude/`, no se sube al repositorio |
| `pnpm-workspace.yaml` → `overrides` | Las versiones corregidas que se fuerzan hoy (ver `docs/arquitectura.md`, «Seguridad y errores») |
