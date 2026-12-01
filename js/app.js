(function () {
  "use strict";

  // Mobile navigation toggle
  var menuBtn = document.querySelector("[data-menu-toggle]");
  var mainNav = document.querySelector("[data-main-nav]");
  if (menuBtn && mainNav) {
    menuBtn.addEventListener("click", function () {
      var expanded = menuBtn.getAttribute("aria-expanded") === "true";
      menuBtn.setAttribute("aria-expanded", String(!expanded));
      mainNav.classList.toggle("open", !expanded);
    });
  }

  // Site search modal
  var searchModal = document.getElementById("site-search-modal");
  var searchInput = document.getElementById("site-search-input");
  var searchResults = document.getElementById("site-search-results");
  var openBtns = document.querySelectorAll("[data-open-search]");
  var closeBtns = document.querySelectorAll("[data-close-search]");

  function getPrefix() {
    var root = document.documentElement.getAttribute("data-root") || "";
    return root;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderSearch(query) {
    if (!searchResults || !window.SITE_DATA) return;
    var q = (query || "").trim().toLowerCase();
    var pages = window.SITE_DATA.pages || [];
    var matched = q
      ? pages.filter(function (item) {
          return (
            item.title.toLowerCase().indexOf(q) !== -1 ||
            item.keywords.toLowerCase().indexOf(q) !== -1 ||
            item.category.toLowerCase().indexOf(q) !== -1
          );
        })
      : pages.slice(0, 8);

    if (matched.length === 0) {
      searchResults.innerHTML =
        '<div class="empty-state" style="padding:1.25rem">未找到匹配的页面，请尝试搜索“性价比”“微风网络”“飞猫云”“教程”或“VLESS”。</div>';
      return;
    }

    var prefix = getPrefix();
    searchResults.innerHTML = matched
      .slice(0, 12)
      .map(function (item) {
        return (
          '<a class="search-result-item" href="' +
          escapeHtml(prefix + item.path) +
          '">' +
          '<span class="search-result-title">' +
          escapeHtml(item.title) +
          "</span>" +
          '<span class="search-result-meta">' +
          escapeHtml(item.category) +
          " · " +
          escapeHtml(item.summary) +
          "</span></a>"
        );
      })
      .join("");
  }

  if (searchModal && searchInput) {
    openBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        searchModal.classList.add("open");
        searchModal.setAttribute("aria-hidden", "false");
        renderSearch(searchInput.value);
        setTimeout(function () {
          searchInput.focus();
        }, 30);
      });
    });

    closeBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        searchModal.classList.remove("open");
        searchModal.setAttribute("aria-hidden", "true");
      });
    });

    searchModal.addEventListener("click", function (e) {
      if (e.target === searchModal) {
        searchModal.classList.remove("open");
        searchModal.setAttribute("aria-hidden", "true");
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && searchModal.classList.contains("open")) {
        searchModal.classList.remove("open");
        searchModal.setAttribute("aria-hidden", "true");
      }
    });

    searchInput.addEventListener("input", function () {
      renderSearch(searchInput.value);
    });
  }

  // Contact Us modal & clipboard copy
  var contactModal = document.getElementById("site-contact-modal");
  var openContactBtns = document.querySelectorAll("[data-open-contact]");
  var closeContactBtns = document.querySelectorAll("[data-close-contact]");
  if (contactModal) {
    openContactBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        contactModal.classList.add("open");
        contactModal.setAttribute("aria-hidden", "false");
      });
    });
    closeContactBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        contactModal.classList.remove("open");
        contactModal.setAttribute("aria-hidden", "true");
      });
    });
    contactModal.addEventListener("click", function (e) {
      if (e.target === contactModal) {
        contactModal.classList.remove("open");
        contactModal.setAttribute("aria-hidden", "true");
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && contactModal.classList.contains("open")) {
        contactModal.classList.remove("open");
        contactModal.setAttribute("aria-hidden", "true");
      }
    });
  }

  document.querySelectorAll("[data-copy-text]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var val = btn.getAttribute("data-copy-text");
      var orig = btn.getAttribute("data-orig-label") || btn.textContent;
      btn.setAttribute("data-orig-label", orig);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(val).then(function () {
          btn.textContent = "已复制 ✓";
          setTimeout(function () { btn.textContent = orig; }, 1800);
        });
      } else {
        var ta = document.createElement("textarea");
        ta.value = val;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
        btn.textContent = "已复制 ✓";
        setTimeout(function () { btn.textContent = orig; }, 1800);
      }
    });
  });

  // Category filter buttons on blog/index.html and guides/index.html
  document.querySelectorAll("[data-filter-bar]").forEach(function (bar) {
    var targetSelector = bar.getAttribute("data-filter-bar");
    var items = document.querySelectorAll(targetSelector + " [data-category]");
    var countEl = document.querySelector("[data-filter-count]");
    bar.querySelectorAll("[data-filter-cat]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var cat = btn.getAttribute("data-filter-cat");
        bar.querySelectorAll("[data-filter-cat]").forEach(function (b) {
          b.classList.remove("btn-primary");
          b.classList.add("btn-outline");
        });
        btn.classList.remove("btn-outline");
        btn.classList.add("btn-primary");

        var visible = 0;
        items.forEach(function (el) {
          var show = cat === "all" || el.getAttribute("data-category") === cat;
          el.style.display = show ? "" : "none";
          if (show) visible++;
        });
        if (countEl) {
          countEl.textContent = "当前显示 " + visible + " 篇";
        }
      });
    });
  });

  // Interactive per-GB & multiplier calculator on ranking/value
  var calcBtn = document.getElementById("gb-calc-btn");
  if (calcBtn) {
    var calcOut = document.getElementById("gb-calc-result");
    var runCalc = function () {
      var price = parseFloat(document.getElementById("calc-price").value);
      var gb = parseFloat(document.getElementById("calc-gb").value);
      var mult = parseFloat(document.getElementById("calc-mult").value);
      var cycle = document.getElementById("calc-cycle").value;
      if (!(price > 0) || !(gb > 0) || !(mult > 0)) {
        calcOut.textContent = "请输入大于 0 的套餐价格、标称流量和节点倍率。";
        return;
      }
      var effectiveGb = gb / mult;
      var perGb = price / effectiveGb;
      var cycleLabel = cycle === "annual" ? "年付周期" : cycle === "unlimited-time" ? "不限时流量包（注意：不按月重置）" : "月付周期";
      calcOut.innerHTML =
        "<strong>核算结果（" +
        escapeHtml(cycleLabel) +
        "）：</strong>折合真实可用流量约 <strong>" +
        effectiveGb.toFixed(1) +
        " GB</strong>，每 GB 实际成本约为 <strong>" +
        perGb.toFixed(3) +
        "</strong>（同输入币种）。";
    };
    calcBtn.addEventListener("click", runCalc);
    runCalc();
  }

  // Interactive Airport/VPN Compare Tool
  var compareRoot = document.getElementById("compare-app");
  if (compareRoot && window.SITE_DATA && window.SITE_DATA.airports) {
    var airports = window.SITE_DATA.airports;
    var selectedIds = ["breezenet", "feimaoyun", "yinxingren"];
    var selectEl = document.getElementById("compare-select");
    var addBtn = document.getElementById("compare-add-btn");
    var chipsEl = document.getElementById("compare-chips");
    var tableWrapEl = document.getElementById("compare-table-wrap");
    var prefix = getPrefix();

    function populateSelect() {
      if (!selectEl) return;
      selectEl.innerHTML = airports
        .map(function (a) {
          return '<option value="' + escapeHtml(a.id) + '">' + escapeHtml(a.name) + "（" + escapeHtml(a.shortTag) + "）</option>";
        })
        .join("");
    }

    function renderCompare() {
      var chosen = selectedIds
        .map(function (id) {
          return airports.find(function (a) { return a.id === id; });
        })
        .filter(Boolean);

      if (chipsEl) {
        chipsEl.innerHTML = chosen
          .map(function (a) {
            return (
              '<span class="chip">' +
              escapeHtml(a.name) +
              ' <button type="button" aria-label="移除 ' +
              escapeHtml(a.name) +
              '" data-remove-id="' +
              escapeHtml(a.id) +
              '">×</button></span>'
            );
          })
          .join("");

        chipsEl.querySelectorAll("[data-remove-id]").forEach(function (btn) {
          btn.addEventListener("click", function () {
            var id = btn.getAttribute("data-remove-id");
            selectedIds = selectedIds.filter(function (x) { return x !== id; });
            renderCompare();
          });
        });
      }

      if (!tableWrapEl) return;
      if (chosen.length < 2) {
        tableWrapEl.innerHTML =
          '<div class="empty-state">请至少选择 2 个品牌进行横向对比（当前已选 ' +
          chosen.length +
          " 个，最多支持 4 个）。</div>";
        return;
      }

      var rows = [
        {
          label: "资料状态",
          get: function (a) {
            return a.testStatus === "official-data" ? "参考价格/流量已核对（测速尚未核实）" : "尚未核实";
          }
        },
        {
          label: "套餐价格",
          get: function (a) { return a.billingCycleLabel + (a.coupon ? "（优惠码：" + a.coupon + "）" : ""); }
        },
        {
          label: "套餐流量",
          get: function (a) { return a.trafficLabel; }
        },
        {
          label: "每 GB 成本",
          get: function (a) { return a.perGbLabel; }
        },
        {
          label: "线路类型",
          get: function (a) { return a.lineType || a.category; }
        },
        {
          label: "节点地区",
          get: function (a) { return a.regionCountLabel; }
        },
        {
          label: "支持协议",
          get: function (a) { return a.protocols.join("、"); }
        },
        {
          label: "设备限制",
          get: function (a) { return a.deviceLimit; }
        },
        {
          label: "AI 服务支持",
          get: function (a) { return a.aiSupport.join("；"); }
        },
        {
          label: "流媒体支持",
          get: function (a) { return a.streamingSupport.join("；"); }
        },
        {
          label: "主要优点",
          get: function (a) { return "<ul><li>" + a.advantages.map(escapeHtml).join("</li><li>") + "</li></ul>"; },
          raw: true
        },
        {
          label: "注意事项 / 缺点",
          get: function (a) { return "<ul><li>" + a.disadvantages.map(escapeHtml).join("</li><li>") + "</li></ul>"; },
          raw: true
        },
        {
          label: "详情与官网直达",
          get: function (a) {
            return (
              '<span class="table-actions"><a href="' +
              escapeHtml(prefix + "airport/" + a.slug + "/index.html") +
              '">档案</a><span>·</span><a href="' +
              escapeHtml(prefix + "review/" + a.slug + "/index.html") +
              '">评测</a><span>·</span><a href="' +
              escapeHtml(a.affiliateUrl || a.officialUrl) +
              '" target="_blank" rel="noopener noreferrer nofollow">直达官网</a></span>'
            );
          },
          raw: true
        }
      ];

      var thead =
        "<thead><tr><th>对比维度</th>" +
        chosen.map(function (a) { return "<th>" + escapeHtml(a.name) + "</th>"; }).join("") +
        "</tr></thead>";

      var tbody =
        "<tbody>" +
        rows
          .map(function (r) {
            return (
              "<tr><th>" +
              escapeHtml(r.label) +
              "</th>" +
              chosen
                .map(function (a) {
                  var val = r.get(a);
                  return "<td>" + (r.raw ? val : escapeHtml(val)) + "</td>";
                })
                .join("") +
              "</tr>"
            );
          })
          .join("") +
        "</tbody>";

      tableWrapEl.innerHTML = '<div class="table-wrap"><table>' + thead + tbody + "</table></div>";
    }

    populateSelect();
    renderCompare();

    if (addBtn && selectEl) {
      addBtn.addEventListener("click", function () {
        var id = selectEl.value;
        if (!id || selectedIds.indexOf(id) !== -1) return;
        if (selectedIds.length >= 4) {
          alert("最多同时对比 4 个品牌，请先移除一个再添加。");
          return;
        }
        selectedIds.push(id);
        renderCompare();
      });
    }
  }
})();
