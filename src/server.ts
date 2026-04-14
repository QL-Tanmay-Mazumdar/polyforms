import Bun from 'bun'

const CORS_HEADERS = {
  headers: {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Credentials': 'true',
    'Access-Control-Max-Age': '86400',
  },
}

const server = Bun.serve({
  // `routes` requires Bun v1.2.3+
  routes: {
    // Static routes
    '/api/status': new Response('OK', CORS_HEADERS),

    // Dynamic routes
    '/users/:id': req => {
      return new Response(`Hello User ${req.params.id}!`, CORS_HEADERS)
    },

    // Per-HTTP method handlers
    '/api/posts': {
      GET: () => new Response('List posts', CORS_HEADERS),
      POST: async req => {
        const body = await req.json()
        return Response.json({ created: true, ...body }, CORS_HEADERS)
      },
    },

    // Wildcard route for all routes that start with '/api/' and aren't otherwise matched
    '/api/*': Response.json({ message: 'Not found' }, { status: 404 }),

    // Redirect from /blog/hello to /blog/hello/world
    '/blog/hello': Response.redirect('/blog/hello/world'),

    // Serve a file by lazily loading it into memory
    '/favicon.ico': Bun.file('./favicon.ico'),

    '/': Bun.file('./dist/index.html')
  },

  // (optional) fallback for unmatched routes:
  // Required if Bun's version < 1.2.3
  fetch(req) {
    const path = new URL(req.url).pathname
    const file = Bun.file(`./dist${path}`)

    // Handle CORS preflight requests
    if (req.method === 'OPTIONS') {
      const res = new Response('Departed', CORS_HEADERS)

      return res
    }
    
    if (file) {
      return new Response(file)
    }

    return new Response('Not Found', { status: 404 })
  },
})

console.log(`Server running at ${server.url}`)
