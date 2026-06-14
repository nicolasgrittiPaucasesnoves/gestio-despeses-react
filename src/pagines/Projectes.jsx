import { useEffect, useState } from "react";

import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  updateDoc
} from "firebase/firestore";

import { db } from "../firebase/firebase";

function Projectes() {

  const [nomProjecte, setNomProjecte] =
    useState("");

  const [projectes, setProjectes] =
    useState([]);

  const carregarProjectes = async () => {

    const dades = await getDocs(
      collection(db, "projectes")
    );

    const llista = dades.docs.map(
      (doc) => ({
        id: doc.id,
        ...doc.data()
      })
    );

    setProjectes(llista);

  };

  useEffect(() => {

    carregarProjectes();

  }, []);

  const crearProjecte = async (e) => {

    e.preventDefault();

    if (!nomProjecte.trim()) {
      return;
    }

    await addDoc(
      collection(db, "projectes"),
      {
        nom: nomProjecte
      }
    );

    setNomProjecte("");

    carregarProjectes();

  };

  const eliminarProjecte = async (id) => {

  await deleteDoc(
    doc(db, "projectes", id)
  );

  carregarProjectes();

  };

  const editarProjecte = async (id, nomActual) => {

  const nouNom = prompt(
    "Nou nom del projecte:",
    nomActual
  );

  if (!nouNom) {
    return;
  }

  await updateDoc(
    doc(db, "projectes", id),
    {
      nom: nouNom
    }
  );

  carregarProjectes();

};

  return (

    <div>

      <h1>
        Gestió de projectes
      </h1>

      <form onSubmit={crearProjecte}>

        <input
          type="text"
          placeholder="Nom del projecte"
          value={nomProjecte}
          onChange={(e) =>
            setNomProjecte(
              e.target.value
            )
          }
        />

        <button type="submit">
          Crear projecte
        </button>

      </form>

      <hr />

      <h2>
        Llista de projectes
      </h2>

      {projectes.map(
        (projecte) => (

          <div key={projecte.id}>

            <p>{projecte.nom}</p>

            <button onClick={() => eliminarProjecte(projecte.id)}>
                Eliminar
            </button>
            <button onClick={() => editarProjecte(projecte.id, projecte.nom)}>
                Editar
            </button>

          </div>

        )
      )}

    </div>

  );

}

export default Projectes;