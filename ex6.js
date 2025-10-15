const buttons = document.querySelectorAll('.btn');
let tooltip = null;

buttons.forEach(button => {
    button.addEventListener('mouseenter', (e) => {
        const text = button.getAttribute('data-tooltip');
        tooltip = document.createElement('div');
        tooltip.className = 'tooltip';
        tooltip.textContent = text;
        document.body.appendChild(tooltip);

        const rect = button.getBoundingClientRect();
        const tooltipRect = tooltip.getBoundingClientRect();
        const spaceAbove = rect.top;
        const tooltipHeight = tooltipRect.height + 12;

        if (spaceAbove >= tooltipHeight) {
            tooltip.classList.add('top');
            tooltip.style.left = rect.left + rect.width / 2 - tooltipRect.width / 2 + 'px';
            tooltip.style.top = rect.top - tooltipRect.height - 12 + 'px';
        } else {
            tooltip.classList.add('bottom');
            tooltip.style.left = rect.left + rect.width / 2 - tooltipRect.width / 2 + 'px';
            tooltip.style.top = rect.bottom + 12 + 'px';
        }
    });

    button.addEventListener('mouseleave', () => {
        if (tooltip) {
            tooltip.remove();
            tooltip = null;
        }
    });
});