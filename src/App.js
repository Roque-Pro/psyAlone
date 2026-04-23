import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from 'react-query';
import { Toaster } from 'sonner';
import { HomePage, AvaliacaoPage, BlogPage, LoginPage, DashboardPage, BlogPostPage } from '@/pages';
import { AuthProvider } from '@/lib/AuthContext';
import { ErrorBoundary } from '@/components';
const queryClient = new QueryClient();
export default function App() {
    return (_jsx(AuthProvider, { children: _jsxs(QueryClientProvider, { client: queryClient, children: [_jsx(Router, { children: _jsxs(Routes, { children: [_jsx(Route, { path: "/", element: _jsx(HomePage, {}) }), _jsx(Route, { path: "/avaliacao", element: _jsx(AvaliacaoPage, {}) }), _jsx(Route, { path: "/blog/:slug", element: _jsx(ErrorBoundary, { children: _jsx(BlogPostPage, {}) }) }), _jsx(Route, { path: "/blog", element: _jsx(BlogPage, {}) }), _jsx(Route, { path: "/login", element: _jsx(LoginPage, {}) }), _jsx(Route, { path: "/dashboard", element: _jsx(DashboardPage, {}) })] }) }), _jsx(Toaster, {})] }) }));
}
