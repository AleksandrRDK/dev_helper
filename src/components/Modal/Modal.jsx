import './Modal.scss';

export default function Modal({
    isOpen,
    onClose,
    width = 500,
    className = '',
    children,
}) {
    if (!isOpen) return null;

    return (
        <div className="modal" onClick={onClose}>
            <div
                className={`modal__content ${className}`}
                style={{ width }}
                onClick={(e) => e.stopPropagation()}
            >
                {children}
            </div>
        </div>
    );
}
