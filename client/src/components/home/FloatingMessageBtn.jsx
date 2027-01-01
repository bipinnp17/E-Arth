export default function FloatingMessageBtn() {
  return (
    <a href={"messages.html"} className={"floating-message-btn"} title={"Messages"}>
      <i className={"fa-regular fa-comments"} />
      <span className={"message-notification-badge"} id={"message-notification-badge"}>
        {"0"}
      </span>
    </a>
  );
}
