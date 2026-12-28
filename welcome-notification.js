(() => {
    const dismissedKey = 'portfolioWelcomeDismissed';

    function initWelcomeToast() {
        if (sessionStorage.getItem(dismissedKey)) return;

        const toast = document.createElement('aside');
        toast.className = 'portfolio-welcome-toast';
        toast.setAttribute('role', 'status');
        toast.setAttribute('aria-live', 'polite');
        toast.setAttribute('aria-label', 'Welcome message');

        toast.innerHTML = `
            <span class="portfolio-welcome-toast__icon" aria-hidden="true">✦</span>
            <div class="portfolio-welcome-toast__copy">
                <strong>Hey, welcome!</strong>
                <p>Thanks for visiting—I’m Muhammad Huzaifa. Explore how data becomes real-world impact.</p>
                <a class="portfolio-welcome-toast__link" href="#portfolio">
                    Explore my work <span aria-hidden="true">→</span>
                </a>
            </div>
            <button
                class="portfolio-welcome-toast__close"
                type="button"
                aria-label="Dismiss welcome message"
                title="Dismiss"
            >&times;</button>
            <span class="portfolio-welcome-toast__progress" aria-hidden="true"></span>
        `;

        const style = document.createElement('style');
        style.textContent = `
            .portfolio-welcome-toast {
                --welcome-accent: var(--accent-text, #00f2fe);
                position: fixed;
                z-index: 10001;
                right: clamp(16px, 3vw, 36px);
                bottom: clamp(16px, 3vw, 30px);
                display: grid;
                grid-template-columns: 38px minmax(0, 1fr) 28px;
                align-items: start;
                gap: 12px;
                width: min(390px, calc(100vw - 32px));
                padding: 17px 15px 19px;
                overflow: hidden;
                color: var(--text-primary, #f8fafc);
                background: var(--bg-glass, rgba(18, 24, 36, .94));
                border: 1px solid var(--border-hover, rgba(0, 242, 254, .35));
                border-radius: 16px;
                box-shadow:
                    var(--shadow-subtle, 0 16px 42px rgba(0, 0, 0, .35)),
                    0 0 24px rgba(0, 242, 254, .12);
                backdrop-filter: blur(16px);
                -webkit-backdrop-filter: blur(16px);
                font-family: var(--font-sans, Inter, sans-serif);
                opacity: 0;
                transform: translate3d(24px, 12px, 0) scale(.98);
                transition:
                    opacity .35s ease,
                    transform .45s cubic-bezier(.16, 1, .3, 1);
            }

            .portfolio-welcome-toast.is-visible {
                opacity: 1;
                transform: translate3d(0, 0, 0) scale(1);
            }

            .portfolio-welcome-toast.is-leaving {
                opacity: 0;
                transform: translate3d(18px, 8px, 0) scale(.98);
            }

            .portfolio-welcome-toast__icon {
                display: grid;
                width: 38px;
                height: 38px;
                place-items: center;
                border: 1px solid rgba(0, 242, 254, .25);
                border-radius: 12px;
                color: var(--welcome-accent);
                background: rgba(0, 242, 254, .1);
                font-size: 20px;
            }

            .portfolio-welcome-toast__copy {
                min-width: 0;
                padding-top: 1px;
            }

            .portfolio-welcome-toast__copy strong {
                display: block;
                margin-bottom: 3px;
                font-size: .96rem;
                font-weight: 750;
                line-height: 1.35;
            }

            .portfolio-welcome-toast__copy p {
                margin: 0;
                color: var(--text-secondary, #94a3b8);
                font-size: .79rem;
                line-height: 1.5;
            }

            .portfolio-welcome-toast__link {
                display: inline-flex;
                align-items: center;
                gap: 6px;
                margin-top: 7px;
                color: var(--welcome-accent);
                font-size: .77rem;
                font-weight: 700;
                text-decoration: none;
            }

            .portfolio-welcome-toast__link:hover {
                text-decoration: underline;
            }

            .portfolio-welcome-toast__close {
                display: grid;
                width: 28px;
                height: 28px;
                place-items: center;
                margin: -5px -5px 0 0;
                border: 0;
                border-radius: 8px;
                color: var(--text-secondary, #94a3b8);
                background: transparent;
                cursor: pointer;
                font: inherit;
                font-size: 23px;
                line-height: 1;
                transition:
                    color .2s ease,
                    background .2s ease;
            }

            .portfolio-welcome-toast__close:hover,
            .portfolio-welcome-toast__close:focus-visible {
                color: var(--text-primary, #f8fafc);
                background: rgba(148, 163, 184, .14);
                outline: none;
            }

            .portfolio-welcome-toast__progress {
                position: absolute;
                right: 0;
                bottom: 0;
                left: 0;
                height: 2px;
                background: var(--welcome-accent);
                transform-origin: left;
                animation: portfolio-welcome-countdown 9s linear forwards;
                opacity: .8;
            }

            @keyframes portfolio-welcome-countdown {
                to { transform: scaleX(0); }
            }

            [data-theme="light"] .portfolio-welcome-toast {
                --welcome-accent: var(--accent-text, #0284c7);
            }

            @media (max-width: 480px) {
                .portfolio-welcome-toast {
                    right: 12px;
                    bottom: 12px;
                    width: calc(100vw - 24px);
                }
            }

            @media (prefers-reduced-motion: reduce) {
                .portfolio-welcome-toast,
                .portfolio-welcome-toast__close {
                    transition: none;
                }

                .portfolio-welcome-toast__progress {
                    animation: none;
                }
            }
        `;

        document.head.appendChild(style);
        document.body.appendChild(toast);

        let autoDismiss;
        let removed = false;

        function dismiss() {
            if (removed) return;

            removed = true;
            sessionStorage.setItem(dismissedKey, 'true');
            clearTimeout(autoDismiss);

            toast.classList.remove('is-visible');
            toast.classList.add('is-leaving');

            setTimeout(() => {
                toast.remove();
                style.remove();
            }, 400);
        }

        toast
            .querySelector('.portfolio-welcome-toast__close')
            .addEventListener('click', dismiss);

        toast
            .querySelector('.portfolio-welcome-toast__link')
            .addEventListener('click', dismiss);

        toast.addEventListener('mouseenter', () => clearTimeout(autoDismiss));

        toast.addEventListener('mouseleave', () => {
            if (!removed) {
                autoDismiss = setTimeout(dismiss, 4500);
            }
        });

        toast.addEventListener('keydown', (event) => {
            if (event.key === 'Escape') dismiss();
        });

        setTimeout(() => {
            if (!removed) toast.classList.add('is-visible');
        }, 1600);

        autoDismiss = setTimeout(dismiss, 9700);
    }

/* load after loader */
        function initAfterPageLoader() {
        const loader = document.getElementById('page-loader');

        if (!loader) {
            initWelcomeToast();
            return;
        }

        const observer = new MutationObserver(() => {
            if (!document.getElementById('page-loader')) {
                observer.disconnect();
                initWelcomeToast();
            }
        });

        observer.observe(document.body, {
            childList: true,
            subtree: true
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initAfterPageLoader, {
            once: true
        });
    } else {
        initAfterPageLoader();
    }
})();
