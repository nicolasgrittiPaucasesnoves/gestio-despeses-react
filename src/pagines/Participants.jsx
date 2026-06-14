import { useEffect, useState } from "react";

import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc
} from "firebase/firestore";

import { db } from "../firebase/firebase";

function Participants() {

  const [nom, setNom] = useState("");

  const [participants, setParticipants] =
    useState([]);

  const carregarParticipants = async () => {

    const dades = await getDocs(
      collection(db, "participants")
    );

    const llista = dades.docs.map(
      (doc) => ({
        id: doc.id,
        ...doc.data()
      })
    );

    setParticipants(llista);

  };

  useEffect(() => {

    carregarParticipants();

  }, []);

  const crearParticipant = async (e) => {

    e.preventDefault();

    if (!nom.trim()) return;

    await addDoc(
      collection(db, "participants"),
      {
        nom
      }
    );

    setNom("");

    carregarParticipants();

  };

  const eliminarParticipant = async (id) => {

    await deleteDoc(
      doc(db, "participants", id)
    );

    carregarParticipants();

  };

  return (

    <div>

      <h1>Participants</h1>

      <form onSubmit={crearParticipant}>

        <input
          type="text"
          placeholder="Nom participant"
          value={nom}
          onChange={(e) =>
            setNom(e.target.value)
          }
        />

        <button type="submit">
          Afegir participant
        </button>

      </form>

      <hr />

      {participants.map(
        (participant) => (

          <div key={participant.id}>

            <p>{participant.nom}</p>

            <button onClick={() => eliminarParticipant(participant.id)}>
                Eliminar
            </button>

          </div>

        )
      )}

    </div>

  );

}

export default Participants;