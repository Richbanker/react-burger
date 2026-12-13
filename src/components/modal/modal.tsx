import { CloseIcon } from '@krgaa/react-developer-burger-ui-components';
import { useEffect, useId, useRef } from 'react';
import { createPortal } from 'react-dom';

import { ModalOverlay } from '@components/modal-overlay/modal-overlay';

import styles from './modal.module.css';

type TModalProps = {
  title?: string;
  children: React.ReactNode;
  onClose: () => void;
};

const modalRoot = document.getElementById('modals');

export const Modal = ({
  title = '',
  children,
  onClose,
}: TModalProps): React.JSX.Element | null => {
  const titleId = useId();
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previousFocus = document.activeElement;
    closeButtonRef.current?.focus();

    return () => {
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) {
        previousFocus.focus();
      }
    };
  }, []);

  useEffect((): (() => void) => {
    const handleEscClose = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscClose);

    return (): void => {
      document.removeEventListener('keydown', handleEscClose);
    };
  }, [onClose]);

  if (!modalRoot) {
    return null;
  }

  return createPortal(
    <>
      <ModalOverlay onClose={onClose} />
      <section
        data-testid="modal"
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        aria-label={title ? undefined : 'Диалоговое окно'}
      >
        <header className={styles.header}>
          <h2
            id={title ? titleId : undefined}
            className={`${styles.title} text text_type_main-large`}
          >
            {title}
          </h2>
          <button
            className={styles.close_button}
            ref={closeButtonRef}
            data-testid="modal-close"
            type="button"
            aria-label="Закрыть модальное окно"
            onClick={onClose}
          >
            <CloseIcon type="primary" />
          </button>
        </header>
        {children}
      </section>
    </>,
    modalRoot
  );
};
