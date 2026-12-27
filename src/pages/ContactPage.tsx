import { useState, type FormEvent } from 'react';
import { CheckCircle2, Info, Mail, MapPin, Phone, Clock } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { PROFILE } from '../data/portfolioData';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.name.trim()) {
    errors.name = 'Please enter your full name.';
  } else if (values.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters long.';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!emailPattern.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.subject.trim()) {
    errors.subject = 'Please provide a brief subject line.';
  } else if (values.subject.trim().length < 4) {
    errors.subject = 'Subject should be at least 4 characters long.';
  }

  if (!values.message.trim()) {
    errors.message = 'Please write your message.';
  } else if (values.message.trim().length < 15) {
    errors.message = 'Please include at least 15 characters in your message.';
  }

  return errors;
}

export function ContactPage() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<FormValues | null>(null);

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateForm(values);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmittedData(null);
      return;
    }

    setErrors({});
    setSubmittedData({
      name: values.name.trim(),
      email: values.email.trim(),
      subject: values.subject.trim(),
      message: values.message.trim(),
    });
    setValues(INITIAL_VALUES);
  };

  return (
    <div>
      <PageHeader
        section="Contact"
        title="Department office and inquiry form"
        description="Reach out for academic dialogue, seminar invitations, faculty collaborations, or student mentorship inquiries using the illustrative details below."
        note="All contact coordinates below are clearly fictional. The inquiry form is a frontend demonstration only."
      />

      <section className="py-16 sm:py-24 bg-[#FFFFFF]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* Left Column: Fictional Department Details */}
            <aside className="lg:col-span-5 space-y-8">
              <div>
                <p className="text-xs font-semibold tracking-widest uppercase text-[#2457C5]">
                  Illustrative Office Details
                </p>
                <h2 className="mt-3 font-serif text-3xl font-semibold text-[#172B4D]">
                  {PROFILE.institution}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#526075]">
                  Office of the Head of Department, Computer Engineering. All details displayed here are fictional and created strictly for this educational assignment.
                </p>
              </div>

              <dl className="divide-y divide-[#D4DEEC] border-t border-b border-[#D4DEEC]">
                <div className="py-5 flex items-start gap-3.5">
                  <MapPin className="w-4 h-4 mt-1 text-[#2457C5] shrink-0" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-semibold text-[#172B4D]">Office Address (Fictional)</dt>
                    <dd className="mt-1 text-sm text-[#253247]">{PROFILE.office}</dd>
                    <dd className="text-xs text-[#526075] mt-0.5">{PROFILE.location}</dd>
                  </div>
                </div>

                <div className="py-5 flex items-start gap-3.5">
                  <Mail className="w-4 h-4 mt-1 text-[#2457C5] shrink-0" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-semibold text-[#172B4D]">Email (Fictional)</dt>
                    <dd className="mt-1 text-sm text-[#253247] break-all">{PROFILE.email}</dd>
                  </div>
                </div>

                <div className="py-5 flex items-start gap-3.5">
                  <Phone className="w-4 h-4 mt-1 text-[#2457C5] shrink-0" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-semibold text-[#172B4D]">Telephone (Fictional)</dt>
                    <dd className="mt-1 text-sm font-mono text-[#253247] tabular-nums">
                      {PROFILE.phone}
                    </dd>
                  </div>
                </div>

                <div className="py-5 flex items-start gap-3.5">
                  <Clock className="w-4 h-4 mt-1 text-[#2457C5] shrink-0" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-semibold text-[#172B4D]">Office Hours (Illustrative)</dt>
                    <dd className="mt-1 text-sm text-[#253247]">{PROFILE.officeHours}</dd>
                  </div>
                </div>
              </dl>
            </aside>

            {/* Right Column: Frontend Demo Contact Form */}
            <div className="lg:col-span-7">
              <div className="p-7 sm:p-10 rounded-lg bg-white border border-[#D4DEEC] shadow-xs">
                {/* Clear Frontend Demo Notice */}
                <div
                  role="note"
                  className="mb-8 p-4 rounded-md bg-[#EAF0F7] border border-[#D4DEEC] flex items-start gap-3"
                >
                  <Info className="w-4 h-4 mt-0.5 text-[#2457C5] shrink-0" aria-hidden="true" />
                  <p className="text-xs sm:text-sm leading-relaxed text-[#253247]">
                    <span className="font-semibold text-[#172B4D]">Frontend Demo Notice:</span> This contact form demonstrates client-side validation only. Submitting the form does <strong>not</strong> send an email or store personal data on any server.
                  </p>
                </div>

                {submittedData && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="mb-8 p-5 rounded-md bg-[#2457C5]/10 border border-[#2457C5]/30 flex items-start gap-3"
                  >
                    <CheckCircle2 className="w-5 h-5 mt-0.5 text-[#2457C5] shrink-0" aria-hidden="true" />
                    <div className="space-y-1 text-sm text-[#172B4D]">
                      <p className="font-semibold">
                        Demo validation succeeded — no email was sent.
                      </p>
                      <p className="text-[#253247] leading-relaxed">
                        Thank you, {submittedData.name}. Your sample message regarding &ldquo;{submittedData.subject}&rdquo; passed validation inside this frontend demonstration only.
                      </p>
                    </div>
                  </div>
                )}

                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-medium text-[#172B4D] mb-2"
                      >
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={values.name}
                        onChange={(event) => handleChange('name', event.target.value)}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        placeholder="e.g. Aarav Kulkarni"
                        className={`w-full px-4 py-2.5 text-sm rounded-md bg-[#FFFFFF] border text-[#172B4D] placeholder:text-[#526075]/70 focus:outline-none focus:ring-2 focus:ring-[#2457C5]/40 focus:border-[#2457C5] ${
                          errors.name ? 'border-red-600' : 'border-[#C2D0E3]'
                        }`}
                      />
                      {errors.name && (
                        <p id="contact-name-error" className="mt-1.5 text-xs text-red-700 font-medium">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-medium text-[#172B4D] mb-2"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={values.email}
                        onChange={(event) => handleChange('email', event.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        placeholder="e.g. name@example.com"
                        className={`w-full px-4 py-2.5 text-sm rounded-md bg-[#FFFFFF] border text-[#172B4D] placeholder:text-[#526075]/70 focus:outline-none focus:ring-2 focus:ring-[#2457C5]/40 focus:border-[#2457C5] ${
                          errors.email ? 'border-red-600' : 'border-[#C2D0E3]'
                        }`}
                      />
                      {errors.email && (
                        <p id="contact-email-error" className="mt-1.5 text-xs text-red-700 font-medium">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-sm font-medium text-[#172B4D] mb-2"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      value={values.subject}
                      onChange={(event) => handleChange('subject', event.target.value)}
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                      placeholder="Academic seminar, capstone mentorship, or general inquiry"
                      className={`w-full px-4 py-2.5 text-sm rounded-md bg-[#FFFFFF] border text-[#172B4D] placeholder:text-[#526075]/70 focus:outline-none focus:ring-2 focus:ring-[#2457C5]/40 focus:border-[#2457C5] ${
                        errors.subject ? 'border-red-600' : 'border-[#C2D0E3]'
                      }`}
                    />
                    {errors.subject && (
                      <p id="contact-subject-error" className="mt-1.5 text-xs text-red-700 font-medium">
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-[#172B4D] mb-2"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      value={values.message}
                      onChange={(event) => handleChange('message', event.target.value)}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      placeholder="Write your message here (minimum 15 characters)..."
                      className={`w-full px-4 py-2.5 text-sm rounded-md bg-[#FFFFFF] border text-[#172B4D] placeholder:text-[#526075]/70 focus:outline-none focus:ring-2 focus:ring-[#2457C5]/40 focus:border-[#2457C5] resize-y ${
                        errors.message ? 'border-red-600' : 'border-[#C2D0E3]'
                      }`}
                    />
                    {errors.message && (
                      <p id="contact-message-error" className="mt-1.5 text-xs text-red-700 font-medium">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium rounded-md bg-[#2457C5] text-white hover:bg-[#1B449E] shadow-sm transition-colors whitespace-nowrap shrink-0"
                    >
                      Validate &amp; Submit (Demo)
                    </button>
                    <p className="text-xs text-[#526075]">
                      Demo only &middot; Does not transmit emails
                    </p>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
