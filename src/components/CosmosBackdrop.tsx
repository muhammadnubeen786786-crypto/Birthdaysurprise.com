import { useEffect, useRef } from 'react';
import { Cosmos } from '../three/cosmos';

/** The persistent ambient cosmos behind the opening screen and the worlds. */
export default function CosmosBackdrop({ dim = 1 }: { dim?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cosmosRef = useRef<Cosmos | null>(null);

  useEffect(() => {
    if (!canvasRef.current) return;
    const cosmos = new Cosmos(canvasRef.current, dim);
    cosmosRef.current = cosmos;
    return () => {
      cosmos.dispose();
      cosmosRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    cosmosRef.current?.setIntensity(dim);
  }, [dim]);

  return (
    <canvas
      ref={canvasRef}
      className="cosmos-backdrop"
      aria-hidden="true"
      style={{ opacity: 0.55 + dim * 0.45 }}
    />
  );
}
