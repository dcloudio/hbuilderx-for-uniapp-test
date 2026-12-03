const fs = require('fs');
const path = require('path');

function escapeHtml(value) {
    return String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
};

function formatDuration(milliseconds) {
    if (!Number.isFinite(milliseconds) || milliseconds < 0) return '-';
    if (milliseconds < 1000) return `${milliseconds} ms`;
    return `${(milliseconds / 1000).toFixed(2)} s`;
};

function getStatusText(status) {
    const statusText = {
        passed: '通过',
        failed: '失败',
        pending: '跳过',
        skipped: '跳过',
        todo: '待办'
    };
    return statusText[status] || status || '未知';
};

function renderAssertion(assertion) {
    const status = assertion.status || 'unknown';
    const failureMessages = Array.isArray(assertion.failureMessages) ? assertion.failureMessages : [];
    const failureHtml = failureMessages.length > 0
        ? `<pre class="failure-message">${escapeHtml(failureMessages.join('\n\n'))}</pre>`
        : '';

    return `<div class="assertion assertion-${escapeHtml(status)}">
        <span class="status-dot"></span>
        <div class="assertion-content">
            <div class="assertion-title">${escapeHtml(assertion.title || assertion.fullName || '未命名测试')}</div>
            <div class="assertion-meta">${escapeHtml(getStatusText(status))}${assertion.duration != null ? ` · ${escapeHtml(formatDuration(assertion.duration))}` : ''}</div>
            ${failureHtml}
        </div>
    </div>`;
};

function renderSuite(testResult) {
    const assertions = Array.isArray(testResult.assertionResults) ? testResult.assertionResults : [];
    const failedAssertions = assertions.filter(item => item.status === 'failed').length;
    const status = testResult.status || (failedAssertions > 0 ? 'failed' : 'unknown');
    const duration = Number(testResult.endTime) - Number(testResult.startTime);
    const suiteMessage = testResult.message
        ? `<pre class="failure-message suite-message">${escapeHtml(testResult.message)}</pre>`
        : '';

    return `<details class="suite suite-${escapeHtml(status)}" data-status="${escapeHtml(status)}"${status === 'failed' ? ' open' : ''}>
        <summary>
            <span class="suite-status">${escapeHtml(getStatusText(status))}</span>
            <span class="suite-name">${escapeHtml(testResult.name || '未命名测试套件')}</span>
            <span class="suite-meta">${assertions.length} 项 · ${escapeHtml(formatDuration(duration))}</span>
        </summary>
        <div class="suite-body">
            ${assertions.map(renderAssertion).join('') || '<div class="empty">没有断言结果</div>'}
            ${suiteMessage}
        </div>
    </details>`;
};

function renderHtml(report, jsonFile) {
    const testResults = Array.isArray(report.testResults) ? report.testResults : [];
    const totalTests = Number(report.numTotalTests) || 0;
    const passedTests = Number(report.numPassedTests) || 0;
    const failedTests = Number(report.numFailedTests) || 0;
    const pendingTests = Number(report.numPendingTests) || 0;
    const todoTests = Number(report.numTodoTests) || 0;
    const startTime = Number(report.startTime);
    const endTime = testResults.reduce((latest, item) => Math.max(latest, Number(item.endTime) || 0), startTime || 0);
    const duration = startTime ? endTime - startTime : NaN;
    const success = report.success === true;
    const platform = path.basename(path.dirname(jsonFile));
    const generatedAt = new Date().toLocaleString('zh-CN', { hour12: false });
    const startedAt = startTime ? new Date(startTime).toLocaleString('zh-CN', { hour12: false }) : '-';
    const passRate = totalTests > 0 ? `${((passedTests / totalTests) * 100).toFixed(1)}%` : '0%';

    return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>uni-app 自动化测试报告</title>
    <style>
        :root { color-scheme: light; --bg: #f5f7fb; --surface: #fff; --text: #172033; --muted: #687386; --line: #e4e9f1; --pass: #16855b; --pass-bg: #e9f7f1; --fail: #c53d4c; --fail-bg: #fff0f1; --pending: #a56a00; --pending-bg: #fff7e5; }
        * { box-sizing: border-box; }
        body { margin: 0; background: var(--bg); color: var(--text); font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Microsoft YaHei", sans-serif; }
        .page { width: min(1120px, calc(100% - 32px)); margin: 36px auto 64px; }
        .hero { padding: 30px; border-radius: 18px; color: #fff; background: ${success ? 'linear-gradient(135deg, #126c4c, #21a273)' : 'linear-gradient(135deg, #892b39, #d64b59)'}; box-shadow: 0 16px 42px rgba(29, 45, 73, .16); }
        .eyebrow { margin: 0 0 8px; font-size: 13px; letter-spacing: .12em; opacity: .78; text-transform: uppercase; }
        h1 { margin: 0; font-size: clamp(26px, 5vw, 42px); line-height: 1.2; }
        .hero-meta { display: flex; flex-wrap: wrap; gap: 10px 22px; margin-top: 18px; font-size: 14px; opacity: .9; }
        .summary { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 14px; margin: 20px 0 30px; }
        .card { padding: 20px; border: 1px solid var(--line); border-radius: 14px; background: var(--surface); box-shadow: 0 6px 22px rgba(30, 48, 76, .05); }
        .card-label { color: var(--muted); font-size: 13px; }
        .card-value { margin-top: 8px; font-size: 28px; font-weight: 700; }
        .card-pass .card-value { color: var(--pass); }
        .card-fail .card-value { color: var(--fail); }
        .card-pending .card-value { color: var(--pending); }
        .section-header { display: flex; align-items: end; justify-content: space-between; gap: 16px; margin-bottom: 12px; }
        .section-actions { display: flex; align-items: center; gap: 12px; }
        .filters { display: inline-flex; padding: 3px; border: 1px solid var(--line); border-radius: 10px; background: #edf1f6; }
        .filter-button { min-width: 72px; padding: 7px 12px; border: 0; border-radius: 7px; color: var(--muted); background: transparent; cursor: pointer; font: inherit; font-size: 13px; font-weight: 600; }
        .filter-button:hover { color: var(--text); }
        .filter-button.active { color: var(--text); background: var(--surface); box-shadow: 0 2px 7px rgba(30, 48, 76, .12); }
        .filter-button[data-filter="failed"].active { color: var(--fail); }
        h2 { margin: 0; font-size: 20px; }
        .section-hint { color: var(--muted); font-size: 13px; }
        .filter-empty { display: none; padding: 28px; border: 1px dashed var(--line); border-radius: 12px; color: var(--muted); background: var(--surface); text-align: center; }
        .suite { margin-bottom: 10px; overflow: hidden; border: 1px solid var(--line); border-radius: 12px; background: var(--surface); }
        .suite[open] { box-shadow: 0 8px 24px rgba(30, 48, 76, .06); }
        summary { display: grid; grid-template-columns: 62px minmax(0, 1fr) auto; align-items: center; gap: 14px; padding: 16px 18px; cursor: pointer; list-style: none; }
        summary::-webkit-details-marker { display: none; }
        .suite-status { padding: 4px 8px; border-radius: 999px; color: var(--pass); background: var(--pass-bg); text-align: center; font-size: 12px; font-weight: 700; }
        .suite-failed .suite-status { color: var(--fail); background: var(--fail-bg); }
        .suite-name { overflow: hidden; font-size: 14px; font-weight: 600; text-overflow: ellipsis; white-space: nowrap; }
        .suite-meta { color: var(--muted); font-size: 12px; }
        .suite-body { padding: 0 18px 18px; border-top: 1px solid var(--line); }
        .assertion { display: flex; gap: 12px; padding: 14px 4px; border-bottom: 1px solid var(--line); }
        .assertion:last-child { border-bottom: 0; }
        .status-dot { flex: 0 0 auto; width: 9px; height: 9px; margin-top: 6px; border-radius: 50%; background: var(--muted); }
        .assertion-passed .status-dot { background: var(--pass); }
        .assertion-failed .status-dot { background: var(--fail); }
        .assertion-pending .status-dot, .assertion-skipped .status-dot, .assertion-todo .status-dot { background: var(--pending); }
        .assertion-content { min-width: 0; flex: 1; }
        .assertion-title { font-size: 14px; line-height: 1.55; }
        .assertion-meta { margin-top: 3px; color: var(--muted); font-size: 12px; }
        .failure-message { max-height: 420px; margin: 12px 0 0; padding: 14px; overflow: auto; border: 1px solid #f1c9ce; border-radius: 8px; color: #772532; background: #fff7f8; font: 12px/1.6 SFMono-Regular, Consolas, "Liberation Mono", monospace; white-space: pre-wrap; word-break: break-word; }
        .suite-message { margin-bottom: 0; }
        .empty { padding: 18px 4px 0; color: var(--muted); }
        .source { margin-top: 24px; color: var(--muted); font-size: 12px; word-break: break-all; }
        @media (max-width: 760px) { .page { width: min(100% - 20px, 1120px); margin-top: 10px; } .hero { padding: 22px; border-radius: 14px; } .summary { grid-template-columns: repeat(2, minmax(0, 1fr)); } .card:first-child { grid-column: span 2; } .section-header { align-items: stretch; flex-direction: column; } .section-actions { align-items: stretch; flex-direction: column-reverse; } .filters { display: flex; } .filter-button { flex: 1; } summary { grid-template-columns: 58px minmax(0, 1fr); gap: 10px; } .suite-meta { grid-column: 2; } }
    </style>
</head>
<body>
    <main class="page">
        <header class="hero">
            <p class="eyebrow">uni-app automated testing</p>
            <h1>${success ? '测试全部通过' : '测试存在失败项'}</h1>
            <div class="hero-meta"><span>平台：${escapeHtml(platform)}</span><span>开始：${escapeHtml(startedAt)}</span><span>耗时：${escapeHtml(formatDuration(duration))}</span><span>生成：${escapeHtml(generatedAt)}</span></div>
        </header>
        <section class="summary" aria-label="测试汇总">
            <div class="card"><div class="card-label">测试总数</div><div class="card-value">${totalTests}</div></div>
            <div class="card card-pass"><div class="card-label">通过</div><div class="card-value">${passedTests}</div></div>
            <div class="card card-fail"><div class="card-label">失败</div><div class="card-value">${failedTests}</div></div>
            <div class="card card-pending"><div class="card-label">跳过 / 待办</div><div class="card-value">${pendingTests + todoTests}</div></div>
            <div class="card"><div class="card-label">通过率</div><div class="card-value">${passRate}</div></div>
        </section>
        <section>
            <div class="section-header">
                <h2>测试套件</h2>
                <div class="section-actions">
                    <div class="section-hint" id="filter-result">显示 ${testResults.length} / 总计 ${testResults.length}</div>
                    <div class="filters" role="group" aria-label="测试套件筛选">
                        <button class="filter-button active" type="button" data-filter="all" aria-pressed="true">全部</button>
                        <button class="filter-button" type="button" data-filter="failed" aria-pressed="false">仅失败 (${Number(report.numFailedTestSuites) || 0})</button>
                    </div>
                </div>
            </div>
            <div id="suite-list">${testResults.map(renderSuite).join('') || '<div class="card empty">报告中没有测试套件</div>'}</div>
            <div class="filter-empty" id="filter-empty">没有失败的测试套件</div>
        </section>
        <div class="source">原始 JSON：${escapeHtml(jsonFile)}</div>
    </main>
    <script>
        const filterButtons = document.querySelectorAll('.filter-button');
        const suites = Array.from(document.querySelectorAll('.suite'));
        const filterResult = document.getElementById('filter-result');
        const filterEmpty = document.getElementById('filter-empty');

        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                const filter = button.dataset.filter;
                let visibleCount = 0;

                filterButtons.forEach(item => {
                    const active = item === button;
                    item.classList.toggle('active', active);
                    item.setAttribute('aria-pressed', String(active));
                });

                suites.forEach(suite => {
                    const visible = filter === 'all' || suite.dataset.status === filter;
                    suite.hidden = !visible;
                    if (visible) {
                        visibleCount += 1;
                        if (filter === 'failed') suite.open = true;
                    };
                });

                filterResult.textContent = '显示 ' + visibleCount + ' / 总计 ' + suites.length;
                filterEmpty.style.display = visibleCount === 0 ? 'block' : 'none';
            });
        });
    </script>
</body>
</html>`;
};

function generateHtmlReport(jsonFile) {
    const report = JSON.parse(fs.readFileSync(jsonFile, 'utf8'));
    const htmlFile = path.join(path.dirname(jsonFile), `${path.basename(jsonFile, path.extname(jsonFile))}.html`);
    fs.writeFileSync(htmlFile, renderHtml(report, jsonFile), 'utf8');
    return htmlFile;
};

module.exports = generateHtmlReport;
