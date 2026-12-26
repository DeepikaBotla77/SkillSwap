import { useEffect, useState } from 'react';
import {
  Send,
  Loader2,
  CheckCircle2,
  Trash2,
  Inbox,
  ShieldCheck,
  Sparkles,
  Clock,
  AlertCircle,
} from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage.js';
import { SKILLS } from '../data/skillsData.js';

const STORAGE_KEY = 'skillswap_exchange_requests';

const INITIAL_FORM = {
  fullName: '',
  email: '',
  skillToTeach: '',
  skillToLearn: '',
  experienceLevel: 'Intermediate',
  message: '',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const EXPERIENCE_LEVELS = ['Beginner', 'Intermediate', 'Advanced'];

const LEVEL_BADGE_STYLES = {
  Beginner: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Intermediate: 'bg-violet-50 text-[#5a38d9] border-violet-200',
  Advanced: 'bg-blue-50 text-blue-700 border-blue-200',
};

export default function ExchangeForm({ prefilledSkill, onClearPrefill, onNotify }) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [requests, setRequests, clearAllRequests] = useLocalStorage(STORAGE_KEY, []);

  // Pre-fill "Skill I Want to Learn" when user clicks "Request This Skill" from a modal
  useEffect(() => {
    if (!prefilledSkill) return;
    setFormData((prev) => ({ ...prev, skillToLearn: prefilledSkill }));
    setErrors((prev) => ({ ...prev, skillToLearn: '' }));
    setShowSuccess(false);
    onClearPrefill();
  }, [prefilledSkill, onClearPrefill]);

  const validate = (values) => {
    const nextErrors = {};

    if (!values.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    } else if (values.fullName.trim().length < 2) {
      nextErrors.fullName = 'Name must be at least 2 characters.';
    }

    if (!values.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!EMAIL_REGEX.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address (e.g., name@college.edu).';
    }

    if (!values.skillToTeach.trim()) {
      nextErrors.skillToTeach = 'Please tell us a skill you can teach.';
    }

    if (!values.skillToLearn.trim()) {
      nextErrors.skillToLearn = 'Please tell us a skill you want to learn.';
    }

    return nextErrors;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (showSuccess) setShowSuccess(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const validationErrors = validate(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setShowSuccess(false);
      onNotify?.({
        type: 'error',
        title: 'Check your details',
        message: 'Please fill in all required fields with valid information.',
      });
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    // Smooth loading feedback before saving to LocalStorage
    window.setTimeout(() => {
      const newEntry = {
        id:
          typeof crypto !== 'undefined' && crypto.randomUUID
            ? crypto.randomUUID()
            : `req-${Date.now()}`,
        fullName: formData.fullName.trim(),
        email: formData.email.trim(),
        skillToTeach: formData.skillToTeach.trim(),
        skillToLearn: formData.skillToLearn.trim(),
        experienceLevel: formData.experienceLevel,
        message: formData.message.trim(),
        createdAt: new Date().toISOString(),
      };

      setRequests((prev) => [newEntry, ...prev]);
      setFormData(INITIAL_FORM);
      setIsSubmitting(false);
      setShowSuccess(true);

      onNotify?.({
        type: 'success',
        title: 'Request Submitted!',
        message:
          'Your skill exchange request has been submitted successfully! Get ready to learn and share.',
        duration: 5500,
      });
    }, 650);
  };

  const handleDeleteRequest = (id) => {
    setRequests((prev) => prev.filter((item) => item.id !== id));
    onNotify?.({
      type: 'info',
      title: 'Request removed',
      message: 'The saved request was deleted from your browser storage.',
    });
  };

  const handleClearAll = () => {
    clearAllRequests();
    onNotify?.({
      type: 'info',
      title: 'Storage cleared',
      message: 'All saved skill exchange requests have been cleared.',
    });
  };

  const formatTimestamp = (iso) => {
    try {
      return new Intl.DateTimeFormat(undefined, {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }).format(new Date(iso));
    } catch {
      return '';
    }
  };

  const inputBaseClass = (hasError) =>
    `w-full rounded-xl border bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 transition-all focus:outline-none focus:ring-4 ${
      hasError
        ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/15'
        : 'border-slate-200 focus:border-[#6C4CEB] focus:ring-[#6C4CEB]/12'
    }`;

  return (
    <section id="share-skills" className="relative bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Info Panel */}
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#6C4CEB]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Share Your Skills
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Start Your Skill Exchange
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Tell the SkillSwap community what you love teaching and what you are
              excited to learn next. Submissions are saved directly in your
              browser via LocalStorage so you can review them anytime.
            </p>

            {/* Quick highlights */}
            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-3.5 rounded-2xl border border-slate-200/80 bg-[#f8f7ff] p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#6C4CEB] shadow-xs ring-1 ring-violet-100">
                  <ShieldCheck className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-slate-900">
                    Instant Local Persistence
                  </h3>
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                    Your requests stay stored in your browser even after refreshing
                    — no backend account needed for this demo.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-2xl border border-slate-200/80 bg-[#f8f7ff] p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-blue-600 shadow-xs ring-1 ring-blue-100">
                  <Clock className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-slate-900">
                    Takes Under a Minute
                  </h3>
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                    Pick your comfort level from Beginner to Advanced and add an
                    optional note about your learning goals or schedule.
                  </p>
                </div>
              </div>
            </div>

            {/* Popular skill suggestions for autocomplete reference */}
            <datalist id="skillswap-suggestions">
              {SKILLS.map((s) => (
                <option key={s.id} value={s.name} />
              ))}
            </datalist>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-[0_18px_50px_-20px_rgba(108,76,235,0.18)] sm:p-8">
              {/* Success Banner */}
              {showSuccess && (
                <div
                  role="alert"
                  className="animate-fade-up mb-6 flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50/90 p-4 text-emerald-900"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                  <div>
                    <p className="text-sm font-semibold">Request Saved!</p>
                    <p className="mt-0.5 text-sm leading-relaxed text-emerald-800">
                      Your skill exchange request has been submitted successfully!
                      Get ready to learn and share.
                    </p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Name & Email Row */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="mb-1.5 block text-sm font-semibold text-slate-700"
                    >
                      Full Name <span className="text-rose-500">*</span>
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="e.g., Aarav Patel"
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                      className={inputBaseClass(Boolean(errors.fullName))}
                    />
                    {errors.fullName && (
                      <p
                        id="fullName-error"
                        className="mt-1.5 flex items-center gap-1 text-xs font-medium text-rose-600"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="mb-1.5 block text-sm font-semibold text-slate-700"
                    >
                      Email Address <span className="text-rose-500">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g., aarav@university.edu"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'email-error' : undefined}
                      className={inputBaseClass(Boolean(errors.email))}
                    />
                    {errors.email && (
                      <p
                        id="email-error"
                        className="mt-1.5 flex items-center gap-1 text-xs font-medium text-rose-600"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                {/* Teach & Learn Row */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="skillToTeach"
                      className="mb-1.5 block text-sm font-semibold text-slate-700"
                    >
                      Skill I Can Teach <span className="text-rose-500">*</span>
                    </label>
                    <input
                      id="skillToTeach"
                      name="skillToTeach"
                      type="text"
                      list="skillswap-suggestions"
                      required
                      value={formData.skillToTeach}
                      onChange={handleChange}
                      placeholder="e.g., Python Programming"
                      aria-invalid={Boolean(errors.skillToTeach)}
                      aria-describedby={
                        errors.skillToTeach ? 'skillToTeach-error' : undefined
                      }
                      className={inputBaseClass(Boolean(errors.skillToTeach))}
                    />
                    {errors.skillToTeach && (
                      <p
                        id="skillToTeach-error"
                        className="mt-1.5 flex items-center gap-1 text-xs font-medium text-rose-600"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        {errors.skillToTeach}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="skillToLearn"
                      className="mb-1.5 block text-sm font-semibold text-slate-700"
                    >
                      Skill I Want to Learn <span className="text-rose-500">*</span>
                    </label>
                    <input
                      id="skillToLearn"
                      name="skillToLearn"
                      type="text"
                      list="skillswap-suggestions"
                      required
                      value={formData.skillToLearn}
                      onChange={handleChange}
                      placeholder="e.g., UI/UX Design"
                      aria-invalid={Boolean(errors.skillToLearn)}
                      aria-describedby={
                        errors.skillToLearn ? 'skillToLearn-error' : undefined
                      }
                      className={inputBaseClass(Boolean(errors.skillToLearn))}
                    />
                    {errors.skillToLearn && (
                      <p
                        id="skillToLearn-error"
                        className="mt-1.5 flex items-center gap-1 text-xs font-medium text-rose-600"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        {errors.skillToLearn}
                      </p>
                    )}
                  </div>
                </div>

                {/* Experience Level */}
                <div>
                  <span className="mb-2 block text-sm font-semibold text-slate-700">
                    Experience Level
                  </span>
                  <div
                    role="radiogroup"
                    aria-label="Experience Level"
                    className="grid grid-cols-3 gap-2.5"
                  >
                    {EXPERIENCE_LEVELS.map((level) => {
                      const active = formData.experienceLevel === level;
                      return (
                        <label
                          key={level}
                          className={`flex cursor-pointer items-center justify-center rounded-xl border px-3 py-2.5 text-xs font-semibold transition-all sm:text-sm ${
                            active
                              ? 'border-[#6C4CEB] bg-[#6C4CEB]/10 text-[#6C4CEB] shadow-xs'
                              : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50'
                          }`}
                        >
                          <input
                            type="radio"
                            name="experienceLevel"
                            value={level}
                            checked={active}
                            onChange={handleChange}
                            className="sr-only"
                          />
                          {level}
                        </label>
                      );
                    })}
                  </div>
                </div>

                {/* Additional Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="mb-1.5 flex items-center justify-between text-sm font-semibold text-slate-700"
                  >
                    <span>Additional Message</span>
                    <span className="text-xs font-normal text-slate-400">Optional</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={3}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Share your preferred schedule, goals, or tools you use..."
                    className="w-full resize-none rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 transition-all focus:border-[#6C4CEB] focus:outline-none focus:ring-4 focus:ring-[#6C4CEB]/12"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#6C4CEB] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_26px_-6px_rgba(108,76,235,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#5a38d9] disabled:cursor-not-allowed disabled:opacity-75 disabled:hover:translate-y-0 sm:text-base cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4.5 w-4.5 animate-spin" />
                      <span>Submitting Request...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>Submit Skill Exchange Request</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Saved Requests List (LocalStorage Verification Panel) */}
        <div className="mt-14 rounded-3xl border border-slate-200/80 bg-[#f8f7ff] p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/70 pb-4">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-[#6C4CEB] shadow-xs ring-1 ring-violet-100">
                <Inbox className="h-4.5 w-4.5" />
              </span>
              <div>
                <h3 className="font-display text-base font-bold text-slate-900 sm:text-lg">
                  Your Saved Requests
                  <span className="ml-2 inline-flex items-center rounded-full bg-[#6C4CEB]/10 px-2.5 py-0.5 text-xs font-semibold text-[#6C4CEB]">
                    {requests.length}
                  </span>
                </h3>
                <p className="text-xs text-slate-500">
                  Stored locally in your browser via LocalStorage.
                </p>
              </div>
            </div>

            {requests.length > 0 && (
              <button
                type="button"
                onClick={handleClearAll}
                className="inline-flex items-center gap-1.5 rounded-full border border-rose-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-rose-600 transition-colors hover:bg-rose-50 cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Clear All</span>
              </button>
            )}
          </div>

          {requests.length === 0 ? (
            <p className="py-8 text-center text-sm text-slate-500">
              No skill exchange requests submitted yet. Use the form above to add your
              first swap!
            </p>
          ) : (
            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {requests.map((req) => (
                <article
                  key={req.id}
                  className="flex flex-col rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs transition-shadow hover:shadow-md"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h4 className="truncate font-display text-sm font-bold text-slate-900">
                        {req.fullName}
                      </h4>
                      <p className="truncate text-xs text-slate-500">{req.email}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteRequest(req.id)}
                      aria-label={`Delete request from ${req.fullName}`}
                      className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-rose-50 hover:text-rose-600 cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="mt-4 space-y-2 text-xs">
                    <div className="flex items-center justify-between gap-2 rounded-lg bg-violet-50/70 px-3 py-2">
                      <span className="font-medium text-slate-500">Teaches:</span>
                      <span className="truncate font-semibold text-[#5a38d9]">
                        {req.skillToTeach}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2 rounded-lg bg-sky-50/70 px-3 py-2">
                      <span className="font-medium text-slate-500">Wants:</span>
                      <span className="truncate font-semibold text-sky-700">
                        {req.skillToLearn}
                      </span>
                    </div>
                  </div>

                  {req.message && (
                    <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-slate-600">
                      “{req.message}”
                    </p>
                  )}

                  <div className="mt-auto flex items-center justify-between pt-4 text-[11px] text-slate-400">
                    <span
                      className={`inline-flex items-center rounded-full border px-2 py-0.5 font-medium ${
                        LEVEL_BADGE_STYLES[req.experienceLevel] ??
                        LEVEL_BADGE_STYLES.Intermediate
                      }`}
                    >
                      {req.experienceLevel}
                    </span>
                    <span>{formatTimestamp(req.createdAt)}</span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
