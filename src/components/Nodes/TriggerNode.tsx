import { Handle, Position } from "reactflow";
import styles from "./nodes.module.css";

function TriggerNode({ data }: any) {
  return (
    <div className={styles.trigger}>
      <strong>Trigger</strong>

      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}

export default TriggerNode;