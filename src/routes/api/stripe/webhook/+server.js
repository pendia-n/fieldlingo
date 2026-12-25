import { env } from 'cloudflare:workers';
import { webhook } from '#lib/server/billing';
export const POST = ({ request }) => webhook(env, request);
