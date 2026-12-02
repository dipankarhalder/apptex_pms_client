import { useState } from "react";
import styled from "styled-components";
import { Cross } from "../../../components/common/Icons";
import { borderRadius, fontSize, fontWeight } from "../../../styles/mixins";

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100vh;
  padding: 16px;
  background: rgba(0, 0, 0, 0.55);
  backdrop-filter: blur(2px);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 999;
`;

const DialogCard = styled.div`
  position: relative;
  width: 420px;
  max-width: 100%;
  padding: 22px;
  background: ${({ theme }) => theme.colors.white};
  ${borderRadius("10px")}
  box-shadow: ${({ theme }) => theme.colors.shadow1};
  display: flex;
  flex-direction: column;
  gap: 12px;

  h3 {
    ${fontSize("16px")}
    ${fontWeight("600")}
    color: ${({ theme }) => theme.colors.heading};
  }

  p {
    ${fontSize("13px")}
    color: ${({ theme }) => theme.colors.gray50};
    line-height: 1.5;
  }
`;

const CloseBtn = styled.button`
  position: absolute;
  top: 12px;
  right: 12px;
  width: 28px;
  height: 28px;
  border: none;
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.gray100};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;

  & > svg {
    width: 13px;
    height: 13px;
  }
`;

const ActionsRow = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 8px;
`;

const CancelBtn = styled.button`
  padding: 8px 16px;
  border-radius: 6px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.white};
  color: ${({ theme }) => theme.colors.gray30};
  ${fontSize("13px")}
  ${fontWeight("500")}
  cursor: pointer;
`;

const DeleteBtn = styled.button`
  padding: 8px 16px;
  border-radius: 6px;
  border: none;
  background: ${({ theme }) => theme.colors.red40};
  color: ${({ theme }) => theme.colors.white};
  ${fontSize("13px")}
  ${fontWeight("500")}
  cursor: pointer;

  &:hover {
    background: ${({ theme }) => theme.colors.red30};
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

export const ConfirmDeleteModal = ({
  isOpen,
  itemLabel = "record",
  itemName = "",
  onClose,
  onConfirm,
}) => {
  const [isDeleting, setIsDeleting] = useState(false);

  if (!isOpen) return null;

  const handleConfirm = async () => {
    setIsDeleting(true);
    try {
      await onConfirm();
      onClose();
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <Overlay onClick={onClose}>
      <DialogCard onClick={(e) => e.stopPropagation()}>
        <CloseBtn type="button" aria-label="Close" onClick={onClose}>
          <Cross />
        </CloseBtn>
        <h3>Delete {itemLabel}?</h3>
        <p>
          Are you sure you want to remove{" "}
          <strong>{itemName || `this ${itemLabel.toLowerCase()}`}</strong>? This
          action cannot be undone.
        </p>
        <ActionsRow>
          <CancelBtn type="button" onClick={onClose}>
            Cancel
          </CancelBtn>
          <DeleteBtn
            type="button"
            disabled={isDeleting}
            onClick={handleConfirm}
          >
            {isDeleting ? "Deleting..." : "Delete"}
          </DeleteBtn>
        </ActionsRow>
      </DialogCard>
    </Overlay>
  );
};
