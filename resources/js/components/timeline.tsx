import { ReactNode } from 'react';
import { LucideIcon } from 'lucide-react';

interface TimelineItem {
  id: string | number;
  icon: LucideIcon;
  iconColor?: string;
  iconBg?: string;
  title: string;
  description: string;
  timestamp: string;
  content?: ReactNode;
}

interface TimelineProps {
  items: TimelineItem[];
}

export function Timeline({ items }: TimelineProps) {
  return (
    <div className="flow-root">
      <ul className="-mb-8">
        {items.map((item, itemIdx) => {
          const Icon = item.icon;
          const isLast = itemIdx === items.length - 1;
          
          return (
            <li key={item.id}>
              <div className="relative pb-8">
                {!isLast && (
                  <span
                    className="absolute left-5 top-5 -ml-px h-full w-0.5 bg-gray-200"
                    aria-hidden="true"
                  />
                )}
                <div className="relative flex items-start space-x-3">
                  <div className="relative">
                    <div className={`${item.iconBg || 'bg-blue-100'} h-10 w-10 rounded-full flex items-center justify-center ring-4 ring-white`}>
                      <Icon className={`${item.iconColor || 'text-blue-600'} w-5 h-5`} />
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div>
                      <div className="text-sm font-medium text-gray-900">{item.title}</div>
                      <p className="mt-0.5 text-sm text-gray-500">{item.description}</p>
                    </div>
                    {item.content && (
                      <div className="mt-2 text-sm text-gray-700">
                        {item.content}
                      </div>
                    )}
                    <div className="mt-2">
                      <time className="text-xs text-gray-400">{item.timestamp}</time>
                    </div>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
