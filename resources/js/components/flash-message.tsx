import { Alert, AlertDescription } from '@/components/ui/alert';
import { useAlertPosition } from '@/hooks/use-alert-position';
import { usePage } from '@inertiajs/react';
import { AlertCircle, CheckCircle, Info, X, XCircle } from 'lucide-react';
import { useEffect, useState } from 'react';

interface FlashMessages {
    success?: string;
    error?: string;
    warning?: string;
    info?: string;
}

const positionClasses = {
    'top-right': 'top-4 right-4',
    'top-left': 'top-4 left-4',
    'top-center': 'top-4 left-1/2 -translate-x-1/2',
    'bottom-right': 'bottom-4 right-4',
    'bottom-left': 'bottom-4 left-4',
    'bottom-center': 'bottom-4 left-1/2 -translate-x-1/2',
};

export function FlashMessage() {
    const { flash } = usePage<{ flash: FlashMessages }>().props;
    const { position } = useAlertPosition();
    const [visible, setVisible] = useState<FlashMessages>({});

    useEffect(() => {
        if (flash?.success || flash?.error || flash?.warning || flash?.info) {
            setVisible(flash);
            
            // Auto hide after 5 seconds (except error)
            if (!flash?.error) {
                const timer = setTimeout(() => setVisible({}), 5000);
                return () => clearTimeout(timer);
            }
        }
    }, [flash]);

    const dismiss = (type: keyof FlashMessages) => {
        setVisible((prev) => ({ ...prev, [type]: undefined }));
    };

    if (!visible.success && !visible.error && !visible.warning && !visible.info) {
        return null;
    }

    return (
        <div className={`fixed z-50 flex flex-col gap-2 w-full max-w-sm ${positionClasses[position]}`}>
            {visible.success && (
                <Alert className="bg-green-50 border-green-200 text-green-800 dark:bg-green-900/50 dark:border-green-800 dark:text-green-200">
                    <CheckCircle className="h-4 w-4" />
                    <AlertDescription className="flex items-center justify-between">
                        <span>{visible.success}</span>
                        <button onClick={() => dismiss('success')} className="ml-2 hover:opacity-70">
                            <X className="h-4 w-4" />
                        </button>
                    </AlertDescription>
                </Alert>
            )}
            {visible.error && (
                <Alert className="bg-red-50 border-red-200 text-red-800 dark:bg-red-900/50 dark:border-red-800 dark:text-red-200">
                    <XCircle className="h-4 w-4" />
                    <AlertDescription className="flex items-center justify-between">
                        <span>{visible.error}</span>
                        <button onClick={() => dismiss('error')} className="ml-2 hover:opacity-70">
                            <X className="h-4 w-4" />
                        </button>
                    </AlertDescription>
                </Alert>
            )}
            {visible.warning && (
                <Alert className="bg-yellow-50 border-yellow-200 text-yellow-800 dark:bg-yellow-900/50 dark:border-yellow-800 dark:text-yellow-200">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription className="flex items-center justify-between">
                        <span>{visible.warning}</span>
                        <button onClick={() => dismiss('warning')} className="ml-2 hover:opacity-70">
                            <X className="h-4 w-4" />
                        </button>
                    </AlertDescription>
                </Alert>
            )}
            {visible.info && (
                <Alert className="bg-blue-50 border-blue-200 text-blue-800 dark:bg-blue-900/50 dark:border-blue-800 dark:text-blue-200">
                    <Info className="h-4 w-4" />
                    <AlertDescription className="flex items-center justify-between">
                        <span>{visible.info}</span>
                        <button onClick={() => dismiss('info')} className="ml-2 hover:opacity-70">
                            <X className="h-4 w-4" />
                        </button>
                    </AlertDescription>
                </Alert>
            )}
        </div>
    );
}
