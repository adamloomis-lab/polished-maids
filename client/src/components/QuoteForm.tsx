import { formChoices } from "../data/services";
import { phone } from "../data/site";
import { towns } from "../data/towns";

// Same Netlify form as before (name "contact"), same field names for name, phone,
// service and message. "how-often" and "town" are new.
export const QuoteForm = ({ service, town, id = "quote" }: { service?: string; town?: string; id?: string }) => (
  <form className="form" name="contact" method="POST" action="/thanks/" data-netlify="true" data-netlify-honeypot="bot-field" data-form id={`${id}-form`}>
    <input type="hidden" name="form-name" value="contact" />
    <p className="hp" aria-hidden="true"><label>Leave this empty <input name="bot-field" tabIndex={-1} autoComplete="off" /></label></p>
    <fieldset>
      <legend>What do you need cleaned?</legend>
      <div className="chips">
        {formChoices.map(([value, label]) => (
          <label key={value} className="chip"><input type="radio" name="service" value={value} defaultChecked={value === service} /><span>{label}</span></label>
        ))}
      </div>
    </fieldset>
    <fieldset>
      <legend>How often?</legend>
      <div className="chips">
        {["Just once", "Every week", "Every other week", "Once a month", "Not sure yet"].map(v => (
          <label key={v} className="chip"><input type="radio" name="how-often" value={v} /><span>{v}</span></label>
        ))}
      </div>
    </fieldset>
    <div className="pair">
      <p className="field"><label htmlFor={`${id}-name`}>Your name</label><input id={`${id}-name`} name="name" autoComplete="name" required aria-describedby={`${id}-name-e`} /><small id={`${id}-name-e`} data-err="Please add your name." /></p>
      <p className="field"><label htmlFor={`${id}-phone`}>Phone number</label><input id={`${id}-phone`} name="phone" type="tel" inputMode="tel" autoComplete="tel" required aria-describedby={`${id}-phone-e`} /><small id={`${id}-phone-e`} data-err="Please add a phone number with area code so Jess can reach you." /></p>
    </div>
    <p className="field"><label htmlFor={`${id}-town`}>Your town</label><input id={`${id}-town`} name="town" autoComplete="address-level2" list={`${id}-towns`} defaultValue={town} />
      <datalist id={`${id}-towns`}>{towns.map(t => <option key={t.slug} value={t.name} />)}</datalist></p>
    <p className="field"><label htmlFor={`${id}-msg`}>Tell us about the mess <i>(optional)</i></label><textarea id={`${id}-msg`} name="message" rows={3} placeholder="Three bedrooms, two baths, one very fluffy dog" /></p>
    <div className="send">
      <button className="btn dark" type="submit"><span>Get my free quote</span></button>
      <p>Free, no obligation. We’ll get back to you within 24 hours.</p>
    </div>
    <p className="oops" role="alert" data-oops hidden>That didn’t go through, and it’s our fault, not yours. Everything you typed is still here. Try again, or call <a href={phone.href}>{phone.text}</a>.</p>
  </form>
);
