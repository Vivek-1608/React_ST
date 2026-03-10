import styles from "./ConfigPanel.module.css";

function ConfigPanel() {
  return (
    <div className={styles.panel}>
      <h2>Node Configuration</h2>
      <p>Select a node to configure it.</p>
    </div>
  );
}

export default ConfigPanel;