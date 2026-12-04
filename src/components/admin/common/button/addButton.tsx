import { ReactNode, useRef } from "react";
import s from "../dialog.module.css";

interface Props {
  renderForm: (arg0: () => void) => ReactNode;
  modalWidth: number;
}
export default function AddButton({ renderForm, modalWidth }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const close = () => {
    dialogRef.current?.close();
  };

  return (
    <>
      <button
        onClick={() => dialogRef.current?.showModal()}
        className="adminButton"
      >
        Ajouter
      </button>
      <dialog
        ref={dialogRef}
        className={s.dialog}
        style={{ width: modalWidth }}
      >
        <h2 style={{ fontSize: "var(--font-size-title2)" }}>Ajout</h2>
        {renderForm(close)}
      </dialog>
    </>
  );
}
