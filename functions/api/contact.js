// POST /api/contact: the contact form. Pages Functions have no e-mail binding, so the request is handed
// to the mailer Worker (workers/mailer) through the MAILER service binding, which validates and sends it.
export const onRequestPost = ({ request, env }) => env.MAILER.fetch(request);
