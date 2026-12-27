"use client";

import Link from "next/link";
import { useId, useRef, useState, type FormEvent } from "react";
import type { Audience, Category, Locale, Pricing } from "@/lib/types";
import { getDictionary, localePath } from "@/lib/i18n";

type Plan = "standard" | "featured";

interface Props {
  locale: Locale;
  categories: Category[];
}

interface FormValues {
  softwareName: string;
  websiteUrl: string;
  shortDescription: string;
  category: string;
  audience: "" | Audience;
  pricing: "" | Pricing;
  plan: "" | Plan;
  contactEmail: string;
}

type FieldName = keyof FormValues;
type Errors = Partial<Record<FieldName, string>>;
type Status = "idle" | "submitting" | "success" | "error";

// Web3Forms access key (public by design: it only identifies the destination inbox).
const WEB3FORMS_ACCESS_KEY = "c869bbf8-9b45-4486-9c0e-246a4dfcee20";
const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

const audiences: Audience[] = ["b2b", "consumer", "both"];
const pricingOptions: Pricing[] = ["free", "freemium", "paid", "enterprise"];

const initialValues: FormValues = {
  softwareName: "",
  websiteUrl: "",
  shortDescription: "",
  category: "",
  audience: "",
  pricing: "",
  plan: "",
  contactEmail: "",
};

function isValidUrl(value: string) {
  try {
    const url = new URL(value);
    return (url.protocol === "https:" || url.protocol === "http:") && url.hostname.includes(".");
  } catch {
    return false;
  }
}

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
}

function CheckIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
      <path d="m5 12 4.5 4.5L19 7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function SubmitForm({ locale, categories }: Props) {
  const t = getDictionary(locale);
  const uid = useId();
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [submittedPlan, setSubmittedPlan] = useState<Plan>("standard");
  const botcheckRef = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const id = (name: string) => `${uid}-${name}`;

  function update<K extends FieldName>(name: K, value: FormValues[K]) {
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  }

  function selectPlan(plan: Plan) {
    update("plan", plan);
  }

  function validate(): Errors {
    const next: Errors = {};
    if (!values.softwareName.trim()) next.softwareName = t.errorRequired;
    if (!values.websiteUrl.trim()) next.websiteUrl = t.errorRequired;
    else if (!isValidUrl(values.websiteUrl.trim())) next.websiteUrl = t.errorUrl;
    if (!values.shortDescription.trim()) next.shortDescription = t.errorRequired;
    if (!values.category) next.category = t.errorRequired;
    if (!values.audience) next.audience = t.errorRequired;
    if (!values.pricing) next.pricing = t.errorRequired;
    if (!values.plan) next.plan = t.errorPlan;
    if (!values.contactEmail.trim()) next.contactEmail = t.errorRequired;
    else if (!isValidEmail(values.contactEmail.trim())) next.contactEmail = t.errorEmail;
    return next;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;

    const nextErrors = validate();
    setErrors(nextErrors);
    const firstInvalid = (Object.keys(nextErrors) as FieldName[]).find((key) => nextErrors[key]);
    if (firstInvalid) {
      const target = formRef.current?.querySelector<HTMLElement>(`[data-field="${firstInvalid}"]`);
      target?.focus();
      return;
    }

    const plan = values.plan as Plan;
    const category = categories.find((c) => c.id === values.category);
    const audience = values.audience as Audience;
    const pricing = values.pricing as Pricing;
    const planLabel = plan === "featured" ? "Featured Listing (€49 one-time)" : "Standard Listing (Free)";

    const payload = {
      access_key: WEB3FORMS_ACCESS_KEY,
      subject: `[ekomko.com] New ${plan === "featured" ? "Featured" : "Standard"} Submission: ${values.softwareName.trim()}`,
      from_name: "ekomko.com Directory",
      botcheck: botcheckRef.current?.checked ?? false,
      software_name: values.softwareName.trim(),
      website_url: values.websiteUrl.trim(),
      short_description: values.shortDescription.trim(),
      category: category ? `${category.name.en} (${category.id})` : values.category,
      audience: `${t.submitAudiences[audience]} (${audience})`,
      pricing_model: `${t.pricingLabels[pricing]} (${pricing})`,
      plan: planLabel,
      contact_email: values.contactEmail.trim(),
      email: values.contactEmail.trim(),
      locale,
    };

    setStatus("submitting");
    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await response.json().catch(() => null)) as { success?: boolean } | null;
      if (response.ok && data?.success === true) {
        setSubmittedPlan(plan);
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  const inputClass = (invalid: boolean) =>
    `w-full rounded-lg border bg-white px-3.5 py-2.5 text-base text-gray-900 placeholder:text-gray-400 focus:border-forest-700 ${
      invalid ? "border-red-500" : "border-line"
    }`;
  const labelClass = "mb-1.5 block text-sm font-semibold text-forest-900";
  const errorClass = "mt-1.5 text-sm text-red-600";

  const plans: { id: Plan; name: string; price: string; desc: string; featured: boolean }[] = [
    { id: "standard", name: t.planStandardName, price: t.planStandardPrice, desc: t.planStandardDesc, featured: false },
    { id: "featured", name: t.planFeaturedName, price: t.planFeaturedPrice, desc: t.planFeaturedDesc, featured: true },
  ];

  const hasErrors = Object.values(errors).some(Boolean);

  return (
    <>
      {/* Listing plans */}
      <section aria-labelledby={id("plans")} className="border-b border-line bg-mist">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <p className="text-xs font-semibold uppercase tracking-wider text-forest-700">{t.submitEyebrow}</p>
          <h1 className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight text-forest-900 sm:text-4xl">
            {t.submitTitle}
          </h1>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-gray-700">{t.submitIntro}</p>

          <h2 id={id("plans")} className="mt-10 text-xl font-semibold tracking-tight text-forest-900">
            {t.plansTitle}
          </h2>
          <div className="mt-4 grid gap-5 md:grid-cols-2">
            {plans.map((plan) => {
              const selected = values.plan === plan.id;
              return (
                <button
                  key={plan.id}
                  type="button"
                  onClick={() => selectPlan(plan.id)}
                  aria-pressed={selected}
                  disabled={status === "success"}
                  className={`flex h-full flex-col rounded-2xl border bg-white p-6 text-left transition-all hover:shadow-md disabled:cursor-default ${
                    selected
                      ? "border-forest-900 ring-2 ring-forest-900"
                      : plan.featured
                        ? "border-forest-800 hover:border-forest-900"
                        : "border-line hover:border-forest-700"
                  }`}
                >
                  <span className="flex items-start justify-between gap-3">
                    <span className="text-lg font-semibold text-forest-900">{plan.name}</span>
                    {plan.featured && (
                      <span className="rounded-full bg-forest-800 px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-white">
                        {t.planRecommended}
                      </span>
                    )}
                  </span>
                  <span className="mt-2 text-2xl font-semibold tracking-tight text-forest-800">{plan.price}</span>
                  <span className="mt-3 flex-1 text-sm leading-relaxed text-gray-700">{plan.desc}</span>
                  <span
                    className={`mt-5 inline-flex items-center gap-1.5 text-sm font-semibold ${
                      selected ? "text-forest-900" : "text-forest-700"
                    }`}
                  >
                    {selected && <CheckIcon />}
                    {selected ? t.planSelected : t.planSelect}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Submission form */}
      <section aria-labelledby={id("form")} className="bg-white">
        <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
          {status === "success" ? (
            <div
              role="status"
              aria-live="polite"
              className="rounded-2xl border border-forest-800 bg-forest-50 p-6 ring-1 ring-forest-800 sm:p-8"
            >
              <div className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-forest-900 text-white">
                  <CheckIcon className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="text-xl font-semibold tracking-tight text-forest-900">{t.successTitle}</h2>
                  <p className="mt-2 leading-relaxed text-gray-700">
                    {submittedPlan === "featured" ? t.successFeatured : t.successStandard}
                  </p>
                  <Link
                    href={localePath(locale)}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-forest-800 hover:text-forest-900 hover:underline"
                  >
                    {t.successBack}
                  </Link>
                </div>
              </div>
            </div>
          ) : (
            <>
              <h2 id={id("form")} className="text-2xl font-semibold tracking-tight text-forest-900">
                {t.formTitle}
              </h2>
              <p className="mt-2 text-sm text-gray-600">{t.formIntro}</p>

              <form
                ref={formRef}
                onSubmit={handleSubmit}
                noValidate
                className="mt-6 rounded-2xl border border-line bg-mist p-5 sm:p-8"
              >
                {/* Web3Forms honeypot: hidden from people, bots tend to tick it. */}
                <input
                  ref={botcheckRef}
                  type="checkbox"
                  name="botcheck"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                  style={{ display: "none" }}
                />

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor={id("softwareName")} className={labelClass}>
                      {t.fieldSoftwareName} <span aria-hidden="true" className="text-forest-700">*</span>
                    </label>
                    <input
                      id={id("softwareName")}
                      data-field="softwareName"
                      name="software_name"
                      type="text"
                      required
                      maxLength={120}
                      autoComplete="off"
                      value={values.softwareName}
                      onChange={(e) => update("softwareName", e.target.value)}
                      placeholder={t.placeholderSoftwareName}
                      aria-invalid={errors.softwareName ? true : undefined}
                      aria-describedby={errors.softwareName ? id("softwareName-error") : undefined}
                      className={inputClass(Boolean(errors.softwareName))}
                    />
                    {errors.softwareName && (
                      <p id={id("softwareName-error")} className={errorClass}>
                        {errors.softwareName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor={id("websiteUrl")} className={labelClass}>
                      {t.fieldWebsite} <span aria-hidden="true" className="text-forest-700">*</span>
                    </label>
                    <input
                      id={id("websiteUrl")}
                      data-field="websiteUrl"
                      name="website_url"
                      type="url"
                      required
                      inputMode="url"
                      autoComplete="url"
                      value={values.websiteUrl}
                      onChange={(e) => update("websiteUrl", e.target.value)}
                      placeholder={t.placeholderWebsite}
                      aria-invalid={errors.websiteUrl ? true : undefined}
                      aria-describedby={errors.websiteUrl ? id("websiteUrl-error") : undefined}
                      className={inputClass(Boolean(errors.websiteUrl))}
                    />
                    {errors.websiteUrl && (
                      <p id={id("websiteUrl-error")} className={errorClass}>
                        {errors.websiteUrl}
                      </p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor={id("shortDescription")} className={labelClass}>
                      {t.fieldShortDescription} <span aria-hidden="true" className="text-forest-700">*</span>
                    </label>
                    <textarea
                      id={id("shortDescription")}
                      data-field="shortDescription"
                      name="short_description"
                      required
                      rows={4}
                      maxLength={1000}
                      value={values.shortDescription}
                      onChange={(e) => update("shortDescription", e.target.value)}
                      placeholder={t.placeholderShortDescription}
                      aria-invalid={errors.shortDescription ? true : undefined}
                      aria-describedby={errors.shortDescription ? id("shortDescription-error") : undefined}
                      className={inputClass(Boolean(errors.shortDescription))}
                    />
                    {errors.shortDescription && (
                      <p id={id("shortDescription-error")} className={errorClass}>
                        {errors.shortDescription}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor={id("category")} className={labelClass}>
                      {t.fieldCategory} <span aria-hidden="true" className="text-forest-700">*</span>
                    </label>
                    <select
                      id={id("category")}
                      data-field="category"
                      name="category"
                      required
                      value={values.category}
                      onChange={(e) => update("category", e.target.value)}
                      aria-invalid={errors.category ? true : undefined}
                      aria-describedby={errors.category ? id("category-error") : undefined}
                      className={inputClass(Boolean(errors.category))}
                    >
                      <option value="">{t.selectCategory}</option>
                      {categories.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name[locale]}
                        </option>
                      ))}
                    </select>
                    {errors.category && (
                      <p id={id("category-error")} className={errorClass}>
                        {errors.category}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor={id("audience")} className={labelClass}>
                      {t.fieldAudience} <span aria-hidden="true" className="text-forest-700">*</span>
                    </label>
                    <select
                      id={id("audience")}
                      data-field="audience"
                      name="audience"
                      required
                      value={values.audience}
                      onChange={(e) => update("audience", e.target.value as "" | Audience)}
                      aria-invalid={errors.audience ? true : undefined}
                      aria-describedby={errors.audience ? id("audience-error") : undefined}
                      className={inputClass(Boolean(errors.audience))}
                    >
                      <option value="">{t.selectAudience}</option>
                      {audiences.map((a) => (
                        <option key={a} value={a}>
                          {t.submitAudiences[a]}
                        </option>
                      ))}
                    </select>
                    {errors.audience && (
                      <p id={id("audience-error")} className={errorClass}>
                        {errors.audience}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor={id("pricing")} className={labelClass}>
                      {t.fieldPricing} <span aria-hidden="true" className="text-forest-700">*</span>
                    </label>
                    <select
                      id={id("pricing")}
                      data-field="pricing"
                      name="pricing_model"
                      required
                      value={values.pricing}
                      onChange={(e) => update("pricing", e.target.value as "" | Pricing)}
                      aria-invalid={errors.pricing ? true : undefined}
                      aria-describedby={errors.pricing ? id("pricing-error") : undefined}
                      className={inputClass(Boolean(errors.pricing))}
                    >
                      <option value="">{t.selectPricing}</option>
                      {pricingOptions.map((p) => (
                        <option key={p} value={p}>
                          {t.pricingLabels[p]}
                        </option>
                      ))}
                    </select>
                    {errors.pricing && (
                      <p id={id("pricing-error")} className={errorClass}>
                        {errors.pricing}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor={id("email")} className={labelClass}>
                      {t.fieldEmail} <span aria-hidden="true" className="text-forest-700">*</span>
                    </label>
                    <input
                      id={id("email")}
                      data-field="contactEmail"
                      name="contact_email"
                      type="email"
                      required
                      autoComplete="email"
                      value={values.contactEmail}
                      onChange={(e) => update("contactEmail", e.target.value)}
                      placeholder={t.placeholderEmail}
                      aria-invalid={errors.contactEmail ? true : undefined}
                      aria-describedby={errors.contactEmail ? id("email-error") : undefined}
                      className={inputClass(Boolean(errors.contactEmail))}
                    />
                    {errors.contactEmail && (
                      <p id={id("email-error")} className={errorClass}>
                        {errors.contactEmail}
                      </p>
                    )}
                  </div>

                  <fieldset
                    className="sm:col-span-2"
                    aria-describedby={errors.plan ? id("plan-error") : undefined}
                    aria-invalid={errors.plan ? true : undefined}
                  >
                    <legend className={labelClass}>
                      {t.fieldPlan} <span aria-hidden="true" className="text-forest-700">*</span>
                    </legend>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {plans.map((plan, index) => {
                        const selected = values.plan === plan.id;
                        return (
                          <label
                            key={plan.id}
                            className={`flex cursor-pointer items-center gap-3 rounded-lg border bg-white px-3.5 py-3 text-sm font-medium text-gray-800 transition-colors ${
                              selected ? "border-forest-900 ring-1 ring-forest-900" : "border-line hover:border-forest-700"
                            }`}
                          >
                            <input
                              type="radio"
                              name="plan"
                              value={plan.id}
                              required
                              checked={selected}
                              onChange={() => selectPlan(plan.id)}
                              data-field={index === 0 ? "plan" : undefined}
                              className="h-4 w-4 accent-forest-800"
                            />
                            {plan.id === "featured" ? t.planOptionFeatured : t.planOptionStandard}
                          </label>
                        );
                      })}
                    </div>
                    {errors.plan && (
                      <p id={id("plan-error")} className={errorClass}>
                        {errors.plan}
                      </p>
                    )}
                  </fieldset>
                </div>

                {hasErrors && (
                  <p role="alert" className="mt-5 text-sm font-medium text-red-600">
                    {t.errorSummary}
                  </p>
                )}

                {status === "error" && (
                  <p role="alert" className="mt-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                    {t.errorSubmit}
                  </p>
                )}

                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-forest-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-forest-800 disabled:cursor-wait disabled:opacity-70"
                  >
                    {status === "submitting" && (
                      <svg viewBox="0 0 24 24" className="h-4 w-4 animate-spin" fill="none" aria-hidden="true">
                        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="3" className="opacity-25" />
                        <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                      </svg>
                    )}
                    {status === "submitting" ? t.submitting : t.submitButton}
                  </button>
                  <p className="text-xs text-gray-500">* {t.requiredNote}</p>
                </div>
              </form>
            </>
          )}
        </div>
      </section>
    </>
  );
}
