/**
 * App.tsx — SOLGRAB cabinet shell.
 *
 * Routes between Floor 1 (free arcade, client-only, soft rewards) and
 * Floor 2 (degen room, wallet-connected, real SOL/$GRAB balls settled
 * server-side via @solgrab/toolkit).
 *
 * The <ClawMachine /> component owns the Three.js scene + Rapier fixed-step
 * simulation and emits an input log per play. This file is the composition
 * root only.
 */
import { useCallback, useMemo, useState } from 'react';
import { SolgrabClient } from '@solgrab/toolkit';
// import { ClawMachine } from './machine/ClawMachine';
// import { Hud, RevealModal, CollectionShelf, DepositModal } from './ui';

type Floor = 'free-arcade' | 'degen-room';

export default function App() {
  const [floor, setFloor] = useState<Floor>('free-arcade');
  const [wallet, setWallet] = useState<string | null>(null);

  const solgrab = useMemo(
    () => new SolgrabClient({ baseUrl: import.meta.env.VITE_API_URL ?? 'https://solgrab.fun/api' }),
    [],
  );

  /**
   * Settle a completed play.
   * Floor 1: local only (soft coins/cosmetics — nothing withdrawable).
   * Floor 2: submit seed + inputLog + result for authoritative replay.
   */
  const onPlayComplete = useCallback(
    async (seed: string, inputLog: unknown, claimedResult: unknown) => {
      if (floor === 'free-arcade') return { verified: true, softReward: true };
      return solgrab.settlePlay(seed, inputLog, claimedResult);
    },
    [floor, solgrab],
  );

  const connectWallet = useCallback(async () => {
    // wallet adapter (Phantom / Solflare) wiring lives here
    const pubkey = 'DemoWalletPubkey';
    setWallet(pubkey);
    setFloor('degen-room');
  }, []);

  return (
    <div className="solgrab-cabinet">
      <header>
        <h1>SOLGRAB</h1>
        <nav>
          <button onClick={() => setFloor('free-arcade')} data-active={floor === 'free-arcade'}>
            Free Arcade
          </button>
          <button onClick={wallet ? () => setFloor('degen-room') : connectWallet}>
            {wallet ? 'Degen Room' : 'Connect Wallet'}
          </button>
        </nav>
      </header>

      {/* <ClawMachine floor={floor} onPlayComplete={onPlayComplete} /> */}
      <main className="machine-slot" aria-label="claw machine">
        {/* Three.js canvas + Rapier sim mount here */}
        <p>Machine renders here — {floor}</p>
      </main>

      {/* Floor 2 only */}
      {floor === 'degen-room' && (
        <footer>
          {/* <DepositModal client={solgrab} wallet={wallet} /> */}
          <small>Balls hold real SOL / $GRAB. Withdraw on-chain any time, zero fees.</small>
        </footer>
      )}
    </div>
  );
}
