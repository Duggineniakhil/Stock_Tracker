import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { updatePlan } from '../services/api';
import { IconCheck } from '../components/ui/Icons';
import './Pricing.css';

const Pricing = () => {
    const { user, updateUserPlan } = useAuth();
    const [processingPlan, setProcessingPlan] = useState<string | null>(null);
    const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

    const plans = [
        {
            name: 'Free',
            price: '$0',
            slug: 'free',
            features: [
                '5 portfolio holdings',
                '3 active alerts',
                'Real-time price tracking',
                'Basic analytics',
                'Standard support'
            ],
            buttonText: 'Current Plan',
            current: user?.plan === 'free' || !user?.plan,
            featured: false
        },
        {
            name: 'Student',
            price: '$4.99',
            slug: 'student',
            period: '/mo',
            features: [
                '20 portfolio holdings',
                '10 active alerts',
                'AI Advisor (50 msgs/mo)',
                'News sentiment analysis',
                'Priority email support'
            ],
            buttonText: 'Upgrade to Student',
            current: user?.plan === 'student',
            featured: false,
            badge: 'Most popular'
        },
        {
            name: 'Pro',
            price: '$12.99',
            slug: 'pro',
            period: '/mo',
            features: [
                'Unlimited holdings',
                'Unlimited alerts',
                'Full AI Advisor access',
                'Custom health reports',
                '24/7 Priority support'
            ],
            buttonText: 'Upgrade to Pro',
            current: user?.plan === 'pro',
            featured: true,
            badge: 'Best value'
        }
    ];

    const PLAN_ORDER = ['free', 'student', 'pro'];
    const isDowngrade = (planSlug: string) => PLAN_ORDER.indexOf(planSlug) < PLAN_ORDER.indexOf(user?.plan || 'free');

    const handleUpgrade = async (planSlug: string, planName: string) => {
        if (!user) return;

        const action = isDowngrade(planSlug) ? 'Switch' : 'Upgrade';
        const confirmed = window.confirm(`${action} to ${planName}? This is a demo — no payment will be charged.`);
        if (!confirmed) return;

        setMessage(null);
        setProcessingPlan(planSlug);
        try {
            // Simulated payment processing delay
            await new Promise(resolve => setTimeout(resolve, 1500));

            const res = await updatePlan(planSlug);
            updateUserPlan(planSlug, res?.data?.token);

            setMessage({ type: 'success', text: `You're now on the ${planName} plan.` });
        } catch (err) {
            console.error('Plan change failed:', err);
            setMessage({ type: 'error', text: "Couldn't change your plan. Please try again." });
        } finally {
            setProcessingPlan(null);
        }
    };

    return (
        <div className="pricing-page">
            <header className="pricing-header">
                <span className="eyebrow">Plans &amp; billing</span>
                <h1>Pick the plan that fits <em>how you invest</em></h1>
                <p>Start free and upgrade any time. Switch or downgrade whenever you like.</p>
            </header>

            {message && <div className={`alert-banner ${message.type}`} role="status">{message.text}</div>}

            <div className="plans-grid">
                {plans.map((plan, idx) => (
                    <div key={idx} className={`plan-card ${plan.featured ? 'featured' : ''} ${plan.current ? 'current' : ''} reveal`}>
                        {plan.badge && <div className="plan-badge">{plan.badge}</div>}
                        <div className="plan-header">
                            <h3>{plan.name}</h3>
                            <div className="plan-price-box">
                                <span className="price-val">{plan.price}</span>
                                {plan.period && <span className="price-period">{plan.period}</span>}
                            </div>
                        </div>

                        <ul className="plan-features">
                            {plan.features.map((feature, fIdx) => (
                                <li key={fIdx}>
                                    <span className="check"><IconCheck size={14} /></span> {feature}
                                </li>
                            ))}
                        </ul>

                        <button 
                            className={`btn ${plan.featured ? 'btn-accent' : 'btn-secondary'} full-width`}
                            disabled={plan.current || processingPlan !== null}
                            onClick={() => handleUpgrade(plan.slug, plan.name)}
                        >
                            {processingPlan === plan.slug
                                ? 'Processing...'
                                : plan.current
                                    ? 'Current plan'
                                    : isDowngrade(plan.slug) ? `Switch to ${plan.name}` : plan.buttonText}
                        </button>
                    </div>
                ))}
            </div>

            <footer className="pricing-footer reveal">
                <p className="small-text muted">All plans include encrypted data, no brokerage credentials stored, and cancel-anytime billing. This is a demo — no payment is charged.</p>
            </footer>
        </div>
    );
};

export default Pricing;
