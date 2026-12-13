import { FREE_EMAIL_FORM_ON } from '../../lib/free-list';

// Place for an email form under each gift (task, point 7). Switched off: there is no newsletter yet,
// and no email is collected. When the owner turns it on, wire the form to the mailing tool first.
export default function FreeEmailForm() {
  if (!FREE_EMAIL_FORM_ON) return null;
  return (
    <section id="free-email" className="no-print" style={{ border: '1px solid #e2e8f0', borderRadius: '12px', padding: '20px', margin: '32px 0' }}>
      <p style={{ fontSize: '17px', fontWeight: 600, color: '#1e293b', margin: '0 0 12px' }}>Get an email when Google changes these checks.</p>
    </section>
  );
}
