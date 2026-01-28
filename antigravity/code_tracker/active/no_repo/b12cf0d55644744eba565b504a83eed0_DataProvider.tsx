³'use client';

import { useEffect, useState } from 'react';
import { seedDatabase } from '@/lib/seed';
import { hasData } from '@/lib/store';

interface DataProviderProps {
    children: React.ReactNode;
}

export function DataProvider({ children }: DataProviderProps) {
    const [isReady, setIsReady] = useState(false);

    useEffect(() => {
        // Seed database if empty
        if (!hasData()) {
            seedDatabase();
        }
        setIsReady(true);
    }, []);

    if (!isReady) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-background">
                <div className="text-center">
                    <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center text-white text-xl font-bold mx-auto mb-4 animate-pulse">
                        A
                    </div>
                    <p className="text-muted-foreground">Carregant AYAM CRM...</p>
                </div>
            </div>
        );
    }

    return <>{children}</>;
}
³*cascade082_file:///c:/Users/carla/Desktop/personal/AYAM/CRM_AYAM/src/components/providers/DataProvider.tsx