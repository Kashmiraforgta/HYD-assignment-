
import React from 'react';
import { UtilityEvent } from '../types';
import { CATEGORY_COLORS, CATEGORY_LABELS } from '../constants';

interface EventCardProps {
  event: UtilityEvent;
}

const EventCard: React.FC<EventCardProps> = ({ event }) => {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-3">
        <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${CATEGORY_COLORS[event.category]}`}>
          {CATEGORY_LABELS[event.category]}
        </span>
        <span className="text-xs text-slate-500 font-medium">
          {new Date(event.date).toLocaleDateString()}
        </span>
      </div>
      <h3 className="font-bold text-lg text-slate-800 mb-2 leading-tight">
        {event.title}
      </h3>
      <p className="text-sm text-slate-600 mb-4 line-clamp-3">
        {event.summary}
      </p>
      <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-50">
        <div className="flex items-center gap-1.5">
          <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <span className="text-xs font-medium text-slate-500">
            {event.location.city}, {event.location.state}
          </span>
        </div>
        <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">
          {event.source}
        </span>
      </div>
    </div>
  );
};

export default EventCard;
