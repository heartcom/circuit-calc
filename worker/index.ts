// Cloudflare Worker 진입점. 리다이렉트 규칙은 router.ts 에 있다.
import { route } from './router';

interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const r = route(url);
    if (r.kind === 'redirect') {
      return Response.redirect(r.location, r.status);
    }
    if (r.path !== url.pathname) {
      url.pathname = r.path;
      return env.ASSETS.fetch(new Request(url.toString(), request));
    }
    return env.ASSETS.fetch(request);
  },
};
