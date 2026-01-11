// This runs in the background of the browser
chrome.runtime.onInstalled.addListener(() => {
  // Create a context menu item when text is selected
  chrome.contextMenus.create({
    id: "nexo-analyze-stock",
    title: "NexoMarket Analyze: \"%s\"",
    contexts: ["selection"]
  });
});

// Handle the click event
chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === "nexo-analyze-stock" && info.selectionText) {
    // Save the selected text to storage so the popup can read it when opened
    chrome.storage.local.set({ pendingStockQuery: info.selectionText }, () => {
      // Set a badge to let the user know data is ready
      chrome.action.setBadgeText({ text: "!" });
      chrome.action.setBadgeBackgroundColor({ color: "#0ea5e9" });
    });
  }
});
