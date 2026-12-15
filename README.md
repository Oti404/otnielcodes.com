# otnielcodes.com

Landing-ul de pe [otnielcodes.com](https://otnielcodes.com): catalogul proiectelor mele. Angular 21, servit de nginx non-root.

## Rulare locală

```bash
npm ci
npm start                 # http://localhost:4200
npm run build             # dist/otnielcodes-landing/browser
```

## Cardurile

`src/assets/projects.json` e **sursa unică** pentru proiecte: îl citește și otniel-iacob.com (backend-ul îl preia
și îl ține în cache o oră). Câmpuri: vezi `src/app/models/project.ts`. Pe scurt: `name` (slug), `title`, `description`
(scurtă), `details` (bullet-uri, „What I built”), `technologies` (în ordinea importanței), `liveUrl`, `repoUrl`,
`image` (16:9, în `src/assets/projects/`), `status` (`live` | `beta` | `wip` | `completed` | `archived`), `award`,
`startDate`/`endDate` (`YYYY-MM`), `contributors` (`{ name, url }`), `catalog: false` (ascuns aici) și
`portfolio: false` (ascuns pe otniel-iacob.com).

Starea „Online / Indisponibil” vine din `.github/workflows/status.yml`: la 30 de minute verifică fiecare `liveUrl` și
publică `status.json` pe branch-ul `status`. GitHub oprește workflow-urile programate după 60 de zile fără commit-uri.

## Deploy

La push pe `main`, `.github/workflows/deploy.yml` construiește imaginea `linux/arm64`
(`ghcr.io/oti404/otnielcodes.com-frontend:<sha>`) și o trimite serverului. Infrastructura, validarea și
rollback-ul sunt în repo-ul privat `otnielcodes-infra` (proiectul `landing`).

Secrete în repo: `DEPLOY_HOST`, `DEPLOY_KNOWN_HOSTS`, `DEPLOY_SSH_KEY`.
