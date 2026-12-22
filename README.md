# n8n-nodes-revnu

Connect [Revnu](https://revnu.com), your AI growth hire, to n8n workflows.

## Install on self-hosted n8n

Install the release archive in your n8n nodes directory, then restart n8n:

```sh
mkdir -p ~/.n8n/nodes
cd ~/.n8n/nodes
npm install https://github.com/revnu-app/n8n-nodes-revnu/releases/download/v0.1.0/n8n-nodes-revnu-0.1.0.tgz
```

If you configured a different n8n user directory, use that directory instead. The package is also on npm as [`n8n-nodes-revnu`](https://www.npmjs.com/package/n8n-nodes-revnu). Installation through n8n Cloud awaits community-node verification.

## Connect your account

1. In Revnu, open **Settings → Developers** and create a personal API token.
2. Give the token only the scopes your workflow needs.
3. In n8n, add **Revnu API** credentials and paste the token.
4. Test the credentials. The node checks `GET /api/v1/me`.

Tokens are stored by n8n as password credentials and sent in the Authorization header. The API host is fixed to `https://revnu.com`.

## Operations

| Resource | Operation                                        | Required scope  |
| -------- | ------------------------------------------------ | --------------- |
| Account  | Get account and token scopes                     | Any live token  |
| Message  | Send a task, or get its status and replies       | `agent:message` |
| Lead     | Get one lead, or get many with cursor pagination | `leads:read`    |
| Result   | Get the last 24 hours of growth results          | `results:read`  |
| Review   | Get up to 100 pending review items               | `review:read`   |
| Workflow | Get recurring workflows and schedules            | `results:read`  |

Send Message queues work behind the current task. It returns a request ID immediately. Use **Message → Get** later to read progress and replies. A `replied` status means the agent has answered and finished the turn.

Map a stable source event ID into **Additional Fields → Client Request ID** to prevent duplicate messages on retries. Use a different ID for every new task.

For leads, **Return All** follows the API cursor until every page is read. With **Return All** off, **Limit** returns up to 100 leads. The review API returns at most 100 pending items, ordered by priority and recency.

Use an n8n Schedule Trigger before a read operation to poll for changes. This package does not expose outbound webhook triggers or approval/send operations.

## Errors and limits

The node preserves HTTP errors from Revnu. `401` means the token is unknown or revoked. `403` means it lacks the required scope. For `429` or `503`, retry according to the `Retry-After` response header. See the [API documentation](https://revnu.com/docs).

## Verification

Checked on 2026-10-16 against the real Revnu API using an isolated n8n instance. All eight operations completed successfully. Cursor pagination returned unique lead IDs across multiple pages, and a queued message completed with an agent reply. The official n8n linter and TypeScript build pass.

## Develop

```sh
npm ci
npm run check
npm run dev
```

The package uses declarative n8n routing and has no runtime dependencies. `npm run check` runs the official n8n linter and TypeScript build.

## Publish

The manually triggered GitHub Actions Publish workflow publishes the version on `main` with npm provenance. It uses npm trusted publishing, so there is no token: the npm package settings must name repository `revnu-app/n8n-nodes-revnu` and workflow `publish.yml`, with `npm publish` allowed, or the run fails to authenticate. Bump the version first; npm refuses a version it already has.

npm can take a few minutes to serve a new version after the run passes. Submit new nodes through the [n8n Creator Portal](https://creators.n8n.io/nodes).

This package is not yet listed or verified in the n8n directory.

## License

MIT
