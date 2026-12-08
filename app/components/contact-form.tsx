'use client';

import { useState } from "react";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    (e.currentTarget as HTMLFormElement).reset();
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <form
      id="contact-form"
      className="p-gutter-xl rounded-md bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline flex flex-col gap-gutter-lg"
      onSubmit={handleSubmit}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
        <label data-component-id="input-field-text" data-component-type="input-field" data-component-variant="text" className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface">Name</span>
          <input
            type="text"
            required
            placeholder="Your name"
            className="w-full px-gutter-md py-gutter-sm rounded bg-light-background dark:bg-dark-background text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-muted dark:placeholder:text-dark-on-surface-muted border border-light-outline dark:border-dark-outline focus:border-electric-blue focus:ring-1 focus:ring-electric-blue font-body text-body-md transition-colors duration-state-change"
          />
        </label>
        <label data-component-id="input-field-email" data-component-type="input-field" data-component-variant="email" className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface">Email</span>
          <input
            type="email"
            inputMode="email"
            required
            placeholder="you@domain.com"
            className="w-full px-gutter-md py-gutter-sm rounded bg-light-background dark:bg-dark-background text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-muted dark:placeholder:text-dark-on-surface-muted border border-light-outline dark:border-dark-outline focus:border-electric-blue focus:ring-1 focus:ring-electric-blue font-body text-body-md transition-colors duration-state-change"
          />
        </label>
      </div>

      <label className="flex flex-col gap-gutter-xs">
        <span className="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface">Message</span>
        <textarea
          rows={4}
          required
          placeholder="Tell me about your project or role..."
          className="w-full px-gutter-md py-gutter-sm rounded bg-light-background dark:bg-dark-background text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-muted dark:placeholder:text-dark-on-surface-muted border border-light-outline dark:border-dark-outline focus:border-electric-blue focus:ring-1 focus:ring-electric-blue font-body text-body-md transition-colors duration-state-change"
        ></textarea>
      </label>

      <div className="flex items-center justify-between gap-gutter-md">
        <span id="form-status" className={`font-body text-body-sm text-light-primary dark:text-dark-primary ${sent ? "" : "hidden"}`}>
          Message prepared. Thank you for reaching out.
        </span>
        <button
          data-component-id="button-with-icon"
          data-component-type="button"
          data-component-variant="with-icon"
          type="submit"
          className="ml-auto inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue transition-opacity duration-state-change ease-state-change"
        >
          <span className="font-label text-label-lg">Send Message</span>
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            arrow_forward
          </span>
        </button>
      </div>
    </form>
  );
}
