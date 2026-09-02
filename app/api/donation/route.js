import { getDonationState, updateDonationState, subscribeDonation } from '@/lib/donationStore';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

const ALLOWED_FIELDS = ['current', 'target', 'donor', 'currency'];

export async function GET(request) {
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

      send(getDonationState());
      unsubscribe = subscribeDonation(send);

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
  const partial = {};

  for (const field of ALLOWED_FIELDS) {
    if (field in body) partial[field] = body[field];
  }

  const state = updateDonationState(partial);
  return Response.json(state);
}
