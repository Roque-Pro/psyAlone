import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React from 'react';
export class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null };
    }
    static getDerivedStateFromError(error) {
        return { hasError: true, error };
    }
    componentDidCatch(error, errorInfo) {
        console.error('❌ Error Boundary capturou erro:', error);
        console.error('📍 Error Info:', errorInfo);
    }
    render() {
        if (this.state.hasError) {
            return (_jsxs("div", { style: { padding: '20px', color: 'red' }, children: [_jsx("h1", { children: "Erro ao renderizar p\u00E1gina" }), _jsx("pre", { children: this.state.error?.toString() }), _jsx("details", { style: { whiteSpace: 'pre-wrap' }, children: this.state.error?.stack })] }));
        }
        return this.props.children;
    }
}
