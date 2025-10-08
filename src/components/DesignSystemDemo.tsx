import React, { useState } from 'react';
import { useTheme } from '../hooks/useTheme';
import { FaSun, FaMoon } from "react-icons/fa";
import { FaArrowTrendUp } from "react-icons/fa6";



const DesignSystemDemo: React.FC = () => {
    const [showModal, setShowModal] = useState(false);
    const { isDarkMode, toggleTheme, colors } = useTheme();

    return (
        <div className="min-h-screen" data-theme={isDarkMode ? 'dark' : 'light'}>
            {/* Navigation */}
            <nav className="navbar navbar-sticky">
                <div className="max-w-7xl mx-auto px-4 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <div className="flex items-center">
                            <h1 className="text-xl font-bold" style={{ color: colors.primary }}>
                                Task Pilot
                            </h1>
                        </div>
                        <div className="hidden md:flex items-center gap-6">
                            <a href="#" className="px-3 py-2 font-medium">
                                Dashboard
                            </a>
                            <a href="#" className="px-3 py-2 font-medium">
                                Tasks
                            </a>
                            <a href="#" className="px-3 py-2 font-medium">
                                Settings
                            </a>
                        </div>
                        <button
                            className="btn btn-ghost btn-sm"
                            onClick={toggleTheme}
                            title={`Switch to ${isDarkMode ? 'light' : 'dark'} mode`}
                        >
                            {isDarkMode ? <FaSun
                                size={20}
                                color={colors.warning}
                            /> : <FaMoon
                                size={20}
                                color={colors.textMuted}
                            />}
                        </button>
                    </div>
                </div>
            </nav>

            <main className="max-w-7xl mx-auto px-4 lg:px-8 py-8">
                {/* Hero Section */}
                <section className="text-center mb-12">
                    <div className="mb-8">
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-color">
                            Task Pilot Design System
                        </h1>
                        <p className="text-lg max-w-2xl mx-auto mb-8">
                            A modern, accessible design system using theme context colors
                        </p>
                        <div className="flex justify-center items-center gap-4 flex-wrap">
                            <button className="btn btn-primary btn-lg">
                                Get Started
                            </button>
                            <button
                                className="btn btn-outline btn-lg"
                                onClick={() => setShowModal(true)}
                            >
                                View Components
                            </button>
                        </div>
                    </div>

                    {/* Theme Toggle Info */}
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm" style={{ backgroundColor: colors.bg }}>
                        <span style={{ color: colors.textMuted }}>
                            Current theme: <span className="font-medium capitalize">{isDarkMode ? 'dark' : 'light'}</span>
                        </span>
                    </div>
                </section>

                {/* Component Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                    {/* Buttons Card */}
                    <div className="card p-6">
                        <h3 className="text-lg font-semibold mb-4">
                            Buttons
                        </h3>
                        <div className="space-y-3">
                            <div className="flex gap-2 flex-wrap">
                                <button className="btn btn-primary btn-sm">Primary</button>
                                <button className="btn btn-secondary btn-sm">Secondary</button>
                            </div>
                            <div className="flex gap-2 flex-wrap">
                                <button className="btn btn-success btn-sm">Success</button>
                                <button className="btn btn-warning btn-sm">Warning</button>
                                <button className="btn btn-danger btn-sm">Danger</button>
                            </div>
                            <div className="flex gap-2 flex-wrap">
                                <button className="btn btn-outline btn-sm">Outline</button>
                                <button className="btn btn-ghost btn-sm">Ghost</button>
                            </div>
                        </div>
                    </div>

                    {/* Forms Card */}
                    <div className="card p-6">
                        <h3 className="text-lg font-semibold mb-4">
                            Form Elements
                        </h3>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">
                                    Email
                                </label>
                                <input
                                    type="email"
                                    className="input"
                                    placeholder="Enter your email"
                                />
                            </div>
                            <div className="flex items-center gap-2">
                                <input
                                    type="checkbox"
                                    id="newsletter"
                                />
                                <label className="text-sm" htmlFor="newsletter">
                                    Subscribe to newsletter
                                </label>
                            </div>
                        </div>
                    </div>

                    {/* Stats Card */}
                    <div className="card p-6 text-white" style={{ background: `linear-gradient(135deg, ${colors.gradients.primary[0]}, ${colors.gradients.primary[1]})` }}>
                        <div className="text-center">
                            <div className="text-3xl font-bold mb-1">1,234</div>
                            <div className="text-sm mb-2">Total Tasks</div>
                            <div className="inline-flex items-center text-sm px-2 py-1 rounded-full" style={{ backgroundColor: 'rgba(255, 255, 255, 0.2)' }}>
                                <FaArrowTrendUp className="text-white" />
                                <span className="ml-1 px-3 py-2">+12% this month</span>
                            </div>
                        </div>
                    </div>

                    {/* Semantic Colors Card */}
                    <div className="card p-6">
                        <h3 className="text-lg font-semibold mb-4">
                            Status Colors
                        </h3>
                        <div className="space-y-3">
                            <div className="flex items-center gap-3 p-2 border rounded bg-green-50">
                                <div className="h-3 w-3 rounded-full bg-green-500"></div>
                                <span className="text-sm" style={{
                                    color: colors.success
                                }}>Success state</span>
                            </div>
                            <div className="flex items-center gap-3 p-2 border rounded bg-yellow-50">
                                <div className="h-3 w-3 rounded-full bg-yellow-500"></div>
                                <span className="text-sm" style={{
                                    color: colors.warning
                                }}>Warning state</span>
                            </div>
                            <div className="flex items-center gap-3 p-2 border rounded bg-red-50">
                                <div className="h-3 w-3 rounded-full bg-red-500"></div>
                                <span className="text-sm" style={{
                                    color: colors.danger
                                }}>Error state</span>
                            </div>
                            <div className="flex items-center gap-3 p-2 border rounded bg-blue-50">
                                <div className="h-3 w-3 rounded-full bg-blue-500"></div>
                                <span className="text-sm" style={{
                                    color: colors.primary
                                }}>Info state</span>
                            </div>
                        </div>
                    </div>

                    {/* Interactive Card */}
                    <div className="card p-6 transition-all cursor-pointer">
                        <h3 className="text-lg font-semibold mb-2">
                            Interactive Card
                        </h3>
                        <p className="mb-4">
                            This card has hover effects and demonstrates interactive states.
                        </p>
                        <div className="flex justify-between items-center">
                            <span className="text-sm">Hover me!</span>
                            <div className="flex items-center gap-2">
                                <span>✓</span>
                                <span className="text-sm">Active</span>
                            </div>
                        </div>
                    </div>

                    {/* Feature Card */}
                    <div className="card p-6 text-center">
                        <div className="text-4xl mb-3">🚀</div>
                        <h3 className="text-lg font-semibold mb-2">
                            Performance
                        </h3>
                        <p className="text-sm">
                            Optimized for speed and efficiency with modern web standards
                        </p>
                    </div>
                </div>

                {/* Typography Section */}
                <section className="mb-12">
                    <div className="card">
                        <div className="card-header">
                            <h2 className="card-title">Typography Scale</h2>
                        </div>
                        <div className="card-body">
                            <div className="stack">
                                <h1>Heading 1 - The quick brown fox</h1>
                                <h2>Heading 2 - The quick brown fox</h2>
                                <h3>Heading 3 - The quick brown fox</h3>
                                <p>
                                    Body text - Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                                    Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                                </p>
                                <small>
                                    Small text - Used for captions, help text, and metadata
                                </small>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Color System */}
                <section className="mb-12">
                    <div className="card p-6">
                        <h2 className="text-2xl font-bold mb-6">
                            Color System
                        </h2>

                        {/* Brand Colors */}
                        <div className="mb-8">
                            <h3 className="text-lg font-semibold mb-4">
                                Brand Colors
                            </h3>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                <div className="text-center">
                                    <div className="h-16 rounded-lg mb-2 flex items-center justify-center" style={{ backgroundColor: colors.primary }}>
                                        <span className="text-white font-medium text-sm">Primary</span>
                                    </div>
                                    <div className="text-xs" style={{
                                        color: colors.primary
                                    }}>{colors.primary}</div>
                                </div>
                                <div className="text-center">
                                    <div className="h-16 rounded-lg mb-2 flex items-center justify-center" style={{ backgroundColor: colors.textMuted }}>
                                        <span className="text-white font-medium text-sm">Secondary</span>
                                    </div>
                                    <div className="text-xs" style={{
                                        color: colors.textMuted
                                    }}>{colors.textMuted}</div>
                                </div>
                                <div className="text-center">
                                    <div className="h-16 rounded-lg mb-2 flex items-center justify-center" style={{ backgroundColor: colors.success }}>
                                        <span className="text-white font-medium text-sm">Success</span>
                                    </div>
                                    <div className="text-xs" style={{
                                        color: colors.success
                                    }}>{colors.success}</div>
                                </div>
                                <div className="text-center">
                                    <div className="h-16 rounded-lg mb-2 flex items-center justify-center" style={{ backgroundColor: colors.warning }}>
                                        <span className="text-white font-medium text-sm">Warning</span>
                                    </div>
                                    <div className="text-xs" style={{
                                        color: colors.warning
                                    }}>{colors.warning}</div>
                                </div>
                            </div>
                        </div>

                        {/* Theme Colors */}
                        <div className="mb-8">
                            <h3 className="text-lg font-semibold mb-4">
                                Theme Colors
                            </h3>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                <div className="text-center">
                                    <div className="h-16 border-2 rounded-lg mb-2 flex items-center justify-center" style={{ backgroundColor: colors.bg, borderColor: colors.border }}>
                                        <span className="font-medium text-sm" style={{
                                            color: colors.text
                                        }}>Background</span>
                                    </div>
                                    <div className="text-xs" style={{
                                        color: colors.textMuted
                                    }}>Dynamic</div>
                                </div>
                                <div className="text-center">
                                    <div className="h-16 border-2 rounded-lg mb-2 flex items-center justify-center" style={{ backgroundColor: colors.surface, borderColor: colors.border }}>
                                        <span className="font-medium text-sm" style={{
                                            color: colors.text
                                        }}>Surface</span>
                                    </div>
                                    <div className="text-xs" style={{
                                        color: colors.textMuted
                                    }}>Dynamic</div>
                                </div>
                                <div className="text-center">
                                    <div className="h-16 border-2 rounded-lg mb-2 flex items-center justify-center" style={{ borderColor: colors.border }}>
                                        <span className="font-medium text-sm" style={{
                                            color: colors.text
                                        }}>Border</span>
                                    </div>
                                    <div className="text-xs" style={{
                                        color: colors.textMuted
                                    }}>Dynamic</div>
                                </div>
                                <div className="text-center">
                                    <div className="h-16 rounded-lg mb-2 flex items-center justify-center" style={{ backgroundColor: colors.bg }}>
                                        <span className="font-medium text-sm" style={{
                                            color: colors.text
                                        }}>Text</span>
                                    </div>
                                    <div className="text-xs" style={{
                                        color: colors.textMuted
                                    }}>Dynamic</div>
                                </div>
                            </div>
                        </div>

                        {/* Blue Color Scale */}
                        <div>
                            <h3 className="text-lg font-semibold mb-4">
                                Blue Color Scale
                            </h3>
                            <div className="flex flex-wrap gap-1 rounded-lg overflow-hidden">
                                {['#dbeafe', '#bfdbfe', '#93c5fd', '#60a5fa', '#3b82f6', '#2563eb', '#1d4ed8', '#1e40af', '#1e3a8a', '#1e3a8a'].map((color, index) => (
                                    <div key={index} className="flex-1 min-w-0">
                                        <div
                                            className="h-12 flex items-center justify-center"
                                            style={{ backgroundColor: color }}
                                            title={`blue-${(index + 1) * 100}`}
                                        >
                                            <span className={`text-xs font-medium ${index >= 4 ? 'text-white' : 'text-black'}`}>
                                                {(index + 1) * 100}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            {/* Modal Demo */}
            {showModal && (
                <>
                    <div
                        className="fixed inset-0 bg-black-50 backdrop-blur-sm z-40"
                        onClick={() => setShowModal(false)}
                    />
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        <div className="rounded-xl shadow-xl max-w-md w-full max-h-90vh overflow-hidden" style={{ backgroundColor: colors.surface }}>
                            <div className="flex items-center justify-between p-6 border-b" style={{ borderColor: colors.border }}>
                                <h2 className="text-xl font-semibold">
                                    Components Modal
                                </h2>
                                <button
                                    className="text-xl btn btn-ghost btn-sm rounded-full"
                                    style={{ color: colors.textMuted }}
                                    onClick={() => setShowModal(false)}
                                >
                                    ✕
                                </button>
                            </div>
                            <div className="p-6">
                                <p className="mb-4" style={{ color: colors.textMuted }}>
                                    This modal demonstrates our theme system with proper contrast ratios
                                    and color coordination between light and dark modes.
                                </p>
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium mb-1">
                                            Sample Input
                                        </label>
                                        <input
                                            type="text"
                                            className="input"
                                            placeholder="Type something..."
                                        />
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <input
                                            type="checkbox"
                                            id="modal-checkbox"
                                        />
                                        <label className="text-sm" htmlFor="modal-checkbox">
                                            Remember my preference
                                        </label>
                                    </div>
                                </div>
                            </div>
                            <div className="flex gap-3 p-6 border-t" style={{ borderColor: colors.border }}>
                                <button
                                    className="btn btn-secondary flex-1 btn-lg"
                                    onClick={() => setShowModal(false)}
                                >
                                    Cancel
                                </button>
                                <button
                                    className="btn btn-primary flex-1 btn-lg"
                                    onClick={() => setShowModal(false)}
                                >
                                    Save Changes
                                </button>
                            </div>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};

export default DesignSystemDemo;