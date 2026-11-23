(function () {
  "use strict";

  var main = document.querySelector(".app-main");
  var pathname = decodeURIComponent(location.pathname);
  var isListPage = /研学出行\.html$/i.test(pathname) || /\/$/.test(pathname) || /index\.html$/i.test(pathname);
  if (!main || !document.documentElement.dataset || !isListPage) {
    return;
  }

  var mount = main.firstElementChild;
  if (!mount || mount.children.length > 0) {
    return;
  }

  var rows = [
    {
      school: "中央民族大学附属中学贵阳学校",
      activity: "中央民族大学附属中学贵阳学校 高二年级社会实践活动",
      time: "2026-12-04 07:00:00",
      students: "475",
      company: "贵州龙行畅游旅游客运有限公司",
      status: "审核中",
      created: "2026-11-23 20:58:14"
    },
    {
      school: "中央民族大学附属中学贵阳学校",
      activity: "中央民族大学附属中学贵阳学校 高一年级社会实践活动",
      time: "2026-11-27 07:30:00",
      students: "623",
      company: "贵州龙行畅游旅游客运有限公司",
      status: "审核中",
      created: "2026-11-23 20:48:24"
    },
    {
      school: "中央民族大学附属中学贵阳学校",
      activity: "中央民族大学附属中学贵阳学校 初二年级社会实践活动",
      time: "2026-12-04 07:30:00",
      students: "523",
      company: "贵州龙行畅游旅游客运有限公司",
      status: "审核中",
      created: "2026-11-23 20:47:17"
    },
    {
      school: "中央民族大学附属中学贵阳学校",
      activity: "中央民族大学附属中学贵阳学校 初一年级社会实践活动",
      time: "2026-11-27 07:00:00",
      students: "530",
      company: "贵州龙行畅游旅游客运有限公司",
      status: "审核中",
      created: "2026-11-23 20:46:45"
    },
    {
      school: "清镇三联学校",
      activity: "研学实践活动",
      time: "2026-11-24 08:00:00",
      students: "330",
      company: "贵州龙行畅游旅游客运有限公司",
      status: "审核中",
      created: "2026-11-18 19:08:53"
    },
    {
      school: "清镇三联学校",
      activity: "研学实践活动",
      time: "2026-11-23 08:00:00",
      students: "579",
      company: "贵州龙行畅游旅游客运有限公司",
      status: "审核中",
      created: "2026-11-17 22:20:22"
    },
    {
      school: "清镇三联学校",
      activity: "研学实践活动",
      time: "2026-11-25 00:00:00",
      students: "760",
      company: "贵州龙行畅游旅游客运有限公司",
      status: "审核中",
      created: "2026-11-17 22:12:28"
    }
  ];

  var rowProfiles = [
    { grade: "高中二年级", teachers: "15" },
    { grade: "高中一年级", teachers: "20" },
    { grade: "初中二年级", teachers: "18" },
    { grade: "初中一年级", teachers: "18" },
    { grade: "小学五、六年级", teachers: "12" },
    { grade: "小学五、六年级", teachers: "20" },
    { grade: "小学五、六年级", teachers: "24" }
  ];

  rows.forEach(function (row, index) {
    row.id = index + 1;
    row.grade = rowProfiles[index].grade;
    row.teachers = rowProfiles[index].teachers;
    row.status = "审核中";
    row.audit = null;
    row.submitted = index === 0 ? "2026-11-23 21:06:38" : shiftDateTime(row.created, 8);
  });

  var style = document.createElement("style");
  style.textContent = [
    ".research-page{--research-primary:#2c5bff;--research-text:#303133;--research-muted:#606266;--research-light:#909399;--research-border:#e4e7ed;--research-line:#ebeef5;box-sizing:border-box;width:100%;min-width:0;padding:8px;font-family:\"PingFang SC\",\"Microsoft YaHei\",Arial,sans-serif;font-size:14px;color:var(--research-text)}",
    ".research-page *{box-sizing:border-box}",
    ".research-page [hidden]{display:none!important}",
    ".research-filter-card{background:#fff;border:1px solid var(--research-border);border-radius:4px;box-shadow:0 1px 3px rgba(0,0,0,.04);margin-bottom:10px}",
    ".research-filter-body{display:flex;align-items:center;flex-wrap:wrap;gap:16px 18px;padding:17px 20px}",
    ".research-field{display:flex;align-items:center;gap:12px;min-width:0}",
    ".research-field-label{flex:0 0 auto;color:var(--research-muted);font-size:14px;line-height:32px;white-space:nowrap}",
    ".research-control{position:relative;flex:0 0 auto}",
    ".research-input,.research-select{width:240px;height:32px;border:1px solid #dcdfe6;border-radius:4px;background:#fff;color:var(--research-text);font-family:inherit;font-size:14px;line-height:30px;outline:none;transition:border-color .2s,box-shadow .2s;padding:0 11px}",
    ".research-input::placeholder{color:#a8abb2}",
    ".research-input:hover,.research-select:hover{border-color:#c0c4cc}",
    ".research-input:focus,.research-select:focus{border-color:var(--research-primary);box-shadow:0 0 0 1px var(--research-primary) inset}",
    ".research-select{width:220px;appearance:none;-webkit-appearance:none;padding-right:34px;cursor:pointer;color:#a8abb2}",
    ".research-select.has-value{color:var(--research-text)}",
    ".research-select-arrow{position:absolute;right:11px;top:10px;width:12px;height:12px;color:#a8abb2;pointer-events:none}",
    ".research-actions{display:flex;align-items:center;gap:12px;margin-left:0}",
    ".research-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;height:32px;padding:0 15px;border-radius:4px;border:1px solid #dcdfe6;background:#fff;color:var(--research-muted);font-family:inherit;font-size:14px;cursor:pointer;white-space:nowrap;transition:all .2s}",
    ".research-btn:hover{color:var(--research-primary);border-color:#c6d4ff;background:#f5f8ff}",
    ".research-btn.primary{border-color:var(--research-primary);background:var(--research-primary);color:#fff}",
    ".research-btn.primary:hover{border-color:#416bff;background:#416bff;color:#fff}",
    ".research-btn svg{width:14px;height:14px;flex:0 0 auto}",
    ".research-list-card{background:#fff;border:1px solid var(--research-border);border-radius:4px;box-shadow:0 1px 3px rgba(0,0,0,.04);overflow:hidden}",
    ".research-list-toolbar{display:flex;align-items:center;justify-content:space-between;height:48px;padding:0 17px 0 20px;border-bottom:1px solid var(--research-line)}",
    ".research-tabs{display:flex;align-items:stretch;height:100%;gap:16px}",
    ".research-tab{position:relative;height:100%;padding:0 2px;border:0;background:transparent;color:var(--research-muted);font-family:inherit;font-size:14px;cursor:pointer;white-space:nowrap}",
    ".research-tab:hover{color:var(--research-primary)}",
    ".research-tab.is-active{color:var(--research-primary);font-weight:500}",
    ".research-tab.is-active::after{position:absolute;right:0;bottom:0;left:0;height:2px;border-radius:1px;background:var(--research-primary);content:\"\"}",
    ".research-tools{display:flex;align-items:center;gap:10px}",
    ".research-icon-btn{width:28px;height:28px;display:inline-flex;align-items:center;justify-content:center;padding:0;border:1px solid #dcdfe6;border-radius:50%;background:#fff;color:#606266;cursor:pointer;transition:all .2s}",
    ".research-icon-btn:hover{color:var(--research-primary);border-color:#c6d4ff}",
    ".research-icon-btn svg{width:13px;height:13px}",
    ".research-table-scroll{width:100%;overflow-x:auto}",
    ".research-table{width:100%;min-width:1120px;border-collapse:collapse;table-layout:fixed;background:#fff}",
    ".research-table th{height:40px;padding:0 6px;border-bottom:1px solid var(--research-line);background:#fafafa;color:#606266;font-weight:500;font-size:14px;line-height:20px;text-align:center;white-space:nowrap}",
    ".research-table td{height:49px;padding:7px 6px;border-bottom:1px solid var(--research-line);color:#303133;font-size:14px;line-height:22px;text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
    ".research-table tbody tr:last-child td{border-bottom:0}",
    ".research-table tbody tr:hover td{background:#f5f7fa}",
    ".research-table .col-school{width:150px}",
    ".research-table .col-activity{width:180px}",
    ".research-table .col-time{width:165px}",
    ".research-table .col-students{width:70px}",
    ".research-table .col-company{width:215px}",
    ".research-table .col-status{width:70px}",
    ".research-table .col-created{width:165px}",
    ".research-table .col-actions{width:105px}",
    ".research-table th:last-child,.research-table td:last-child{position:sticky;right:0;z-index:1;background:#fff;box-shadow:-1px 0 0 var(--research-line)}",
    ".research-table th:last-child{background:#fafafa}",
    ".research-table tbody tr:hover td:last-child{background:#f5f7fa}",
    ".research-ellipsis{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
    ".research-status{display:inline-flex;align-items:center;justify-content:center;height:24px;padding:0 9px;border:1px solid #faecd8;border-radius:4px;background:#fdf6ec;color:#b88230;font-size:12px;line-height:22px}",
    ".research-status.is-pass{border-color:#d9f0c5;background:#f0f9eb;color:#529b2e}",
    ".research-status.is-reject{border-color:#fbc4c4;background:#fef0f0;color:#f56c6c}",
    ".research-actions-cell{display:flex;align-items:center;justify-content:center;gap:14px}",
    ".research-link{padding:0;border:0;background:transparent;color:var(--research-primary);font-family:inherit;font-size:14px;line-height:22px;cursor:pointer}",
    ".research-link:hover{color:#416bff;text-decoration:underline;text-underline-offset:2px}",
    ".research-link.is-disabled{color:#c0c4cc;cursor:not-allowed;text-decoration:none}",
    ".research-empty{display:flex;align-items:center;justify-content:center;min-height:120px;color:#909399;font-size:14px;gap:8px}",
    ".research-empty svg{width:52px;height:42px;color:#d8dce5;opacity:.9}",
    ".research-pagination{display:flex;align-items:center;justify-content:flex-end;gap:12px;padding:14px 17px 15px;color:#606266;font-size:14px}",
    ".research-pagination-total b{font-weight:400}",
    ".research-page-size{height:28px;padding:0 26px 0 10px;border:1px solid #dcdfe6;border-radius:4px;background:#fff;color:#606266;font-family:inherit;font-size:13px;appearance:none;-webkit-appearance:none;cursor:pointer}",
    ".research-page-size-wrap{position:relative;display:inline-flex;align-items:center}",
    ".research-page-size-wrap svg{position:absolute;right:9px;width:10px;height:10px;color:#a8abb2;pointer-events:none}",
    ".research-page-btn{width:28px;height:28px;display:inline-flex;align-items:center;justify-content:center;border:0;border-radius:4px;background:#f4f4f5;color:#c0c4cc;font-size:14px;cursor:default}",
    ".research-page-btn.current{background:var(--research-primary);color:#fff;cursor:default}",
    ".research-toast{position:fixed;top:76px;left:50%;z-index:9999;transform:translateX(-50%);padding:10px 18px;border:1px solid #e1f3d8;border-radius:4px;background:#f0f9eb;color:#67c23a;font-size:14px;box-shadow:0 4px 12px rgba(0,0,0,.1);opacity:0;pointer-events:none;transition:opacity .2s}",
    ".research-toast.is-show{opacity:1}",
    ".research-toast.is-error{border-color:#fbc4c4;background:#fef0f0;color:#f56c6c}",
    ".research-toast.is-warning{border-color:#faecd8;background:#fdf6ec;color:#b88230}",
    ".research-modal{position:fixed;inset:0;z-index:100000;display:flex;align-items:center;justify-content:center;padding:32px;color:#303133;font-family:\"PingFang SC\",\"Microsoft YaHei\",Arial,sans-serif;font-size:14px}",
    ".research-modal-mask{position:absolute;inset:0;background:rgba(15,23,42,.5)}",
    ".research-modal-panel{position:relative;display:flex;flex-direction:column;width:min(1160px,calc(100vw - 64px));height:min(88vh,900px);max-height:calc(100vh - 64px);overflow:hidden;background:#fff;border-radius:8px;box-shadow:0 24px 80px rgba(15,23,42,.3);animation:research-modal-in .18s ease-out}",
    "@keyframes research-modal-in{from{opacity:0;transform:translateY(10px) scale(.995)}to{opacity:1;transform:none}}",
    ".research-modal-header{display:flex;align-items:flex-start;justify-content:space-between;gap:20px;padding:18px 24px 14px;border-bottom:1px solid #ebeef5;background:#fff;flex:0 0 auto}",
    ".research-modal-eyebrow{margin-bottom:4px;color:#909399;font-size:12px;letter-spacing:.08em}",
    ".research-modal-title{margin:0;color:#1f2937;font-size:20px;font-weight:600;line-height:28px}",
    ".research-modal-subtitle{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-top:7px;color:#606266;font-size:13px;line-height:22px;min-width:0}",
    ".research-modal-activity{max-width:760px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
    ".research-modal-school{color:#909399}",
    ".research-modal-close{width:34px;height:34px;display:inline-flex;align-items:center;justify-content:center;flex:0 0 auto;padding:0;border:1px solid #e4e7ed;border-radius:50%;background:#fff;color:#606266;font-size:20px;line-height:1;cursor:pointer;transition:all .2s}",
    ".research-modal-close:hover{color:var(--research-primary);border-color:#c6d4ff;background:#f5f8ff}",
    ".research-modal-scroll{flex:1 1 auto;min-height:0;overflow-y:auto;padding:18px 24px 24px;background:#f5f7fb}",
    ".research-modal-layout{display:grid;grid-template-columns:minmax(0,1fr) 286px;align-items:start;gap:16px}",
    ".research-modal-main,.research-modal-side{display:flex;flex-direction:column;gap:14px;min-width:0}",
    ".research-modal-side{position:sticky;top:0}",
    ".research-modal-section{min-width:0;padding:15px 17px 17px;border:1px solid #e4e7ed;border-radius:6px;background:#fff;box-shadow:0 1px 2px rgba(15,23,42,.03)}",
    ".research-modal-section-head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:10px}",
    ".research-modal-section-title{position:relative;margin:0;padding-left:10px;color:#303133;font-size:15px;font-weight:600;line-height:22px}",
    ".research-modal-section-title::before{position:absolute;top:3px;bottom:3px;left:0;width:3px;border-radius:2px;background:var(--research-primary);content:\"\"}",
    ".research-modal-section-extra{color:#909399;font-size:12px;white-space:nowrap}",
    ".research-info-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));margin-top:10px;border-top:1px solid #ebeef5;border-left:1px solid #ebeef5}",
    ".research-info-item{display:flex;min-height:40px;border-right:1px solid #ebeef5;border-bottom:1px solid #ebeef5}",
    ".research-info-item.is-wide{grid-column:1/-1}",
    ".research-info-label{width:102px;display:flex;align-items:center;flex:0 0 auto;padding:8px 10px;background:#f8fafc;color:#606266;font-size:13px;line-height:20px}",
    ".research-info-value{display:flex;align-items:center;min-width:0;padding:8px 10px;color:#303133;font-size:13px;line-height:20px;word-break:break-all}",
    ".research-section-note{margin-top:-2px;margin-bottom:11px;color:#909399;font-size:12px;line-height:19px}",
    ".research-course-list{display:flex;flex-direction:column;gap:8px}",
    ".research-course-item{display:flex;gap:11px;padding:10px 12px;border:1px solid #ebeef5;border-radius:4px;background:#fbfcff}",
    ".research-course-index{width:24px;height:24px;display:inline-flex;align-items:center;justify-content:center;flex:0 0 auto;border-radius:50%;background:#edf2ff;color:var(--research-primary);font-size:12px;font-weight:600}",
    ".research-course-name{color:#303133;font-size:13px;font-weight:500;line-height:21px}",
    ".research-course-meta{display:flex;align-items:center;flex-wrap:wrap;gap:6px;margin-top:5px;color:#909399;font-size:12px;line-height:18px}",
    ".research-meta-pill{display:inline-flex;align-items:center;height:20px;padding:0 7px;border-radius:3px;background:#f4f4f5;color:#606266;font-size:12px;line-height:20px}",
    ".research-mini-table{width:100%;margin-top:10px;border:1px solid #ebeef5;border-collapse:collapse;table-layout:fixed}",
    ".research-mini-table th{padding:8px 9px;border-right:1px solid #ebeef5;border-bottom:1px solid #ebeef5;background:#f5f8fd;color:#606266;font-size:12px;font-weight:500;line-height:18px;text-align:left}",
    ".research-mini-table td{padding:9px;border-right:1px solid #ebeef5;border-bottom:1px solid #ebeef5;color:#303133;font-size:13px;line-height:20px;word-break:break-all}",
    ".research-mini-table th:last-child,.research-mini-table td:last-child{border-right:0}",
    ".research-mini-table tr:last-child td{border-bottom:0}",
    ".research-chip-row{display:flex;flex-wrap:wrap;gap:7px;margin-top:10px}",
    ".research-chip{display:inline-flex;align-items:center;gap:4px;height:24px;padding:0 8px;border:1px solid #d9f0c5;border-radius:4px;background:#f0f9eb;color:#529b2e;font-size:12px;line-height:22px}",
    ".research-chip::before{content:\"✓\";font-size:11px}",
    ".research-note-box{padding:9px 11px;border:1px solid #d9e4ff;border-radius:4px;background:#f4f8ff;color:#5b6b8c;font-size:12px;line-height:20px}",
    ".research-note-box.warning{border-color:#faecd8;background:#fdf6ec;color:#b88230}",
    ".research-split{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:14px}",
    ".research-split-subtitle{margin:0 0 8px;color:#606266;font-size:13px;font-weight:500;line-height:20px}",
    ".research-company-name{margin-bottom:5px;color:#303133;font-size:13px;font-weight:500;line-height:20px}",
    ".research-company-meta{color:#909399;font-size:12px;line-height:19px}",
    ".research-doc-list{display:flex;flex-direction:column;gap:7px}",
    ".research-doc-item{display:flex;align-items:center;gap:8px;min-height:34px;padding:6px 8px;border:1px solid #ebeef5;border-radius:4px;background:#fbfcff;color:#606266;font-size:12px;line-height:18px}",
    ".research-doc-icon{position:relative;width:17px;height:20px;flex:0 0 auto;border:1px solid #a8c4ff;border-radius:2px;background:#edf3ff}",
    ".research-doc-icon::after{position:absolute;right:2px;bottom:3px;left:2px;height:1px;background:#a8c4ff;box-shadow:0 -4px 0 #a8c4ff,0 -8px 0 #a8c4ff;content:\"\"}",
    ".research-doc-name{min-width:0;flex:1 1 auto;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
    ".research-doc-status{flex:0 0 auto;color:#67c23a;font-size:11px}",
    ".research-timeline{display:flex;flex-direction:column;margin-top:12px}",
    ".research-timeline-item{position:relative;padding:0 0 18px 23px;border-left:1px solid #dfe3eb}",
    ".research-timeline-item:last-child{padding-bottom:0;border-left-color:transparent}",
    ".research-timeline-item::before{position:absolute;top:1px;left:-5px;width:9px;height:9px;border:2px solid #c8d5ff;border-radius:50%;background:#fff;box-sizing:content-box;content:\"\"}",
    ".research-timeline-item.is-done::before{border-color:var(--research-primary);background:var(--research-primary)}",
    ".research-timeline-item.is-current::before{border-color:#e6a23c;background:#fdf6ec}",
    ".research-timeline-title{color:#303133;font-size:13px;font-weight:500;line-height:20px}",
    ".research-timeline-status{margin-left:6px;color:#909399;font-size:12px;font-weight:400}",
    ".research-timeline-text{margin-top:3px;color:#909399;font-size:12px;line-height:19px}",
    ".research-audit-note{margin-bottom:10px;padding:9px 10px;border:1px solid #faecd8;border-radius:4px;background:#fdf6ec;color:#b88230;font-size:12px;line-height:19px}",
    ".research-audit-label{display:block;margin-bottom:6px;color:#606266;font-size:13px;line-height:20px}",
    ".research-audit-textarea{width:100%;min-height:94px;resize:vertical;padding:9px 10px;border:1px solid #dcdfe6;border-radius:4px;background:#fff;color:#303133;font-family:inherit;font-size:13px;line-height:20px;outline:none;transition:border-color .2s,box-shadow .2s}",
    ".research-audit-textarea::placeholder{color:#a8abb2}",
    ".research-audit-textarea:focus{border-color:var(--research-primary);box-shadow:0 0 0 1px var(--research-primary) inset}",
    ".research-audit-tags{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}",
    ".research-audit-tag{padding:3px 7px;border:1px solid #e4e7ed;border-radius:3px;background:#fff;color:#606266;font-family:inherit;font-size:12px;line-height:18px;cursor:pointer}",
    ".research-audit-tag:hover{color:var(--research-primary);border-color:#c6d4ff;background:#f5f8ff}",
    ".research-modal-footer{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:12px 24px;border-top:1px solid #ebeef5;background:#fff;flex:0 0 auto}",
    ".research-modal-hint{min-width:0;color:#909399;font-size:12px;line-height:19px}",
    ".research-modal-actions{display:flex;align-items:center;gap:10px;flex:0 0 auto}",
    ".research-btn.danger{border-color:#fbc4c4;background:#fff;color:#f56c6c}",
    ".research-btn.danger:hover{border-color:#f56c6c;background:#fef0f0;color:#f56c6c}",
    ".research-modal-open{overflow:hidden!important}",
    "#magnet-floater,#__PIKPAK_EXTENSION__,#immersive-translate-popup,#cm-host{display:none!important}",
    ".research-page-viewer{position:fixed;top:110px;left:200px;right:0;bottom:0;z-index:100001;background:#f0f2f5}",
    ".research-page-frame{display:block;width:100%;height:100%;border:0;background:#fff}",
    ".research-page-loading{position:absolute;inset:0;z-index:1;display:flex;align-items:center;justify-content:center;background:#fff;color:#606266;font-size:14px}",
    ".research-page-viewer.is-ready .research-page-loading{display:none}",
    ".research-page-back{position:fixed;top:70px;right:24px;z-index:100002;height:30px;padding:0 12px;border:1px solid #dcdfe6;border-radius:4px;background:#fff;color:#2c5bff;font-family:inherit;font-size:13px;line-height:28px;box-shadow:0 1px 2px rgba(0,0,0,.04);cursor:pointer;transition:all .2s}",
    ".research-page-back:hover{color:#416bff;border-color:#c6d4ff;background:#f5f8ff}",
    ".research-modal-scroll::-webkit-scrollbar{width:8px;height:8px}",
    ".research-modal-scroll::-webkit-scrollbar-thumb{border-radius:4px;background:#cfd6e4}",
    ".research-modal-scroll::-webkit-scrollbar-track{background:transparent}",
    ".research-modal-subtitle .research-status{height:22px;line-height:20px}",
    ".research-modal-school::before{content:\"·\";margin-right:8px;color:#c0c4cc}",
    ".research-modal-hint strong{color:#606266;font-weight:500}",
    ".research-subblock{margin-top:12px}",
    ".research-doc-action{flex:0 0 auto;color:var(--research-primary);font-size:11px;white-space:nowrap}",
    ".research-doc-status.is-muted{color:#909399}",
    ".research-chip.is-muted{border-color:#e4e7ed;background:#fafafa;color:#909399}",
    ".research-chip.is-muted::before{content:\"–\"}",
    ".research-timeline-status.is-pass{color:#529b2e}",
    ".research-timeline-status.is-reject{color:#f56c6c}",
    ".research-timeline-status.is-wait{color:#b88230}",
    ".research-timeline-item.is-reject::before{border-color:#f56c6c;background:#f56c6c}",
    ".research-audit-textarea.is-invalid{border-color:#f56c6c;box-shadow:0 0 0 1px #f56c6c inset}",
    ".research-audit-error{margin-top:6px;color:#f56c6c;font-size:12px;line-height:18px}",
    ".research-audit-summary{margin-top:10px;border:1px solid #e4e7ed;border-radius:5px;background:#fbfcff;overflow:hidden}",
    ".research-audit-summary-head{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 11px;border-bottom:1px solid #ebeef5;background:#f7f9fd;color:#303133;font-size:13px;font-weight:500}",
    ".research-audit-summary-body{padding:10px 11px;color:#606266;font-size:12px;line-height:21px;word-break:break-all}",
    ".research-audit-summary-body b{color:#303133;font-weight:500}",
    ".research-mini-table td.is-center,.research-mini-table th.is-center{text-align:center}",
    ".research-kv-table th{width:86px;background:#f8fafc;color:#606266;font-weight:400;white-space:nowrap}",
    ".research-done-table{min-width:1110px}",
    ".research-done-table .research-actions-cell{gap:10px}",
    ".research-route-table th,.research-route-table td{padding:7px 6px;font-size:12px}",
    ".research-route-table .research-link{font-size:12px}",
    "@media (max-width:1380px){.research-filter-body{gap:12px 14px;padding:14px 16px}.research-input,.research-select{width:200px}.research-field-label{font-size:13px}}",
    "@media (max-width:1060px){.research-filter-body{align-items:flex-start}.research-field{width:100%}.research-control{flex:1 1 auto}.research-input,.research-select{width:100%}.research-actions{width:100%;justify-content:flex-end}}",
    "@media (max-width:980px){.research-modal{padding:12px}.research-modal-panel{width:100%;height:94vh;max-height:none}.research-modal-header{padding:16px 18px 13px}.research-modal-scroll{padding:14px 18px 18px}.research-modal-layout{grid-template-columns:minmax(0,1fr)}.research-modal-side{position:static}.research-info-grid{grid-template-columns:minmax(0,1fr)}.research-split{grid-template-columns:minmax(0,1fr)}.research-modal-footer{padding:10px 18px;align-items:flex-start;flex-direction:column}.research-modal-actions{width:100%;justify-content:flex-end}}"
  ].join("");
  document.head.appendChild(style);

  mount.innerHTML = [
    '<div class="research-page">',
    '  <section class="research-filter-card" aria-label="研学出行筛选">',
    '    <div class="research-filter-body">',
    '      <label class="research-field">',
    '        <span class="research-field-label">关键词</span>',
    '        <span class="research-control"><input class="research-input" data-filter="keyword" type="text" placeholder="请输入关键词" autocomplete="off"></span>',
    '      </label>',
    '      <label class="research-field">',
    '        <span class="research-field-label">学校名称</span>',
    '        <span class="research-control"><input class="research-input" data-filter="school" type="text" placeholder="请输入学校名称" autocomplete="off"></span>',
    '      </label>',
    '      <label class="research-field">',
    '        <span class="research-field-label">审核状态</span>',
    '        <span class="research-control">',
    '          <select class="research-select" data-filter="status" aria-label="审核状态">',
    '            <option value="">请选择审核状态</option>',
    '            <option value="审核中">审核中</option>',
    '            <option value="已通过">已通过</option>',
    '            <option value="已驳回">已驳回</option>',
    '          </select>',
    '          <svg class="research-select-arrow" viewBox="0 0 1024 1024" aria-hidden="true"><path fill="currentColor" d="M831.872 340.864 512 652.672 192.128 340.864a30.592 30.592 0 0 0-42.752 0 29.12 29.12 0 0 0 0 41.6L489.664 714.24a32 32 0 0 0 44.672 0l340.288-331.712a29.12 29.12 0 0 0 0-41.728 30.592 30.592 0 0 0-42.752 0z"/></svg>',
    '        </span>',
    '      </label>',
    '      <div class="research-actions">',
    '        <button class="research-btn primary" type="button" data-action="search">',
    '          <svg viewBox="0 0 1024 1024" aria-hidden="true"><path fill="currentColor" d="M795.904 750.72l124.992 124.928a32 32 0 0 1-45.248 45.248L750.656 795.904a416 416 0 1 1 45.248-45.184zM480 832a352 352 0 1 0 0-704 352 352 0 0 0 0 704z"/></svg>',
    '          搜索',
    '        </button>',
    '        <button class="research-btn" type="button" data-action="reset">',
    '          <svg viewBox="0 0 1024 1024" aria-hidden="true"><path fill="currentColor" d="M512 64a448 448 0 1 1 0 896 448 448 0 0 1 0-896zm0 64a384 384 0 1 0 0 768 384 384 0 0 0 0-768zm-32 192h64v160h160v64H544v160h-64V544H320v-64h160V320z"/></svg>',
    '          重置',
    '        </button>',
    '      </div>',
    '    </div>',
    '  </section>',
    '  <section class="research-list-card" aria-label="研学出行审核列表">',
    '    <div class="research-list-toolbar">',
    '      <div class="research-tabs" role="tablist">',
    '        <button class="research-tab is-active" type="button" data-tab="todo" role="tab" aria-selected="true">我的待办</button>',
    '        <button class="research-tab" type="button" data-tab="done" role="tab" aria-selected="false">我的已办</button>',
    '      </div>',
    '      <div class="research-tools">',
    '        <button class="research-icon-btn" type="button" data-action="toggle-filter" title="收起筛选" aria-label="收起筛选"><svg viewBox="0 0 1024 1024" aria-hidden="true"><path fill="currentColor" d="M795.904 750.72l124.992 124.928a32 32 0 0 1-45.248 45.248L750.656 795.904a416 416 0 1 1 45.248-45.184zM480 832a352 352 0 1 0 0-704 352 352 0 0 0 0 704z"/></svg></button>',
    '        <button class="research-icon-btn" type="button" data-action="refresh" title="刷新" aria-label="刷新"><svg viewBox="0 0 1024 1024" aria-hidden="true"><path fill="currentColor" d="M512 192a320 320 0 0 1 310.4 241.6l1.6 7.6 57.6-55.2A32 32 0 1 1 928 431.2l-133.6 128a32 32 0 0 1-45.6-1.6l-120-128a32 32 0 1 1 46.4-43.2l69.6 74.4A256 256 0 1 0 768 512a32 32 0 0 1 64 0 320 320 0 1 1-320-320z"/></svg></button>',
    '      </div>',
    '    </div>',
    '    <div data-pane="todo">',
    '      <div class="research-table-scroll">',
    '        <table class="research-table">',
    '          <colgroup><col class="col-school"><col class="col-activity"><col class="col-time"><col class="col-students"><col class="col-company"><col class="col-status"><col class="col-created"><col class="col-actions"></colgroup>',
    '          <thead><tr><th>学校名称</th><th>活动名称</th><th>出行时间</th><th>学生人数</th><th>客运公司</th><th>状态</th><th>创建时间</th><th>操作</th></tr></thead>',
    '          <tbody data-rows></tbody>',
    '        </table>',
    '      </div>',
    '      <div class="research-empty" data-empty hidden>',
    '        <svg viewBox="0 0 64 48" aria-hidden="true"><path fill="currentColor" d="M8 4h36l12 12v28H8V4zm34 4v10h10L42 8zM14 26h36v4H14v-4zm0 8h28v4H14v-4z"/></svg>',
    '        <span>暂无数据</span>',
    '      </div>',
    '      <div class="research-pagination" data-pagination>',
    '        <span class="research-pagination-total">共 <b data-total>7</b> 条</span>',
    '        <span class="research-page-size-wrap"><select class="research-page-size" aria-label="每页条数"><option>10条/页</option><option>20条/页</option><option>50条/页</option></select><svg viewBox="0 0 1024 1024" aria-hidden="true"><path fill="currentColor" d="M831.872 340.864 512 652.672 192.128 340.864a30.592 30.592 0 0 0-42.752 0 29.12 29.12 0 0 0 0 41.6L489.664 714.24a32 32 0 0 0 44.672 0l340.288-331.712a29.12 29.12 0 0 0 0-41.728 30.592 30.592 0 0 0-42.752 0z"/></svg></span>',
    '        <span class="research-page-btn" aria-label="上一页">‹</span>',
    '        <span class="research-page-btn current" aria-current="page">1</span>',
    '        <span class="research-page-btn" aria-label="下一页">›</span>',
    '      </div>',
    '    </div>',
    '    <div data-pane="done" hidden>',
    '      <div class="research-table-scroll">',
    '        <table class="research-table research-done-table">',
    '          <colgroup><col style="width:96px"><col style="width:150px"><col style="width:190px"><col style="width:78px"><col style="width:175px"><col style="width:156px"><col style="width:155px"><col style="width:110px"></colgroup>',
    '          <thead><tr><th>审批节点</th><th>学校名称</th><th>活动名称</th><th>审批结果</th><th>审批意见</th><th>审批人</th><th>审批时间</th><th>操作</th></tr></thead>',
    '          <tbody data-done-rows></tbody>',
    '        </table>',
    '      </div>',
    '      <div class="research-empty" data-done-empty hidden>',
    '        <svg viewBox="0 0 64 48" aria-hidden="true"><path fill="currentColor" d="M8 4h36l12 12v28H8V4zm34 4v10h10L42 8zM14 26h36v4H14v-4zm0 8h28v4H14v-4z"/></svg>',
    '        <span>暂无已办数据</span>',
    '      </div>',
    '      <div class="research-pagination" data-done-pagination hidden><span class="research-pagination-total">共 <b data-done-total>0</b> 条</span></div>',
    '    </div>',
    '  </section>',
    '  <div class="research-modal" data-modal hidden aria-hidden="true">',
    '    <div class="research-modal-mask" data-modal-action="close"></div>',
    '    <div class="research-modal-panel" role="dialog" aria-modal="true" aria-labelledby="research-modal-title">',
    '      <div class="research-modal-header">',
    '        <div>',
    '          <div class="research-modal-eyebrow" data-modal-eyebrow>研学出行 / 活动明细</div>',
    '          <h2 class="research-modal-title" id="research-modal-title" data-modal-title>活动详情</h2>',
    '          <div class="research-modal-subtitle">',
    '            <span class="research-modal-activity" data-modal-activity></span>',
    '            <span class="research-modal-school" data-modal-school></span>',
    '            <span class="research-status" data-modal-status>审核中</span>',
    '          </div>',
    '        </div>',
    '        <button class="research-modal-close" type="button" data-modal-action="close" aria-label="关闭弹窗">×</button>',
    '      </div>',
    '      <div class="research-modal-scroll" data-modal-body></div>',
    '      <div data-modal-footer></div>',
    '    </div>',
    '  </div>',
    '  <div class="research-page-viewer" data-page-viewer hidden aria-hidden="true">',
    '    <iframe class="research-page-frame" data-page-frame title="研学出行详情" src="about:blank"></iframe>',
    '    <div class="research-page-loading" data-page-loading>正在加载页面…</div>',
    '  </div>',
    '  <button class="research-page-back" type="button" data-page-close hidden>← 返回列表</button>',
    '  <div class="research-toast" role="status" aria-live="polite"></div>',
    '</div>'
  ].join("");

  var filterCard = mount.querySelector(".research-filter-card");
  var keywordInput = mount.querySelector('[data-filter="keyword"]');
  var schoolInput = mount.querySelector('[data-filter="school"]');
  var statusSelect = mount.querySelector('[data-filter="status"]');
  var todoTbody = mount.querySelector("[data-rows]");
  var todoEmpty = mount.querySelector("[data-empty]");
  var todoPagination = mount.querySelector("[data-pagination]");
  var todoTotal = mount.querySelector("[data-total]");
  var doneTbody = mount.querySelector("[data-done-rows]");
  var doneEmpty = mount.querySelector("[data-done-empty]");
  var donePagination = mount.querySelector("[data-done-pagination]");
  var doneTotal = mount.querySelector("[data-done-total]");
  var modal = mount.querySelector("[data-modal]");
  var modalEyebrow = modal.querySelector("[data-modal-eyebrow]");
  var modalTitle = modal.querySelector("[data-modal-title]");
  var modalActivity = modal.querySelector("[data-modal-activity]");
  var modalSchool = modal.querySelector("[data-modal-school]");
  var modalStatus = modal.querySelector("[data-modal-status]");
  var modalBody = modal.querySelector("[data-modal-body]");
  var modalFooter = modal.querySelector("[data-modal-footer]");
  var pageViewer = mount.querySelector("[data-page-viewer]");
  var pageFrame = mount.querySelector("[data-page-frame]");
  var pageLoading = mount.querySelector("[data-page-loading]");
  var pageBack = mount.querySelector(".research-page-back");
  var toast = mount.querySelector(".research-toast");
  var toastTimer;
  var activeRow = null;
  var activeMode = "detail";
  var previousBodyOverflow = "";
  var lastFocused = null;
  var viewerPreviousOverflow = "";
  var viewerLastFocused = null;
  var AUDITOR = "贵阳市南明区交管大队";

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function parseDateTime(value) {
    var match = /^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})(?::(\d{2}))?$/.exec(String(value));
    if (!match) return null;
    return new Date(
      Number(match[1]),
      Number(match[2]) - 1,
      Number(match[3]),
      Number(match[4]),
      Number(match[5]),
      Number(match[6] || 0)
    );
  }

  function pad2(value) {
    return value < 10 ? "0" + value : String(value);
  }

  function formatDateTime(date) {
    return date.getFullYear() + "-" +
      pad2(date.getMonth() + 1) + "-" +
      pad2(date.getDate()) + " " +
      pad2(date.getHours()) + ":" +
      pad2(date.getMinutes()) + ":" +
      pad2(date.getSeconds());
  }

  function shiftDateTime(value, minutes) {
    var date = parseDateTime(value);
    if (!date) return String(value);
    date.setMinutes(date.getMinutes() + minutes);
    return formatDateTime(date);
  }

  function statusClass(status) {
    if (status === "已通过") return " is-pass";
    if (status === "已驳回") return " is-reject";
    return "";
  }

  function statusTag(status) {
    return '<span class="research-status' + statusClass(status) + '">' + escapeHtml(status) + "</span>";
  }

  function todoRowHtml(row) {
    return [
      "<tr>",
      '<td title="' + escapeHtml(row.school) + '"><span class="research-ellipsis">' + escapeHtml(row.school) + "</span></td>",
      '<td title="' + escapeHtml(row.activity) + '"><span class="research-ellipsis">' + escapeHtml(row.activity) + "</span></td>",
      "<td>" + escapeHtml(row.time) + "</td>",
      "<td>" + escapeHtml(row.students) + "</td>",
      '<td title="' + escapeHtml(row.company) + '"><span class="research-ellipsis">' + escapeHtml(row.company) + "</span></td>",
      "<td>" + statusTag(row.status) + "</td>",
      "<td>" + escapeHtml(row.created) + "</td>",
      '<td><div class="research-actions-cell"><button class="research-link" type="button" data-row-action="detail" data-id="' + row.id + '">详情</button><button class="research-link" type="button" data-row-action="audit" data-id="' + row.id + '">审核</button></div></td>',
      "</tr>"
    ].join("");
  }

  function doneRowHtml(row) {
    var audit = row.audit || {};
    var opinion = audit.opinion || "—";
    return [
      "<tr>",
      "<td>交警审核</td>",
      '<td title="' + escapeHtml(row.school) + '"><span class="research-ellipsis">' + escapeHtml(row.school) + "</span></td>",
      '<td title="' + escapeHtml(row.activity) + '"><span class="research-ellipsis">' + escapeHtml(row.activity) + "</span></td>",
      "<td>" + statusTag(row.status) + "</td>",
      '<td title="' + escapeHtml(opinion) + '"><span class="research-ellipsis">' + escapeHtml(opinion) + "</span></td>",
      '<td title="' + escapeHtml(audit.auditor || "—") + '"><span class="research-ellipsis">' + escapeHtml(audit.auditor || "—") + "</span></td>",
      "<td>" + escapeHtml(audit.time || "—") + "</td>",
      '<td><div class="research-actions-cell"><button class="research-link" type="button" data-row-action="detail" data-id="' + row.id + '">详情</button><button class="research-link" type="button" data-row-action="record" data-id="' + row.id + '">审核记录</button></div></td>',
      "</tr>"
    ].join("");
  }

  function filteredRows() {
    var keyword = keywordInput.value.trim();
    var school = schoolInput.value.trim();
    var status = statusSelect.value;
    return rows.filter(function (row) {
      var keywordMatch = !keyword || [row.school, row.activity, row.company].some(function (value) {
        return value.indexOf(keyword) !== -1;
      });
      var schoolMatch = !school || row.school.indexOf(school) !== -1;
      var statusMatch = !status || row.status === status;
      return keywordMatch && schoolMatch && statusMatch;
    });
  }

  function renderTodo(list) {
    todoTbody.innerHTML = list.map(todoRowHtml).join("");
    todoTotal.textContent = String(list.length);
    todoEmpty.hidden = list.length > 0;
    todoPagination.hidden = list.length === 0;
  }

  function renderDone(list) {
    var sorted = list.slice().sort(function (a, b) {
      var left = a.audit ? a.audit.time : "";
      var right = b.audit ? b.audit.time : "";
      return right.localeCompare(left);
    });
    doneTbody.innerHTML = sorted.map(doneRowHtml).join("");
    doneTotal.textContent = String(sorted.length);
    doneEmpty.hidden = sorted.length > 0;
    donePagination.hidden = sorted.length === 0;
  }

  function render() {
    var current = filteredRows();
    renderTodo(current.filter(function (row) { return row.status === "审核中"; }));
    renderDone(current.filter(function (row) { return row.status !== "审核中"; }));
    statusSelect.classList.toggle("has-value", Boolean(statusSelect.value));
  }

  function showToast(message, type) {
    window.clearTimeout(toastTimer);
    toast.textContent = message;
    toast.className = "research-toast" + (type ? " is-" + type : "");
    toast.classList.add("is-show");
    toastTimer = window.setTimeout(function () {
      toast.classList.remove("is-show");
    }, 1800);
  }

  var COURSES = [
    { name: "看一场红色历史剧 —— 《伟大转折》沉浸式红色实践课", hours: "2.5", stage: "高中、初中、小学五六年级" },
    { name: "看一批红色基地 —— 遵义会议会址深度实践课", hours: "1.5", stage: "高中、初中" },
    { name: "红军山·祭一次烈士陵墓 —— 遵义红军山烈士陵园仪式教育课", hours: "1.5", stage: "初中、高中" }
  ];

  var ACTIVITY_DOCS = [
    { name: "研学实践教育安全应急预案.pdf", status: "已上传" },
    { name: "研学实践教育活动方案.pdf", status: "已上传" },
    { name: "会议纪要（非毕业年级社会实践活动实施方案的议定）.pdf", status: "已上传" },
    { name: "校长办公会会议纪要（第10次）.pdf", status: "已上传" },
    { name: "遵义华师一高一高二社会实践活动方案(2).pdf", status: "已上传" },
    { name: "中央民族大学附属中学贵阳学校高一高二年级社会实践活动.pdf", status: "已上传" }
  ];

  var CONTRACT_DOC = "关于公共管理与服务大类的在线询价馆合同(52019925520043558748872026004203).pdf";
  var PROMISE_DOC = "羊昌花画小镇社会实践承诺书.pdf";

  function rowById(id) {
    var numericId = Number(id);
    for (var i = 0; i < rows.length; i++) {
      if (rows[i].id === numericId) return rows[i];
    }
    return null;
  }

  function detailFor(row) {
    return {
      scope: "跨市跨省",
      fee: "126.00",
      theme: "革命传统教育",
      grade: row.grade,
      transport: "大巴",
      base: "羊昌花画小镇社会实践基地",
      phone: "18984114633",
      meal: "基地承担",
      duration: "1",
      teachers: row.teachers,
      students: row.students,
      poor: "0",
      special: "0",
      signed: "0"
    };
  }

  function stageFor(row) {
    if (row.grade.indexOf("高中") === 0) return "高中";
    if (row.grade.indexOf("初中") === 0) return "初中";
    return "小学";
  }

  function sectionHtml(title, extra, body) {
    return '<section class="research-modal-section"><div class="research-modal-section-head"><h3 class="research-modal-section-title">' +
      escapeHtml(title) + "</h3>" +
      (extra ? '<span class="research-modal-section-extra">' + escapeHtml(extra) + "</span>" : "") +
      "</div>" + body + "</section>";
  }

  function infoItem(label, value, wide) {
    return '<div class="research-info-item' + (wide ? " is-wide" : "") + '"><div class="research-info-label">' +
      escapeHtml(label) + '</div><div class="research-info-value">' + escapeHtml(value) + "</div></div>";
  }

  function chipHtml(text, muted) {
    return '<span class="research-chip' + (muted ? " is-muted" : "") + '">' + escapeHtml(text) + "</span>";
  }

  function docItemHtml(name, status, muted) {
    return '<div class="research-doc-item"><span class="research-doc-icon"></span><span class="research-doc-name" title="' +
      escapeHtml(name) + '">' + escapeHtml(name) + '</span><span class="research-doc-status' +
      (muted ? " is-muted" : "") + '">' + escapeHtml(status || "已上传") + "</span></div>";
  }

  function courseItemHtml(course, index) {
    return '<div class="research-course-item"><span class="research-course-index">' + (index + 1) +
      '</span><div><div class="research-course-name">' + escapeHtml(course.name) +
      '</div><div class="research-course-meta"><span class="research-meta-pill">' + escapeHtml(course.hours) +
      " 小时</span><span class=\"research-meta-pill\">" + escapeHtml(course.stage) +
      '</span><span class="research-meta-pill">革命传统教育</span></div></div></div>';
  }

  function routeTableHtml(row) {
    var outboundStart = shiftDateTime(row.time, 30);
    var outboundEnd = shiftDateTime(outboundStart, 116);
    var inboundStart = shiftDateTime(outboundStart, 540);
    var inboundEnd = shiftDateTime(inboundStart, 116);

    function shortDate(value) {
      return value.length >= 16 ? value.slice(5, 16) : value;
    }

    function routeRow(type, start, end, highway, depart, arrive) {
      return "<tr><td>" + escapeHtml(type) + "</td><td>" + escapeHtml(start) + "</td><td>" +
        escapeHtml(end) + "</td><td>" + escapeHtml(highway) + "</td><td>" + escapeHtml(shortDate(depart)) +
        "</td><td>" + escapeHtml(shortDate(arrive)) +
        '</td><td><button class="research-link" type="button" data-modal-action="map">查看地图</button></td></tr>';
    }

    return '<table class="research-mini-table research-route-table"><colgroup><col style="width:46px"><col style="width:24%"><col style="width:19%"><col style="width:20%"><col style="width:12%"><col style="width:12%"><col style="width:64px"></colgroup>' +
      '<thead><tr><th class="is-center">类型</th><th>起点</th><th>终点</th><th>途径高速</th><th class="is-center">出发</th><th class="is-center">到达</th><th class="is-center">操作</th></tr></thead><tbody>' +
      routeRow("去向", row.school, "伟大转折剧场停车场", "贵阳绕城高速，兰海高速", outboundStart, outboundEnd) +
      routeRow("来向", "伟大转折剧场停车场", row.school, "兰海高速，贵阳绕城高速", inboundStart, inboundEnd) +
      "</tbody></table>";
  }

  function kvRows(pairs) {
    return pairs.map(function (pair) {
      return "<tr><th>" + escapeHtml(pair[0]) + "</th><td>" + escapeHtml(pair[1]) + "</td></tr>";
    }).join("");
  }

  function companySectionHtml(row) {
    var vehicleRows = kvRows([
      ["车牌号", "贵AT1659"],
      ["车型", "大型普通客车"],
      ["品牌", "宇通牌"],
      ["核载人数", "50 人"],
      ["所有人", row.company],
      ["道路运输证", "已上传"]
    ]);
    var driverRows = kvRows([
      ["姓名", "刘金森"],
      ["身份证号", "520113197210240418"],
      ["档案编号", "520100053364"],
      ["驾驶证", "已上传"],
      ["无犯罪证明", "已上传"],
      ["从业资格证", "已上传"]
    ]);

    return sectionHtml("车企与出行资料", "车辆 1 辆 · 司机 1 人",
      '<div class="research-company-name">' + escapeHtml(row.company) + "</div>" +
      '<div class="research-company-meta">法人：施长贵 · 身份证号：520103796505160418</div>' +
      '<div class="research-chip-row">' +
      chipHtml("营业执照 已核验") +
      chipHtml("道路运输经营许可证 已核验") +
      chipHtml("法人身份证人像面 已核验") +
      chipHtml("法人身份证国徽面 已核验") +
      "</div>" +
      '<div class="research-split research-subblock"><div><div class="research-split-subtitle">车辆信息</div><table class="research-mini-table research-kv-table"><tbody>' +
      vehicleRows +
      '</tbody></table></div><div><div class="research-split-subtitle">司机信息</div><table class="research-mini-table research-kv-table"><tbody>' +
      driverRows +
      "</tbody></table></div></div>" +
      '<div class="research-subblock"><div class="research-split-subtitle">证照与实况资料</div><div class="research-chip-row">' +
      chipHtml("行驶证") +
      chipHtml("交强险保单") +
      chipHtml("承运险保单") +
      chipHtml("商业险保单") +
      chipHtml("道路运输证") +
      chipHtml("消防设备") +
      chipHtml("安全锤") +
      chipHtml("安全带") +
      chipHtml("轮胎花纹") +
      chipHtml("车辆实况视频（暂无）", true) +
      chipHtml("驾驶证") +
      chipHtml("无犯罪证明") +
      chipHtml("道路运输从业资格证") +
      chipHtml("司机身份证人像面") +
      chipHtml("司机身份证国徽面") +
      "</div></div>" +
      '<div class="research-note-box warning research-subblock">以上车辆和司机资料已通过运政系统核验，请进行下一步审核。</div>');
  }

  function mainSectionsHtml(row) {
    var data = detailFor(row);
    var info = [
      infoItem("活动名称", row.activity, true),
      infoItem("研学范围", data.scope),
      infoItem("学生费用", data.fee + " 元/人/次"),
      infoItem("活动主题", data.theme),
      infoItem("出行年级", data.grade),
      infoItem("出行方式", data.transport),
      infoItem("研学基地", data.base),
      infoItem("基地联系电话", data.phone),
      infoItem("活动时间", row.time),
      infoItem("活动时长", data.duration + " 天"),
      infoItem("学生人数", data.students + " 人"),
      infoItem("老师人数", data.teachers + " 人"),
      infoItem("报名人数", data.signed + " 人"),
      infoItem("贫困生数量", data.poor + " 人"),
      infoItem("特殊儿童数", data.special + " 人"),
      infoItem("就餐形式", data.meal, true)
    ].join("");

    var docs = ACTIVITY_DOCS.map(function (doc) {
      return docItemHtml(doc.name, doc.status);
    }).join("");

    return [
      sectionHtml("活动基础信息", "", '<div class="research-info-grid">' + info + "</div>"),
      sectionHtml("研学课程与接待方案", "共 3 门课程",
        '<div class="research-section-note">接待方案：' +
        escapeHtml(data.duration + ".0 天 · 劳动实践教育 · 适合学段 " + stageFor(row) + " · 接待主体 " + data.base) +
        '</div><div class="research-course-list">' + COURSES.map(courseItemHtml).join("") + "</div>"),
      sectionHtml("活动资料", "6 份",
        '<div class="research-section-note">活动人员：学生 ' + escapeHtml(data.students) + " 人、老师 " +
        escapeHtml(data.teachers) + ' 人；贫困生、特殊儿童名单为空。</div><div class="research-doc-list">' + docs + "</div>"),
      sectionHtml("承办单位信息", "资料已核验",
        '<div class="research-split"><div><div class="research-split-subtitle">研学合同</div><div class="research-doc-list">' +
        docItemHtml(CONTRACT_DOC) +
        '</div></div><div><div class="research-split-subtitle">基地运行状况承诺书</div><div class="research-doc-list">' +
        docItemHtml(PROMISE_DOC) +
        '</div></div></div><div class="research-subblock"><div class="research-split-subtitle">采购资料</div><div class="research-chip-row">' +
        chipHtml("报价明细清单") + chipHtml("营业执照") + chipHtml("法人身份证") + chipHtml("比价材料") +
        "</div></div>"),
      sectionHtml("路线规划", "往返 2 条", routeTableHtml(row)),
      companySectionHtml(row)
    ].join("");
  }

  function timelineHtml(row) {
    var educationAt = shiftDateTime(row.submitted, 6);
    var auditStatus = row.status === "审核中" ? "待审核" : row.status;
    var auditTone = row.status === "已通过" ? "is-pass" : row.status === "已驳回" ? "is-reject" : "is-wait";
    var auditItemClass = row.status === "审核中" ? "is-current" : "is-done" +
      (row.status === "已驳回" ? " is-reject" : "");
    var auditText = "办理人：" + AUDITOR;
    if (row.audit) {
      auditText += " · 审核时间：" + row.audit.time;
      if (row.audit.opinion) auditText += " · 意见：" + row.audit.opinion;
    } else {
      auditText += " · 开始时间：" + educationAt;
    }

    return '<div class="research-timeline">' +
      '<div class="research-timeline-item is-done"><div class="research-timeline-title">学校提交<span class="research-timeline-status is-pass">审批通过</span></div><div class="research-timeline-text">办理人：羊昌花画小镇社会实践基地管理员<br>结束时间：' +
      escapeHtml(row.submitted) + "</div></div>" +
      '<div class="research-timeline-item is-done"><div class="research-timeline-title">教育主管部门备案<span class="research-timeline-status is-pass">审批通过</span></div><div class="research-timeline-text">办理人：贵阳教育局<br>结束时间：' +
      escapeHtml(educationAt) + "</div></div>" +
      '<div class="research-timeline-item ' + auditItemClass + '"><div class="research-timeline-title">交警审核<span class="research-timeline-status ' +
      auditTone + '">' + escapeHtml(auditStatus) + '</span></div><div class="research-timeline-text">' +
      escapeHtml(auditText) + "</div></div></div>";
  }

  function auditRecordHtml(row) {
    if (!row.audit) return "";
    return '<div class="research-audit-summary"><div class="research-audit-summary-head"><span>交警审核</span>' +
      statusTag(row.status) +
      '</div><div class="research-audit-summary-body">审核人：<b>' + escapeHtml(row.audit.auditor) +
      "</b><br>审核时间：<b>" + escapeHtml(row.audit.time) +
      "</b><br>审核意见：<b>" + escapeHtml(row.audit.opinion || "—") + "</b></div></div>";
  }

  function auditFormHtml() {
    var tags = ["资料齐全，同意出行", "请补充应急预案", "请核对车辆资质", "请优化出行路线"];
    return sectionHtml("审核意见", "驳回必填",
      '<div class="research-audit-note">车辆及司机资料已通过运政系统核验，请核对出行时间、路线及车辆信息后提交审核结果。</div>' +
      '<label class="research-audit-label" for="research-audit-opinion">审核意见</label>' +
      '<textarea id="research-audit-opinion" class="research-audit-textarea" data-audit-opinion placeholder="请输入审核意见，驳回时必须填写原因"></textarea>' +
      '<div class="research-audit-error" data-audit-error hidden>驳回申请时必须填写审核意见</div>' +
      '<div class="research-audit-tags">' + tags.map(function (tag) {
        return '<button class="research-audit-tag" type="button" data-audit-tag="' + escapeHtml(tag) + '">' + escapeHtml(tag) + "</button>";
      }).join("") + "</div>");
  }

  function sideHtml(row, isAudit) {
    var html = isAudit ? auditFormHtml() : "";
    html += sectionHtml("流程进度", "3 个节点", timelineHtml(row));
    if (row.audit) html += sectionHtml("审核记录", "", auditRecordHtml(row));
    html += sectionHtml("审核提示", "",
      '<div class="research-note-box warning">' +
      (row.audit ? "该申请已完成审核，审核结果已同步至学校、基地及教育主管部门。" : "车辆及司机资料已通过运政系统核验，请核对出行时间、路线及车辆信息后作出审核决定。") +
      '</div><div class="research-chip-row">' + chipHtml("车辆资质已核验") + chipHtml("司机资质已核验") +
      chipHtml("安全预案已上传") + "</div>");
    return html;
  }

  function footerHtml(row, isAudit) {
    var hint;
    var actions;
    if (isAudit) {
      hint = "审核结果将同步至学校、基地及教育主管部门，请谨慎提交。";
      actions = '<button class="research-btn" type="button" data-modal-action="close">取消</button>' +
        '<button class="research-btn danger" type="button" data-modal-action="reject">驳回</button>' +
        '<button class="research-btn primary" type="button" data-modal-action="pass">通过</button>';
    } else if (row.status === "审核中") {
      hint = "请核对车辆、司机及路线信息后进入审核。";
      actions = '<button class="research-btn" type="button" data-modal-action="close">关闭</button>' +
        '<button class="research-btn primary" type="button" data-modal-action="enter-audit">进入审核</button>';
    } else {
      var audit = row.audit || {};
      hint = "审核结果：<strong>" + escapeHtml(row.status) + "</strong>" +
        (audit.auditor ? " · 审核人：" + escapeHtml(audit.auditor) : "") +
        (audit.time ? " · " + escapeHtml(audit.time) : "");
      actions = '<button class="research-btn" type="button" data-modal-action="close">关闭</button>';
    }
    return '<div class="research-modal-footer"><div class="research-modal-hint">' + hint +
      '</div><div class="research-modal-actions">' + actions + "</div></div>";
  }

  function renderModal() {
    if (!activeRow) return;
    var row = activeRow;
    var isAudit = activeMode === "audit" && row.status === "审核中";
    modalEyebrow.textContent = isAudit ? "研学出行 / 交警审核" : "研学出行 / 活动明细";
    modalTitle.textContent = isAudit ? "出行审核" : "活动详情";
    modalActivity.textContent = row.activity;
    modalSchool.textContent = row.school + " · " + row.time;
    modalStatus.textContent = row.status;
    modalStatus.className = "research-status" + statusClass(row.status);
    modalBody.innerHTML = '<div class="research-modal-layout"><div class="research-modal-main">' +
      mainSectionsHtml(row) + '</div><aside class="research-modal-side">' + sideHtml(row, isAudit) +
      "</aside></div>";
    modalFooter.innerHTML = footerHtml(row, isAudit);
    modalBody.scrollTop = 0;
  }

  function openModal(row, mode) {
    if (!row) return;
    activeRow = row;
    activeMode = mode === "audit" && row.status === "审核中" ? "audit" : "detail";
    lastFocused = document.activeElement;
    renderModal();
    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");
    previousBodyOverflow = document.body.style.overflow;
    document.body.classList.add("research-modal-open");
    document.body.style.overflow = "hidden";
    window.setTimeout(function () {
      var focusTarget = modal.querySelector("[data-audit-opinion]") || modal.querySelector(".research-modal-close");
      if (focusTarget) focusTarget.focus();
    }, 0);
  }

  function closeModal(restoreFocus) {
    if (modal.hidden) return;
    modal.hidden = true;
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("research-modal-open");
    document.body.style.overflow = previousBodyOverflow;
    activeRow = null;
    activeMode = "detail";
    if (restoreFocus !== false && lastFocused && document.contains(lastFocused)) {
      lastFocused.focus();
    }
  }

  function openPageViewer(mode) {
    viewerLastFocused = document.activeElement;
    viewerPreviousOverflow = document.body.style.overflow;
    pageViewer.hidden = false;
    pageViewer.setAttribute("aria-hidden", "false");
    pageBack.hidden = false;
    pageViewer.classList.remove("is-ready");
    pageLoading.hidden = false;
    pageFrame.title = mode === "audit" ? "研学出行审核" : "研学出行详情";
    pageFrame.src = mode === "audit" ? "研学出行审核.html" : "研学出行详情.html";
    document.body.classList.add("research-modal-open");
    document.body.style.overflow = "hidden";
    window.setTimeout(function () {
      pageBack.focus();
    }, 0);
  }

  function closePageViewer() {
    if (pageViewer.hidden) return;
    pageViewer.hidden = true;
    pageViewer.setAttribute("aria-hidden", "true");
    pageBack.hidden = true;
    pageViewer.classList.remove("is-ready");
    pageLoading.hidden = false;
    pageFrame.src = "about:blank";
    document.body.classList.remove("research-modal-open");
    document.body.style.overflow = viewerPreviousOverflow;
    if (viewerLastFocused && document.contains(viewerLastFocused)) {
      viewerLastFocused.focus();
    }
  }

  function setActiveTab(target) {
    mount.querySelectorAll("[data-tab]").forEach(function (item) {
      var active = item.getAttribute("data-tab") === target;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-selected", String(active));
    });
    mount.querySelector('[data-pane="todo"]').hidden = target !== "todo";
    mount.querySelector('[data-pane="done"]').hidden = target !== "done";
  }

  function submitAudit(result) {
    if (!activeRow || activeRow.status !== "审核中") return;
    var textarea = modal.querySelector("[data-audit-opinion]");
    var error = modal.querySelector("[data-audit-error]");
    var opinion = textarea ? textarea.value.trim() : "";
    if (result === "已驳回" && !opinion) {
      if (error) error.hidden = false;
      if (textarea) {
        textarea.classList.add("is-invalid");
        textarea.focus();
      }
      return;
    }
    activeRow.status = result;
    activeRow.audit = {
      result: result,
      opinion: opinion || "同意",
      auditor: AUDITOR,
      time: formatDateTime(new Date())
    };
    keywordInput.value = "";
    schoolInput.value = "";
    statusSelect.value = "";
    setActiveTab("done");
    render();
    closeModal(false);
    showToast(
      result === "已通过" ? "审核已通过，已转入我的已办" : "申请已驳回，已转入我的已办",
      result === "已通过" ? "" : "error"
    );
  }

  mount.querySelector('[data-action="search"]').addEventListener("click", render);
  mount.querySelector('[data-action="reset"]').addEventListener("click", function () {
    keywordInput.value = "";
    schoolInput.value = "";
    statusSelect.value = "";
    render();
  });
  keywordInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") render();
  });
  schoolInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") render();
  });
  statusSelect.addEventListener("change", render);

  mount.querySelector('[data-action="toggle-filter"]').addEventListener("click", function (event) {
    var hidden = filterCard.hidden;
    filterCard.hidden = !hidden;
    event.currentTarget.title = hidden ? "收起筛选" : "展开筛选";
    event.currentTarget.setAttribute("aria-label", hidden ? "收起筛选" : "展开筛选");
  });
  mount.querySelector('[data-action="refresh"]').addEventListener("click", function () {
    render();
    showToast("列表已刷新");
  });

  mount.querySelectorAll("[data-tab]").forEach(function (tab) {
    tab.addEventListener("click", function () {
      setActiveTab(tab.getAttribute("data-tab"));
    });
  });

  function handleRowAction(event) {
    var button = event.target.closest("[data-row-action]");
    if (!button) return;
    openPageViewer(button.getAttribute("data-row-action") === "audit" ? "audit" : "detail");
  }

  todoTbody.addEventListener("click", handleRowAction);
  doneTbody.addEventListener("click", handleRowAction);

  pageFrame.addEventListener("load", function () {
    if (pageViewer.hidden) return;
    pageViewer.classList.add("is-ready");
    pageLoading.hidden = true;
  });

  pageBack.addEventListener("click", closePageViewer);

  modal.addEventListener("click", function (event) {
    var actionButton = event.target.closest("[data-modal-action]");
    if (actionButton) {
      var action = actionButton.getAttribute("data-modal-action");
      if (action === "close") closeModal(true);
      if (action === "enter-audit") {
        if (!activeRow || activeRow.status !== "审核中") return;
        activeMode = "audit";
        renderModal();
        var textarea = modal.querySelector("[data-audit-opinion]");
        if (textarea) textarea.focus();
      }
      if (action === "reject") submitAudit("已驳回");
      if (action === "pass") submitAudit("已通过");
      if (action === "map") showToast("演示环境暂不支持查看地图", "warning");
      return;
    }
    var tag = event.target.closest("[data-audit-tag]");
    if (!tag) return;
    var opinionInput = modal.querySelector("[data-audit-opinion]");
    if (!opinionInput) return;
    opinionInput.value = tag.getAttribute("data-audit-tag");
    opinionInput.classList.remove("is-invalid");
    var error = modal.querySelector("[data-audit-error]");
    if (error) error.hidden = true;
    opinionInput.focus();
  });

  modal.addEventListener("input", function (event) {
    if (!event.target.hasAttribute("data-audit-opinion")) return;
    event.target.classList.remove("is-invalid");
    var error = modal.querySelector("[data-audit-error]");
    if (error) error.hidden = true;
  });

  document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape") return;
    if (!pageViewer.hidden) {
      event.preventDefault();
      closePageViewer();
      return;
    }
    if (!modal.hidden) {
      event.preventDefault();
      closeModal(true);
    }
  });

  setActiveTab("todo");
  render();
})();
