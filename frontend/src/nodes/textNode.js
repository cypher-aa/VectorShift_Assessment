import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');

  const handleTextChange = (e) => {
    setCurrText(e.target.value);
  };

  const variables =
    currText.match(/{{\s*([a-zA-Z_][a-zA-Z0-9_]*)\s*}}/g)?.map(
      (v) => v.replace(/[{}]/g, '').trim()
    ) || [];

  const uniqueVariables = [...new Set(variables)];

  return (
    <BaseNode
      title="Text"
      inputs={uniqueVariables.map((v) => ({
        id: `${id}-${v}`,
      }))}
      outputs={[
        {
          id: `${id}-output`,
        },
      ]}
    >
      <div>
        <label>
          Text:
          <textarea
            value={currText}
            onChange={handleTextChange}
            rows={Math.max(2, currText.split('\n').length)}
            style={{
              width: '100%',
              resize: 'none',
            }}
          />
        </label>
      </div>
    </BaseNode>
  );
};