import { useEffect, memo } from 'react';
import { X, Ruler, CheckCircle2, Lightbulb } from 'lucide-react';
import { getStageColor } from '../utils/format';

interface SizeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectStage: (stage: string) => void;
  onScrollToCatalog?: () => void;
}

const GUIDE_DATA = [
  {
    stage: 'T0',
    title: 'Recién Nacido (RN)',
    weight: 'Menos de 4.5 kg',
    age: '0 a 1 mes',
    diapersPerDay: '8 a 10 pañales / día',
    tip: 'Tienen corte especial para proteger el cordón umbilical y cubierta de algodón ultra suave.',
  },
  {
    stage: 'T1',
    title: 'Talla 1 (Etapa 1)',
    weight: '4 a 7 kg',
    age: '1 a 3 meses',
    diapersPerDay: '7 a 9 pañales / día',
    tip: 'Ideales cuando el bebé comienza a aumentar de peso rápidamente. Barreras laterales suaves.',
  },
  {
    stage: 'T2',
    title: 'Talla 2 (Etapa 2)',
    weight: '6 a 9.5 kg',
    age: '3 a 6 meses',
    diapersPerDay: '6 a 8 pañales / día',
    tip: 'Para bebés con mayor movilidad. Cinturas elastizadas que acompañan el movimiento.',
  },
  {
    stage: 'T4',
    title: 'Talla 4 (Grande / G)',
    weight: '9 a 13 kg',
    age: '9 a 18 meses',
    diapersPerDay: '5 a 6 pañales / día',
    tip: 'Etapa de gateo y primeros pasos. Doble núcleo de absorción para evitar escapes nocturnos.',
  },
  {
    stage: 'T5',
    title: 'Talla 5 (Extra Grande / XG)',
    weight: 'Más de 12 kg',
    age: '18+ meses',
    diapersPerDay: '4 a 5 pañales / día',
    tip: 'Para niños activos en transición al control de esfínteres. Máxima capacidad de retención.',
  },
];

export const SizeGuideModal = memo<SizeGuideModalProps>(function SizeGuideModal({
  isOpen,
  onClose,
  onSelectStage,
  onScrollToCatalog,
}) {
  // Lock body scroll and listen for Escape key to close
  useEffect(() => {
    if (!isOpen) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleChooseStage = (stage: string) => {
    onSelectStage(stage);
    onClose();
    if (onScrollToCatalog) {
      // Small timeout to allow modal animation / DOM update to settle
      setTimeout(() => {
        onScrollToCatalog();
      }, 50);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="size-guide-title"
    >
      <div className="flex min-h-full items-center justify-center p-4 text-center">
        {/* Backdrop */}
        <div
          onClick={onClose}
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs transition-opacity"
        />

        {/* Modal Window */}
        <div className="relative w-full max-w-2xl transform overflow-hidden rounded-3xl bg-[#FDFBF7] p-4 sm:p-6 text-left shadow-2xl border-2 border-amber-300 transition-all">
          <div className="flex items-center justify-between pb-4 border-b border-amber-200">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-amber-400 text-amber-950 flex items-center justify-center font-bold">
                <Ruler className="w-5 h-5" />
              </div>
              <div>
                <h3 id="size-guide-title" className="font-['Fredoka'] text-xl font-bold text-slate-900">
                  Guía de Tallas y Etapas
                </h3>
                <p className="text-xs text-slate-600 font-medium">
                  Orientación por peso para elegir el pañal correcto
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-xl text-slate-500 hover:text-slate-800 hover:bg-slate-100 focus-visible:ring-2 focus-visible:ring-amber-400 transition-colors cursor-pointer"
              aria-label="Cerrar guía de tallas"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="mt-5 space-y-3.5 max-h-[65dvh] sm:max-h-[60vh] overflow-y-auto overscroll-contain pr-1">
            {GUIDE_DATA.map((item) => {
              const colors = getStageColor(item.stage);
              return (
                <div
                  key={item.stage}
                  className="bg-white rounded-2xl p-4 border border-slate-200 shadow-2xs hover:border-amber-400 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={`inline-flex items-center justify-center w-12 h-12 rounded-2xl text-base font-bold font-['Fredoka'] shrink-0 ${colors.bg} ${colors.text} border ${colors.border}`}
                    >
                      {item.stage}
                    </span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                        <h4 className="font-['Fredoka'] text-base font-bold text-slate-800">
                          {item.title}
                        </h4>
                        <span className="text-xs font-semibold text-slate-700 bg-slate-100 px-2 py-0.5 rounded-md">
                          {item.weight}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 mt-0.5">
                        Edad aprox: <strong>{item.age}</strong> • Uso promedio: <strong>{item.diapersPerDay}</strong>
                      </p>
                      <div className="flex items-center gap-1.5 text-xs text-amber-950 bg-amber-50 border border-amber-200/60 rounded-xl px-2.5 py-1.5 mt-2">
                        <Lightbulb className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                        <span>{item.tip}</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => handleChooseStage(item.stage)}
                    className="w-full sm:w-auto sm:self-center shrink-0 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-amber-500 hover:text-amber-950 text-white font-['Fredoka'] text-xs font-bold transition-colors cursor-pointer focus-visible:ring-2 focus-visible:ring-amber-400"
                  >
                    Ver pañales {item.stage}
                  </button>
                </div>
              );
            })}
          </div>

          <div className="mt-5 pt-4 border-t border-amber-200/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="flex items-center gap-1.5 text-xs text-slate-600">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Si tu bebé está entre dos tallas, te recomendamos elegir la más grande.</span>
            </div>
            <button
              onClick={onClose}
              className="self-end sm:self-auto px-4 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-bold transition-colors cursor-pointer focus-visible:ring-2 focus-visible:ring-slate-400"
            >
              Cerrar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
});
