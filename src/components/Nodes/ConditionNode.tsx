import { Handle, Position } from "reactflow";
import styles from "./nodes.module.css";

function ConditionNode({ data }: any) {
  return (
    <div className={styles.condition}>
      <Handle type="target" position={Position.Top} />

      <strong>Condition</strong>

      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}

export default ConditionNode;