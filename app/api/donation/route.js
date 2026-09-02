import { getDonationState, updateDonationState, subscribeDonation } from '@/lib/donationStore';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

const ALLOWED_FIELDS = ['current', 'target', 'donor', 'currency'];

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');

  if (!id) {
    return new Response('Missing id', { status: 400 });
  }

  // Einmaliger Abruf für den Control-Panel-Ladevorgang (kein SSE-Stream) —
  // damit ein neu geöffnetes Panel den echten Serverstand lädt, statt ihn
  // mit seinen lokalen Default-Werten zu überschreiben.
  if (searchParams.get('once') === 'true') {
    return Response.json(getDonationState(id));
  }

  const encoder = new TextEncoder();
  let unsubscribe;
  let heartbeat;

  const stream = new ReadableStream({
    start(controller) {
      const send = (data) => {
        try {
          controller.enqueue(encoder.encode(`data: ${JSON.stringify(data)}\n\n`));
        } catch {
          // controller already closed
        }
      };

      send(getDonationState(id));
      unsubscribe = subscribeDonation(id, send);

      heartbeat = setInterval(() => {
        try {
          controller.enqueue(encoder.encode(': ping\n\n'));
        } catch {
          // controller already closed
        }
      }, 25000);

      request.signal.addEventListener('abort', () => {
        clearInterval(heartbeat);
        unsubscribe?.();
        try {
          controller.close();
        } catch {
          // already closed
        }
      });
    },
    cancel() {
      clearInterval(heartbeat);
      unsubscribe?.();
    },
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache, no-transform',
      Connection: 'keep-alive',
    },
  });
}

export async function POST(request) {
  const body = await request.json();
  const { id, secret } = body;

  if (!id || !secret) {
    return Response.json({ error: 'missing_credentials' }, { status: 400 });
  }

  const partial = {};
  for (const field of ALLOWED_FIELDS) {
    if (field in body) partial[field] = body[field];
  }

  const result = updateDonationState(id, secret, partial);
  if (result.error) {
    return Response.json({ error: result.error }, { status: 401 });
  }

  return Response.json(result.state);
}
