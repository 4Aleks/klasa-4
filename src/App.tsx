import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";



const initialGuests = [
  {
    id: 1,
    name: "Anna Kowalska",
    email: "anna@example.com",
    phone: "+48501123456",
    ticketType: "standard",
  },
  {
    id: 2,
    name: "Jan Nowak",
    email: "jan@example.com",
    phone: "+48602123456",
    ticketType: "vip",
  },
  {
    id: 3,
    name: "Maria Wiśniewska",
    email: "maria@example.com",
    phone: "+48603123456",
    ticketType: "student",
  },
];

function getInitials(fullName) {
  return fullName
    .trim()
    .split(/\s+/)
    .map((part) => part[0]?.toUpperCase() || "")
    .slice(0, 2)
    .join("");
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

function validatePhone(phone) {
  const cleaned = phone.replace(/\s+/g, "");
  return /^(\d{9}|\+\d{11})$/.test(cleaned);
}

function formatPhone(phone) {
  const cleaned = phone.replace(/\s+/g, "");
  return cleaned.startsWith("+") ? cleaned : `+48${cleaned}`;
}

function GuestItem({ guest }) {
  return (
    <article className="list-group-item px-0 py-3">
      <div className="d-flex align-items-center gap-3">
        <div className="guest-avatar">{getInitials(guest.name)}</div>

        <div className="flex-grow-1">
          <div className="fw-semibold">{guest.name}</div>
          <div className="small text-secondary">{guest.email}</div>
          <div className="small text-secondary">
            <p className="mb-0">Telefon: {guest.phone}</p>
          </div>
        </div>

        <div className="text-end">
          <span className="badge bg-primary text-capitalize">
            {guest.ticketType}
          </span>
        </div>
      </div>
    </article>
  );
}

function App() {
 

  const [guests, setGuests] = useState(initialGuests);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phoneNo: "",
    ticketType: "",
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  }

  function validate() {
    const newErrors = {};
    const trimmedName = formData.name.trim();
    const parts = trimmedName.split(/\s+/);

    if (!trimmedName) {
      newErrors.name = "Imię i nazwisko nie może być puste.";
    } else if (trimmedName.length < 3) {
      newErrors.name = "Imię i nazwisko musi mieć minimum 3 znaki.";
    } else if (
      parts.length < 2 ||
      !/^[A-ZĄĆĘŁŃÓŚŹŻ]/.test(parts[0]) ||
      !/^[A-ZĄĆĘŁŃÓŚŹŻ]/.test(parts[1])
    ) {
      newErrors.name =
        "Pierwsza litera imienia i nazwiska musi być wielką literą.";
    }

    if (!validateEmail(formData.email)) {
      newErrors.email = "Podaj poprawny adres e-mail.";
    }

    if (!validatePhone(formData.phoneNo)) {
      newErrors.phoneNo =
        "Numer musi zawierać 9 cyfr lub 12 znaków z numerem kierunkowym.";
    }

    if (!formData.ticketType) {
      newErrors.ticketType = "Wybierz rodzaj biletu.";
    }

    return newErrors;
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      const nowyBilet = {
        id: Date.now(),
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formatPhone(formData.phoneNo),
        ticketType: formData.ticketType.toLowerCase(),
      };
      setGuests([...guests, nowyBilet]);

      setFormData({
        name: "",
        email: "",
        phoneNo: "",
        ticketType: "",
      });
      setErrors({});
      setSubmitted(false);
    }
  }

  

  function inputClass(field) {
    if (!submitted) return "form-control";
    return errors[field] ? "form-control is-invalid" : "form-control is-valid";
  }

  function selectClass() {
    if (!submitted) return "form-select";
    return errors.ticketType ? "form-select is-invalid" : "form-select is-valid";
  }

  

  return (
    <>
      {/* <!-- NAVBAR --> */}
      <nav className="navbar navbar-dark bg-dark mb-4">
        <div className="container">
          <span className="navbar-brand fw-bold">Event Guest Manager</span>
          <span id="authorName" className="text-white-50">
            NAZWISKO IMIĘ
          </span>
        </div>
      </nav>

      <main className="container pb-5">
        {/* <!-- HEADER --> */}
        <div className="mb-4">
          <h1 className="h3 fw-bold">Zarządzanie uczestnikami</h1>
          <p className="text-secondary">
            Zarządzaj listą gości i rejestruj nowych uczestników wydarzenia.
          </p>
        </div>

        {/* <!-- STATISTICS --> */}
        <div className="row g-3 mb-4">
          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <div className="text-secondary small">
                Zarejestrowani uczestnicy
              </div>
              <div className="display-6 fw-bold">
                3
                <span className="fs-6 text-secondary">10</span>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <div className="text-secondary small">Wolne miejsca</div>
              <div className="display-6 fw-bold text-success">7</div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <div className="text-secondary small">Dostępność wydarzenia</div>
              <div className="mt-2">
                  <span className="badge bg-success fs-6">
                    Rejestracja otwarta
                  </span>
              </div>
            </div>
          </div>
        </div>

        <div className="row g-4">
          {/* <!-- REGISTRATION FORM --> */}
          <div className="col-lg-4">
            <section className="card shadow-sm p-4">
              <h2 className="h5 fw-bold mb-3">Dodaj uczestnika</h2>

              <form onSubmit={handleSubmit} noValidate>
                <div className="mb-3">
                  <label htmlFor="name" className="form-label">
                    Imię i nazwisko
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    className={inputClass("name")}
                    value={formData.name}
                    onChange={handleChange}
                  />
                  {errors.name && (
                    <div className="invalid-feedback">{errors.name}</div>
                  )}
                </div>

                <div className="mb-3">
                  <label htmlFor="email" className="form-label">
                    Adres e-mail
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className={inputClass("email")}
                    value={formData.email}
                    onChange={handleChange}
                  />
                  {errors.email && (
                    <div className="invalid-feedback">{errors.email}</div>
                  )}
                </div>

                <div className="mb-3">
                  <label htmlFor="phoneNo" className="form-label">
                    Numer telefonu
                  </label>
                  <input
                    type="tel"
                    id="phoneNo"
                    name="phoneNo"
                    className={inputClass("phoneNo")}
                    value={formData.phoneNo}
                    onChange={handleChange}
                  />
                  {errors.phoneNo && (
                    <div className="invalid-feedback">{errors.phoneNo}</div>
                  )}
                </div>

                <div className="mb-3">
                  <label htmlFor="ticketType" className="form-label">
                    Rodzaj biletu
                  </label>
                  <select
                    id="ticketType"
                    name="ticketType"
                    className={selectClass()}
                    value={formData.ticketType}
                    onChange={handleChange}
                  >
                    <option value="">-- Wybierz rodzaj --</option>
                    <option value="Standard">Standard</option>
                    <option value="Student">Student</option>
                    <option value="VIP">VIP</option>
                    <option value="Premium">Premium</option>
                    <option value="Speaker">Speaker</option>
                  </select>
                  {errors.ticketType && (
                    <div className="invalid-feedback">{errors.ticketType}</div>
                  )}
                </div>

                <button
                  type="submit"
                  className="btn btn-primary w-100"
                >
                  Dodaj uczestnika
                </button>
              </form>
            </section>
          </div>

          {/* <!-- GUEST LIST --> */}
          <div className="col-lg-8">
            <section className="card shadow-sm p-4">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h2 className="h5 fw-bold mb-0">Lista uczestników</h2>
              </div>

              {guests.map((guest) => (
                <GuestItem key={guest.id} guest={guest} />
              ))}
            </section>
          </div>
        </div>

        {/* <!-- FOOTER --> */}
        <footer className="text-center text-secondary small mt-5">
          Event Guest Manager &copy; 2026
        </footer>
      </main>
    </>
  );
}

export default App;
