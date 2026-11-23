(function () {
  "use strict";

  var pageName = decodeURIComponent((window.location.pathname.split("/").pop() || "").toLowerCase());

  function go(fileName) {
    window.location.href = fileName;
  }

  function buttonText(button) {
    return (button.textContent || "").replace(/\s+/g, "").trim();
  }

  function canNavigate(button) {
    return button && !button.disabled && !button.classList.contains("is-disabled");
  }

  function bind(button, destination) {
    if (!canNavigate(button)) return;
    button.addEventListener("click", function (event) {
      event.preventDefault();
      event.stopPropagation();
      go(destination);
    });
  }

  document.querySelectorAll(".el-sub-menu").forEach(function (item) {
    var title = item.querySelector(":scope > .el-sub-menu__title");
    var panel = item.querySelector(":scope > .el-menu--inline");
    if (!title || !panel) return;

    title.style.cursor = "pointer";
    title.addEventListener("click", function (event) {
      event.preventDefault();
      event.stopPropagation();
      var isOpen = panel.style.display !== "none";
      panel.style.display = isOpen ? "none" : "block";
      item.setAttribute("aria-expanded", String(!isOpen));
      var arrow = title.querySelector(".el-sub-menu__icon-arrow");
      if (arrow) arrow.style.transform = isOpen ? "none" : "rotate(180deg)";
    });
  });

  document.querySelectorAll(".el-button").forEach(function (button) {
    var text = buttonText(button);
    if (text === "新增" && !button.classList.contains("is-link")) {
      bind(button, "添加培训课程.html");
      return;
    }
    if (text === "详情" && button.classList.contains("is-link")) {
      bind(button, "详情.html");
      return;
    }
    if (text === "修改" && button.classList.contains("is-link")) {
      bind(button, "修改培训课程.html");
      return;
    }
    if ((text === "提交" || text === "取消" || text === "关闭") && button.closest(".el-dialog__footer")) {
      bind(button, "司机学习.html");
    }
  });

  document.querySelectorAll(".el-dialog__headerbtn").forEach(function (button) {
    button.addEventListener("click", function (event) {
      event.preventDefault();
      event.stopPropagation();
      go("司机学习.html");
    });
  });

  document.querySelectorAll("video.detail-video-player").forEach(function (video) {
    if (!video.getAttribute("src")) {
      video.setAttribute("src", "视频.mp4");
      video.setAttribute("type", "video/mp4");
    }
  });

  function fitDriverLearningTable() {
    if (pageName !== "司机学习.html") return;

    var tables = [
      document.querySelector(".el-table__header"),
      document.querySelector(".el-table__body")
    ].filter(Boolean);
    if (!tables.length) return;

    var widths = ["5%", "27%", "8%", "13%", "22%", "8%", "17%"];
    tables.forEach(function (table) {
      table.style.width = "100%";
      table.style.tableLayout = "fixed";
      table.querySelectorAll("colgroup col").forEach(function (col, index) {
        col.removeAttribute("width");
        col.style.width = widths[index] || "auto";
      });
    });

    document.querySelectorAll(".el-table .cell[style*='width']").forEach(function (cell) {
      cell.style.width = "auto";
    });
  }

  fitDriverLearningTable();
  window.setTimeout(fitDriverLearningTable, 150);
  window.addEventListener("resize", fitDriverLearningTable);

  document.documentElement.setAttribute("data-demo-page", pageName);
})();
