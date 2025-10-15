import { Monitor, Mic, Play, Pause, Square } from "lucide-react";
import NeumorphicButton from "./NeumorphicButton";
import StatusIndicator from "./StatusIndicator";
import VuMeter from "./VuMeter";
import { useState } from "react";

interface ControlPanelProps {
    title: string;
    icon: React.ReactNode;
    type: "screen" | "audio";
}

const ControlPanel = ({ title, icon, type }: ControlPanelProps) => {
    const [isActive, setIsActive] = useState(false);
    const [isPaused, setIsPaused] = useState(false);

    const handleStart = () => {
        if (type === "screen") {
            // In a real implementation, this would use navigator.mediaDevices.getDisplayMedia
            console.log("Starting screen share with audio...");
        } else {
            // In a real implementation, this would use navigator.mediaDevices.getUserMedia
            console.log("Starting microphone recording...");
        }
        setIsActive(true);
        setIsPaused(false);
    };

    const handlePause = () => {
        setIsPaused(!isPaused);
    };

    const handleStop = () => {
        setIsActive(false);
        setIsPaused(false);
    };

    return (
        <div className="neu-raised p-8 rounded-3xl animate-fade-in">
            {/* Header */}
            <div className="flex items-center gap-4 mb-6">
                <div className="neu-flat p-4 rounded-2xl text-primary">
                    {icon}
                </div>
                <div>
                    <h2 className="text-2xl font-bold text-foreground">{title}</h2>
                    <p className="text-sm text-muted-foreground">
                        {type === "screen"
                            ? "Comparte ventana con audio interno"
                            : "Graba audio desde micrófono"}
                    </p>
                </div>
            </div>

            {/* Status and VU Meter */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <StatusIndicator
                    isActive={isActive && !isPaused}
                    label={isActive ? (isPaused ? "En Pausa" : "Activo") : "Inactivo"}
                    variant={type === "audio" ? "recording" : "primary"}
                />
                {type === "audio" && (
                    <VuMeter isActive={isActive && !isPaused} />
                )}
                {type === "screen" && (
                    <div className="neu-pressed p-4 rounded-xl flex items-center justify-center">
                        <p className="text-sm text-muted-foreground">
                            {isActive ? "Compartiendo pantalla..." : "Sin compartir"}
                        </p>
                    </div>
                )}
            </div>

            {/* Controls */}
            <div className="flex gap-4">
                {!isActive ? (
                    <NeumorphicButton
                        variant={type === "audio" ? "recording" : "default"}
                        onClick={handleStart}
                        className="flex-1 flex items-center justify-center gap-3"
                    >
                        <Play className="w-5 h-5" />
                        <span>Iniciar</span>
                    </NeumorphicButton>
                ) : (
                    <>
                        <NeumorphicButton
                            variant="secondary"
                            isActive={isPaused}
                            onClick={handlePause}
                            className="flex-1 flex items-center justify-center gap-3"
                        >
                            <Pause className="w-5 h-5" />
                            <span>{isPaused ? "Reanudar" : "Pausar"}</span>
                        </NeumorphicButton>
                        <NeumorphicButton
                            variant="recording"
                            onClick={handleStop}
                            className="flex-1 flex items-center justify-center gap-3"
                        >
                            <Square className="w-5 h-5" />
                            <span>Detener</span>
                        </NeumorphicButton>
                    </>
                )}
            </div>
        </div>
    );
};

export default ControlPanel;
