"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { useId, useRef, useState, type FormEvent } from "react";
import {
  fields,
  labels,
  limits,
  requirements,
  validate,
  type Errors,
  type Field,
  type Values,
} from "@/editions/v1/data/enquiry";
import "./enquiry.css";

const inputTypes: Partial<Record<Field, string>> = {
  Email: "email",
  Telephone: "tel",
};
const autocomplete: Partial<Record<Field, string>> = {
  Name: "name",
  Company: "organization",
  Email: "email",
  Telephone: "tel",
};
const empty = {
  Name: "",
  Company: "",
  Email: "",
  Telephone: "",
  Location: "",
  Requirement: "",
  Brief: "",
};

export default function Enquiry({
  label = "Enquire",
  project = "",
}: {
  label?: string;
  project?: string;
}) {
  const prefix = useId();
  const key = useRef("");
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [success, setSuccess] = useState(false);

  function showErrors(form: HTMLFormElement, errors: Errors) {
    setErrors(errors);
    const field = fields.find((name) => errors[name]);
    if (field) {
      requestAnimationFrame(() => {
        const control = form.elements.namedItem(field);
        if (control instanceof HTMLElement) control.focus();
      });
    }
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const form = event.currentTarget;
    const issues = validate(values);
    setMessage("");
    if (Object.keys(issues).length) return showErrors(form, issues);
    setBusy(true);
    try {
      const data = new FormData(form);
      key.current ||= crypto.getRandomValues(new Uint32Array(4)).join("-");
      data.set("requestId", key.current);
      data.set("Project", project);
      const response = await fetch("/api/enquiry", {
        method: "POST",
        body: data,
        signal: AbortSignal.timeout(15000),
      });
      if (response.status === 400) {
        const { errors } = await response.json();
        return showErrors(form, errors);
      }
      if (response.status === 429) {
        setMessage("Please wait 15 minutes before sending another enquiry.");
        return;
      }
      if (!response.ok) throw Error();
      setValues(empty);
      setErrors({});
      key.current = "";
      setSuccess(true);
    } catch {
      setMessage(
        "We couldn’t confirm receipt. Your details are still here. Try again or email info@arav.group.",
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <Dialog.Root
      onOpenChange={(open) => {
        if (open) setSuccess(false);
      }}
    >
      <Dialog.Trigger className="enquire">
        {label} <span aria-hidden="true">↗</span>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="enquiryOverlay" />
        <Dialog.Content className="enquiryDialog" data-lenis-prevent="">
          <Dialog.Close className="enquiryClose" aria-label="Close enquiry">
            ×
          </Dialog.Close>
          <Dialog.Title>
            {success ? "Enquiry received" : "Discuss a project"}
          </Dialog.Title>
          <Dialog.Description aria-live="polite">
            {success
              ? "Thank you for sharing your project with Arav Contracts."
              : project
                ? "Project reference · " + project
                : "Tell us about the work you have in mind."}
          </Dialog.Description>
          {success ? (
            <Dialog.Close className="enquire" autoFocus>
              Done
            </Dialog.Close>
          ) : (
            <form
              noValidate
              onSubmit={submit}
              aria-busy={busy}
              method="post"
              action="/api/enquiry"
            >
              {fields.map((name) => {
                const id = prefix + name;
                const control = {
                  id,
                  name,
                  value: values[name],
                  required: true,
                  disabled: busy,
                  "aria-invalid": !!errors[name],
                  "aria-describedby": errors[name] ? id + "-error" : undefined,
                  onChange(
                    event: React.ChangeEvent<
                      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
                    >,
                  ) {
                    setValues({ ...values, [name]: event.target.value });
                    setErrors({ ...errors, [name]: undefined });
                  },
                };
                return (
                  <div key={id}>
                    <label htmlFor={id}>{labels[name]}</label>
                    {name === "Requirement" ? (
                      <select {...control}>
                        <option value="">Select a requirement</option>
                        {requirements.map((option) => (
                          <option key={option}>{option}</option>
                        ))}
                      </select>
                    ) : name === "Brief" ? (
                      <textarea
                        {...control}
                        rows={3}
                        maxLength={limits[name]}
                      />
                    ) : (
                      <input
                        {...control}
                        type={inputTypes[name] || "text"}
                        autoComplete={autocomplete[name]}
                        maxLength={limits[name]}
                      />
                    )}
                    {errors[name] && (
                      <span className="enquiryError" id={id + "-error"}>
                        {errors[name]}
                      </span>
                    )}
                  </div>
                );
              })}
              <input
                className="enquiryTrap"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />
              {message && (
                <p className="enquiryError" role="alert">
                  {message}
                </p>
              )}
              <div className="enquirySubmit">
                <a href="/v1/privacy" target="_blank" rel="noopener noreferrer">
                  Privacy policy ↗
                </a>
                <button className="enquire" disabled={busy}>
                  {busy ? "Sending…" : "Send enquiry ↗"}
                </button>
              </div>
            </form>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
