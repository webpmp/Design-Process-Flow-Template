import { createBrowserRouter } from 'react-router';
import WorkflowPage from './WorkflowPage';
import EstimateIconAlternatives from './EstimateIconAlternatives';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: WorkflowPage,
  },
  {
    path: '/estimate-icon-alternatives',
    Component: EstimateIconAlternatives,
  },
]);
