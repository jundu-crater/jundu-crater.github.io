(function () {
  const selfNamePattern = /(Jun Du|J\. Du)/g;
  const selfNameTest = /(Jun Du|J\. Du)/;

  function boldSelfNames(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (node.parentElement && node.parentElement.closest("strong")) {
        continue;
      }
      if (selfNameTest.test(node.nodeValue)) {
        nodes.push(node);
      }
    }
    nodes.forEach((node) => {
      const wrapper = document.createElement("span");
      wrapper.innerHTML = node.nodeValue.replace(selfNamePattern, "<strong>$1</strong>");
      node.parentNode.replaceChild(wrapper, node);
    });
  }

  function init() {
    document.querySelectorAll(".more-authors").forEach((element) => {
      let timer;
      const observer = new MutationObserver(() => {
        clearTimeout(timer);
        timer = setTimeout(() => boldSelfNames(element), 200);
      });
      observer.observe(element, {
        childList: true,
        subtree: true,
        characterData: true,
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
