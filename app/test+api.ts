import { Elysia, t } from 'elysia';
import { CloudflareAdapter } from 'elysia/adapter/cloudflare-worker';

// See: https://elysiajs.com/integrations/cloudflare-worker
// See: https://elysiajs.com/patterns/trace.html#trace-1
export const GET = new Elysia({ name: 'test.get', adapter: CloudflareAdapter })
  .trace(async ({ onHandle }) => {
    onHandle(({ begin, onStop }) => {
      onStop(({ end }) => {
        console.log('GET /test -', end - begin, 'ms')
      })
    })
  })
  .get('/test', async function getTestEndpoint() {
    return { hello: 'world' };
  })
  // We need to compile, and use the fetch handler
  .compile().fetch;

export const POST = new Elysia({ name: 'test.post', adapter: CloudflareAdapter })
  .trace(async ({ onHandle }) => {
    onHandle(({ begin, onStop }) => {
      onStop(({ end }) => {
        console.log('POST /test -', end - begin, 'ms')
      })
    })
  })
  .post('/test', async function postTestEndpoint({ body }) {
    return { hello: body.name };
  }, {
    body: t.Object({
      name: t.String()
    })
  })
  // We need to compile, and use the fetch handler
  .compile().fetch;
