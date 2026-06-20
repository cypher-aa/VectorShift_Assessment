import { Handle, Position } from 'reactflow';

export const BaseNode = ({
  title,
  children,
  inputs = [],
  outputs = [],
}) => {
  return (
    <div
      style={{
        width: 220,
        minHeight: 100,
        border: '1px solid #444',
        borderRadius: '12px',
        padding: '10px',
        background: '#1f2937',
        color: 'white',
        boxShadow: '0 4px 10px rgba(0,0,0,0.2)',
      }}
    >
      {inputs.map((input, index) => (
  <Handle
    key={input.id}
    type="target"
    position={Position.Left}
    id={input.id}
    style={{
      top: `${30 + index * 25}px`,
    }}
  />
))}

      <div
        style={{
          fontWeight: 'bold',
          marginBottom: '10px',
        }}
      >
        {title}
      </div>

      {children}

      {outputs.map((output, index) => (
        <Handle
          key={output.id}
          type="source"
          position={Position.Right}
          id={output.id}
          style={{
            top: `${((index + 1) * 100) / (outputs.length + 1)}%`,
          }}
        />
      ))}
    </div>
  );
};