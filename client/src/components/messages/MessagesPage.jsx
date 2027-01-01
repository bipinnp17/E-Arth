export default function MessagesPage() {
  return (
    <main className={"messages-page"}>
      <header className={"messages-header"}>
        <a href={"index.html"} className={"back-btn"}>
          {"🡰"}
        </a>
        <h1>
          {"Messages"}
        </h1>
      </header>
      <section className={"messages-container"}>
        <aside className={"conversations-panel"}>
          <h2>
            {"Your Conversations"}
          </h2>
          <div id={"conversation-list"} />
        </aside>
        <section className={"chat-panel"}>
          <div id={"chat-placeholder"}>
            <h2>
              {"Select a conversation"}
            </h2>
            <p>
              {"Your messages will appear here."}
            </p>
          </div>
        </section>
      </section>
    </main>
  );
}
