import { component$, useStore, $ } from '@builder.io/qwik';

export default component$(() => {
  const state = useStore({
    status: 'idle', // 'idle', 'success', 'error'
    message: 'READY TO SCAN',
  });

  const handleScan = $(async () => {
    // NFC va Vibratsiya funksiyasi
    if ('NDEFReader' in window) {
      try {
        const ndef = new (window as any).NDEFReader();
        await ndef.scan();
        state.message = "SCANNING...";

        ndef.onreading = ({ serialNumber }: any) => {
          if (serialNumber === "04:a1:2b:3c:4d:5e:6f") { // Ruxsat berilgan ID
            state.status = 'success';
            state.message = "ACCESS GRANTED";
            if (navigator.vibrate) navigator.vibrate([100, 50, 100]); // Ikki marta qisqa tebranish
          } else {
            state.status = 'error';
            state.message = "ACCESS DENIED";
            if (navigator.vibrate) navigator.vibrate(500); // Uzun xato tebranishi
          }
          
          setTimeout(() => {
            state.status = 'idle';
            state.message = 'READY TO SCAN';
          }, 4000);
        };
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      } catch (e) {
        state.status = 'error';
        state.message = "READER ERROR";
      }
    } else {
      state.message = "NFC NOT SUPPORTED";
    }
  });

  return (
    <div class={`min-h-screen flex items-center justify-center transition-all duration-1000 ${
      state.status === 'success' ? 'bg-green-600' : 
      state.status === 'error' ? 'bg-red-700' : 'bg-zinc-900'
    }`}>
      
      {/* Terminal Qurilmasi */}
      <div class="relative w-80 p-8 bg-black rounded-[3rem] border-4 border-zinc-800 shadow-2xl overflow-hidden">
        
        {/* Displey */}
        <div class={`relative aspect-square rounded-full border-8 flex items-center justify-center transition-all duration-500 ${
          state.status === 'success' ? 'border-green-400 bg-green-400/10 shadow-[0_0_40px_rgba(74,222,128,0.4)]' : 
          state.status === 'error' ? 'border-red-500 bg-red-500/10 shadow-[0_0_40px_rgba(239,68,68,0.4)]' : 
          'border-zinc-800 bg-zinc-900/50'
        }`}>
          
          {/* SCP Logo & Character Component */}
          <div class="w-48 h-48 relative">
            <svg viewBox="0 0 100 100" class={`w-full h-full transition-transform duration-500 ${state.status !== 'idle' ? 'scale-110' : ''}`}>
              {/* SCP Tashqi doira va strelkalar */}
              <circle cx="50" cy="50" r="48" fill="none" stroke="currentColor" stroke-width="2" class="text-zinc-600" />
              <g class={state.status === 'success' ? 'text-green-400' : state.status === 'error' ? 'text-red-500' : 'text-zinc-500'}>
                {/* 3 ta strelka */}
                <path d="M50 5 L50 25 M45 15 L50 25 L55 15" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" />
                <path d="M50 5 L50 25 M45 15 L50 25 L55 15" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" transform="rotate(120 50 50)" />
                <path d="M50 5 L50 25 M45 15 L50 25 L55 15" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" transform="rotate(240 50 50)" />
                
                {/* Markaziy Character yuzi */}
                <circle cx="50" cy="55" r="18" fill="currentColor" opacity="0.1" />
                
                {state.status === 'success' ? (
                  /* Xursand :) */
                  <g>
                    <path d="M42 50 Q45 45 48 50" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" />
                    <path d="M52 50 Q55 45 58 50" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" />
                    <path d="M43 60 Q50 68 57 60" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" />
                  </g>
                ) : state.status === 'error' ? (
                  /* Xafa :( */
                  <g>
                    <path d="M42 52 L48 48 M42 48 L48 52" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" />
                    <path d="M52 52 L58 48 L52 48 L58 52" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" />
                    <path d="M44 65 Q50 58 56 65" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" />
                  </g>
                ) : (
                  /* Oddiy -_- */
                  <g>
                    <line x1="42" y1="50" x2="48" y2="50" stroke="currentColor" stroke-width="3" stroke-linecap="round" />
                    <line x1="52" y1="50" x2="58" y2="50" stroke="currentColor" stroke-width="3" stroke-linecap="round" />
                    <line x1="45" y1="62" x2="55" y2="62" stroke="currentColor" stroke-width="3" stroke-linecap="round" />
                  </g>
                )}
              </g>
            </svg>
          </div>
        </div>

        {/* Status xabari */}
        <div class="mt-8 text-center space-y-2">
          <div class={`font-black text-2xl tracking-[0.2em] transition-colors ${
            state.status === 'success' ? 'text-green-400' : 
            state.status === 'error' ? 'text-red-500' : 'text-zinc-500'
          }`}>
            {state.message}
          </div>
          <div class="text-[10px] text-zinc-700 font-mono italic">
            PROPERTY OF SCP FOUNDATION. UNAUTHORIZED ACCESS IS PROHIBITED.
          </div>
        </div>

        {/* Sensor hududi (Tugma sifatida) */}
        <button 
          onClick$={handleScan}
          class="mt-8 w-full py-4 rounded-xl border-2 border-dashed border-zinc-800 text-zinc-600 text-sm hover:border-zinc-500 hover:text-zinc-400 transition-all active:bg-white/5"
        >
          TAP TO INITIALIZE SENSOR
        </button>

      </div>

      {/* Ekrandagi "Scan" chizig'i animatsiyasi */}
      {state.status === 'idle' && (
        <div class="fixed top-0 left-0 w-full h-1 bg-zinc-500/20 shadow-[0_0_10px_white] animate-scan pointer-events-none"></div>
      )}
    </div>
  );
});