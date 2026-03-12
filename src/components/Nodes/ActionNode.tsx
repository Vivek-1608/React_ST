import { Handle, Position } from "reactflow";
import styles from "./nodes.module.css";

function ActionNode({ data }: any) {
  return (
    <div className={styles.action}>
      <Handle type="target" position={Position.Top} />

      <strong>Action</strong>

      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}

export default ActionNode;