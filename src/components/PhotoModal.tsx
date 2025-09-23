import type { ReactNode } from "react";


type PhotoModalProps = {
    isOpen: boolean;
    onClose: () => void;
    children: ReactNode;
};

export default function PhotoModal({ isOpen, onClose, children }: PhotoModalProps) {
    if (!isOpen) return null;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div
                className="modal-content"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="modal-bar">
                    <div className="modal-close" onClick={onClose}>
                        ✖
                    </div>
                </div>
                {children}
            </div>
        </div>
    );
}
