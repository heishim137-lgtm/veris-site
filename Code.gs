/**
 * VERIS enquiry handler (Google Apps Script)
 * Receives JSON from the website form, validates it, and emails the enquiry.
 * No credentials are stored here; MailApp uses the deploying Google account.
 */

const RECIPIENT = 'heishim137@gmail.com';
const MAX_FIELD_LENGTH = 2000;
const THROTTLE_SECONDS = 30;

const SERVICES = [
  'Website development',
  'E-commerce or digital storefront',
  'Business automation',
  'Website maintenance',
  'Other',
];

// Placeholder ranges. Keep identical to BUDGET_OPTIONS in src/data/content.ts.
const BUDGETS = [
  'Under ₦500,000',
  '₦500,000 – ₦1,500,000',
  '₦1,500,000 – ₦5,000,000',
  'Above ₦5,000,000',
  'Not sure yet',
];

/** Health check: open the web app URL in a browser to confirm it is live. */
function doGet() {
  return json({ ok: true, service: 'VERIS enquiry endpoint' });
}

function doPost(e) {
  try {
    const data = JSON.parse((e && e.postData && e.postData.contents) || '{}');

    // Honeypot: real users never fill this field. Pretend success to bots.
    if (data.website) {
      return json({ ok: true });
    }

    const errors = validate(data);
    if (errors.length > 0) {
      return json({ ok: false, error: errors.join(' ') });
    }

    const enquiry = sanitise(data);

    if (isThrottled(enquiry.email)) {
      return json({
        ok: false,
        error: 'You have just sent an enquiry. Please wait a moment before trying again.',
      });
    }

    MailApp.sendEmail({
      to: RECIPIENT,
      replyTo: enquiry.email,
      subject: 'New VERIS enquiry: ' + enquiry.name + ' (' + enquiry.service + ')',
      body: formatBody(enquiry),
    });

    return json({ ok: true });
  } catch (err) {
    console.error(err);
    return json({ ok: false, error: 'Something went wrong on our side. Please try again.' });
  }
}

function validate(d) {
  const errors = [];
  const required = ['name', 'email', 'phone', 'service', 'budget', 'description'];

  required.forEach(function (key) {
    if (!d[key] || String(d[key]).trim() === '') {
      errors.push('Missing: ' + key + '.');
    }
  });

  if (errors.length) return errors;

  if (String(d.name).trim().length < 2) errors.push('Name is too short.');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(d.email).trim())) {
    errors.push('Email address is invalid.');
  }
  if (!/^[+0-9\s()-]{7,20}$/.test(String(d.phone).trim())) {
    errors.push('Phone number is invalid.');
  }
  if (SERVICES.indexOf(d.service) === -1) errors.push('Service is invalid.');
  if (BUDGETS.indexOf(d.budget) === -1) errors.push('Budget is invalid.');
  if (String(d.description).trim().length < 20) {
    errors.push('Project description should be at least 20 characters.');
  }

  Object.keys(d).forEach(function (key) {
    if (String(d[key]).length > MAX_FIELD_LENGTH) {
      errors.push('Field too long: ' + key + '.');
    }
  });

  return errors;
}

function sanitise(d) {
  const clean = {};
  ['name', 'business', 'email', 'phone', 'service', 'budget', 'description'].forEach(function (key) {
    clean[key] = String(d[key] || '').trim();
  });
  return clean;
}

function isThrottled(email) {
  const cache = CacheService.getScriptCache();
  const key = 'throttle:' + email.toLowerCase();
  if (cache.get(key)) return true;
  cache.put(key, '1', THROTTLE_SECONDS);
  return false;
}

function formatBody(e) {
  return [
    'You have received a new project enquiry from the VERIS website.',
    '',
    'Name: ' + e.name,
    'Business: ' + (e.business || 'Not provided'),
    'Email: ' + e.email,
    'Phone: ' + e.phone,
    'Service required: ' + e.service,
    'Project budget: ' + e.budget,
    '',
    'Project description:',
    e.description,
    '',
    'Reply directly to this email to contact the client.',
  ].join('\n');
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}
