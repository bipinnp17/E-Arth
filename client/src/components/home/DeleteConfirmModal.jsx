export default function DeleteConfirmModal() {
  return (
    <div id={"delete-confirm-modal"} className={"delete-confirm-modal"} hidden>
      <div className={"delete-confirm-box"} role={"dialog"} aria-modal={"true"} aria-labelledby={"delete-confirm-title"}>
        <div className={"delete-confirm-icon"}>
          {"!"}
        </div>
        <h3 id={"delete-confirm-title"}>
          {"Delete Comment?"}
        </h3>
        <p>
          {"Are you sure you want to delete this comment, Sir?"}
        </p>
        <div className={"delete-confirm-actions"}>
          <button type={"button"} id={"cancel-delete-btn"} className={"cancel-delete-btn"}>
            {" Cancel "}
          </button>
          <button type={"button"} id={"confirm-delete-btn"} className={"confirm-delete-btn"}>
            {" Delete "}
          </button>
        </div>
      </div>
    </div>
  );
}
