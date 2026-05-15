 import 'bootstrap/dist/css/bootstrap.min.css';
import { useState } from 'react';

function App() {

  const [gorev, setGorev] = useState("");
  const [liste, setListe] = useState([]);
  const [duzenlenenIndex, setDuzenlenenIndex] = useState(null);

  const gorevEkle = () => {

    if (gorev.trim() === "") return;

    if (duzenlenenIndex !== null) {

      const yeniListe = [...liste];
      yeniListe[duzenlenenIndex] = gorev;

      setListe(yeniListe);
      setDuzenlenenIndex(null);

    } else {

      setListe([...liste, gorev]);

    }

    setGorev("");
  };

  const gorevSil = (index) => {

    const yeniListe = liste.filter((_, i) => i !== index);
    setListe(yeniListe);
  };

  const gorevDuzenle = (index) => {

    setGorev(liste[index]);
    setDuzenlenenIndex(index);
  };

  return (
    <div className="container mt-5 col-md-6">

      <h1 className="text-center mb-4 text-primary fw-bold">
        To-Do List
      </h1>

      <div className="card p-4 shadow-lg border-0 rounded-4">

        <input
          type="text"
          className="form-control mb-3"
          placeholder="Görev giriniz"
          value={gorev}
          onChange={(e) => setGorev(e.target.value)}
        />

        <button
          className="btn btn-primary w-100"
          onClick={gorevEkle}
        >
          {duzenlenenIndex !== null ? "Güncelle" : "Ekle"}
        </button>

      </div>

      <ul className="list-group mt-4 shadow-sm rounded">

        {liste.map((item, index) => (

          <li
            key={index}
            className="list-group-item d-flex justify-content-between align-items-center"
          >

            {item}

            <div>

              <button
                className="btn btn-warning btn-sm me-2"
                onClick={() => gorevDuzenle(index)}
              >
                Düzenle
              </button>

              <button
                className="btn btn-danger btn-sm"
                onClick={() => gorevSil(index)}
              >
                Sil
              </button>

            </div>

          </li>

        ))}

      </ul>

    </div>
  );
}

export default App;