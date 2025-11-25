import './dialog.style.css';
//not necessary for render the app
import { useEffect, useRef } from 'react';
import { IconClose } from '../icons';
export function Dialog({ isOpen, onClose, children }) {
  // we should not search into DOM like this
  // const dialog = document.querySelector('dialog');

  //obj that lets you reference a value that’s not needed for rendering.
  const dialogRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      // "Show the dialog" button opens the dialog modally
      dialogRef.current.showModal();
    } else {
      // "Close" button closes the dialog
      dialogRef.current.close();
    }
  }, [isOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog?.addEventListener('close', onClose);
    return () => {
      dialog?.removeEventListener('close', onClose);
    };
  }, [onClose]);

  return (
    <>
      <dialog ref={dialogRef} className="dialog">
        <div className="btn-close-wrapper">
          <button autoFocus onClick={onClose} className="btn-close-modal">
            <IconClose />
          </button>
        </div>
        <div className="modal-body">{children}</div>
      </dialog>
    </>
  );
}
