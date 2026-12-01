"use client";

import { useState, type FormEvent } from "react";

export default function DemoForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    event.currentTarget.reset();
    setSubmitted(true);
  }

  return (
    <form
      className="demo-form"
      onSubmit={handleSubmit}
      onChange={() => setSubmitted(false)}
    >
      <div className="form-grid">
        <label className="form-field">
          <span>نام و نام خانوادگی</span>
          <input autoComplete="name" required maxLength={100} />
        </label>
        <label className="form-field">
          <span>نام خانهٔ بازی</span>
          <input autoComplete="organization" required maxLength={100} />
        </label>
        <label className="form-field">
          <span>شمارهٔ تماس</span>
          <input
            autoComplete="tel"
            type="tel"
            inputMode="tel"
            dir="ltr"
            required
            pattern="\+?[۰-۹٠-٩0-9]{7,22}"
          />
        </label>
        <label className="form-field">
          <span>موضوع دمو (اختیاری)</span>
          <select defaultValue="">
            <option value="">انتخاب کنید</option>
            <option value="reception">پذیرش و فروشگاه</option>
            <option value="reports">داشبورد و گزارش‌ها</option>
            <option value="team">مدیریت تیم</option>
            <option value="programs">برنامه‌ها و بارانک</option>
          </select>
        </label>
      </div>
      <p className="demo-note" id="demo-preview-note">
        فرم در حالت پیش‌نمایش است. برای امتحان از اطلاعات نمونه استفاده کنید.
      </p>
      <button
        className="button button-primary"
        type="submit"
        aria-describedby="demo-preview-note"
      >
        درخواست دمو
      </button>
      <p className="form-status" role="status">
        {submitted
          ? "فرم نمونه با موفقیت بررسی شد. اطلاعاتی ارسال یا ذخیره نشد."
          : ""}
      </p>
    </form>
  );
}
