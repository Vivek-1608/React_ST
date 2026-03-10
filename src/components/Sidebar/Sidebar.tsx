import styles from "./Sidebar.module.css";

function Sidebar() {

  const onDragStart = (event: React.DragEvent, nodeType: string) => {
    event.dataTransfer.setData("application/reactflow", nodeType);
    event.dataTransfer.effectAllowed = "move";
  };

  return (
    <div className={styles.sidebar}>
      <h2>Node Library</h2>

      <div
        className={styles.node}
        draggable
        onDragStart={(event) => onDragStart(event, "trigger")}
      >
        Trigger Node
      </div>

      <div
        className={styles.node}
        draggable
        onDragStart={(event) => onDragStart(event, "action")}
      >
        Action Node
      </div>

      <div
        className={styles.node}
        draggable
        onDragStart={(event) => onDragStart(event, "condition")}
      >
        Condition Node
      </div>
    </div>
  );
}

export default Sidebar;