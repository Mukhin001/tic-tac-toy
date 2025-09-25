import { UiButton } from "../../uikit/ui-button";
import { UiModal } from "../../uikit/ui-modal";

export const GameOverModal = ({ winnerName, players }) => {
  return (
    <UiModal
      width="md"
      isOpen={winnerName}
      onClose={() => console.log("close")}
    >
      <UiModal.UiModalHeader>Игра завершена!</UiModal.UiModalHeader>
      <UiModal.UiModalBody>
        <div className="text-sm">
          Победитель: <span className="text-teal-600">{winnerName}</span>
        </div>
        <div className="grid grid-cols-2 gap-3 justify-between pt-2">
          {players}
        </div>
      </UiModal.UiModalBody>
      <UiModal.UiModalFooter>
        <UiButton size="md" variant="outline">
          Вернуться
        </UiButton>
        <UiButton size="md" variant="primary">
          Играть снова
        </UiButton>
      </UiModal.UiModalFooter>
    </UiModal>
  );
};
