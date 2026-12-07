# sojourner.fr

> Sol 1. Landing confirmed. All systems nominal.

On July 4, 1997, a rover the size of a microwave oven rolled onto Mars for a 7-day mission. It kept going for 83. Its name became my handle, then my domain: [sojourner.fr](https://sojourner.fr).

My portfolio and online résumé: who I am, my projects and how to reach me, served on a period Windows 98-style desktop.

**Mission status:** infrastructure online, desktop under construction.

## Payload

| Module | Role | Built with |
|---|---|---|
| `web` | The desktop | React, TypeScript, Vite, nginx |
| `api` | Mission control, answers the rover's calls | Node.js, Fastify, TypeScript |
| `db` | Flight recorder | PostgreSQL |

One command launches the three of them with Docker Compose.

## Mission docs

- [Launch procedure](docs/installation.md): environment variables, start and stop

## License

[MIT](LICENSE)
