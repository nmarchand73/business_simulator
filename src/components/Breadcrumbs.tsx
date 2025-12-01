import { useLocation, useNavigate } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  path: string;
}

const routeLabels: Record<string, string> = {
  '/game': 'Main Menu',
  '/game/decisions': 'Make Decisions',
  '/game/proforma': 'Pro-Forma Analysis',
  '/game/reports': 'Annual Report',
  '/game/journal': 'Business Journal',
  '/game/memos': 'Executive Memos',
  '/game/help': 'Help',
  '/game/save': 'Save Session',
  '/game/load': 'Load Session',
  '/game/retire': 'Retire'
};

export default function Breadcrumbs() {
  const location = useLocation();
  const navigate = useNavigate();

  // Don't show breadcrumbs on startup screen
  if (location.pathname === '/') {
    return null;
  }

  // Build breadcrumb items
  const pathSegments = location.pathname.split('/').filter(Boolean);
  const breadcrumbs: BreadcrumbItem[] = [
    { label: 'Home', path: '/' }
  ];

  // Add game menu if in game routes
  if (pathSegments[0] === 'game') {
    breadcrumbs.push({ label: 'Main Menu', path: '/game' });
    
    // Add current page if not main menu
    if (pathSegments.length > 1) {
      const currentPath = `/${pathSegments.join('/')}`;
      const label = routeLabels[currentPath] || pathSegments[pathSegments.length - 1];
      breadcrumbs.push({ label, path: currentPath });
    }
  } else if (pathSegments[0] === 'help') {
    breadcrumbs.push({ label: 'Help', path: '/help' });
  }

  return (
    <nav className="mb-4" aria-label="Breadcrumb">
      <ol className="flex items-center space-x-2 text-sm">
        {breadcrumbs.map((crumb, index) => {
          const isLast = index === breadcrumbs.length - 1;
          
          return (
            <li key={crumb.path} className="flex items-center">
              {index > 0 && (
                <ChevronRight className="mx-2 text-gray-400" size={16} />
              )}
              {isLast ? (
                <span className="text-gray-900 font-medium" aria-current="page">
                  {crumb.label}
                </span>
              ) : (
                <button
                  onClick={() => navigate(crumb.path)}
                  className="text-gray-600 hover:text-gray-900 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 rounded"
                  aria-label={`Navigate to ${crumb.label}`}
                >
                  {index === 0 ? (
                    <Home size={16} className="inline" />
                  ) : (
                    crumb.label
                  )}
                </button>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

