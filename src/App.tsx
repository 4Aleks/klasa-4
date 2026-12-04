import React, { useState } from "react";
import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css'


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

function App() {

const [formData, setFormData] = useState({
    imie_nazwisko: "",
    email: "",
    numer: 1,
    rodzaj: ""
  });

  const [errors, setErrors] = useState({});
  const [bilety, setBilety] = useState([]);



  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value
    });
  }

  function validate() {
    const newErrors = {};

    if (formData.imie_nazwisko.trim().length >= 3 ) {
      newErrors.imie_nazwisko = "popraw imie";
    }
    if (formData.email.includes("@")) {
      newErrors.email = "popraw email.";
    }
    if (!formData.klasa) {
      newErrors.klasa = "Wybierz klasę.";
    }
    const lvl = Number(formData.poziom);
    if (!formData.poziom || !Number.isInteger(lvl) || lvl < 1 || lvl > 100) {
      newErrors.poziom = "Poziom musi być liczbą całkowitą od 1 do 100.";
    }
    if (formData.opis.length > 200) {
      newErrors.opis = "Opis może mieć maksymalnie 200 znaków.";
    }

    return newErrors;
  }


  function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      const nowyBilet = { ...formData, id: Date.now() };
      setBilety([...bilety, nowyBilet]);  

    
      setFormData({
        imie_nazwisko: "",
        email: "",
        numer: +48,
        rodzaj: ""
      });
    }
  }




  


  return (
    
      

    
    <>
    
      {/* <!-- NAVBAR --> */}
      <nav className="navbar navbar-dark bg-dark mb-4">
        <div className="container">
          <span className="navbar-brand fw-bold">
            Event Guest Manager
          </span>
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
                3 <span className="fs-6 text-secondary">/ 10</span>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <div className="text-secondary small">
                Wolne miejsca
              </div>
              <div className="display-6 fw-bold text-success">
                7
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <div className="text-secondary small">
                Dostępność wydarzenia
              </div>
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
              <h2 className="h5 fw-bold mb-3">
                Dodaj uczestnika
              </h2>

              <form onSubmit={handleSubmit} noValidate>
        
        <div>
          <label htmlFor="imie_nazwisko">imie i nazwisko</label>
          <input
            type="text"
            id="name"
            name="imie"
            value={formData.imie_nazwisko}
            onChange={handleChange}
            style={{ borderColor: errors.imie ? "red" : "" }}
          />
          {errors.imie && <p style={{ color: "red" }}>{errors.imie}</p>}
        </div>

        <div>
          <label htmlFor="email">email:</label>
          <input
            type="text"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            style={{ borderColor: errors.email ? "red" : "" }}
          />
          {errors.email && <p style={{ color: "red" }}>{errors.email}</p>}
        </div>

        {/* Pole: Rasa */}
        <div>
          <label htmlFor="rodzaj">rodzaj biletu:</label>
          <select
            id="ticketType"
            name="rodzaj"
            value={formData.rodzaj}
            onChange={handleChange}
            style={{ borderColor: errors.rodzaj ? "red" : "" }}
          >
            <option value="">-- Wybierz rodzaj --</option>
            <option value="Standard">Standard</option>
            <option value="Student">Student</option>
            <option value="VIP">VIP</option>
            <option value="Premium">Premium</option>
            <option value="Speaker">Speaker</option>
          </select>
          {errors.rodzaj && <p style={{ color: "red" }}>{errors.rodzaj}</p>}
        </div>

        

        
        <div>
          <label htmlFor="numer">numer telefonu:</label>
          <input
            type="number"
            id="phoneNo"
            name="numer"
            value={formData.numer}
            onChange={handleChange}
            style={{ borderColor: errors.numer ? "red" : "" }}
          />
          {errors.numer && <p style={{ color: "red" }}>{errors.numer}</p>}
        </div>


        <button type="submit" className="btn btn-primary w-100">dodaj uczestnika</button>
      </form>
            </section>
          </div>


          {/* <!-- GUEST LIST --> */}
          <div className="col-lg-8">

            <section className="card shadow-sm p-4">

              <div className="d-flex justify-content-between
                            align-items-center mb-3">

                <h2 className="h5 fw-bold mb-0">
                  Lista uczestników
                </h2>

                <span className="badge bg-primary">
                  3 uczestników
                </span>

              </div>

              {/* <!-- GUEST ITEMS --> */}
              <div className="list-group list-group-flush">

                {/* <!-- GUEST 1 --> */}
                <article className="list-group-item px-0 py-3">
                  {bilety.map((p, index) => (
                  <div className="d-flex align-items-center gap-3">

                    <div className="guest-avatar">
                      {p.imie_nazwisko[0]}
                    </div>

                    <div className="flex-grow-1">
                      <div className="fw-semibold">
                        {p.imie_nazwisko}
                      </div>
                      <div className="small text-secondary">
                        {p.email}
                      </div>
                      <div className="small text-secondary">
                        <p>Poziom: {p.numer}</p>
                      </div>
                    </div>

                    <div className="text-end">
                      <span className="badge bg-primary">
                        Standard
                      </span>
                      <div className="mt-2">
                        <button
                          className="btn btn-sm btn-outline-danger"
                          type="button"
                        >
                          Usuń
                        </button>
                      </div>
                    </div>

                  </div>
                  ))}

                </article>  
                  </div>
              </div>


             <section>

              <div className="text-center text-secondary py-4 d-none">
                Brak uczestników spełniających kryteria wyszukiwania.
              </div>

            </section>

          </div>

        </div>


        {/* <!-- FOOTER --> */}
        <footer className="text-center text-secondary small mt-5">
          Event Guest Manager &copy; 2026
        </footer>

      </main>
    </>
  )
}

export default App
