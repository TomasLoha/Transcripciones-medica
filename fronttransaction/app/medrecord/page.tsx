import { Metadata } from 'next';
import { Monitor, Mic } from 'lucide-react';
import ControlPanel from '@/components/medrecord/ControlPanel';

export const metadata: Metadata = {
  title: 'MedRecord Pro - Sistema Profesional de Grabación Médica',
  description: 'Sistema profesional para compartir pantalla y grabar audio diseñado específicamente para profesionales médicos',
  openGraph: {
    title: 'MedRecord Pro - Sistema Profesional de Grabación Médica',
    description: 'Sistema profesional para compartir pantalla y grabar audio diseñado para medicina',
  },
};

export default function MedRecordPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header sclassName="border-b border-border">
        <div classsName="container mx-auto px-6 py-6">
          <div className="flex items-center gap-4">
            <div className="neu-flat p-3 rounded-xl">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                <Monitor className="w-6 h-6 text-white" />
              </div>
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                MedRecord Pro
              </h1>
              <p className="text-sm text-muted-foreground">
                Sistema profesional de grabación médica
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Screen Sharing Panel */}
          <ControlPanel
            title="Compartir Pantalla"
            icon={<Monitor className="w-6 h-6" />}
            type="screen"
          />

          {/* Audio Recording Panel */}
          <ControlPanel
            title="Grabar Audio"
            icon={<Mic className="w-6 h-6" />}
            type="audio"
          />
        </div>

        {/* Info Section */}
        <div className="mt-12 neu-flat p-8 rounded-3xl">
          <h3 className="text-xl font-bold text-foreground mb-4">
            Instrucciones de Uso
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-muted-foreground">
            <div>
              <h4 className="font-semibold text-foreground mb-2">Compartir Pantalla:</h4>
              <ul className="space-y-2 list-disc list-inside">
                <li>Selecciona la ventana específica a compartir</li>
                <li>El audio interno de esa ventana será capturado</li>
                <li>Ideal para presentaciones con audio</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-2">Grabar Audio:</h4>
              <ul className="space-y-2 list-disc list-inside">
                <li>Captura audio desde tu micrófono</li>
                <li>Monitor visual de niveles en tiempo real</li>
                <li>Control independiente de la pantalla</li>
              </ul>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border mt-12">
        <div className="container mx-auto px-6 py-6">
          <p className="text-center text-sm text-muted-foreground">
            © 2025 MedRecord Pro - Tecnología profesional para medicina
          </p>
        </div>
      </footer>
    </div>
  );
}
