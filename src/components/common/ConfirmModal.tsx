interface Props {
  open: boolean;
  title: string;
  onConfirm: () => void;
  onClose: () => void;
}

const ConfirmModal = ({
  open,
  title,
  onConfirm,
  onClose,
}: Props) => {
  if (!open) return null;

  return (
    <div className="modal">
      <div className="modal-content">
        <h3>{title}</h3>

        <button
          onClick={onConfirm}
        >
          Confirm
        </button>

        <button
          onClick={onClose}
        >
          Cancel
        </button>
      </div>
    </div>
  );
};

export default ConfirmModal;