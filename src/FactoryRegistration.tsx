
import { useState, type ChangeEvent, type FormEvent } from 'react';

type FactoryForm = {
  company_name: string;
  contact_person: string;
  email: string;
  phone: string;
  location: string;
  processes: string;
  machines: string;
  monthly_capacity: string;
};

const initialForm: FactoryForm = {
  company_name: '',
  contact_person: '',
  email: '',
  phone: '',
  location: '',
  processes: '',
  machines: '',
  monthly_capacity: ''
};

function FactoryRegistration() {
  const [form, setForm] = useState<FactoryForm>(initialForm);
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const { name, value } = event.target;

    setForm(previous => ({
      ...previous,
      [name]: value
    }));

    setMessage('');
    setIsSuccess(false);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setIsSubmitting(true);
    setMessage('Registering your factory...');
    setIsSuccess(false);

    try {
      const response = await fetch('http://127.0.0.1:8000/factories', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          ...form,
          processes: form.processes
            .split(',')
            .map(item => item.trim())
            .filter(Boolean),
          machines: form.machines
            .split(',')
            .map(item => item.trim())
            .filter(Boolean),
          monthly_capacity: Number(form.monthly_capacity)
        })
      });

      const data = await response.json();

      if (!response.ok) {
        const errorMessage = Array.isArray(data.detail)
          ? data.detail.map((item: { msg: string }) => item.msg).join(', ')
          : data.detail || 'Factory registration failed';

        throw new Error(errorMessage);
      }

      setIsSuccess(true);
      setMessage(
        'Your factory has been registered successfully! It is awaiting verification.'
      );
      setForm(initialForm);

    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : 'Unable to connect to the server. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="factory-registration">
      <div className="registration-heading">
        <span className="registration-tag">FACTORY PARTNERS</span>
        <h2>Register Your Factory</h2>
        <p>
          Tell us about your manufacturing business. Help buyers
          discover your factory and its capabilities.
        </p>
      </div>

      <form className="registration-form" onSubmit={handleSubmit}>
        <div className="registration-section">
          <h3>01. Company Information</h3>

          <label>
            Company Name *
            <input
              name="company_name"
              value={form.company_name}
              onChange={handleChange}
              placeholder="Enter your company name"
              required
              minLength={2}
            />
          </label>

          <label>
            Contact Person *
            <input
              name="contact_person"
              value={form.contact_person}
              onChange={handleChange}
              placeholder="Name of the contact person"
              required
              minLength={2}
            />
          </label>

          <div className="registration-grid">
            <label>
              Email Address *
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="company@example.com"
                required
              />
            </label>

            <label>
              Phone Number *
              <input
                name="phone"
                type="tel"
                value={form.phone}
                onChange={handleChange}
                placeholder="Enter phone number"
                pattern="[0-9+\-\s()]{10,20}"
                required
              />
            </label>
          </div>

          <label>
            Factory Location *
            <input
              name="location"
              value={form.location}
              onChange={handleChange}
              placeholder="Example: Udyambag, Belagavi"
              required
              minLength={2}
            />
          </label>
        </div>

        <div className="registration-section">
          <h3>02. Manufacturing Capabilities</h3>

          <label>
            Manufacturing Processes *
            <input
              name="processes"
              value={form.processes}
              onChange={handleChange}
              placeholder="Example: CNC Machining, Turning, Welding"
              required
            />
            <small>Separate multiple processes with commas.</small>
          </label>

          <label>
            Machines Available *
            <input
              name="machines"
              value={form.machines}
              onChange={handleChange}
              placeholder="Example: CNC Lathe, Milling Machine"
              required
            />
            <small>List the machines available in your factory.</small>
          </label>

          <label>
            Monthly Production Capacity (hours) *
            <input
              name="monthly_capacity"
              type="number"
              min="1"
              value={form.monthly_capacity}
              onChange={handleChange}
              placeholder="Example: 500"
              required
            />
          </label>
        </div>

        <div className="registration-note">
          Your information will be reviewed before your factory
          receives verified status.
        </div>

        <button
          type="submit"
          className="registration-submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Registering...' : 'Register Factory'}
        </button>

        {message && (
          <p
            className={`registration-message ${
              isSuccess ? 'success' : 'error'
            }`}
            role="status"
          >
            {message}
          </p>
        )}
      </form>
    </section>
  );
}

export default FactoryRegistration;
