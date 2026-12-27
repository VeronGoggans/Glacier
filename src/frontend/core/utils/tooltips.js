import { ComponentNames } from "./component-names.js";


class Tooltip extends HTMLElement {
    constructor() {
        super();

        this.tooltip = null;
        this.target = null;
        this.showTimeout = null;
        this.hideTimeout = null;

        this.defaultDelay = 600;
        this.hideDelay = 100;

        this.onPointerOver = this.onPointerOver.bind(this);
        this.onPointerOut = this.onPointerOut.bind(this);
        this.onFocusIn = this.onFocusIn.bind(this);
        this.onFocusOut = this.onFocusOut.bind(this);
        this.handleScroll = this.handleScroll.bind(this);
    }

    connectedCallback() {
        this.createTooltip();        

        document.addEventListener('pointerover', this.onPointerOver);
        document.addEventListener('pointerout', this.onPointerOut);
        document.addEventListener('focusin', this.onFocusIn);
        document.addEventListener('focusout', this.onFocusOut);
        window.addEventListener('scroll', this.handleScroll, true);
        window.addEventListener('resize', this.handleScroll);
    }

    disconnectedCallback() {
        document.removeEventListener('pointerover', this.onPointerOver);
        document.removeEventListener('pointerout', this.onPointerOut);
        document.removeEventListener('focusin', this.onFocusIn);
        document.removeEventListener('focusout', this.onFocusOut);
        window.removeEventListener('scroll', this.handleScroll, true);
        window.removeEventListener('resize', this.handleScroll);

        clearTimeout(this.showTimeout);
        clearTimeout(this.hideTimeout);

        this.tooltip?.remove();
    }

    createTooltip() {
        this.tooltip = document.createElement('div');
        this.tooltip.className = 'tooltip';
        this.tooltip.setAttribute('role', 'tooltip');
        this.tooltip.setAttribute('aria-hidden', 'true');

        document.body.appendChild(this.tooltip);
    }


    onPointerOver(e) {
        if (e.pointerType === 'touch') return;        

        const target = e.target.closest('[data-tooltip]');

        if (!target || !target.dataset.tooltip) return;
        if (this.target === target) return;

        this.show(target);
    }


    onPointerOut(e) {
        if (!this.target) return;

        const related = e.relatedTarget;

        if (related && this.target.contains(related)) return;

        this.scheduleHide();
    }


    onFocusIn(e) {
        const target = e.target.closest?.('[data-tooltip]');

        if (target?.dataset.tooltip) {
            this.show(target);
        }
    }


    onFocusOut() {
        this.scheduleHide();
    }


    show(target) {
        clearTimeout(this.showTimeout);
        clearTimeout(this.hideTimeout);

        const delay = Number(target.dataset.tooltipDelay ?? this.defaultDelay);

        if (this.target !== target) {
            this.hideImmediately();
            this.target = target;
        }

        this.showTimeout = setTimeout(() => {
            if (!this.target?.isConnected) return;

            this.tooltip.textContent = target.dataset.tooltip;
            this.tooltip.dataset.position = target.dataset.tooltipPosition || 'top';

            this.tooltip.style.visibility = 'hidden';
            this.tooltip.classList.add('visible');
            this.tooltip.setAttribute('aria-hidden', 'false');

            this.position(target);

            this.tooltip.style.visibility = 'visible';
        }, Math.max(0, delay));
    }


    scheduleHide() {
        clearTimeout(this.showTimeout);
        clearTimeout(this.hideTimeout);

        this.hideTimeout = setTimeout(() => {
            this.hideImmediately();
        }, this.hideDelay);
    }


    hideImmediately() {
        clearTimeout(this.showTimeout);
        clearTimeout(this.hideTimeout);

        this.tooltip.classList.remove('visible');
        this.tooltip.setAttribute('aria-hidden', 'true');
        this.target = null;
    }


    handleScroll() {
        if (!this.target || !this.tooltip.classList.contains('visible')) return;

        this.position(this.target);
    }


    position(target) {
        const rect = target.getBoundingClientRect();
        const tooltipRect = this.tooltip.getBoundingClientRect();
        const gap = 8;
        const padding = 8;

        let position = this.tooltip.dataset.position;

        const fits = {
            top: rect.top >= tooltipRect.height + gap,
            bottom: window.innerHeight - rect.bottom >= tooltipRect.height + gap,
            left: rect.left >= tooltipRect.width + gap,
            right: window.innerWidth - rect.right >= tooltipRect.width + gap
        };

        const opposites = {
            top: 'bottom',
            bottom: 'top',
            left: 'right',
            right: 'left'
        };

        if (!fits[position]) {
            const opposite = opposites[position];

            if (fits[opposite]) {
                position = opposite;
            }
        }

        let top;
        let left;

        switch (position) {
            case 'bottom':
                top = rect.bottom + gap;
                left = rect.left + rect.width / 2 - tooltipRect.width / 2;
                break;

            case 'left':
                top = rect.top + rect.height / 2 - tooltipRect.height / 2;
                left = rect.left - tooltipRect.width - gap;
                break;

            case 'right':
                top = rect.top + rect.height / 2 - tooltipRect.height / 2;
                left = rect.right + gap;
                break;

            default:
                top = rect.top - tooltipRect.height - gap;
                left = rect.left + rect.width / 2 - tooltipRect.width / 2;
                position = 'top';
        }

        left = Math.max(
            padding,
            Math.min(left, window.innerWidth - tooltipRect.width - padding)
        );

        top = Math.max(
            padding,
            Math.min(top, window.innerHeight - tooltipRect.height - padding)
        );

        this.tooltip.dataset.position = position;
        this.tooltip.style.top = `${top}px`;
        this.tooltip.style.left = `${left}px`;
    }
}


customElements.define(ComponentNames.tooltip, Tooltip);
