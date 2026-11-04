
import { useState, type ChangeEvent, type FormEvent } from 'react';

type RequirementForm = {
  buyer_name: string;
  company_name: string;
  email: string;
  phone: string;
  product_name: string;
  description: string;
  material: string;
  manufacturing_process: string;
  quantity: string;
  delivery_location: string;
  delivery_timeline: string;
};

const initialForm: RequirementForm = {
  buyer_name: '',
  company_name: '',
  email: '',
  phone: '',
  product_name: '',
  description: '',
  material: '',
  manufacturing_process: '',
  quantity: '',
  delivery_location: '',
  delivery_timeline: '',
};

function BuyerRequirement() {
  const [form, setForm] = useState<RequirementForm>(initialForm);
  const [drawing, setDrawing] = useState<File | null>(null);
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  function handleChange(
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (drawing && drawing.size > 10 * 1024 * 1024) {
      setMessage('Drawing must be smaller than 10 MB.');
      setIsSuccess(false);
      return;
    }

    asyncSubmit();
  }

  async function asyncSubmit() {
    setIsSubmitting(true);
    setMessage('Submitting your requirement...');
    setIsSuccess(false);

    try {
      const formData = new FormData();

      Object.entries(form).forEach(([key, value]) => {
        formData.append(key, value);
      });

      if (drawing) {
        formData.append('drawing', drawing);
      }

      const response = await fetch('http://127.0.0.1:8000/requirements', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        const detail = Array.isArray(data.detail)
          ? data.detail.map((item: { msg: string }) => item.msg).join(', ')
          : data.detail || 'Submission failed';

        throw new Error(detail);
      }

      setIsSuccess(true);
      setMessage(
        `Requirement submitted successfully! Your reference ID is ${data.requirement.id}.`
      );

      setForm(initialForm);
      setDrawing(null);

      const fileInput = document.getElementById('drawing') as HTMLInputElement;
      if (fileInput) fileInput.value = '';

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
    <section className="buyer-requirement">
      <div className="buyer-heading">
        <span className="registration-tag">BUYER ENQUIRY</span>
        <h2>Tell us what you need manufactured.</h2>
        <p>
          Share your product details. We will use your requirements
          to identify suitable manufacturing capabilities.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="buyer-form">
        <div className="registration-section">
          <h3>Your contact details</h3>

          <div className="registration-grid">
            <label>
              Your name *
              <input
                name="buyer_name"
                value={form.buyer_name}
                onChange={handleChange}
                required
                minLength={2}
                placeholder="Enter your name"
              />
            </label>

            <label>
              Company name
              <input
                name="company_name"
                value={form.company_name}
                onChange={handleChange}
                placeholder="Your company (optional)"
              />
            </label>

            <label>
              Email address *
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                placeholder="you@example.com"
              />
            </label>

            <label>
              Phone number *
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                required
                minLength={10}
                maxLength={20}
                placeholder="10-digit phone number"
              />
            </label>
          </div>
        </div>

        <div className="registration-section">
          <h3>What do you want to manufacture?</h3>

          <label>
            Product or component name *
            <input
              name="product_name"
              value={form.product_name}
              onChange={handleChange}
              required
              placeholder="Example: Metal shaft"
            />
          </label>

          <label>
            Describe your requirement *
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              required
              minLength={10}
              rows={4}
              placeholder="Explain the product, dimensions, tolerances or other important details..."
            />
          </label>

          <div className="registration-grid">
            <label>
              Material *
              <input
                name="material"
                value={form.material}
                onChange={handleChange}
                required
                placeholder="Example: Mild Steel"
              />
            </label>

            <label>
              Manufacturing process *
              <select
                name="manufacturing_process"
                value={form.manufacturing_process}
                onChange={handleChange}
                required
              >
                <option value="">Select a process</option>
                <option value="CNC Machining">CNC Machining</option>
                <option value="Turning">Turning</option>
                <option value="Milling">Milling</option>
                <option value="Casting">Casting</option>
                <option value="Fabrication">Fabrication</option>
                <option value="Sheet Metal">Sheet Metal</option>
                <option value="Forging">Forging</option>
                <option value="Other">Other / Not sure</option>
              </select>
            </label>

            <label>
              Quantity required *
              <input
                type="number"
                name="quantity"
                value={form.quantity}
                onChange={handleChange}
                required
                min="1"
                placeholder="Example: 500"
              />
            </label>

            <label>
              Delivery location *
              <input
                name="delivery_location"
                value={form.delivery_location}
                onChange={handleChange}
                required
                placeholder="Example: Belagavi"
              />
            </label>
          </div>

          <label>
            Expected delivery timeline *
            <input
              name="delivery_timeline"
              value={form.delivery_timeline}
              onChange={handleChange}
              required
              placeholder="Example: Within 30 days"
            />
          </label>

          <label>
            Upload technical drawing (PDF or image)
            <input
              id="drawing"
              type="file"
              accept=".pdf,.png,.jpg,.jpeg"
              onChange={(event) =>
                setDrawing(event.target.files?.[0] || null)
              }
            />
            <small>Optional. Maximum file size: 10 MB.</small>
          </label>

          {drawing && <p>Selected drawing: {drawing.name}</p>}
        </div>

        <button
          className="registration-submit"
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting
            ? 'Submitting...'
            : 'Submit Manufacturing Requirement'}
        </button>

        {message && (
          <p
            className={`registration-message ${isSuccess ? 'success' : 'error'}`}
            role="status"
          >
            {message}
          </p>
        )}
      </form>
    </section>
  );
}

export default BuyerRequirement;
