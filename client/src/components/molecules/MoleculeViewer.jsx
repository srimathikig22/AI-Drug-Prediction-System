import ForceGraph2D from "react-force-graph-2d";

export default function MoleculeViewer({ graphData }) {
  if (!graphData) return <p>No molecule graph to display.</p>;

  return (
    <div
      style={{ border: "1px solid #ccc", marginTop: "10px", padding: "10px" }}
    >
      <ForceGraph2D
        graphData={graphData}
        nodeLabel="id"
        nodeCanvasObject={(node, ctx, globalScale) => {
          const label = node.id;
          const fontSize = 12 / globalScale;
          ctx.font = `${fontSize}px Sans-Serif`;

          // 🎨 Random color per node (based on id hash)
          let hash = 0;
          for (let i = 0; i < label.length; i++) {
            hash = label.charCodeAt(i) + ((hash << 5) - hash);
          }
          const color = `hsl(${hash % 360}, 70%, 50%)`;

          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.arc(node.x, node.y, 6, 0, 2 * Math.PI, false);
          ctx.fill();

          ctx.fillStyle = "black";
          ctx.fillText(label, node.x + 8, node.y + 3);
        }}
        linkDirectionalParticles={2}
        width={700}
        height={450}
      />
    </div>
  );
}
