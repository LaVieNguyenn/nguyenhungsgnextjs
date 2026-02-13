"use client";

import { FormEvent, useState } from "react";

type FormState = {
  name: string;
  email: string;
  phone: string;
  message: string;
};

const initialState: FormState = {
  name: "",
  email: "",
  phone: "",
  message: "",
};

export function ContactForm() {
  const [formState, setFormState] = useState<FormState>(initialState);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const validate = () => {
    if (!formState.name.trim()) return "Vui lòng nhập tên.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email)) return "Email chưa hợp lệ.";
    if (!formState.phone.trim()) return "Vui lòng nhập số điện thoại.";
    if (!formState.message.trim()) return "Vui lòng nhập nội dung.";
    return "";
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationError = validate();

    if (validationError) {
      setSuccessMessage("");
      setErrorMessage(validationError);
      return;
    }

    setErrorMessage("");
    setSuccessMessage("Yêu cầu của bạn đã được ghi nhận. Cảm ơn bạn!");
    setFormState(initialState);
  };

  return (
    <form className="email-form" onSubmit={onSubmit}>
      <h3>LIÊN HỆ NGAY</h3>
      <p>Chúng tôi luôn sẵn sàng hỗ trợ bạn. Hãy để lại thông tin của bạn, và chúng tôi sẽ liên hệ trong thời gian sớm nhất.</p>
      <div className="row gy-3">
        <div className="col-12">
          <input
            type="text"
            className="form-control"
            placeholder="Name"
            value={formState.name}
            onChange={(event) => setFormState((prev) => ({ ...prev, name: event.target.value }))}
          />
        </div>

        <div className="col-12">
          <input
            type="email"
            className="form-control"
            placeholder="Email"
            value={formState.email}
            onChange={(event) => setFormState((prev) => ({ ...prev, email: event.target.value }))}
          />
        </div>

        <div className="col-12">
          <input
            type="text"
            className="form-control"
            placeholder="Phone"
            value={formState.phone}
            onChange={(event) => setFormState((prev) => ({ ...prev, phone: event.target.value }))}
          />
        </div>

        <div className="col-12">
          <textarea
            className="form-control"
            rows={6}
            placeholder="Message"
            value={formState.message}
            onChange={(event) => setFormState((prev) => ({ ...prev, message: event.target.value }))}
          />
        </div>

        <div className="col-12 text-center">
          {errorMessage ? <div className="error-message d-block">{errorMessage}</div> : null}
          {successMessage ? <div className="sent-message d-block">{successMessage}</div> : null}
          <button type="submit">Đăng ký</button>
        </div>
      </div>
    </form>
  );
}
