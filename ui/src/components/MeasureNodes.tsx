import { useEffect } from 'react';
import { useNodes, useStoreApi, useUpdateNodeInternals } from '@xyflow/react';

/**
 * React Flow hides the edges of a node until it has measured it. It drops a
 * measurement that arrives while rapid layout changes have the node removed or
 * replaced, and does not retry. Measure whatever is still missing after each change.
 */
export function MeasureNodes() {
  const nodes = useNodes();
  const store = useStoreApi();
  const updateNodeInternals = useUpdateNodeInternals();

  useEffect(() => {
    const { nodeLookup } = store.getState();
    const missing = nodes.map((node) => node.id).filter((id) => !nodeLookup.get(id)?.internals.handleBounds);
    if (missing.length > 0) updateNodeInternals(missing);
  }, [nodes, store, updateNodeInternals]);

  return null;
}
