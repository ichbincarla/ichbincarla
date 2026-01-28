�Z'use client';

import { useState, useEffect } from 'react';
import { DragDropContext, Droppable, Draggable, DropResult } from '@hello-pangea/dnd';
import { Deal, DEAL_STAGES, DealStage, getStageColor } from '@/lib/types';
import { dealsStore, companiesStore } from '@/lib/store';
import { Building2, User, Euro, Calendar, MoreVertical } from 'lucide-react';
import Link from 'next/link';

export default function KanbanBoard() {
    const [deals, setDeals] = useState<Deal[]>([]);
    const [companies, setCompanies] = useState<Map<string, string>>(new Map());

    useEffect(() => {
        loadData();
    }, []);

    const loadData = () => {
        const allDeals = dealsStore.getAll();
        setDeals(allDeals);

        // Build company lookup
        const companyMap = new Map<string, string>();
        companiesStore.getAll().forEach(c => companyMap.set(c.id, c.name));
        setCompanies(companyMap);
    };

    const handleDragEnd = (result: DropResult) => {
        if (!result.destination) return;

        const dealId = result.draggableId;
        const newStage = result.destination.droppableId as DealStage;

        // Update the deal
        dealsStore.update(dealId, { deal_stage: newStage });
        loadData();
    };

    const getDealsForStage = (stage: DealStage): Deal[] => {
        return deals.filter(d => d.deal_stage === stage);
    };

    const getStageTotal = (stage: DealStage): number => {
        return getDealsForStage(stage).reduce((sum, d) => sum + (d.deal_value_eur || 0), 0);
    };

    // Only show active pipeline stages (not Closed Won/Lost)
    const activeStages = DEAL_STAGES.filter(s =>
        s.stage !== 'Closed Won' && s.stage !== 'Closed Lost'
    );

    return (
        <DragDropContext onDragEnd={handleDragEnd}>
            <div className="flex gap-4 overflow-x-auto pb-4" style={{ minHeight: '600px' }}>
                {activeStages.map(({ stage, color, probability }) => (
                    <div key={stage} className="pipeline-column">
                        {/* Column header */}
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-2">
                                <div
                                    className="w-3 h-3 rounded-full"
                                    style={{ backgroundColor: color }}
                                />
                                <h3 className="text-sm font-semibold text-foreground">
                                    {stage}
                                </h3>
                                <span className="text-xs text-muted-foreground">
                                    ({getDealsForStage(stage).length})
                                </span>
                            </div>
                            <span className="text-xs font-medium text-muted-foreground">
                                {probability}%
                            </span>
                        </div>

                        {/* Stage total */}
                        <div className="text-xs text-muted-foreground mb-3">
                            Total: €{getStageTotal(stage).toLocaleString()}
                        </div>

                        {/* Droppable area */}
                        <Droppable droppableId={stage}>
                            {(provided, snapshot) => (
                                <div
                                    ref={provided.innerRef}
                                    {...provided.droppableProps}
                                    className={`flex-1 min-h-[400px] rounded-lg transition-colors ${snapshot.isDraggingOver ? 'bg-accent/10' : ''
                                        }`}
                                >
                                    {getDealsForStage(stage).map((deal, index) => (
                                        <Draggable key={deal.id} draggableId={deal.id} index={index}>
                                            {(provided, snapshot) => (
                                                <div
                                                    ref={provided.innerRef}
                                                    {...provided.draggableProps}
                                                    {...provided.dragHandleProps}
                                                    className={`pipeline-card ${snapshot.isDragging ? 'shadow-lg rotate-2' : ''
                                                        }`}
                                                >
                                                    <div className="flex items-start justify-between mb-2">
                                                        <h4 className="text-sm font-medium text-foreground line-clamp-2">
                                                            {deal.deal_name}
                                                        </h4>
                                                        <button className="p-1 -mr-1 hover:bg-muted rounded">
                                                            <MoreVertical size={14} className="text-muted-foreground" />
                                                        </button>
                                                    </div>

                                                    {deal.company_id && companies.get(deal.company_id) && (
                                                        <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-2">
                                                            <Building2 size={12} />
                                                            <span className="truncate">{companies.get(deal.company_id)}</span>
                                                        </div>
                                                    )}

                                                    <div className="flex items-center justify-between mt-3 pt-2 border-t border-border">
                                                        {deal.deal_value_eur && (
                                                            <div className="flex items-center gap-1 text-sm font-semibold text-accent">
                                                                <Euro size={14} />
                                                                {deal.deal_value_eur.toLocaleString()}
                                                            </div>
                                                        )}

                                                        <div className={`
                              w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium
                              ${deal.owner === 'MM' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'}
                            `}>
                                                            {deal.owner}
                                                        </div>
                                                    </div>

                                                    {deal.expected_close_date && (
                                                        <div className="flex items-center gap-1 text-xs text-muted-foreground mt-2">
                                                            <Calendar size={12} />
                                                            {new Date(deal.expected_close_date).toLocaleDateString('ca-ES')}
                                                        </div>
                                                    )}
                                                </div>
                                            )}
                                        </Draggable>
                                    ))}
                                    {provided.placeholder}
                                </div>
                            )}
                        </Droppable>
                    </div>
                ))}

                {/* Closed columns (collapsed) */}
                <div className="flex flex-col gap-4">
                    {/* Closed Won */}
                    <div className="pipeline-column bg-green-50 dark:bg-green-900/20" style={{ minHeight: '250px' }}>
                        <div className="flex items-center gap-2 mb-4">
                            <div className="w-3 h-3 rounded-full bg-green-500" />
                            <h3 className="text-sm font-semibold text-green-700 dark:text-green-400">
                                Closed Won
                            </h3>
                            <span className="text-xs text-green-600">
                                ({getDealsForStage('Closed Won').length})
                            </span>
                        </div>
                        <div className="text-lg font-bold text-green-600">
                            €{getStageTotal('Closed Won').toLocaleString()}
                        </div>
                        <Droppable droppableId="Closed Won">
                            {(provided) => (
                                <div ref={provided.innerRef} {...provided.droppableProps} className="mt-2">
                                    {getDealsForStage('Closed Won').slice(0, 3).map((deal, index) => (
                                        <div key={deal.id} className="text-xs text-green-700 truncate py-1">
                                            ✓ {deal.deal_name}
                                        </div>
                                    ))}
                                    {provided.placeholder}
                                </div>
                            )}
                        </Droppable>
                    </div>

                    {/* Closed Lost */}
                    <div className="pipeline-column bg-red-50 dark:bg-red-900/20" style={{ minHeight: '250px' }}>
                        <div className="flex items-center gap-2 mb-4">
                            <div className="w-3 h-3 rounded-full bg-red-500" />
                            <h3 className="text-sm font-semibold text-red-700 dark:text-red-400">
                                Closed Lost
                            </h3>
                            <span className="text-xs text-red-600">
                                ({getDealsForStage('Closed Lost').length})
                            </span>
                        </div>
                        <Droppable droppableId="Closed Lost">
                            {(provided) => (
                                <div ref={provided.innerRef} {...provided.droppableProps} className="mt-2">
                                    {getDealsForStage('Closed Lost').slice(0, 3).map((deal, index) => (
                                        <div key={deal.id} className="text-xs text-red-700 truncate py-1">
                                            ✗ {deal.deal_name}
                                        </div>
                                    ))}
                                    {provided.placeholder}
                                </div>
                            )}
                        </Droppable>
                    </div>
                </div>
            </div>
        </DragDropContext>
    );
}
�Z*cascade082]file:///c:/Users/carla/Desktop/personal/AYAM/CRM_AYAM/src/components/pipeline/KanbanBoard.tsx