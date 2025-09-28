import { copyLysitheaInfo } from './copyLysitheaInfo'
import { pasteLysitheaInfo } from './pasteLysitheaInfo'

// 拡張がインストール時処理
(() => {
    chrome.runtime.onInstalled.addListener(() => {
        chrome.contextMenus.create({
            id: "copy_LysitheaInfo",
            title: "リシテアから勤怠情報をコピー",
            contexts: ["all"],
            documentUrlPatterns: ["https://siteA.com/*"]
        });

        chrome.contextMenus.create({
            id: "paste_LysitheaInfo",
            title: "業務報告書へペースト",
            contexts: ["all"],
            documentUrlPatterns: ["https://siteA.com/*"]
        });
    });

    chrome.contextMenus.onClicked.addListener((info, tab) => {
        switch (info.menuItemId) {
            case "copy_LysitheaInfo" :
                // コピー処理
                chrome.scripting.executeScript({
                    target: { tabId: tab.id },
                    func: copyLysitheaInfo
                });
            break;

            case "paste_LysitheaInfo" : 
                // コピー処理
                chrome.scripting.executeScript({
                    target: { tabId: tab.id },
                    func: pasteLysitheaInfo
                });
            break;
        }
    });
})();