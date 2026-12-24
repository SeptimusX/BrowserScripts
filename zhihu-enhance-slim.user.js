// ==UserScript==
// @name         Zhihu enhancement (Slim)
// @name:zh-CN   知乎增强（精简版）
// @name:zh-TW   知乎增強（精簡版）
// @name:ru      Улучшение Zhihu (Slim)
// @version      2.3.32
// @author       X.I.U
// @description  A more personalized Zhihu experience~
// @description:zh-CN  精简版：仅保留 移除登录弹窗、屏蔽用户、屏蔽关键词（标题/评论）、默认收起回答、一键收起回答/评论、快捷收起回答/评论（左键两侧空白处）、移除高亮链接、净化搜索热门（默认搜索词及热门搜索）、去掉选中文字弹窗与用户标注下划线、净化标题消息、直达问题按钮、默认高清原图（无水印）、置顶显示时间、完整显示时间、显示问题时间、默认站外直链；首页与问题页/回答页统一为隐藏侧栏、居中单栏、灰底白卡片的精简布局；专栏文章页套用与回答页一致的居中单栏白卡片布局；搜索框改为低可见度浅灰边框、浅色放大镜与浅灰提示词
// @description:zh-TW  精簡版：僅保留 移除登錄彈窗、屏蔽用戶、屏蔽關鍵詞（標題/評論）、默認收起回答、一鍵收起回答/評論、快捷收起回答/評論（左鍵兩側空白處）、移除高亮鏈接、淨化搜索熱門（默認搜索詞及熱門搜索）、去掉選中文字彈窗與用戶標註下劃線、淨化標題消息、直達問題按鈕、默認高清原圖（無水印）、置頂顯示時間、完整顯示時間、顯示問題時間、默認站外直鏈；首頁與問題頁/回答頁統一為隱藏側欄、居中單欄、灰底白卡片的精簡佈局；專欄文章頁套用與回答頁一致的居中單欄白卡片佈局；搜索框改為低可見度淺灰邊框、淺色放大鏡與淺灰提示詞
// @description:ru  Более персонализированный опыт пользования сайтом Zhihu~
// @match        *://www.zhihu.com/*
// @match        *://zhuanlan.zhihu.com/*
// @exclude      https://www.zhihu.com/signin*
// @icon         data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAFo0lEQVR4nJWXT4hlVxHGf9/tJyYuzJtxIziQN8RBFDEtIWB0MW+Mi4CIk4UuAtqvAxPcqAkJRNxMshDUTc8s3TjdO3c9QbIKod+o4CIuZtRFDEi3EIgEM/02jpPIPZ+LqnPv6TeB4IHLPfeeP1X11VdV54i2vewtOhaITcQDdEgdthAdINAGNkgd0IEVbwR17rAmx1TniSVil6e0V0UKgJc8pWdfG5yvwqRhs1FQIyQ3trvcpxsVGd4xf/gelO24yV0usK1VB6APOMDMKSADBShIBWNwj1WwjClAzLEL0CMc86jj9cl/LgRs8ZjCJvexH5r/xAuJa260TatG6DosIee4lHO0ZnWDXH5bgYQ8uql122Iis2Xnj4JtRH675AIHMAQKuAsdrLV3dYXTwQ7Bir1jrzJ+Wyw698yVkLmgxgVg+PGjcPw8zD6JKcgFUcD94AoNa0eXkO600lVqXOPqPrPZNT6tjylYBRZfgp0n4GgFR7dDkEieeNys6ZPCBq4MCicXdFLWdIKBHtMFfC4JY8Hf/nxEyY0jmD+IM7Cgy77gxtto+jF4+NMj8+tY84YOLd8JnZJPpiDxI7shUigimJ2Gwxf5yLb9aryvffOj5+pXKbzJDxOVoIw7REkLhedno7+6CzffgdkpmE3z+5/Nrq7JJMfejc3bNj+TnT4tTyRtmLiAlARKliK09Uis2fsTPPcqvvwNdPlxuP4mbO+P4aQObz0cG958F77+mxMJh9kDcPh0IpCcUIerqycYuc8FGX7zczB/CI6O4cofAA9GjuRjUFhN2I0hmISlNFCUzCGMSkxqfFJw3XD6cXjuOt57A1YfpM/KSSEqY9zLo4w0psLsVnknyhkVYgNPMlRQh+qE63+GSsaBoK2VJcdTKTcKDLmhA/o1BDKFKzKl3aOJcoNBu3SHAAe4ahwwKgBkFRhdMMIc6Chzf+VphruT6urwZBh1aEQXjL/2fZidHoVP74/3xS8GP1IBLQ/hxuGonCLFxpZKjtTpDpRrSjYwYa2p4GcvoPm59ZFU5L54apvP4MZhY2XJMh1u+DB0Qk7ybaIR2EGHl34LV1/HGU5CsP8MbH4Gnvw1vPJX7G48pGw/OiLgyoEKf4PAYH0f6VtdIOAmlwCwugOrO0mDOHRodjrG/vGv9HvyQEprRwQjPB3rWg5oXBNR0A+Vf2wtJwDZaP5ZPL0fVv+B4zto5yJjKK6R0CUPMI7K6jUEsgpKGYqTwXpneGiExKnR4iuZ6d6Ggx/C7FNwdBuu/C6ROBmiUU/6PDuWhh9tEssQHxFQVlmP3wKfPY23Hotfe3+Eq8tYf/kJmE2jdK8pIPWJTDmJAFmq1We57iNnDQol9HWFDbr8rfg8eg+Wb8KV19DyrQjLa08hNal4/hD4l3D+LNr/HvhncPhC49+Ev5475DHfeUjjGrPt4jHY+upgvZOAPL0XRJ2fgwdPNS7IdvADuPgF7m15UDEDOhaXXKQT6RyAzTNw8DxMPxHWn/1p6ObMjc8+DjvfhVMvwOr9EcLjnwc6V38PL78Gq7vYG8PBxAqTzUbInJwoGtlbfA3tfCeEL/8G23sZEaAMIV99HW2egdW/m9Is/Mpf0O4bsPw7tY4os+OAbuUXHZKe8W3gVDLeEjr/uTgRHb0Hy7fyf0PUQd2YH4eZesrRmMBqDhF5gRFiIxSRQoGJxS0Kc8XNRSasHlqStOZ3Nf1aKVQzIKkMzeHTGZaRoEzWmyxIyw6zW6FRQ6c2NapC5pCjuAl5+Od7Tru41vxagEpTOeN0LAq7oe0lH0DeC6uVH0Lito03kbVUnmSrp+yE/967Y8dNfqEvdwD+L09a3BrgbqA/IZS4H4osLE3mHlDzYB30iUJ7XwwklrzPhXWk4ZIXdGxROM//g0ZbQrKXVza0EQcQiWNvcIuOXXbG6/n/AAwhLDO9HaqBAAAAAElFTkSuQmCC
// @grant        GM_xmlhttpRequest
// @grant        GM_registerMenuCommand
// @grant        GM_unregisterMenuCommand
// @grant        GM_openInTab
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_notification
// @grant        GM_info
// @grant        window.onurlchange
// @sandbox      JavaScript
// @license      GPL-3.0 License
// @run-at       document-start
// @namespace    zhihu-enhance-slim
// @supportURL   https://github.com/XIU2/UserScript
// @homepageURL  https://github.com/XIU2/UserScript
// ==/UserScript==

'use strict';

// 精简版说明：基于 X.I.U 的《知乎增强》2.3.32 修改，仅保留上述功能；并修复现行知乎页面下「收起回答」相关选择器失效的问题。
// 附加精简样式：除首页外，问题页 / 回答页 / 专栏文章页（zhuanlan.zhihu.com/p/...）也套用同一套「居中单栏 + 隐藏侧栏 + 白色卡片」布局（见 injectHomeCleanStyle）。
// 附加清理：去掉选中文字的划词工具条、用户标注/划线下划线；搜索框改为低可见度浅灰边框、浅色放大镜与浅灰提示词（始终生效）。

var menu_ALL = [
    ['menu_defaultCollapsedAnswer', '默认收起回答', '默认收起回答', true],
    ['menu_collapsedAnswer', '一键收起回答/评论', '一键收起回答/评论', true],
    ['menu_collapsedNowAnswer', '快捷收起回答/评论 (点击两侧空白处)', '快捷收起回答/评论', true],
    ['menu_blockUsers', '屏蔽指定用户', '屏蔽指定用户', true],
    ['menu_customBlockUsers', '自定义屏蔽用户', '自定义屏蔽用户', ['故事档案局', '盐选推荐', '盐选科普', '盐选成长计划', '知乎盐选会员', '知乎盐选创作者', '盐选心理', '盐选健康必修课', '盐选奇妙物语', '盐选生活馆', '盐选职场', '盐选文学甄选', '盐选作者小管家', '盐选博物馆', '盐选点金', '盐选测评室', '盐选科技前沿', '盐选会员精品']],
    ['menu_blockKeywords', '屏蔽指定关键词', '屏蔽指定关键词', true],
    ['menu_blockKeywordsComment', '屏蔽关键词 - 评论区', '屏蔽关键词 - 评论区', true],
    ['menu_customBlockKeywords', '自定义屏蔽关键词', '自定义屏蔽关键词', []],
    ['menu_cleanHighlightLink', '移除高亮链接 (高亮的文字链接)', '移除高亮链接', true],
    ['menu_cleanSearch', '净化搜索热门 (默认搜索词及热门搜索)', '净化搜索热门', false],
    ['menu_cleanTitles', '净化标题消息 (标题中的私信/消息)', '净化标题提醒', false],
    ['menu_publishTop', '置顶显示时间', '置顶显示时间', true],
    ['menu_toQuestion', '直达问题按钮', '直达问题按钮', true]
], menu_ID = [];
for (let i=0;i<menu_ALL.length;i++){ // 如果读取到的值为 null 就写入默认值
    if (GM_getValue(menu_ALL[i][0]) == null){GM_setValue(menu_ALL[i][0], menu_ALL[i][3])};
}
registerMenuCommand();

// 注册脚本菜单
function registerMenuCommand() {
    if (menu_ID.length > menu_ALL.length){ // 如果菜单ID数组多于菜单数组，说明不是首次添加菜单，需要卸载所有脚本菜单
        for (let i=0;i<menu_ID.length;i++){
            if (menu_ID[i] != null) GM_unregisterMenuCommand(menu_ID[i]);
        }
    }
    menu_ID = [];
    for (let i=0;i<menu_ALL.length;i++){ // 循环注册脚本菜单
        menu_ALL[i][3] = GM_getValue(menu_ALL[i][0]);
        if (menu_ALL[i][0] === 'menu_customBlockUsers') { // 只有 [屏蔽指定用户] 启用时，才注册菜单 [自定义屏蔽用户]
            if (menu_value('menu_blockUsers')) menu_ID[i] = GM_registerMenuCommand(`#️⃣ ${menu_ALL[i][1]}`, function(){customBlockUsers()});
        } else if (menu_ALL[i][0] === 'menu_blockKeywordsComment') { // 只有 [屏蔽指定关键词] 启用时，才注册菜单 [屏蔽关键词 - 评论区]
            if (menu_value('menu_blockKeywords')) menu_ID[i] = GM_registerMenuCommand(`${menu_ALL[i][3]?'✅':'❌'} ${menu_ALL[i][1]}`, function(){menu_switch(`${menu_ALL[i][3]}`,`${menu_ALL[i][0]}`,`${menu_ALL[i][2]}`)});
        } else if (menu_ALL[i][0] === 'menu_customBlockKeywords') { // 只有 [屏蔽指定关键词] 启用时，才注册菜单 [自定义屏蔽关键词]
            if (menu_value('menu_blockKeywords')) menu_ID[i] = GM_registerMenuCommand(`#️⃣ ${menu_ALL[i][1]}`, function(){customBlockKeywords()});
        } else {
            menu_ID[i] = GM_registerMenuCommand(`${menu_ALL[i][3]?'✅':'❌'} ${menu_ALL[i][1]}`, function(){menu_switch(`${menu_ALL[i][3]}`,`${menu_ALL[i][0]}`,`${menu_ALL[i][2]}`)});
        }
    }
    menu_ID[menu_ID.length] = GM_registerMenuCommand('💬 反馈 & 建议', function () {window.GM_openInTab('https://github.com/XIU2/UserScript#xiu2userscript', {active: true,insert: true,setParent: true});window.GM_openInTab('https://greasyfork.org/zh-CN/scripts/419081/feedback', {active: true,insert: true,setParent: true});});
}


// 菜单开关
function menu_switch(menu_status, Name, Tips) {
    if (menu_status == 'true'){
        GM_setValue(`${Name}`, false);
        GM_notification({text: `已关闭 [${Tips}] 功能\n（点击刷新网页后生效）`, timeout: 3500, onclick: function(){location.reload();}});
    }else{
        GM_setValue(`${Name}`, true);
        GM_notification({text: `已开启 [${Tips}] 功能\n（点击刷新网页后生效）`, timeout: 3500, onclick: function(){location.reload();}});
    }
    registerMenuCommand(); // 重新注册脚本菜单
};


// 返回菜单值
function menu_value(menuName) {
    for (let menu of menu_ALL) {
        if (menu[0] == menuName) {
            return menu[3]
        }
    }
}




// 添加收起回答观察器
function getCollapsedAnswerObserver() {
    if (!window._collapsedAnswerObserver) {
        const observer = new MutationObserver(mutations => {
            for (const mutation of mutations) {
                if (mutation.target.hasAttribute('script-collapsed')) return
                // 短的回答
                if (mutation.target.classList.contains('RichContent')) {
                    for (const addedNode of mutation.addedNodes) {
                        if (addedNode.nodeType != Node.ELEMENT_NODE) continue
                        if (addedNode.className != 'RichContent-inner') continue
                        if (addedNode.offsetHeight < 400) break
                        //console.log('111',addedNode, addedNode.classList, addedNode.classList.contains('RichContent-inner'), addedNode.offsetHeight, addedNode.textContent.length)
                        const button = mutation.target.querySelector('.ContentItem-actions [data-zop-retract-question]');
                        if (button) {
                            mutation.target.setAttribute('script-collapsed', '');
                            button.click();
                            return
                        }
                    }
                // 长的回答
                } else if (mutation.target.tagName === 'DIV' && !mutation.target.style.cssText && !mutation.target.className) {
                    if (mutation.target.parentElement.hasAttribute('script-collapsed')) return
                    //console.log('222',mutation.target, mutation.target.querySelector('.ContentItem-actions.Sticky [data-zop-retract-question]'))
                    const button = mutation.target.querySelector('.ContentItem-actions [data-zop-retract-question]');
                    if (button) {
                        mutation.target.parentElement.setAttribute('script-collapsed', '');
                        button.click();
                        return
                    }
                }
            }
        })

        observer.start = function() {
            if (!this._active) {
                this.observe(document, { childList: true, subtree: true });
                this._active = true;
            }
        }
        observer.end = function() {
            if (this._active) {
                this.disconnect();
            }
        }

        window.addEventListener('urlchange', function() {
            observer[location.href.indexOf('/answer/') === -1 ? 'start' : 'end']();
        })
        window._collapsedAnswerObserver = observer;
    }
    return window._collapsedAnswerObserver
}


// 默认收起回答
function defaultCollapsedAnswer() {
    if (!menu_value('menu_defaultCollapsedAnswer')) return
    const observer = getCollapsedAnswerObserver();
    if (location.href.indexOf('/answer/') === -1) {
        observer.start();
    }
}


// 一键收起回答+评论（全部）
function collapsedAnswer() {
    if (!menu_value('menu_collapsedAnswer')) return
    //console.log('1111', document.querySelector('.CornerAnimayedFlex'))
    if (document.querySelector('.CornerAnimayedFlex') && !document.getElementById('collapsed-button')) {
        // 向网页中插入收起全部回答按钮+样式+绑定点击事件
        document.head.appendChild(document.createElement('style')).textContent = '.CornerButton{margin-bottom:8px !important;}.CornerButtons{bottom:25px !important;} .CornerAnimayedFlex {height: auto;}';
        document.querySelector('.CornerAnimayedFlex').insertAdjacentHTML('afterBegin', '<button id="collapsed-button" data-tooltip="收起全部回答/评论" data-tooltip-position="left" data-tooltip-will-hide-on-click="false" aria-label="收起全部回答/评论" type="button" class="' + document.querySelector('.CornerAnimayedFlex>button').className + '"><svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" color="var(--MapText02A)" class="Zi Zi--ArrowUpward" fill="currentColor" style="-webkit-transform: rotate(180deg);transform: rotate(180deg);"><path d="M4.336 10.07a.875.875 0 0 1 .094-1.234l7-6 .003-.002a.87.87 0 0 1 .12-.085l.01-.007a.873.873 0 0 1 .131-.061l.012-.004a.874.874 0 0 1 .586 0l.011.004a.872.872 0 0 1 .262.153l.004.002 7 6a.875.875 0 0 1-1.139 1.328l-5.555-4.761V20.5a.875.875 0 0 1-1.75 0V5.403l-5.556 4.761a.875.875 0 0 1-1.233-.095Z"></path></svg></button>');
        document.getElementById('collapsed-button').onclick = function () {

            // 收起所有评论（悬浮的 [收起评论]）
            document.querySelectorAll('.Comments-container').forEach(function (el) {
                let commentCollapseButton = getXpath('//button[text()="收起评论"]', el)
                if (commentCollapseButton) commentCollapseButton.click();
            });
            // 收起所有评论（固定的 [收起评论]）
            document.querySelectorAll('.RichContent >.ContentItem-actions>button:first-of-type').forEach(function (el) {
                if (el.textContent.indexOf('收起评论') > -1) el.click()
            });

            if (location.pathname === '/' || location.pathname === '/hot' || location.pathname === '/follow') {// 对于首页的关注、推荐、热榜
                document.querySelectorAll('.ContentItem-rightButton').forEach(function (el) {if (el.hasAttribute('data-zop-retract-question')) {el.click();};});
            } else {
                // 依次收起当前页所有可收起的回答：现行知乎已没有 .ContentItem-actions.Sticky，
                // 收起按钮为 .ContentItem-rightButton[data-zop-retract-question]；
                // 点击后 React 会重渲染并替换节点，所以每次都要重新查询并留出间隔，否则只有第一个生效
                (function collapseAll() {
                    let collapseButton = document.querySelector('.ContentItem-rightButton[data-zop-retract-question]');
                    if (!collapseButton) return
                    collapseButton.click();
                    setTimeout(collapseAll, 120);
                })()

                const observer = getCollapsedAnswerObserver();
                observer.start();

                if (!menu_value('menu_defaultCollapsedAnswer') && !observer._disconnectListener) {
                    window.addEventListener('urlchange', function() {
                        observer.end();
                        window._collapsedAnswerObserver = null;
                    })
                    observer._disconnectListener = true;
                }
            }
        }
    }
}


// 收起当前回答、评论（监听点击事件，点击网页两侧空白处）
var collapsedNowAnswerSelectors = [] // 当前路由下「收起容器」的选择器；每次点击时重新查询，避免 React 重渲染替换节点或 SPA 切换路由后失效
var collapsedNowAnswerDocumentBound = false
var collapsedNowAnswerTriggering = false
function collapsedNowAnswer(selectors) {
    if (!menu_value('menu_collapsedNowAnswer')) return
    if (collapsedNowAnswerSelectors.indexOf(selectors) === -1) collapsedNowAnswerSelectors.push(selectors)
    if (!collapsedNowAnswerDocumentBound) { // 新版知乎（TShape 布局）两侧空白不再位于 .QuestionPage / .App-main 等容器内，改为委托到 document 判断空白区域
        collapsedNowAnswerDocumentBound = true
        // 用捕获阶段统一处理：① 点在容器自身（如 .QuestionPage 的左右内边距/卡片间隙） ② 点在网页两侧空白处
        document.addEventListener('click', function(event) {
            if (!menu_value('menu_collapsedNowAnswer')) return
            if (event.__xiuCollapsedNowHandled || collapsedNowAnswerTriggering) return
            let clickOnContainer = false, hasContainer = false
            for (const selector of collapsedNowAnswerSelectors) {
                let target = null
                try { target = document.querySelector(selector) } catch (e) {}
                if (!target) continue
                hasContainer = true
                if (target === event.target) clickOnContainer = true
            }
            if (!hasContainer) return // 当前路由未启用/没有「收起容器」（如想法页、登录页），不处理
            if (!clickOnContainer && !isBlankSideArea(event)) return
            event.__xiuCollapsedNowHandled = true
            collapsedNowAnswerTriggering = true
            try { collapsedNowAnswerHandler(event) } finally { collapsedNowAnswerTriggering = false }
        }, true)
    }
}

// 按当前路由登记「收起容器」选择器（与 start() 中的调用保持一致，供 SPA 路由切换后重新绑定）
function registerCollapsedNowAnswerRoute() {
    collapsedNowAnswerSelectors = []
    if (!menu_value('menu_collapsedNowAnswer')) return
    if (location.hostname === 'zhuanlan.zhihu.com') return
    if (location.pathname.indexOf('question') > -1 && location.href.indexOf('/log') == -1) { // 回答页
        if (location.pathname.indexOf('waiting') == -1) {
            collapsedNowAnswer('.QuestionPage');
            collapsedNowAnswer('.QuestionPage>#AnswerFormPortalContainer+div>div:first-child');
        }
    } else if (location.pathname === '/search') { // 搜索结果页
        collapsedNowAnswer('main div');
        collapsedNowAnswer('.Search-container');
    } else if (location.pathname.indexOf('/topic/') > -1) { // 话题页（仅 [讨论] [精华]）
        if (location.pathname.indexOf('/hot') > -1 || location.href.indexOf('/top-answers') > -1) collapsedNowAnswer('main.App-main');
    } else if (location.pathname.indexOf('/column/') > -1) { // 专栏
        collapsedNowAnswer('main div');
    } else if (location.pathname.indexOf('/people/') > -1 || location.href.indexOf('org') > -1) { // 用户主页
        collapsedNowAnswer('main div');
        collapsedNowAnswer('.Profile-main');
    } else if (location.pathname.indexOf('/collection/') > -1) { // 收藏夹
        collapsedNowAnswer('main');
        collapsedNowAnswer('.CollectionsDetailPage');
    } else if (['/','/hot','/follow','/column-square','/ring-feeds'].indexOf(location.pathname) !== -1) { // 首页
        collapsedNowAnswer('.App-main .Topstory');
        collapsedNowAnswer('.App-main .Topstory-container');
    }
}
window.addEventListener('urlchange', registerCollapsedNowAnswerRoute);

// 收起当前回答/评论的实际逻辑（由上面的 document 点击委托在「容器空白处」或「网页两侧空白处」调用）
function collapsedNowAnswerHandler(event) {
    // 下面这段主要是 [收起回答]，顺便 [收起评论]（如果展开了的话）
    let rightButton = document.querySelector('.ContentItem-actions.Sticky.RichContent-actions.is-fixed.is-bottom')
    if (rightButton) { // 悬浮在底部的 [收起回答]（此时正在浏览回答内容 [中间区域]）
        // 固定的 [收起评论]（先看看是否展开评论）
        let commentCollapseButton = rightButton.querySelector('button.Button.ContentItem-action.Button--plain.Button--withIcon.Button--withLabel:first-of-type')
        //console.log('111')
        if (commentCollapseButton && commentCollapseButton.textContent.indexOf('收起评论') > -1) commentCollapseButton.click();
        // 再去收起回答
        rightButton = rightButton.querySelector('.ContentItem-rightButton[data-zop-retract-question]')
        //console.log('222')
        if (rightButton) rightButton.click();

    } else { // 固定在回答底部的 [收起回答]（此时正在浏览回答内容 [尾部区域]）

        // 悬浮的 [收起评论]（此时正在浏览评论内容 [中间区域]）
        //if (getXpath('//button[text()="收起评论"]',document.querySelector('.Comments-container'))) {getXpath('//button[text()="收起评论"]',document.querySelector('.Comments-container')).click();console.log('asfaf')}

        let answerCollapseButton_ = false;
        for (let el of document.querySelectorAll('.ContentItem-rightButton[data-zop-retract-question]')) { // 遍历所有回答底部的 [收起] 按钮
            if (isElementInViewport(el)) { // 判断该 [收起] 按钮是否在可视区域内
                // 固定的 [收起评论]（先看看是否展开评论，即存在 [收起评论] 按钮）
                let commentCollapseButton = el.parentNode.querySelector('button.Button.ContentItem-action.Button--plain.Button--withIcon.Button--withLabel:first-of-type')
                // 如果展开了评论，就收起评论
                //console.log('333')
                //if (commentCollapseButton && commentCollapseButton.textContent.indexOf('收起评论') > -1) commentCollapseButton.click();
                if (commentCollapseButton && commentCollapseButton.textContent.indexOf('收起评论') > -1) {
                    commentCollapseButton.click();
                    if (!isElementInViewport(commentCollapseButton)) scrollTo(0,el.offsetTop+50)
                }
                //console.log('444')
                el.click() // 再去收起回答
                answerCollapseButton_ = true; // 如果找到并点击收起了，就没必要执行下面的代码了（可视区域中没有 [收起回答] 时）
                break
            }
        }
        // 针对完全看不到 [收起回答] 按钮时（如 [头部区域]，以及部分明明很长却不显示悬浮横条的回答）
        if (!answerCollapseButton_) {
            for (let el of document.querySelectorAll('.List-item, .Card.AnswerCard, .Card.TopstoryItem')) { // 遍历所有回答主体元素
                if (isElementInViewport_(el)) { // 判断该回答是否在可视区域内
                    // 固定的 [收起评论]（先看看是否展开评论，即存在 [收起评论] 按钮）
                    let commentCollapseButton = el.querySelector('button.Button.ContentItem-action.Button--plain.Button--withIcon.Button--withLabel:first-of-type')
                    // 如果展开了评论，就收起评论
                    //console.log('555',commentCollapseButton)
                    if (commentCollapseButton && commentCollapseButton.textContent.indexOf('收起评论') > -1) {
                        commentCollapseButton.click();
                        if (!isElementInViewport(commentCollapseButton)) scrollTo(0,el.offsetTop+50)
                    }
                    let answerCollapseButton__ = el.querySelector('.ContentItem-rightButton[data-zop-retract-question]');
                    //console.log('666')
                    if (answerCollapseButton__) answerCollapseButton__.click() // 再去收起回答
                    break
                }
            }
        }
    }

    // 下面这段只针对 [收起评论]（如果展开了的话）
    let commentCollapseButton_ = false, commentCollapseButton__ = false;
    // 悬浮的 [收起评论]（此时正在浏览评论内容 [中间区域]）
    let commentCollapseButton = getXpath('//button[text()="收起评论"]',document.querySelector('.Comments-container'))
    if (commentCollapseButton) {
        //console.log('777', commentCollapseButton)
        commentCollapseButton.click();
    } else { // 固定的 [收起评论]（此时正在浏览评论内容 [头部区域]）
        let commentCollapseButton_1 = document.querySelectorAll('.ContentItem-actions > button.Button.ContentItem-action.Button--plain.Button--withIcon.Button--withLabel:first-of-type, .ContentItem-action > button.Button.Button--plain.Button--withIcon.Button--withLabel:first-of-type')
        if (commentCollapseButton_1.length > 0) {
            for (let el of commentCollapseButton_1) {
                if (el.textContent.indexOf('收起评论') > -1) {
                    if (isElementInViewport(el)) {
                        //console.log('888')
                        el.click()
                        commentCollapseButton_ = true // 如果找到并点击了，就没必要执行下面的代码了（可视区域中没有 [收起评论] 时）
                        break
                    }
                }
            }
        }
        if (commentCollapseButton_ == false) { // 可视区域中没有 [收起评论] 时（此时正在浏览评论内容 [头部区域] + [尾部区域](不上不下的，既看不到固定的 [收起评论] 又看不到悬浮的 [收起评论])），需要判断可视区域中是否存在评论元素
            let commentCollapseButton_1 = document.querySelectorAll('.Comments-container')
            if (commentCollapseButton_1.length > 0) {
                for (let el of commentCollapseButton_1) {
                    if (isElementInViewport(el)) {
                        let parentElement = findParentElement(el, 'List-item') || findParentElement(el, 'Card '),
                            commentCollapseButton = parentElement.querySelector('.ContentItem-actions > button.Button.ContentItem-action.Button--plain.Button--withIcon.Button--withLabel:first-of-type')
                        if (commentCollapseButton.textContent.indexOf('收起评论') > -1) {
                            //console.log('999')
                            commentCollapseButton.click()
                            if (!isElementInViewport(commentCollapseButton)) {console.log(parentElement,parentElement.offsetTop,parentElement.offsetHeight);scrollTo(0,parentElement.offsetTop+parentElement.offsetHeight-50)}
                            commentCollapseButton__ = true // 如果找到并点击了，就没必要执行下面的代码了（可视区域中没有 评论元素 时）
                            break
                        }
                    }
                }
            }
            if (commentCollapseButton__ == false) { // 如果上面的都没找到，那么就尝试寻找评论末尾的 [评论回复框]
                let commentCollapseButton_2 = document.querySelectorAll('.Editable-content')
                if (commentCollapseButton_2.length > 0) {
                    for (let el of commentCollapseButton_2) {
                        if (isElementInViewport(el)) {
                            let parentElement = findParentElement(el, 'List-item') || findParentElement(el, 'Card '),
                                commentCollapseButton = parentElement.querySelector('.ContentItem-actions > button.Button.ContentItem-action.Button--plain.Button--withIcon.Button--withLabel:first-of-type')
                            //console.log(commentCollapseButton)
                            if (commentCollapseButton.textContent.indexOf('收起评论') > -1) {
                                //console.log('101010')
                                commentCollapseButton.click()
                                if (!isElementInViewport(commentCollapseButton)) {console.log(parentElement,parentElement.offsetTop,parentElement.offsetHeight);scrollTo(0,parentElement.offsetTop+parentElement.offsetHeight-50)}
                                break
                            }
                        }
                    }
                }
            }
        }
    }
}


// 判断点击位置是否为网页两侧空白处
function isBlankSideArea(event) {
    const target = event && event.target
    if (!target || target.nodeType !== 1) return false
    if (target === document.body || target === document.documentElement) return true
    if (target.closest('a,button,input,textarea,select,label,summary,details,header,nav,aside,footer,img,svg,video,audio,canvas,iframe,[role="button"],[role="link"],[contenteditable="true"],[contenteditable=""],.Popover,.Modal-wrapper,.Modal,.SignFlow,.AppHeader,.LeanAppHeaderBar,.QuestionHeader,.ContentItem,.RichContent,.Card,.List-item,.ContentItem-actions,.ContentItem-meta,.AuthorInfo,.Comments-container,.CommentItem')) return false
    if (['DIV','MAIN','SECTION','ARTICLE'].indexOf(target.tagName) === -1) return false
    if (target.closest('[data-tshape-right-sidebar], .CornerButtonsGroup, .CornerButtons, .SearchBar, .WriteArea')) return false
    if (target.getBoundingClientRect().height < 100) return false // 排除小元素（提示条、浮层、图标等）
    return true
}


//获取元素是否在可视区域（完全可见）
function isElementInViewport(el) {
    let rect = el.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}
//获取元素是否在可视区域（部分可见）
function isElementInViewport_(el) {
    let rect = el.getBoundingClientRect();
    return (
    rect.top < (window.innerHeight || document.documentElement.clientHeight) &&
    rect.bottom > 0
  );
}


// 自定义屏蔽用户
function customBlockUsers() {
    let nowBlockUsers = '';
    menu_value('menu_customBlockUsers').forEach(function(item){nowBlockUsers += '|' + item})
    //console.log(nowBlockUsers.replace('|',''))
    let newBlockUsers = prompt('编辑 [自定义屏蔽用户]\n（不同用户名之间使用 "|" 分隔，例如：用户A|用户B|用户C ）', nowBlockUsers.replace('|',''));
    if (newBlockUsers === '') {
        GM_setValue('menu_customBlockUsers', []);
        registerMenuCommand(); // 重新注册脚本菜单
    } else if (newBlockUsers != null) {
        GM_setValue('menu_customBlockUsers', newBlockUsers.split('|'));
        registerMenuCommand(); // 重新注册脚本菜单
    }
};


// 屏蔽指定用户
function blockUsers(type) {
    if (!menu_value('menu_blockUsers')) return
    if (!menu_value('menu_customBlockUsers') || menu_value('menu_customBlockUsers').length < 1) return
    switch(type) {
        case 'index':
            blockUsers_('.Card.TopstoryItem.TopstoryItem-isRecommend', 'Card TopstoryItem TopstoryItem-isRecommend');
            break;
        case 'follow':
            blockUsers_('.Card.TopstoryItem.TopstoryItem-isFollow', 'Card TopstoryItem TopstoryItem-isFollow');
            break;
        case 'question':
            blockUsers_question();
            break;
        case 'search':
            blockUsers_search();
            break;
        case 'topic':
            blockUsers_('.List-item.TopicFeedItem', 'List-item TopicFeedItem');
            break;
        case 'people':
            blockUsers_button_people(); // 添加屏蔽用户按钮（用户主页）
            break;
    }
    blockUsers_comment(); //       评论区
    blockUsers_button(); //        加入黑名单按钮（用户信息悬浮框中）

    function blockUsers_(className1, className2) {
        // 前几条因为是直接加载的，而不是动态插入网页的，所以需要单独判断
        function blockKeywords_now() {
            document.querySelectorAll(className1).forEach(function(item1){
                let item = item1.querySelector('.ContentItem.AnswerItem, .ContentItem.ArticleItem'); // 用户名所在元素
                if (item) {
                    for (const keyword of menu_value('menu_customBlockUsers')) { // 遍历用户名黑名单
                        if (keyword != '' && item.dataset.zop.indexOf('authorName":"' + keyword + '",') > -1) { // 找到就删除该信息流
                            console.log('已屏蔽：' + item.dataset.zop);
                            item1.hidden = true;
                            break;
                        }
                    }
                }
            })
        }

        blockKeywords_now();
        window.addEventListener('urlchange', function(){
            setTimeout(blockKeywords_now, 1000); // 网页 URL 变化后再次执行
        })

        // 这个是监听网页插入事件，用来判断后续网页动态插入的元素
        const callback = (mutationsList, observer) => {
            for (const mutation of mutationsList) {
                for (const target of mutation.addedNodes) {
                    if (target.nodeType != 1) return
                    if (target.className === className2) {
                        let item = target.querySelector('.ContentItem.AnswerItem, .ContentItem.ArticleItem'); // 用户名所在元素
                        if (item) {
                            for (const keyword of menu_value('menu_customBlockUsers')) { // 遍历用户名黑名单
                                if (keyword != '' && item.dataset.zop.indexOf('authorName":"' + keyword + '",') > -1) { // 找到就删除该信息流
                                    console.log('已屏蔽：' + item.dataset.zop);
                                    target.hidden = true;
                                    break;
                                }
                            }
                        }
                    }
                }
            }
        };
        const observer = new MutationObserver(callback);
        observer.observe(document, { childList: true, subtree: true });
    }


    function blockUsers_question() {
        const blockUsers_question_ = (mutationsList, observer) => {
            for (const mutation of mutationsList) {
                for (const target of mutation.addedNodes) {
                    if (target.nodeType != 1) return
                    if (target.className === 'List-item' || target.className === 'Card AnswerCard') {
                        let item1 = target.querySelector('.ContentItem.AnswerItem');
                        if (item1) {
                            menu_value('menu_customBlockUsers').forEach(function(item2){ // 遍历用户黑名单
                                if (item1.dataset.zop.indexOf('authorName":"' + item2 + '",') > -1) { // 找到就删除该回答
                                    console.log('已屏蔽：' + item1.dataset.zop)
                                    target.hidden = true;
                                }
                            })
                        }
                    }
                }
            }
        };

        const blockUsers_question_answer_ = (mutationsList, observer) => {
            for (const mutation of mutationsList) {
                for (const target of mutation.addedNodes) {
                    if (target.nodeType != 1) return
                    target.querySelectorAll('.List-item, .Card.AnswerCard').forEach(function(item){
                        let item1 = item.querySelector('.ContentItem.AnswerItem');
                        if (item1) {
                            menu_value('menu_customBlockUsers').forEach(function(item2){ // 遍历用户黑名单
                                if (item1.dataset.zop.indexOf('authorName":"' + item2 + '",') > -1) { // 找到就删除该回答
                                    console.log('已屏蔽：' + item1.dataset.zop)
                                    item.hidden = true;
                                }
                            })
                        }
                    })
                }
            }
        };

        if (location.pathname.indexOf('/answer/') > -1) { // 回答页（就是只有三个回答的页面）
            const observer = new MutationObserver(blockUsers_question_answer_);
            observer.observe(document, { childList: true, subtree: true });
        } else { // 问题页（可以显示所有回答的页面）
            const observer = new MutationObserver(blockUsers_question_);
            observer.observe(document, { childList: true, subtree: true });
        }

        // 针对的是打开网页后直接加载的前面几个回答（上面哪些是针对动态加载的回答）
        document.querySelectorAll('.List-item, .Card.AnswerCard').forEach(function(item){
            let item1 = item.querySelector('.ContentItem.AnswerItem');
            if (item1) {
                menu_value('menu_customBlockUsers').forEach(function(item2){ // 遍历用户黑名单
                    if (item1.dataset.zop.indexOf('authorName":"' + item2 + '",') > -1) { // 找到就删除该回答
                        console.log('已屏蔽：' + item1.dataset.zop)
                        item.hidden = true;
                    }
                })
            }
        })
    }

    function blockUsers_search() {
        function blockUsers_now() {
            if (location.search.indexOf('type=content') === -1) return // 目前只支持搜索页的 [综合]
            document.querySelectorAll('.Card.SearchResult-Card[data-za-detail-view-path-module="AnswerItem"], .Card.SearchResult-Card[data-za-detail-view-path-module="PostItem"]').forEach(function(item1){
                let item = item1.querySelector('.RichText.ztext.CopyrightRichText-richText b'); // 用户名所在元素
                if (item) {
                    for (const keyword of menu_value('menu_customBlockUsers')) { // 遍历用户名黑名单
                        if (keyword != '' && item.textContent === keyword) { // 找到就删除该信息流
                            console.log('已屏蔽：' + item.textContent);
                            item1.hidden = true;
                            break;
                        }
                    }
                }
            })
        }

        setTimeout(blockUsers_now, 2000);
        window.addEventListener('urlchange', function(){
            setTimeout(blockUsers_now, 1000); // 网页 URL 变化后再次执行
        })

        const callback = (mutationsList, observer) => {
            if (location.search.indexOf('type=content') === -1) return // 目前只支持搜索页的 [综合]
            for (const mutation of mutationsList) {
                for (const target of mutation.addedNodes) {
                    if (target.nodeType != 1) return
                    let item = target.querySelector('.Card.SearchResult-Card[data-za-detail-view-path-module="AnswerItem"] .RichText.ztext.CopyrightRichText-richText b, .Card.SearchResult-Card[data-za-detail-view-path-module="PostItem"] .RichText.ztext.CopyrightRichText-richText b');
                    if (item) {
                        for (const keyword of menu_value('menu_customBlockUsers')) { // 遍历用户名黑名单
                            if (keyword != '' && item.textContent === keyword) { // 找到就删除该信息流
                                console.log('已屏蔽：' + item.textContent);
                                target.hidden = true;
                                break;
                            }
                        }
                    }
                }
            }
        };
        const observer = new MutationObserver(callback);
        observer.observe(document, { childList: true, subtree: true });
    }

    function blockUsers_comment() {
        const callback = (mutationsList, observer) => {
            for (const mutation of mutationsList) {
                for (const target of mutation.addedNodes) {
                    if (target.nodeType != 1) return
                    //console.log(target)
                    if (target.tagName == 'DIV' && target.className.indexOf('css-') == 0 && target.dataset.id == undefined) {
                        let item = target.querySelector('a[href^="https://www.zhihu.com/people/"]>img.Avatar[alt][loading]')
                        if (item) {
                            //console.log(item)
                            menu_value('menu_customBlockUsers').forEach(function(item1){ // 遍历用户黑名单
                                if (item.alt === item1) { // 找到就删除该搜索结果
                                    //console.log(item.alt,item1)
                                    item.parentElement.parentElement.parentElement.parentElement.style.display = "none";
                                }
                            })

                            // 添加屏蔽用户按钮（点赞、回复等按钮后面）
                            /*if (item) {
                            let footer = findParentElement(item, 'CommentItemV2-meta', true).parentElement.querySelector('.CommentItemV2-metaSibling > .CommentItemV2-footer'),
                                userid = item.parentElement;
                            if (userid && footer && !footer.lastElementChild.dataset.name) {
                                userid = userid.href.split('/')[4];
                                footer.insertAdjacentHTML('beforeend',`<button type="button" data-name="${item.alt}" data-userid="${userid}" class="Button CommentItemV2-hoverBtn Button--plain"><span style="display: inline-flex; align-items: center;">&#8203;<svg class="Zi Zi--Like" fill="currentColor" viewBox="0 0 24 24" width="16" height="16" style="transform: rotate(180deg); margin-right: 5px;"><path d="M18.376 5.624c-3.498-3.499-9.254-3.499-12.752 0-3.499 3.498-3.499 9.254 0 12.752 3.498 3.499 9.254 3.499 12.752 0 3.499-3.498 3.499-9.14 0-12.752zm-1.693 1.693c2.37 2.37 2.596 6.094.678 8.69l-9.367-9.48c2.708-1.919 6.32-1.58 8.69.79zm-9.48 9.48c-2.37-2.37-2.595-6.095-.676-8.69l9.48 9.48c-2.822 1.918-6.433 1.58-8.803-.79z" fill-rule="evenodd"></path></svg></span>屏蔽用户</button>`);
                                footer.lastElementChild.onclick = function(){blockUsers_button_add(this.dataset.name, this.dataset.userid, false)}
                            }
                        }*/
                        }
                    }
                }
            }
        };
        const observer = new MutationObserver(callback);
        observer.observe(document, { childList: true, subtree: true });
    }


    // 添加屏蔽用户按钮（用户信息悬浮框中）
    function blockUsers_button() {
        const callback = (mutationsList, observer) => {
            for (const mutation of mutationsList) {
                for (const target of mutation.addedNodes) {
                    if (target.nodeType != 1) return
                    //console.log(target, target.className)
                    if (target.tagName == 'DIV' && target.className && (target.className.indexOf('css-') == 0 || target.style == 'opacity: 1;')) {
                        const item = target.querySelector('.MemberButtonGroup.ProfileButtonGroup.HoverCard-buttons'),
                              item1 = target.querySelector('img.Avatar+div span.UserLink>a.UserLink-link[data-za-detail-view-element_name=User]');
                        if (item1) {
                            const name = item1.textContent, userid = item1.href.split('/')[4], users = menu_value('menu_customBlockUsers');
                            for (let num = 0;num<users.length;num++) { // 判断是否已存在
                                if (users[num] === name) { // 已存在
                                    target.querySelectorAll('.Button.Button--primary.Button--red').forEach(function(item){item.style.display = 'none';}) // 隐藏知乎自带的已屏蔽按钮
                                    item.insertAdjacentHTML('afterbegin', `<button type="button" data-name="${name}" data-userid="${userid}" class="Button FollowButton Button--primary Button--red"><span style="display: inline-flex; align-items: center;">​<svg width="1.2em" height="1.2em" viewBox="0 0 24 24" class="Zi Zi--Ban" fill="currentColor"><path fill-rule="evenodd" d="M16.346 18.113a7.5 7.5 0 0 1-10.46-10.46l10.46 10.46Zm1.767-1.767L7.654 5.886a7.5 7.5 0 0 1 10.46 10.46ZM22 12c0 5.523-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2s10 4.477 10 10Z" clip-rule="evenodd"></path></svg></span> 已屏蔽</button>`);
                                    item.firstElementChild.onclick = function(){this.disabled = true;blockUsers_button_del(this.dataset.name, this.dataset.userid, false)}
                                    return
                                }
                            };
                            if (item && !target.querySelector('button[data-name][data-userid]')) {
                                item.insertAdjacentHTML('beforeend', `<button type="button" data-name="${name}" data-userid="${userid}" class="Button FollowButton Button--primary Button--red" style="width: 100%;margin: 7px 0 0 0;"><span style="display: inline-flex; align-items: center;">​<svg width="1.2em" height="1.2em" viewBox="0 0 24 24" class="Zi Zi--Ban" fill="currentColor"><path fill-rule="evenodd" d="M16.346 18.113a7.5 7.5 0 0 1-10.46-10.46l10.46 10.46Zm1.767-1.767L7.654 5.886a7.5 7.5 0 0 1 10.46 10.46ZM22 12c0 5.523-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2s10 4.477 10 10Z" clip-rule="evenodd"></path></svg></span> 屏蔽用户</button>`);
                                item.lastElementChild.onclick = function(){this.disabled = true;blockUsers_button_add(this.dataset.name, this.dataset.userid, false)}
                            }
                        }
                    }
                }
            }
        };
        const observer = new MutationObserver(callback);
        observer.observe(document, { childList: true, subtree: true });
    }

    // 添加屏蔽用户按钮（用户主页）
    function blockUsers_button_people() {
        let item = document.querySelector('.MemberButtonGroup.ProfileButtonGroup.ProfileHeader-buttons'), // 获取按钮元素位置
            name = document.querySelector('.ProfileHeader-name').firstChild.textContent, // 获取用户名
            users = menu_value('menu_customBlockUsers'), // 读取屏蔽列表
            userid = location.href.split('/')[4];
        for (let num = 0;num<users.length;num++) { // 判断是否已存在
            if (users[num] === name) { // 已存在
                document.querySelectorAll('.Button.Button--primary.Button--red').forEach(function(item){item.style.display = 'none';}) // 隐藏知乎自带的已屏蔽按钮
                item.insertAdjacentHTML('afterbegin', `<button type="button" data-name="${name}" data-userid="${userid}" class="Button FollowButton Button--primary Button--red" style="margin: 0 0 0 12px;"><span style="display: inline-flex; align-items: center;">​<svg width="1.2em" height="1.2em" viewBox="0 0 24 24" class="Zi Zi--Ban" fill="currentColor"><path fill-rule="evenodd" d="M16.346 18.113a7.5 7.5 0 0 1-10.46-10.46l10.46 10.46Zm1.767-1.767L7.654 5.886a7.5 7.5 0 0 1 10.46 10.46ZM22 12c0 5.523-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2s10 4.477 10 10Z" clip-rule="evenodd"></path></svg></span> 已屏蔽</button>`);
                item.firstElementChild.onclick = function(){this.disabled = true;blockUsers_button_del(this.dataset.name, this.dataset.userid, true)}
                return
            }
        };
        if (item) {
            item.insertAdjacentHTML('beforeend', `<button type="button" data-name="${name}" data-userid="${userid}" class="Button FollowButton Button--primary Button--red" style="margin: 0 0 0 12px;"><span style="display: inline-flex; align-items: center;">​<svg width="1.2em" height="1.2em" viewBox="0 0 24 24" class="Zi Zi--Ban" fill="currentColor"><path fill-rule="evenodd" d="M16.346 18.113a7.5 7.5 0 0 1-10.46-10.46l10.46 10.46Zm1.767-1.767L7.654 5.886a7.5 7.5 0 0 1 10.46 10.46ZM22 12c0 5.523-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2s10 4.477 10 10Z" clip-rule="evenodd"></path></svg></span> 屏蔽用户</button>`);
            item.lastElementChild.onclick = function(){this.disabled = true;blockUsers_button_add(this.dataset.name, this.dataset.userid, true)}
        }
    }

    // 屏蔽用户按钮绑定事件（添加）
    function blockUsers_button_add(name, userid, reload) {
        if (!name || !userid) return
        let users = menu_value('menu_customBlockUsers'), // 读取屏蔽列表
            index = users.indexOf(name);
        if (index === -1) {
            users.push(name); // 追加用户名
            GM_setValue('menu_customBlockUsers', users); // 写入屏蔽列表
            // 加入知乎自带的黑名单（和本脚本互补~
            GM_xmlhttpRequest({url: `https://www.zhihu.com/api/v4/members/${userid}/actions/block`,method: 'POST',timeout: 2000});
            // 是否刷新本页
            if (reload) {
                setTimeout(function(){location.reload()}, 200); // 刷新网页，延迟 200 毫秒，避免知乎反应慢~
            } else {
                GM_notification({text: `该用户已被屏蔽~\n刷新网页后生效~`, timeout: 3000});
            }
        } else {
            GM_notification({text: `该用户已经被屏蔽啦，无需重复屏蔽~`, timeout: 3000});
        }
    }


    // 屏蔽用户按钮绑定事件（删除）
    function blockUsers_button_del(name, userid, reload) {
        if (!name || !userid) return
        let users = menu_value('menu_customBlockUsers'), // 读取屏蔽列表
            index = users.indexOf(name);
        if (index > -1) {
            users.splice(index, 1); // 移除用户名
            GM_setValue('menu_customBlockUsers', users); // 写入屏蔽列表
            // 移除知乎自带的黑名单
            GM_xmlhttpRequest({url: `https://www.zhihu.com/api/v4/members/${userid}/actions/block`,method: 'DELETE',timeout: 2000});
            // 是否刷新本页
            if (reload) {
                setTimeout(function(){location.reload()}, 200); // 刷新网页，延迟 200 毫秒，避免知乎反应慢~
            } else {
                GM_notification({text: `该用户已取消屏蔽啦~\n刷新网页后生效~`, timeout: 3000});
            }
        } else {
            GM_notification({text: `没有在屏蔽列表中找到该用户...`, timeout: 3000});
        }
    }
}



// 自定义屏蔽关键词（标题）
function customBlockKeywords() {
    let nowBlockKeywords = '';
    menu_value('menu_customBlockKeywords').forEach(function(item){nowBlockKeywords += '|' + item})
    let newBlockKeywords = prompt('编辑 [自定义屏蔽关键词]\n（不同关键词之间使用 "|" 分隔，例如：关键词A|关键词B|关键词C \n（关键词不区分大小写，支持表情如：[捂脸]|[飙泪笑]', nowBlockKeywords.replace('|',''));
    if (newBlockKeywords === '') {
        GM_setValue('menu_customBlockKeywords', []);
        registerMenuCommand(); // 重新注册脚本菜单
    } else if (newBlockKeywords != null) {
        GM_setValue('menu_customBlockKeywords', newBlockKeywords.split('|'));
        registerMenuCommand(); // 重新注册脚本菜单
    }
};


// 屏蔽指定关键词
function blockKeywords(type) {
    if (!menu_value('menu_blockKeywords')) return
    if (!menu_value('menu_customBlockKeywords') || menu_value('menu_customBlockKeywords').length < 1) return
    switch(type) {
        case 'index':
            blockKeywords_('.Card.TopstoryItem.TopstoryItem-isRecommend', 'Card TopstoryItem TopstoryItem-isRecommend');
            break;
        case 'follow':
            blockKeywords_('.Card.TopstoryItem.TopstoryItem-isFollow', 'Card TopstoryItem TopstoryItem-isFollow');
            break;
        case 'topic':
            blockKeywords_('.List-item.TopicFeedItem', 'List-item TopicFeedItem');
            break;
        case 'people':
            blockKeywords_('.List-item', 'List-item');
            break;
        case 'collection':
            blockKeywords_('.Card.CollectionDetailPageItem', 'Card CollectionDetailPageItem');
            break;
        case 'search':
            blockKeywords_search();
            break;
        case 'comment':
            if (!menu_value('menu_blockKeywordsComment')) return // 如果 [屏蔽关键词 - 评论区] 未启用则跳过
            blockKeywords_comment();
            break;
    }


    function blockKeywords_(className1, className2) {
        // 前几条因为是直接加载的，而不是动态插入网页的，所以需要单独判断
        function blockKeywords_now() {
            if (location.pathname === '/hot') {
                document.querySelectorAll('.HotItem').forEach(function(item1){blockKeywords_1(item1, 'h2.HotItem-title');})
            } else {
                document.querySelectorAll(className1).forEach(function(item1){blockKeywords_1(item1, 'h2.ContentItem-title meta[itemprop="name"], meta[itemprop="headline"]');})
            }
        }

        blockKeywords_now();
        window.addEventListener('urlchange', function(){
            setTimeout(blockKeywords_now, 1000); // 网页 URL 变化后再次执行
        })

        // 这个是监听网页插入事件，用来判断后续网页动态插入的元素
        const callback = (mutationsList, observer) => {
            for (const mutation of mutationsList) {
                for (const target of mutation.addedNodes) {
                    if (target.nodeType != 1) return
                    if (target.className === className2) {blockKeywords_1(target, 'h2.ContentItem-title meta[itemprop="name"], meta[itemprop="headline"]');}
                }
            }
        };
        const observer = new MutationObserver(callback);
        observer.observe(document, { childList: true, subtree: true });
    }


    function blockKeywords_search() {
        function blockKeywords_now() {
            if (location.search.indexOf('type=content') === -1) return // 目前只支持搜索页的 [综合]
            document.querySelectorAll('.HotLanding-contentItem, .Card.SearchResult-Card[data-za-detail-view-path-module="AnswerItem"], .Card.SearchResult-Card[data-za-detail-view-path-module="PostItem"]').forEach(function(item1){blockKeywords_1(item1, 'a[data-za-detail-view-id]');})
        }

        setTimeout(blockKeywords_now, 2000);
        window.addEventListener('urlchange', function(){
            setTimeout(blockKeywords_now, 1000); // 网页 URL 变化后再次执行
        })

        const callback = (mutationsList, observer) => {
            if (location.search.indexOf('type=content') === -1) return // 目前只支持搜索页的 [综合]
            for (const mutation of mutationsList) {
                for (const target of mutation.addedNodes) {
                    if (target.nodeType != 1) return
                    //console.log(target)
                    if (target.tagName === 'DIV' && target.className === '') {
                        let tt = target.querySelector('div[class="Card SearchResult-Card"][data-za-detail-view-path-module="AnswerItem"], div[class="Card SearchResult-Card"][data-za-detail-view-path-module="PostItem"]')
                        if (tt) {blockKeywords_1(target.childNodes[0], 'a[data-za-detail-view-id]');}
                    }
                }
            }
        };
        const observer = new MutationObserver(callback);
        observer.observe(document, { childList: true, subtree: true });
    }


    function blockKeywords_comment() {
        function filterComment(comment) {
            let content = comment.querySelector('.CommentContent'); // 寻找评论文字所在元素
            let text = content.textContent.toLowerCase(); // 全部转为小写（用来不区分大小写）
            content.querySelectorAll('img.sticker[alt]').forEach((img)=>{text += img.alt}) // 将评论中的表情添加到待遍历的评论文字中

            let keywords = menu_value('menu_customBlockKeywords');
            for (const keyword of keywords) { // 遍历关键词黑名单
                if (keyword != '' && text.indexOf(keyword.toLowerCase()) > -1) { // 找到就删除该评论
                    console.log('已屏蔽评论：' + text);
                    content.dataset.text = content.innerHTML
                    content.onclick = (e)=>{if (e.target.dataset.text) {e.target.innerHTML = e.target.dataset.text;e.target.removeAttribute('data-text');}}
                    content.textContent = '[该评论已屏蔽，可点击显示]';
                }
            }
        }

        const callback = (mutationsList, observer) => {
            for (const mutation of mutationsList) {
                for (const target of mutation.addedNodes) {
                    if (target.nodeType != 1) return
                    //console.log(target);
                    if (target.tagName == 'DIV' && target.className.indexOf('css-') == 0 && target.dataset.id == undefined) {
                        let item = target.querySelector('a[href^="https://www.zhihu.com/people/"]>img.Avatar[alt][loading]')
                        if (item) {
                            //console.log(item)
                            filterComment(item.parentElement.parentElement.parentElement.parentElement)
                        }
                    }

                    /*if (target.tagName == 'DIV' && target.dataset.id !== undefined) {
                        console.log(target);
                        for (const node of target.querySelectorAll('*')) {
                            if (node.className === 'CommentItemV2-metaSibling') filterComment(node);
                        }
                    }*/
                }
            }
        };
        const observer = new MutationObserver(callback);
        observer.observe(document, { childList: true, subtree: true });
    }

    function blockKeywords_1(item1, css) {
        let item = item1.querySelector(css); // 标题所在元素
        //console.log(item)
        if (item) {
            for (const keyword of menu_value('menu_customBlockKeywords')) { // 遍历关键词黑名单
                let text = item.content || item.textContent;
                //console.log(text,keyword)
                if (keyword != '' && text.toLowerCase().indexOf(keyword.toLowerCase()) > -1) { // 找到就删除该信息流
                    console.log('已屏蔽：' + text);
                    item1.hidden = true;
                    item1.style.display = 'none';
                    break;
                }
            }
        }
    }
}


// 寻找父元素
function findParentElement(item, className, type = false) {
    if (item.parentElement) {
        //console.log(item.parentElement)
        if (type) { // true = 完全一致，false = 包含即可
            if (item.parentElement.className && item.parentElement.className === className) {
                //console.log(item.parentElement.className)
                return item.parentElement;
            } else {
                let temp = findParentElement(item.parentElement, className, true)
                if (temp) return temp
            }
        } else {
            if (item.parentElement.className && item.parentElement.className.indexOf(className) > -1) {
                return item.parentElement;
            } else {
                let temp = findParentElement(item.parentElement, className)
                if (temp) return temp
            }
        }
    }
    return
}


// 移除高亮链接
function cleanHighlightLink() {
    if (!menu_value('menu_cleanHighlightLink')) return;
    const callback = (mutationsList, observer) => {
        for (const mutation of mutationsList) {
            for (const target of mutation.addedNodes) {
                if (target.nodeType != 1 || target.tagName != 'A') break
                if (target.dataset.zaNotTrackLink && target.href.indexOf('https://zhida.zhihu.com/search?') > -1) {
                    target.parentElement.replaceWith(target.textContent);
                }
            }
        }
    };
    const observer = new MutationObserver(callback);
    observer.observe(document, { childList: true, subtree: true });

    // 针对的是打开网页后直接加载的前面几个回答（上面哪些是针对动态加载的回答）
    document.querySelectorAll('span > a[data-za-not-track-link][href^="https://zhida.zhihu.com/search?"]').forEach(e => e.parentElement.replaceWith(e.textContent))
}


// 直达问题按钮
function addToQuestion() {
    if (!menu_value('menu_toQuestion')) return

    // 一开始加载的信息流 + 添加按钮样式
    if (location.pathname === '/search') {
        document.lastChild.appendChild(document.createElement('style')).textContent = `a.zhihu_e_toQuestion {font-size: 13px !important;font-weight: normal !important;padding: 1px 6px 0 !important;border-radius: 2px !important;display: inline-block !important;vertical-align: top !important;height: 20.67px !important;line-height: 20.67px !important;margin-top: 2px !important;}`;
        addSetInterval_('h2.ContentItem-title a:not(.zhihu_e_tips)');
    } else {
        document.lastChild.appendChild(document.createElement('style')).textContent = `a.zhihu_e_toQuestion {font-size: 13px !important;font-weight: normal !important;padding: 1px 6px 0 !important;border-radius: 2px !important;display: inline-block !important;vertical-align: top !important;margin-top: 4px !important;}`;
        document.querySelectorAll('h2.ContentItem-title a:not(.zhihu_e_tips)').forEach(function(item){addTypeTips_(item);})
    }

    // 后续加载的信息流
    const observer = new MutationObserver(mutationsList => {
        for (const mutation of mutationsList) {
            for (const target of mutation.addedNodes) {
                if (target.nodeType != 1) return
                addTypeTips_(target.querySelector('h2.ContentItem-title a:not(.zhihu_e_tips)'));
            }
        }
    });
    observer.observe(document, { childList: true, subtree: true });

    window.addEventListener('urlchange', function(){
        addSetInterval_('h2.ContentItem-title a:not(.zhihu_e_tips)');
    })

    function addTypeTips_(titleA) {
        if (!titleA) return // 判断是否为真
        if (titleA.parentElement.querySelector('a.zhihu_e_toQuestion')) return // 判断是否已添加
        if (titleA.textContent.indexOf('?') != -1) { // 把问题末尾英文问好 [?] 的替换为中文问好 [？]，这样按钮与标题之间的间距就刚刚好~
            titleA.innerHTML = titleA.innerHTML.replace('?', "？")
        }
        if (/answer\/\d+/.test(titleA.href)) { //  如果是指向回答的问题（而非指向纯问题的链接）
            const titleA_meta = titleA.parentElement.parentElement.querySelector('meta[itemprop="url"]'); // 获取该问题页地址
            if (!titleA_meta) return // 判断元素是否存在（针对的是部分搜索词下搜索页开头的 "最新讨论" 之类的非常规元素）
            titleA.insertAdjacentHTML('afterend', `<a class="zhihu_e_toQuestion VoteButton" href="${titleA_meta.content}" target="_blank">直达问题</a>`);
        }
    }

    function addSetInterval_(A) {
        let timer = setInterval(function(){
            let aTag = document.querySelectorAll(A);
            if (aTag.length > 0) {
                clearInterval(timer);
                aTag.forEach(function(item){addTypeTips_(item);})
            }
        });
    }
}



// 移除登录弹窗
function removeLogin() {
    const removeLoginModal = (mutationsList, observer) => {
        for (const mutation of mutationsList) {
            for (const target of mutation.addedNodes) {
                if (target.nodeType != 1) return
                if (target.querySelector('.signFlowModal')) {
                    let button = target.querySelector('.Button.Modal-closeButton.Button--plain');
                    if (button) button.click();
                } else if (getXpath('//button[text()="立即登录/注册"]',target)) {
                    target.remove();
                }
            }
        }
    };

    // 未登录时才会监听并移除登录弹窗
    if(location.hostname === 'zhuanlan.zhihu.com') { // 如果是文章页
        if (!document.querySelector('.ColumnPageHeader-profile>.AppHeader-menu')) { // 未登录
            const observer = new MutationObserver(removeLoginModal);
            observer.observe(document, { childList: true, subtree: true });
            if (getXpath('//button[text()="登录/注册"]')) getXpath('//button[text()="登录/注册"]').outerHTML = '<a class="Button AppHeader-login Button--blue" href="https://www.zhihu.com/signin" target="_blank">登录/注册</a>'; // [登录] 按钮跳转至登录页面
        }
    } else { // 不是文章页
        if (!document.querySelector('.AppHeader-profile>.AppHeader-menu')) { // 未登录
            const observer = new MutationObserver(removeLoginModal);
            observer.observe(document, { childList: true, subtree: true });
            document.lastElementChild.appendChild(document.createElement('style')).textContent = '.Question-mainColumnLogin, button.AppHeader-login {display: none !important;}'; // 屏蔽问题页中间的登录提示
            if (getXpath('//button[text()="登录/注册"]')) getXpath('//button[text()="登录/注册"]').outerHTML = '<a class="Button AppHeader-login Button--blue" href="https://www.zhihu.com/signin" target="_blank">登录/注册</a>'; // [登录] 按钮跳转至登录页面
        }
    }
}

// 净化标题消息
function cleanTitles() {
    if (!menu_value('menu_cleanTitles')) return

    // 方案一
    const elTitle = document.head.querySelector('title');
    const original = elTitle.textContent;
    const observer = new MutationObserver(function() {
        if (elTitle.textContent != original) { // 避免重复执行
            elTitle.textContent = original;
        }
    });
    observer.observe(elTitle, { childList: true });

    // 方案二
    // if (Reflect.getOwnPropertyDescriptor(document, 'title')) {
    //     const elTitle = document.head.querySelector('title');
    //     const original = elTitle.textContent;
    //     const observer = new MutationObserver(function() {
    //         if (elTitle.textContent != original) { // 避免重复执行
    //             elTitle.textContent = original;
    //         }
    //     });
    //     observer.observe(elTitle, { childList: true });
    // } else {
    //     const title = document.title;
    //     Reflect.defineProperty(document, 'title', {
    //         set: () => {},
    //         get: () => title,
    //     });
    // }
}


// 净化搜索热门
function cleanSearch() {
    if (!menu_value('menu_cleanSearch')) return

    const el = document.querySelector('.SearchBar-input > input');
    const observer = new MutationObserver((mutationsList, observer) => {
        if (mutationsList[0].attributeName === 'placeholder' && mutationsList[0].target.placeholder != '') mutationsList[0].target.placeholder = '';
    });
    el.placeholder = '';
    observer.observe(el, { attributes: true });
    document.documentElement.appendChild(document.createElement('style')).textContent = '.AutoComplete-group > .SearchBar-label:not(.SearchBar-label--history), .AutoComplete-group > [id^="AutoComplete2-topSearch-"], .AutoComplete-group > [id^="AutoComplete3-topSearch-"] {display: none !important;}';
}


// 移除选中文字后弹出的划词工具条（复制 / 喜欢 / 评论 / AI 解释 浮层）
function markSelectionPopup(el) {
    if (!el || el.nodeType !== 1 || el.parentElement !== document.body || el.id === 'root') return
    if (el.hasAttribute('data-zhihu-e-selection-popup')) return
    if (el.querySelector('svg.ZDI--Repeat24') && el.querySelector('svg.ZDI--Heart24') && el.querySelector('svg.ZDI--ChatBubble24')) {
        el.setAttribute('data-zhihu-e-selection-popup', '')
        return
    }
    // 兜底：图标类名变化时，按「复制 + AI 解释/喜欢/评论」短文本识别
    const text = (el.textContent || '').replace(/\s+/g, '')
    if (text.length > 0 && text.length <= 30 && text.indexOf('复制') > -1 && (text.indexOf('AI解释') > -1 || text.indexOf('喜欢') > -1 || text.indexOf('评论') > -1) && el.querySelector('svg')) {
        el.setAttribute('data-zhihu-e-selection-popup', '')
    }
}
function removeSelectionPopup() {
    if (!document.body) return
    const scan = function (node) {
        if (!node || node.nodeType !== 1) return
        if (node.closest && node.closest('#root')) return // 主应用内部的变动直接跳过
        let top = node
        while (top.parentElement && top.parentElement !== document.body) top = top.parentElement
        if (top.parentElement === document.body) markSelectionPopup(top)
    }
    for (const child of document.body.children) markSelectionPopup(child)
    const observer = new MutationObserver(function (mutationsList) {
        for (const mutation of mutationsList) {
            if (mutation.type !== 'childList') continue
            if (mutation.target.closest && mutation.target.closest('#root')) continue // 主应用内部的变动直接跳过，开销最小
            for (const node of mutation.addedNodes) { if (node.nodeType === 1) scan(node) }
            if (mutation.target !== document.body) scan(mutation.target)
        }
    })
    observer.observe(document.body, { childList: true, subtree: true })
}


// 专栏页吸顶标签栏修正（「专栏介绍 / 已更内容」）：
// 顶栏已被清理样式改为随页面滚动（不再固定），但原吸顶条仍按 top: 52px 给固定顶栏留位，
// 滚动时会悬在页面中上部遮住正文（上方还能看到正文滚过）。这里改为让标签栏紧贴视口顶部。
function fixColumnTabs() {
    if (location.hostname !== 'www.zhihu.com' || location.pathname.indexOf('/column/') !== 0) return
    const main = document.querySelector('main.App-main')
    if (!main) return
    const candidates = main.querySelectorAll(':scope > div > *')
    candidates.forEach(function (el) {
        if (getComputedStyle(el).position !== 'sticky') return
        const first = el.firstElementChild
        const firstHeight = first ? first.getBoundingClientRect().height : 0
        // 原生设计里吸顶条顶部有一段 10px 占位条（被固定顶栏遮住）；顶栏不再固定后把它一起移出视口，只留标签栏贴住顶部
        const offset = firstHeight > 0 && firstHeight <= 20 ? -Math.round(firstHeight) : 0
        if (!el.hasAttribute('data-zhihu-e-column-tabs')) el.setAttribute('data-zhihu-e-column-tabs', '')
        const offsetText = offset + 'px'
        if (el.style.getPropertyValue('--zhihu-e-column-tabs-offset') !== offsetText) el.style.setProperty('--zhihu-e-column-tabs-offset', offsetText)
    })
}


// 专栏文章页（zhuanlan.zhihu.com/p/...）：底部吸附操作条对齐文章卡片
// 知乎 JS 写入的内联 left / width 基于正文内容区，且窗口尺寸变化时不一定及时更新；
// 这里按文章卡片 article.Post-Main 的实际位置和宽度写入 CSS 变量，供样式覆盖吸附条的 left / width。
function syncArticleLayout() {
    if (location.hostname !== 'zhuanlan.zhihu.com' || location.pathname.indexOf('/p/') !== 0) return
    const root = document.documentElement
    if (!root) return
    const card = document.querySelector('article.Post-Main')
    if (!card) return
    const rect = card.getBoundingClientRect()
    if (!rect.width) return
    const leftText = rect.left.toFixed(1) + 'px'
    const widthText = rect.width.toFixed(1) + 'px'
    if (root.style.getPropertyValue('--zhihu-e-article-left') !== leftText) root.style.setProperty('--zhihu-e-article-left', leftText)
    if (root.style.getPropertyValue('--zhihu-e-article-width') !== widthText) root.style.setProperty('--zhihu-e-article-width', widthText)
    if (!root.hasAttribute('data-zhihu-e-article-layout')) root.setAttribute('data-zhihu-e-article-layout', '')
}


// 全站清理样式（原 Stylus UserStyle「zhihu-home-clean.user.css」合并进脚本；在 www.zhihu.com 所有页面（首页/问题页/回答页/专栏页/搜索页等，仅排除登录页）
// 以及 zhuanlan.zhihu.com 的专栏文章页（/p/...）生效）
function injectHomeCleanStyle() {
    const isWww = location.hostname === 'www.zhihu.com'
    const isZhuanlan = location.hostname === 'zhuanlan.zhihu.com'
    const isCleanPage = (isWww && !/^\/signin(?:[/?#]|$)/.test(location.pathname)) || (isZhuanlan && /^\/p\//.test(location.pathname))
    const isHomeFeed = isWww && ['/','/hot','/follow','/column-square','/ring-feeds'].indexOf(location.pathname) !== -1
    const isQuestionPage = isWww && /^\/(?:question|answer)(?:\/|$)/.test(location.pathname)
    const isColumnPage = isWww && /^\/column\//.test(location.pathname)
    const isArticlePage = isZhuanlan && /^\/p\//.test(location.pathname)
    // 首页信息流要撑出滚动条高度：原逻辑在 start() 之后才插入这条样式，滚动条晚一步出现会让整页横向跳一下
    // 问题页 / 回答页通过 html[data-zhihu-e-question-page] 单独启用「与首页一致的精简单栏」规则（支持带 /answer/ 的回答页）
    // 专栏页通过 html[data-zhihu-e-column-page] 修正吸顶标签栏（「专栏介绍 / 已更内容」）的位置
    // 专栏文章页（zhuanlan.zhihu.com/p/...）通过 html[data-zhihu-e-article-page] 套用「与回答页一致」的居中单栏白卡片布局
    const applyPageAttrs = function () {
        if (!document.documentElement) return false
        if (isCleanPage && isHomeFeed) document.documentElement.setAttribute('data-zhihu-e-home-feed', '')
        else document.documentElement.removeAttribute('data-zhihu-e-home-feed')
        if (isCleanPage && isQuestionPage) document.documentElement.setAttribute('data-zhihu-e-question-page', '')
        else document.documentElement.removeAttribute('data-zhihu-e-question-page')
        if (isCleanPage && isColumnPage) document.documentElement.setAttribute('data-zhihu-e-column-page', '')
        else document.documentElement.removeAttribute('data-zhihu-e-column-page')
        if (isCleanPage && isArticlePage) document.documentElement.setAttribute('data-zhihu-e-article-page', '')
        else document.documentElement.removeAttribute('data-zhihu-e-article-page')
        return true
    }
    let homeCleanStyle = document.getElementById('zhihu-e-home-clean')
    if (!isCleanPage) {
        if (homeCleanStyle) homeCleanStyle.remove()
        applyPageAttrs()
        return
    }
    applyPageAttrs()
    if (homeCleanStyle) return
    homeCleanStyle = document.createElement('style')
    homeCleanStyle.id = 'zhihu-e-home-clean'
    homeCleanStyle.textContent = `
  /* 1. 右侧边栏整列：创作中心、推荐关注、广告位、App 下载、页脚等 */
  [data-tshape-right-sidebar] {
    display: none !important;
  }

  /* 2. 左侧按钮栏：新版左侧导航栏（首页里除右侧栏外唯一的 <aside>） */
  aside:not([data-tshape-right-sidebar]) {
    display: none !important;
  }

  /* 3. 发布区卡片：提问题 / 写回答 / 写文章 / 发视频 */
  .WriteArea {
    display: none !important;
  }

  /* 4. 发布区上方的广告 Banner */
  .Pc-Business-Card-PcTopFeedBanner {
    display: none !important;
  }

  /* 5. 布局回收：把侧栏/导航让出的空间还给主栏 */
  :root {
    --sidenav-width: 0px !important;
    --right-sidebar-width: 0px !important;
    --tshape-page-min-width: 0px !important;
  }

  /* 922px 起把主栏固定为知乎标准宽 704px（原逻辑在 922–1241 会缩到 504px 或随视口变化） */
  @media (min-width: 922px) {
    :root {
      --container-main-column-width: 704px !important;
    }
  }


  /* 旧版（classic）布局：主栏原本靠左，去掉右侧栏后重新居中 */
  .Topstory-container {
    justify-content: center !important;
  }

  /* 首帧兜底：document-start 注入时 body 尚未解析出来，先把根元素底色铺上，避免白底闪一下 */
  html {
    background: #f4f4f4 !important;
  }

  body {
    font-family: PingFang SC,Arial,Helvetica Neue,Hiragino Sans GB W3,Source Han Sans SC,Noto Sans CJK SC,WenQuanYi Micro Hei,sans-serif !important;
    font-size: 1em !important;
    background: #f4f4f4 !important;
  }

  h2,
  .QuestionHeader-title {
    font-family: SF Pro, PingFang SC !important;
  /*  font-weight: bold; */
  }

  /* 邀请 */
  .QuestionInvitation {
    display: none !important;
  }

  div:has(> header[role="banner"]) { position: static !important; }
  div:has(> header[role="banner"]) + div { display: none !important; }
  .Topstory-mainColumnCard .Card:not(.Topstory-tabCard) {
    padding-left: 1em !important;
    padding-right: 1em !important;
  }
  .RichContent-cover {
    margin-top: .6em !important;
  }

  /* 首页信息流：撑出滚动条所需高度，避免滚动条在 start() 后突然出现导致整页横向跳动（由 html[data-zhihu-e-home-feed] 按路由开关） */
  html[data-zhihu-e-home-feed] .Topstory-container {
    min-height: 1500px !important;
  }

  /* 专栏页：顶栏已被改为随页面滚动（不再固定），原吸顶标签栏「专栏介绍 / 已更内容」仍按 top: 52px
     给固定顶栏留位，滚动时会悬在页面中上部遮住正文。由 JS 标记 data-zhihu-e-column-tabs 并计算
     --zhihu-e-column-tabs-offset（把原先被顶栏遮住的顶部占位条一起移出视口），让标签栏紧贴视口顶部 */
  html[data-zhihu-e-column-page] [data-zhihu-e-column-tabs] {
    top: var(--zhihu-e-column-tabs-offset, 0px) !important;
  }

  /* ================= 问题页 / 回答页：与首页一致的精简单栏 =================
     首页清理后是「灰底 + 居中 704px 单栏 + 白色卡片 + 无侧栏」。
     问题页虽然同样命中了上面的隐藏侧栏和 CSS 变量重置，但新版知乎问题页
     （.QuestionPage）内部仍保留 1104/1184px 宽容器与 40/80px 固定留白，
     主栏偏左且窄屏溢出。这里只针对问题页/回答页（html[data-zhihu-e-question-page]）
     把主栏限宽 704px 并居中，内层容器随主栏宽度自适应，并把头部与回答统一成白色卡片。 */

  /* 1. 外层的居中与 704px 列宽由上面的 --sidenav-width / --right-sidebar-width /
        --container-main-column-width 变量重置完成（主栏容器 css-t9zu9r 会像首页一样
        自动变为 864px 并居中），这里只让 main 及其内层容器吃满该宽度。 */
  html[data-zhihu-e-question-page] main.App-main,
  html[data-zhihu-e-question-page] main.App-main > div {
    width: 100% !important;
    max-width: 100% !important;
    min-width: 0 !important;
    box-sizing: border-box !important;
  }

  /* 2. 单栏居中：704px 内容 + 两侧各 16px 呼吸边距（外层层宽由上面的
        --container-main-column-width: 704px 决定，与首页一致；内层不再写死 1104px） */
  html[data-zhihu-e-question-page] .QuestionPage {
    width: 100% !important;
    max-width: 736px !important;
    min-width: 0 !important;
    margin: 0 auto !important;
    padding: 0 16px !important;
    box-sizing: border-box !important;
  }
  html[data-zhihu-e-question-page] .QuestionPage > div {
    width: 100% !important;
    max-width: 100% !important;
    min-width: 0 !important;
    box-sizing: border-box !important;
  }

  /* 3. 去掉旧版问题页内层的固定留白（.css-1wzzhmc 的 40/80px 左右 padding），主栏随容器自适应 */
  html[data-zhihu-e-question-page] .QuestionPage div:has(> .Question-mainColumn),
  html[data-zhihu-e-question-page] .QuestionPage div:has(> .ListShortcut) {
    width: 100% !important;
    max-width: 100% !important;
    padding-left: 0 !important;
    padding-right: 0 !important;
  }
  html[data-zhihu-e-question-page] .QuestionPage .Question-sideColumn {
    display: none !important;
  }
  html[data-zhihu-e-question-page] .QuestionPage .Question-mainColumn,
  html[data-zhihu-e-question-page] .QuestionPage .ListShortcut,
  html[data-zhihu-e-question-page] .QuestionPage .List,
  html[data-zhihu-e-question-page] .QuestionPage .Card.ViewAll,
  html[data-zhihu-e-question-page] .QuestionPage .Card.AnswerCard {
    width: 100% !important;
    max-width: 100% !important;
    min-width: 0 !important;
    box-sizing: border-box !important;
  }

  /* 4. 问题头部 → 白色卡片（对齐首页信息流卡片：上下 20px、左右 1em、白底直角） */
  html[data-zhihu-e-question-page] .QuestionPage > div:has(h1) {
    margin: 0 0 10px !important;
    padding: 20px 1em !important;
    background: #fff !important;
    border-radius: 0 !important;
  }

  /* 5. 「查看全部回答」横条 */
  html[data-zhihu-e-question-page] .QuestionPage .Card.ViewAll {
    padding-left: 1em !important;
    padding-right: 1em !important;
    border-radius: 0 !important;
  }

  /* 6. 知乎原生用 .Card.AnswersNavWrapper / .Card.MoreAnswers 把整列回答包成一张白底大卡片，
        这里让外层卡片透明，改由下面的「列表标题 + 每一篇回答」各自作为白卡片，卡片间露出灰底 */
  html[data-zhihu-e-question-page] .QuestionPage .Card.AnswersNavWrapper,
  html[data-zhihu-e-question-page] .QuestionPage .Card.MoreAnswers {
    background: transparent !important;
    box-shadow: none !important;
    border-radius: 0 !important;
  }

  /* 7. 回答列表标题（「15 个回答 · 默认排序」/「更多回答」）也做成白卡片条 */
  html[data-zhihu-e-question-page] .QuestionPage .Question-mainColumn .List-header {
    margin-bottom: 10px !important;
    padding-left: 1em !important;
    padding-right: 1em !important;
    background: #fff !important;
    border-radius: 0 !important;
    box-sizing: border-box !important;
  }

  /* 8. 高亮回答卡片（.Card.AnswerCard）：补 1em 左右内边距，与首页卡片一致 */
  html[data-zhihu-e-question-page] .QuestionPage .Card.AnswerCard {
    padding-left: 1em !important;
    padding-right: 1em !important;
    border-radius: 0 !important;
  }

  /* 9. 「更多回答」/ 问题页正文中的每一篇回答：灰底上的独立白卡片（上下 20px、左右 1em、间隔 10px） */
  html[data-zhihu-e-question-page] .QuestionPage .Question-mainColumn .List .List-item {
    width: 100% !important;
    margin-bottom: 10px !important;
    padding: 20px 1em !important;
    background: #fff !important;
    border-radius: 0 !important;
    box-sizing: border-box !important;
  }

  /* 10. 长回答展开后底部吸附的操作条（.RichContent-actions.is-fixed）：
         知乎 JS 用「内容区左边界」设置内联 left（卡片左沿 + 1em），而宽度被知乎自身的
         .RichContent-actions.is-fixed 规则（width: var(--container-main-column-width) !important）
         强制为 704px（等于卡片外宽）；卡片加了 1em 左右内边距后，操作条会左端内缩 1em、
         右端超出卡片 1em。这里把它左移 1em 并补回左右 1em 内边距，使其外沿与卡片对齐、
         内部按钮仍与正文左边界对齐。 */
  html[data-zhihu-e-question-page] .QuestionPage .RichContent-actions.is-fixed {
    margin-left: -1em !important;
    padding-left: 1em !important;
    padding-right: 1em !important;
  }

  /* ================= 专栏文章页（zhuanlan.zhihu.com/p/...）：与回答页一致的精简单栏 =================
     外层（隐藏左右侧栏、重置 CSS 变量、顶栏随页面滚动、灰底等）沿用上面的通用规则；
     这里再把文章页原来的白色大底板拆成「704px 居中列 + 灰底上的独立白卡片」，
     卡片内边距、间距与问题页 / 回答页保持一致。 */

  /* 1. 主内容外层改为自适应并去掉 80px 固定留白；原整列白色大底板改为透明，露出灰底 */
  html[data-zhihu-e-article-page] main.App-main,
  html[data-zhihu-e-article-page] .Post-content,
  html[data-zhihu-e-article-page] .Post-content > div:has(> [data-tshape-right-sidebar]),
  html[data-zhihu-e-article-page] .Post-content div:has(> div > .Post-Main) {
    width: 100% !important;
    max-width: 100% !important;
    min-width: 0 !important;
    box-sizing: border-box !important;
  }
  html[data-zhihu-e-article-page] .Post-content div:has(> div > .Post-Main) {
    padding: 0 !important;
    background: transparent !important;
  }
  html[data-zhihu-e-article-page] .Post-content > div:has(> [data-tshape-right-sidebar]) {
    display: block !important;
  }
  /* 顶栏不再固定后，文章吸顶标题条（若出现）改贴视口顶部（原 top: 58px 是给固定顶栏留位） */
  html[data-zhihu-e-article-page] .Post-content > div:has(+ div .Post-Main) {
    top: 0px !important;
  }
  /* 隐藏文章滚动后出现的吸顶迷你标题栏（.ColumnPageHeader，原生按内容+右侧栏整宽定位，会横跨到栏外；
     回答页没有这条栏，统一去掉更简洁） */
  html[data-zhihu-e-article-page] .ColumnPageHeader {
    display: none !important;
  }

  /* 2. 文章主体列（封面 / 正文 / 评论）与推荐阅读：704px 内容 + 两侧各 16px 边距，与问题页一致 */
  html[data-zhihu-e-article-page] .Post-content div:has(> article.Post-Main) {
    width: 100% !important;
    max-width: 736px !important;
    min-width: 0 !important;
    margin: 0 auto !important;
    padding: 10px 16px 0 !important;
    box-sizing: border-box !important;
  }
  html[data-zhihu-e-article-page] .Recommendations-Main {
    width: 100% !important;
    max-width: 736px !important;
    margin: 0 auto !important;
    padding: 0 16px 24px !important;
    box-sizing: border-box !important;
  }

  /* 3. 顶部封面大图：不套卡片底（透明、无内边距），直接与文章白色大卡片严格同宽（704px，窄屏随列宽自适应；
        知乎原生给封面容器设了 max-width: 690px，这里一并解除） */
  html[data-zhihu-e-article-page] div:has(> article.Post-Main) > div:first-child {
    width: 100% !important;
    max-width: 100% !important;
    margin: 0 0 10px !important;
    padding: 0 !important;
    background: transparent !important;
    border-radius: 0 !important;
    box-sizing: border-box !important;
  }
  html[data-zhihu-e-article-page] div:has(> article.Post-Main) > div:first-child > div {
    width: 100% !important;
    max-width: 100% !important;
  }
  html[data-zhihu-e-article-page] div:has(> article.Post-Main) > div:first-child img {
    max-width: 100% !important;
  }

  /* 4. 文章卡片：标题 + 作者 + 正文 + 所属专题 + 时间 / 话题 / 底部操作栏，统一在一张白色卡片中 */
  html[data-zhihu-e-article-page] article.Post-Main {
    width: 100% !important;
    max-width: 100% !important;
    margin: 0 0 10px !important;
    padding: 20px 1em !important;
    background: #fff !important;
    border-radius: 0 !important;
    box-sizing: border-box !important;
  }
  html[data-zhihu-e-article-page] article.Post-Main > header,
  html[data-zhihu-e-article-page] article.Post-Main > div {
    max-width: 100% !important;
    box-sizing: border-box !important;
  }
  html[data-zhihu-e-article-page] article.Post-Main .Post-Title {
    font-family: SF Pro, PingFang SC !important;
  }
  html[data-zhihu-e-article-page] article.Post-Main .Post-RichTextContainer,
  html[data-zhihu-e-article-page] article.Post-Main .RichText {
    width: 100% !important;
    max-width: 100% !important;
  }

  /* 5. 文章底部评论区 → 白色卡片 */
  html[data-zhihu-e-article-page] article.Post-Main + div {
    width: 100% !important;
    margin: 0 0 10px !important;
    padding: 20px 1em !important;
    background: #fff !important;
    border-radius: 0 !important;
    box-sizing: border-box !important;
  }
  html[data-zhihu-e-article-page] article.Post-Main + div .Comments-container {
    width: 100% !important;
    max-width: 100% !important;
  }

  /* 6. 推荐阅读：标题 + 三张白底直角卡片，宽度与正文列一致（隐藏左右翻页箭头，三张卡片三等分） */
  html[data-zhihu-e-article-page] .Recommendations-Main .BlockTitle {
    margin: 0 0 10px !important;
    padding: 0 !important;
  }
  html[data-zhihu-e-article-page] .Recommendations-List {
    width: 100% !important;
    margin: 0 !important;
    display: flex !important;
    justify-content: flex-start !important;
    gap: 10px !important;
    box-sizing: border-box !important;
  }
  html[data-zhihu-e-article-page] .Recommendations-List .PagingButton {
    display: none !important;
  }
  html[data-zhihu-e-article-page] .Recommendations-List .PostItem {
    flex: 1 1 0 !important;
    width: auto !important;
    min-width: 0 !important;
    margin: 0 !important;
    background: #fff !important;
    border-radius: 0 !important;
    box-sizing: border-box !important;
  }

  /* 7. 文章阅读时底部吸附操作条：知乎 JS 用「正文内容区左边界」写入内联 left / width，不随窗口尺寸可靠更新；
     由 JS（syncArticleLayout）按文章卡片的实际位置 / 宽度写入 CSS 变量，这里让操作条外沿与文章卡片对齐、
     内部按钮仍与正文左边界对齐（与问题页的吸附操作条处理一致） */
  html[data-zhihu-e-article-page][data-zhihu-e-article-layout] .RichContent-actions.is-fixed {
    left: var(--zhihu-e-article-left) !important;
    width: var(--zhihu-e-article-width) !important;
    padding-left: 1em !important;
    padding-right: 1em !important;
    box-sizing: border-box !important;
  }
`
    let parent = document.head || document.documentElement
    if (!parent) {
        // document-start 极早期 documentElement 尚未创建：用 MutationObserver 在文档可写的第一时间注入，避免白底/未清理的首帧
        const readyObserver = new MutationObserver(function () {
            const readyParent = document.head || document.documentElement
            if (!readyParent) return
            readyObserver.disconnect()
            applyPageAttrs()
            if (!document.getElementById('zhihu-e-home-clean')) readyParent.appendChild(homeCleanStyle)
        })
        readyObserver.observe(document, { childList: true, subtree: true })
        return
    }
    parent.appendChild(homeCleanStyle)
}
window.addEventListener('urlchange', injectHomeCleanStyle)
injectHomeCleanStyle()


// 全站通用清理样式（www.zhihu.com 与 zhuanlan.zhihu.com 都生效；@run-at document-start 首帧注入，避免闪烁）
function injectExtraCleanStyle() {
    if (document.getElementById('zhihu-e-extra-clean')) return
    const style = document.createElement('style')
    style.id = 'zhihu-e-extra-clean'
    style.textContent = `
  /* 顶栏搜索框：亮蓝色边框改为低可见度浅灰（悬停/聚焦也不再变蓝）；
     放大镜按钮图标变浅；搜索提示词/默认搜索词以浅灰色显示（「净化搜索热门」开启时仍由 JS 清空 placeholder） */
  .SearchBar .SearchBar-input,
  .SearchBar .SearchBar-input:hover,
  .SearchBar .SearchBar-input:focus,
  .SearchBar .SearchBar-input:focus-within {
    border-color: #e6e6e6 !important;
    outline: none !important;
    box-shadow: none !important;
  }
  .SearchBar .SearchBar-input input,
  .SearchBar .SearchBar-input input:hover,
  .SearchBar .SearchBar-input input:focus {
    outline: none !important;
    box-shadow: none !important;
  }
  .SearchBar .SearchBar-input input::placeholder {
    color: #b8bcc4 !important;
    opacity: 1 !important;
  }
  .SearchBar .SearchBar-searchButton,
  .SearchBar .SearchBar-searchButton:hover,
  .SearchBar .SearchBar-searchButton:focus {
    color: #c0c4cc !important;
  }
  .SearchBar .SearchBar-searchButton svg,
  .SearchBar .SearchBar-searchIcon {
    color: #c0c4cc !important;
    fill: currentColor !important;
  }

  /* 选中文字后弹出的划词工具条（复制 / 喜欢 / 评论 / AI 解释）：
     结构兜底用 CSS 直接隐藏，JS 还会给识别到的浮层加上 data-zhihu-e-selection-popup 属性 */
  body > div:not(#root):has(svg.ZDI--Repeat24):has(svg.ZDI--Heart24):has(svg.ZDI--ChatBubble24),
  [data-zhihu-e-selection-popup] {
    display: none !important;
  }

  /* 用户标注 / 划线：去掉虚线下划线、评论小气泡与点击交互（知乎目前使用 1px dashed 下边框） */
  .highlight-wrap,
  .highlight-wrap.other,
  .highlight-wrap.has-comments,
  [data-highlight-id] {
    border: 0 !important;
    border-bottom: 0 !important;
    outline: none !important;
    background: transparent !important;
    background-image: none !important;
    box-shadow: none !important;
    padding-bottom: 0 !important;
    text-decoration: none !important;
    cursor: text !important;
    pointer-events: none !important;
  }
  .highlight-wrap::before,
  .highlight-wrap::after,
  .highlight-wrap.has-comments::after,
  [data-highlight-id]::before,
  [data-highlight-id]::after {
    content: none !important;
    display: none !important;
  }
`
    const parent = document.head || document.documentElement
    if (parent) {
        parent.appendChild(style)
    } else {
        const readyObserver = new MutationObserver(function () {
            const readyParent = document.head || document.documentElement
            if (!readyParent) return
            readyObserver.disconnect()
            if (!document.getElementById('zhihu-e-extra-clean')) readyParent.appendChild(style)
        })
        readyObserver.observe(document, { childList: true, subtree: true })
    }
}
injectExtraCleanStyle()


// 自定义 urlchange 事件（用来监听 URL 变化）
function addUrlChangeEvent() {
    history.pushState = ( f => function pushState(){
        var ret = f.apply(this, arguments);
        window.dispatchEvent(new Event('pushstate'));
        window.dispatchEvent(new Event('urlchange'));
        return ret;
    })(history.pushState);

    history.replaceState = ( f => function replaceState(){
        var ret = f.apply(this, arguments);
        window.dispatchEvent(new Event('replacestate'));
        window.dispatchEvent(new Event('urlchange'));
        return ret;
    })(history.replaceState);

    window.addEventListener('popstate',()=>{
        window.dispatchEvent(new Event('urlchange'))
    });
}


function getXpath(xpath, contextNode, doc = document) {
    contextNode = contextNode || doc;
    try {
        const result = doc.evaluate(xpath, contextNode, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null);
        // 应该总是返回一个元素节点
        return result.singleNodeValue && result.singleNodeValue.nodeType === 1 && result.singleNodeValue;
    } catch (err) {
        throw new Error(`无效 Xpath: ${xpath}`);
    }
}



// [完整显示时间 + 置顶显示时间] 功能修改自：https://greasyfork.org/scripts/402808（从 JQuery 改为原生 JavaScript，且精简、优化了代码）
// 完整显示时间 + 置顶显示时间
function topTime_(css, classs) {
    document.querySelectorAll(css).forEach(function(_this) {
        let t = _this.querySelector('.ContentItem-time'); if (!t) return
        if (!(t.classList.contains('full')) && t.querySelector('a') && t.querySelector('a').textContent != null) {
            // 完整显示时间
            topTime_allTime(t)
            // 发布时间置顶
            topTime_publishTop(t, _this, classs)
        }
    });
}


// 完整显示时间 + 置顶显示时间 - 文章
function topTime_post() {
    let t = document.querySelector('.ContentItem-time:not(.xiu-time)'); if (!t) return
    // 完整显示时间
    if (t.textContent.indexOf('编辑于') > -1 && !(t.classList.contains('xiu-time'))) {
        let tt = t.textContent;
        t.click();
        t.textContent = (t.textContent + ' ，' + tt)
        t.classList.add('xiu-time');
    }

    // 置顶显示时间
    if (menu_value('menu_publishTop') && !(document.querySelector('.Post-Header > .ContentItem-time')) && !(document.querySelector('.ContentItem-meta > .ContentItem-time'))) {
        let temp_time = t.cloneNode(true);
        temp_time.style.padding = '0px';
        document.querySelector('.Post-Header').insertAdjacentElement('beforeEnd', temp_time);
    }
}


// 完整显示时间
function topTime_allTime(t) {
    if (t.textContent.indexOf('发布于') > -1 && t.textContent.indexOf('编辑于') == -1) {
        t.querySelector('a').textContent = (t.querySelector('a').dataset.tooltip);
        t.classList.add('full');
    } else if (t.textContent.indexOf('发布于') == -1 && t.textContent.indexOf('编辑于') > -1) {
        t.querySelector('a').textContent = (t.querySelector('a').dataset.tooltip) + ' ，' + (t.querySelector('a').textContent);
        t.classList.add('full');
    }
}


// 置顶显示时间
function topTime_publishTop(t, _this, _class) {
    if (!menu_value('menu_publishTop')) return
    if (!t.parentNode.classList.contains(_class)) {
        let temp_time = t.cloneNode(true);
        temp_time.style.padding = '0px';
        // 对于较短的回答，隐藏回答底部的时间
        if (_this.offsetHeight < 600) t.style.display = 'none';
        _this.querySelector('.' + _class).insertAdjacentElement('beforeEnd', temp_time);
    }
}


// 问题创建时间
function question_time() {
    if (!(document.querySelector('.QuestionPage .QuestionHeader-side .QuestionTime-xiu'))) {
        document.querySelector('.QuestionPage .QuestionHeader-side').insertAdjacentHTML('beforeEnd', '<div class="QuestionTime-xiu" style="color: #9098ac; margin-top: 5px; font-size: 13px; font-style: italic;"><p>创建时间：' + getUTC8(new Date(document.querySelector('.QuestionPage > meta[itemprop=dateCreated]').content)) + '</p><p>最后编辑：' + getUTC8(new Date(document.querySelector('.QuestionPage > meta[itemprop=dateModified]').content)) + '</p></div>');
    }
}


// UTC 标准时转 UTC+8 北京时间，修改自：https://greasyfork.org/zh-CN/scripts/402808（精简）
function getUTC8(t) {
    return (t.getFullYear() + '-' + (((t.getMonth() + 1) < 10) ? ('0' + (t.getMonth() + 1)) : (t.getMonth() + 1)) + '-' + ((t.getDate() < 10) ? ('0' + t.getDate()) : t.getDate()) + '\xa0\xa0' + ((t.getHours() < 10) ? ('0' + t.getHours()) : t.getHours()) + ':' + ((t.getMinutes() < 10) ? ('0' + t.getMinutes()) : t.getMinutes()) + ':' + ((t.getSeconds() < 10) ? ('0' + t.getSeconds()) : t.getSeconds()));
}


// 默认高清原图（无水印）
function originalPic(){
    document.querySelectorAll('img[data-original][data-original-token][data-lazy-status]:not([data-original-xiu]):not(.comment_sticker):not(.Avatar)').forEach(function(one){one.src = 'https://' + one.dataset.original.split('/')[2] + '/' + one.dataset.originalToken + '.webp'; one.dataset.originalXiu = 'true';});
}


// 默认站外直链，修改自：https://greasyfork.org/scripts/402808（从 JQuery 改为原生 JavaScript，且精简、优化了代码）
function directLink () {
    document.querySelectorAll('a.external[href*="link.zhihu.com/?target="], a.LinkCard[href*="link.zhihu.com/?target="]:not(.MCNLinkCard):not(.ZVideoLinkCard):not(.ADLinkCardContainer)').forEach(function (_this) {_this.href = decodeURIComponent(_this.href.substring(_this.href.indexOf('link.zhihu.com/?target=') + 23));});
}


// 等待 DOM 就绪（脚本 @run-at document-start 载入，清理样式已在顶层同步注入，其余依赖 DOM 的逻辑放到 DOMContentLoaded 之后）
function runWhenDomReady(fn) {
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', fn, { once: true });
    } else {
        fn();
    }
}
(function() {
    runWhenDomReady(function() {
    if (window.onurlchange === undefined) {addUrlChangeEvent();} // Tampermonkey v4.11 版本添加的 onurlchange 事件 grant，可以监控 pjax 等网页的 URL 变化

    removeLogin(); // 移除登录弹窗，Violentmonkey 不能延迟执行这个
    cleanTitles(); // 净化标题消息，不能延迟执行
    // DOM 已就绪（HTML 解析完成），各功能内部都是 Observer/轮询，无需再延迟 200ms 等元素出现
    start();

    function start(){
        cleanHighlightLink(); //                                               移除高亮链接
        originalPic();directLink(); // 先立即执行一次
        setInterval(originalPic,500); //                                       默认高清原图（无水印）
        setInterval(directLink, 500); //                                       默认站外直链
        removeSelectionPopup(); //                                             去掉选中文字后弹出的划词工具条
        fixColumnTabs(); //                                                    专栏页吸顶标签栏紧贴视口顶部
        syncArticleLayout(); //                                                专栏文章页底部吸附条与文章卡片对齐
        window.addEventListener('urlchange', function () { fixColumnTabs(); syncArticleLayout(); });
        window.addEventListener('resize', function () { fixColumnTabs(); syncArticleLayout(); });
        setInterval(function () { fixColumnTabs(); syncArticleLayout(); }, 800); // 路由切换 / 重渲染 / 窗口尺寸变化后补处理
        if (location.hostname != 'zhuanlan.zhihu.com') {
            if (location.pathname.indexOf('/column/') === -1) cleanSearch(); //净化搜索热门
            collapsedAnswer(); //                                              一键收起回答
        }
        blockKeywords('comment'); //                                           屏蔽指定关键词（评论）


        if (location.pathname.indexOf('question') > -1 && location.href.indexOf('/log') == -1) { //       回答页 //
            if (location.pathname.indexOf('waiting') == -1) {
                collapsedNowAnswer('.QuestionPage'); //                        收起当前回答
                collapsedNowAnswer('.QuestionPage>#AnswerFormPortalContainer+div>div:first-child'); //收起当前回答
                if (location.pathname.indexOf('answer') != -1) { // 将回答页的的查看全部回答选项去掉默认的点击事件改成静态链接，为了避免功能交叉混乱
                    document.querySelectorAll('div.Card.ViewAll>a').forEach((a)=>{a.outerHTML = a.outerHTML;})
                }
                blockUsers('question'); //                                     屏蔽指定用户
                defaultCollapsedAnswer(); //                                   默认收起回答
            }
            setInterval(function(){topTime_('.ContentItem.AnswerItem', 'ContentItem-meta')}, 300); // 置顶显示时间
            setTimeout(function(){question_time()}, 100); //问题创建时间

        } else if (location.pathname === '/search') { //          搜索结果页 //
            collapsedNowAnswer('main div'); //                                 收起当前回答
            collapsedNowAnswer('.Search-container'); //                        收起当前回答
            setInterval(function(){topTime_('.ContentItem.AnswerItem, .ContentItem.ArticleItem', 'SearchItem-meta')}, 300); // 置顶显示时间
            addToQuestion(); //                                                直达问题按钮
            blockUsers('search'); //                                           屏蔽指定用户
            blockKeywords('search'); //                                        屏蔽指定关键词


        } else if (location.pathname.indexOf('/topic/') > -1) { //   话题页 //
            if (location.pathname.indexOf('/hot') > -1 || location.href.indexOf('/top-answers') > -1) { // 仅限 [讨论] [精华]
                collapsedNowAnswer('main.App-main'); //                        收起当前回答
                setInterval(function(){topTime_('.ContentItem.AnswerItem, .ContentItem.ArticleItem', 'ContentItem-meta')}, 300); // 置顶显示时间
                addToQuestion(); //                                            直达问题按钮
                blockUsers('topic'); //                                        屏蔽指定用户
                blockKeywords('topic'); //                                     屏蔽指定关键词
            }

        } else if (location.hostname === 'zhuanlan.zhihu.com'){ //    文章 //
            setTimeout(topTime_post, 300); //                                  置顶显示时间
            blockUsers(); //                                                   屏蔽指定用户


        } else if (location.pathname.indexOf('/column/') > -1) { //    专栏 //
            setTimeout(function(){
                collapsedAnswer(); //                                          一键收起回答
                collapsedNowAnswer('main div'); //                              收起当前回答
                setInterval(function(){topTime_('.ContentItem.AnswerItem, .ContentItem.ArticleItem', 'ContentItem-meta')}, 300); // 置顶显示时间
                blockUsers(); //                                               屏蔽指定用户
            }, 300);


        } else if (location.pathname.indexOf('/people/') > -1 || location.href.indexOf('org') > -1) { // 用户主页 //
            if (location.pathname.split('/').length === 3) addToQuestion(); // 直达问题按钮
            collapsedNowAnswer('main div'); //                                 收起当前回答
            collapsedNowAnswer('.Profile-main'); //                            收起当前回答
            setInterval(function(){topTime_('.ContentItem.AnswerItem, .ContentItem.ArticleItem', 'ContentItem-meta')}, 300); // 置顶显示时间
            blockUsers('people'); //                                           屏蔽指定用户
            blockKeywords('people'); //                                        屏蔽指定关键词


        } else if (location.pathname.indexOf('/collection/') > -1) { // 收藏夹 //
            addToQuestion(); //                                                直达问题按钮
            collapsedNowAnswer('main'); //                                     收起当前回答
            collapsedNowAnswer('.CollectionsDetailPage'); //                   收起当前回答
            setInterval(function(){topTime_('.ContentItem.AnswerItem, .ContentItem.ArticleItem', 'ContentItem-meta')}, 300); // 置顶显示时间
            blockKeywords('collection'); //                                    屏蔽指定关键词

        } else if (location.pathname.indexOf('/pin/') > -1) { // 想法 //
            setInterval(function(){topTime_('.ContentItem.PinItem', 'ContentItem-meta')}, 300); // 置顶显示时间

        } else if (['/','/hot','/follow','/column-square','/ring-feeds'].indexOf(location.pathname) !== -1) { //    首页 //
            // 首页信息流的滚动条高度（min-height: 1500px）已在 injectHomeCleanStyle() 的首屏样式里通过 html[data-zhihu-e-home-feed] 提前生效

            collapsedNowAnswer('.App-main .Topstory'); //                      收起当前回答
            collapsedNowAnswer('.App-main .Topstory-container'); //            收起当前回答
            if (location.pathname !== '/column-square'){ // 不是首页 - 专栏时
                setInterval(function(){topTime_('.TopstoryItem', 'ContentItem-meta')}, 300); // 置顶显示时间
                addToQuestion(); //                                            直达问题按钮
                if (location.pathname == '/') { // 推荐
                    blockUsers('index'); //                                    屏蔽指定用户
                    blockKeywords('index'); //                                 屏蔽指定关键词
                } else if (location.pathname == '/hot') { // 热榜
                    blockKeywords('index'); //                                 屏蔽指定关键词
                } else if (location.pathname == '/follow') { // 关注
                    blockUsers('follow'); //                                   屏蔽指定用户
                    blockKeywords('follow'); //                                屏蔽指定关键词
                }
            }
        }
    }
    });
})();
