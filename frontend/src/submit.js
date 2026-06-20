import { useStore } from './store';

export const SubmitButton = () => {
  const nodes = useStore((state) => state.nodes);
  const edges = useStore((state) => state.edges);

  const handleSubmit = async () => {
    try {
      const pipelineData = JSON.stringify({
        nodes,
        edges,
      });

      const formData = new FormData();
      formData.append('pipeline', pipelineData);

      const response = await fetch(
        'http://127.0.0.1:8000/pipelines/parse',
        {
          method: 'POST',
          body: formData,
        }
      );

      const result = await response.json();

      alert(JSON.stringify(result, null, 2));
    } catch (error) {
      console.error(error);
      alert('Submission failed');
    }
  };

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        marginTop: '20px',
      }}
    >
      <button onClick={handleSubmit}>
        Submit
      </button>
    </div>
  );
};