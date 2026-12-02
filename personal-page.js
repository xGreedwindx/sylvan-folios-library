const tabs = document.querySelectorAll(`[role="tab"]`);
tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
        const targetId = tab.getAttribute("data-target");
        const target = document.getElementById(targetId);

        tabs.forEach((otherTab) => {
            const targetId = otherTab.getAttribute("data-target");
            const target = document.getElementById(targetId);
            otherTab.setAttribute("aria-selected", "false");
            target.hidden = true;
        });

        tab.setAttribute("aria-selected", "true");
        target.hidden = false;
    });
});