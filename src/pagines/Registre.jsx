import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase/firebase";

function Registre() {

  const [correu, setCorreu] = useState("");
  const [contrasenya, setContrasenya] = useState("");

  const registrarUsuari = async (e) => {

    e.preventDefault();

    try {

      await createUserWithEmailAndPassword(
        auth,
        correu,
        contrasenya
      );

      alert("Usuari registrat correctament");

      setCorreu("");
      setContrasenya("");

    } catch (error) {

      alert(error.message);

    }

  };

  return (

    <div>

      <h1>Registre d'usuari</h1>

      <form onSubmit={registrarUsuari}>

        <input
          type="email"
          placeholder="Correu electrònic"
          value={correu}
          onChange={(e) =>
            setCorreu(e.target.value)
          }
        />

        <br />
        <br />

        <input
          type="password"
          placeholder="Contrasenya"
          value={contrasenya}
          onChange={(e) =>
            setContrasenya(e.target.value)
          }
        />

        <br />
        <br />

        <button type="submit">
          Registrar usuari
        </button>

      </form>

    </div>

  );

}

export default Registre;