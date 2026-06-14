import { useEffect, useState } from "react";

import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc
} from "firebase/firestore";

import { db } from "../firebase/firebase";

function Despeses() {

  const [concepte, setConcepte] = useState("");
  const [quantia, setQuantia] = useState("");
  const [pagatPer, setPagatPer] = useState("");

  const [despeses, setDespeses] = useState([]);

  const carregarDespeses = async () => {

    const dades = await getDocs(
      collection(db, "despeses")
    );

    const llista = dades.docs.map(
      (doc) => ({
        id: doc.id,
        ...doc.data()
      })
    );

    setDespeses(llista);

  };

  useEffect(() => {

    carregarDespeses();

  }, []);

  const crearDespesa = async (e) => {

    e.preventDefault();

    if (!concepte || !quantia) {
      return;
    }

    await addDoc(
      collection(db, "despeses"),
      {
        concepte,
        quantia: Number(quantia),
        pagatPer
      }
    );

    setConcepte("");
    setQuantia("");
    setPagatPer("");

    carregarDespeses();

  };

  const eliminarDespesa = async (id) => {

    await deleteDoc(
      doc(db, "despeses", id)
    );

    carregarDespeses();

  };

  const total = despeses.reduce(
    (acumulat, despesa) =>
      acumulat +
      Number(despesa.quantia),
    0
  );

  return (

    <div>

      <h1>Despeses</h1>

      <form onSubmit={crearDespesa}>

        <input
          type="text"
          placeholder="Concepte"
          value={concepte}
          onChange={(e) =>
            setConcepte(e.target.value)
          }
        />

        <input
          type="number"
          placeholder="Quantia"
          value={quantia}
          onChange={(e) =>
            setQuantia(e.target.value)
          }
        />

        <input
         type="text"
         placeholder="Pagat per"
         value={pagatPer}
         onChange={(e) =>
            setPagatPer(e.target.value)
         }
        />

        <button type="submit">
          Afegir despesa
        </button>

      </form>

      <hr />

      {despeses.map(
        (despesa) => (

          <div key={despesa.id}>

            <p>
              {despesa.concepte}
              {" - "}
              {despesa.quantia} €
              {" - Pagat per: "}
              {despesa.pagatPer}
            </p>

            <button
              onClick={() =>
                eliminarDespesa(
                  despesa.id
                )
              }
            >
              Eliminar
            </button>

          </div>

        )
      )}

      <hr />

      <h2>
        Total: {total} €
      </h2>

    </div>

  );

}

export default Despeses;