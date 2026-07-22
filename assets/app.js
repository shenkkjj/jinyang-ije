// 《晋阳劫：孤城弈》真实视频播放器与状态机 - 视觉返工版
// 保留剧情、视频播放、状态机、存档和跳转逻辑，仅更新HTML结构与CSS类名
(function () {
  "use strict";

  const story = window.JINYANG_STORY;
  const app = document.getElementById("app");

  const roleLabels = { common: "公共", zhao: "赵怀忠线", qian: "钱百万线", sun: "孙离线" };
  const roleNames = { zhao: "赵怀忠", qian: "钱百万", sun: "孙离" };
  const roleRelics = { zhao: "甲胄残片", qian: "粮账残页", sun: "断封密信" };
  const roleThemes = {
    zhao: "水门、军报与民坊",
    qian: "军需、饥民与账簿",
    sun: "接收、迁民与残档"
  };
  const roleIdentity = {
    zhao: "北汉守城军官",
    qian: "晋阳粮商",
    sun: "宋军低阶小吏"
  };

  const IMG = {
    bgStart: "assets/images/bg_start_jinyang_ruins.png",
    artifact: "assets/images/artifact_three_remnants.png",
    placeholder: "assets/images/placeholder_video_missing.png",
    roles: {
      zhao: "assets/images/role_zhao_huaizhong.png",
      qian: "assets/images/role_qian_baiwan.png",
      sun: "assets/images/role_sun_li.png"
    }
  };

  const isDebugMode = new URLSearchParams(window.location.search).get("debug") === "1";

  function stageBackgroundFor(node) {
    if (node.type === "prologue") return IMG.bgStart;
    if (node.type === "intro" || node.type === "ending") return IMG.roles[node.role] || "";
    return "";
  }

  const state = {
    currentNodeId: story.startNode,
    selectedRole: "",
    paths: { zhao: [], qian: [], sun: [] },
    scores: { zhao: {}, qian: {}, sun: {} },
    visited: []
  };

  function loadSave() {
    try {
      const saved = JSON.parse(localStorage.getItem(story.storageKey) || "null");
      if (!saved || !saved.currentNodeId || !story.nodes[saved.currentNodeId]) return false;
      state.currentNodeId = saved.currentNodeId;
      state.selectedRole = saved.selectedRole || "";
      state.paths = Object.assign({ zhao: [], qian: [], sun: [] }, saved.paths || {});
      state.scores = Object.assign({ zhao: {}, qian: {}, sun: {} }, saved.scores || {});
      state.visited = Array.isArray(saved.visited) ? saved.visited : [];
      return true;
    } catch (_) {
      return false;
    }
  }

  function saveState() {
    try { localStorage.setItem(story.storageKey, JSON.stringify(state)); } catch (_) {}
  }

  function clearSave() {
    try { localStorage.removeItem(story.storageKey); } catch (_) {}
    state.currentNodeId = story.startNode;
    state.selectedRole = "";
    state.paths = { zhao: [], qian: [], sun: [] };
    state.scores = { zhao: {}, qian: {}, sun: {} };
    state.visited = [];
  }

  // ========== 结局判定 ==========
  function resolveEnding(role) {
    const scores = state.scores[role] || {};
    const path = state.paths[role] || [];
    const get = (k) => scores[k] || 0;

    if (role === "zhao") {
      if (get("falseRecord") >= 1) return "zhao_end_false_record";
      if (get("duty") + get("truth") >= 4) return "zhao_end_guard";
      return "zhao_end_survivor";
    }
    if (role === "qian") {
      if (get("people") >= 3) return "qian_end_benevolent";
      if (get("conceal") >= 1 && get("truth") === 0) return "qian_end_slandered";
      if (get("survival") >= 2) return "qian_end_migrant";
      if (path[4] === "A" && get("truth") >= 2) return "qian_end_slandered";
      return "qian_end_migrant";
    }
    if (role === "sun") {
      if (get("official") >= 4 && get("evidence") === 0) return "sun_end_merit";
      if (get("compassion") >= 3) return "sun_end_fugitive";
      if (get("evidence") >= 1) return "sun_end_witness";
      return "sun_end_merit";
    }
    return story.startNode;
  }

  // 根据choices推断结局记录卡片状态
  function inferRecord(role, endingId) {
    const scores = state.scores[role] || {};
    const get = (k) => scores[k] || 0;
    const junling = get("duty") >= 2 ? "执行" : "违令";
    const minxin = (get("compassion") + get("people")) >= 2 ? "保全" : "受损";
    let zhengju = "湮没";
    if (endingId === "zhao_end_guard" || endingId === "qian_end_benevolent" || endingId === "sun_end_witness") zhengju = "留下";
    if (endingId === "zhao_end_false_record" || endingId === "qian_end_slandered" || endingId === "sun_end_fugitive") zhengju = "湮没";
    const prefix = { zhao: "ZH", qian: "QB", sun: "SL" }[role] || "XX";
    const archiveId = `ARCHIVE ${prefix}-0${Math.floor(Math.random()*3)+1} / ${role === "zhao" ? "969" : "979"}`;
    return { junling, minxin, zhengju, archiveId };
  }

  // 结局补充文案（quote等）
  const endingExtras = {
    zhao_end_guard: { quote: "残卷上只有几道水痕和一行小字：\"城可毁，水道不可失其名。\"" },
    zhao_end_survivor: { quote: "甲片残损，姓名模糊，但守城之人未被完全抹去。" },
    zhao_end_false_record: { quote: "军籍上的名字被涂改，真相沉入水底，再无人打捞。" },
    qian_end_benevolent: { quote: "账簿里记下的不是银钱，是乱世间一口热饭的重量。" },
    qian_end_migrant: { quote: "迁徙路上，一袋粟米比一枚官印更能证明人活过。" },
    qian_end_slandered: { quote: "朱笔判下奸商二字，账册被焚，只有巷口老人记得那碗米。" },
    sun_end_merit: { quote: "功勋簿上添了名字，密信在火盆里化为灰烬。" },
    sun_end_witness: { quote: "一份副本藏在墙缝中，百年后被雨水冲出来。" },
    sun_end_fugitive: { quote: "他从名册里消失，但那封密信没有沉入河底。" }
  };

  // ========== 播放器状态机 ==========
  let currentPlayer = null;

  function destroyCurrentPlayer() {
    if (currentPlayer) {
      currentPlayer.destroy();
      currentPlayer = null;
    }
  }

  function createVideoPlayer(node, video, placeholder, stageBgEl, actionArea, replayBtn, playOverlay, statusLive, subtitleEl) {
    const player = {
      state: "loading",
      node: node,
      video: video,
      placeholder: placeholder,
      stageBgEl: stageBgEl,
      actionArea: actionArea,
      replayBtn: replayBtn,
      playOverlay: playOverlay,
      statusLive: statusLive,
      subtitleEl: subtitleEl,
      hasDedicatedBg: !!stageBackgroundFor(node),
      loaded: false,
      ended: false,
      error: false,
      listeners: [],

      on(event, handler) {
        this.video.addEventListener(event, handler);
        this.listeners.push([event, handler]);
      },
      setStatus(message) {
        if (this.statusLive) this.statusLive.textContent = message;
      },
      setState(newState) {
        if (this.state === newState) return;
        this.state = newState;
        this.updateUI();
        const stage = this.video.closest('.stage');
        if (stage) stage.setAttribute('data-state', newState);
      },
      updateUI() {
        switch (this.state) {
          case "loading":
            if (this.replayBtn) this.replayBtn.hidden = true;
            this.playOverlay.hidden = true;
            this.hideActions();
            this.hideSubtitle();
            this.setStatus("片段加载中");
            break;
          case "playing":
            if (this.hasDedicatedBg && this.stageBgEl) this.stageBgEl.hidden = true;
            this.video.style.visibility = "";
            if (this.placeholder) this.placeholder.hidden = true;
            if (this.replayBtn) this.replayBtn.hidden = false;
            this.playOverlay.hidden = true;
            this.hideActions();
            this.setStatus("片段播放中");
            break;
          case "paused":
            if (this.replayBtn) this.replayBtn.hidden = false;
            this.setStatus("片段已暂停");
            break;
          case "ended":
            if (this.replayBtn) this.replayBtn.hidden = false;
            this.playOverlay.hidden = true;
            this.showActions();
            this.hideSubtitle();
            this.setStatus("片段播放完毕");
            break;
          case "error":
            if (this.hasDedicatedBg && this.stageBgEl) this.stageBgEl.hidden = false;
            this.video.style.visibility = "hidden";
            if (this.placeholder) this.placeholder.hidden = false;
            if (this.replayBtn) this.replayBtn.hidden = true;
            this.playOverlay.hidden = true;
            this.showActions();
            this.hideSubtitle();
            this.setStatus("片段加载失败，可继续流程");
            break;
        }
      },
      showSubtitle(text) {
        if (this.subtitleEl && text) {
          this.subtitleEl.textContent = text;
          this.subtitleEl.classList.add("visible");
        }
      },
      hideSubtitle() {
        if (this.subtitleEl) this.subtitleEl.classList.remove("visible");
      },
      play() {
        const p = this.video.play();
        if (p && typeof p.then === "function") {
          p.then(() => this.setState("playing")).catch(() => {
            this.playOverlay.hidden = false;
            this.setStatus("等待播放");
          });
        } else {
          this.setState("playing");
        }
      },
      showActions() {
        if (this.actionArea) {
          this.actionArea.style.visibility = "";
          this.actionArea.removeAttribute("aria-hidden");
          this.actionArea.querySelectorAll("button").forEach((btn) => { btn.tabIndex = 0; });
          const firstBtn = this.actionArea.querySelector("button");
          if (firstBtn) firstBtn.focus();
        }
      },
      hideActions() {
        if (this.actionArea) {
          this.actionArea.style.visibility = "hidden";
          this.actionArea.setAttribute("aria-hidden", "true");
          this.actionArea.querySelectorAll("button").forEach((btn) => { btn.tabIndex = -1; });
        }
      },
      replay() {
        this.ended = false;
        this.video.currentTime = 0;
        this.hideActions();
        const p = this.video.play();
        if (p && typeof p.then === "function") {
          p.then(() => this.setState("playing")).catch(() => { this.playOverlay.hidden = false; });
        } else {
          this.setState("playing");
        }
      },
      destroy() {
        this.listeners.forEach(([event, handler]) => { this.video.removeEventListener(event, handler); });
        this.listeners = [];
        try { this.video.pause(); } catch (_) {}
        try { this.video.removeAttribute("src"); this.video.load(); } catch (_) {}
      }
    };

    player.on("loadeddata", () => { if (!player.loaded && !player.error) player.loaded = true; });
    player.on("canplay", () => { if (!player.loaded && !player.error) player.loaded = true; });
    player.on("playing", () => { if (!player.error && !player.ended) player.setState("playing"); });
    player.on("pause", () => { if (!player.error && !player.ended) player.setState("paused"); });
    player.on("seeking", () => {
      // 用户拖动进度条时，如果之前进入 ended，允许重新播放
      if (player.ended && !player.error) {
        player.ended = false;
        player.hideActions();
      }
    });
    player.on("ended", () => {
      if (player.ended || player.error) return;
      player.ended = true;
      player.setState("ended");
    });
    player.on("error", () => { if (!player.error) { player.error = true; player.setState("error"); } });

    player.updateUI();
    return player;
  }

  // ========== 控件绑定 ==========
  function bindControls(player) {
    const video = player.video;
    const replayBtn = player.replayBtn;
    const playOverlay = player.playOverlay;

    if (replayBtn) replayBtn.addEventListener("click", () => { player.replay(); });
    const manualPlayBtn = playOverlay.querySelector('[data-ctrl="manualplay"]');
    manualPlayBtn.addEventListener("click", () => { playOverlay.hidden = true; video.play(); });
    playOverlay.addEventListener("click", (e) => { if (e.target === playOverlay) { playOverlay.hidden = true; video.play(); } });

    window.addEventListener("beforeunload", () => { try { video.pause(); } catch (_) {} }, { once: true });
  }

  // ========== 渲染：首页（P01） ==========
  function renderHome() {
    destroyCurrentPlayer();
    const hasSave = loadSave();
    app.innerHTML = `
      <section class="screen home">
        <div class="home-bg" aria-hidden="true" style="background-image:url('${IMG.bgStart}')"></div>
        <div class="home-bg-overlay" aria-hidden="true"></div>
        <section class="home-content">
          <div class="home-divider" aria-hidden="true"></div>
          <p class="home-kicker">晋阳残档 · 互动影游</p>
          <h1 class="home-title">${story.title}</h1>
          <p class="home-subtitle">${story.subtitle}</p>
          <p class="home-desc">你无法改写晋阳的结局，只能决定谁被历史记住。</p>
          <div class="home-buttons">
            <button class="btn-cinnabar" data-action="start">开启残档</button>
            ${hasSave ? '<button class="btn-outline" data-action="continue">继续上次记录</button>' : ""}
            <button class="btn-ghost" data-action="reset">清除进度</button>
          </div>
          <p class="home-tip">耳机体验更佳</p>
        </section>
        <p class="home-archive">IDHFUS / ARCHIVE 00</p>
      </section>
    `;
    bind("start", () => { clearSave(); renderNode(story.startNode); });
    if (hasSave) bind("continue", () => renderNode(state.currentNodeId));
    bind("reset", () => { clearSave(); renderHome(); });
  }

  // ========== 渲染：角色选择页（P02） ==========
  function renderRoleSelect(node) {
    destroyCurrentPlayer();
    const roles = story.roles;
    app.innerHTML = `
      <section class="screen roles-page">
        <div class="roles-bg" aria-hidden="true" style="background-image:url('${IMG.artifact}')"></div>
        <div class="roles-overlay" aria-hidden="true"></div>
        <header class="roles-header">
          <p class="roles-kicker">残档 01 / 选择人物</p>
          <h1 class="roles-title">选择一件残物</h1>
          <p class="roles-subtitle">三条人物线彼此独立。进入后，本轮无法中途切换人物。</p>
        </header>
        <section class="roles-grid">
          ${["zhao","qian","sun"].map((key) => {
            const r = roles[key];
            return `
              <article class="role-card ${key} ${key === "zhao" ? "active" : ""}" data-role="${key}" data-option="${key}" role="button" tabindex="0" aria-label="选择${r.name}">
                <img src="${IMG.roles[key]}" alt="">
                <div class="role-card-veil" aria-hidden="true"></div>
                <div class="role-card-text">
                  <span class="role-tag">${r.relic}</span>
                  <span class="role-name">${r.name}</span>
                  <span class="role-identity">${roleIdentity[key]}</span>
                  <span class="role-theme">${roleThemes[key]}</span>
                  <span class="role-enter">进入此残档 →</span>
                </div>
              </article>`;
          }).join("")}
        </section>
        <p class="roles-footer">选择人物不是选择阵营，而是选择一份被保存下来的历史证词。</p>
      </section>
    `;
    app.querySelectorAll(".role-card").forEach((card) => {
      const select = () => chooseRole(node, card.dataset.option);
      card.addEventListener("click", select);
      card.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); select(); } });
    });
  }

  // ========== 渲染：剧情/视频节点（P03对应choice类型） ==========
  function renderStage(node) {
    destroyCurrentPlayer();

    const videoSrc = `videos/${encodeURI(node.video)}`;
    const stageBg = stageBackgroundFor(node);
    const stageBgAttr = stageBg ? ` style="background-image:url('${stageBg}')"` : "";
    const hasDedicatedBg = !!stageBg;
    const placeholderHiddenAttr = " hidden";

    // 幕数显示：第一幕/五幕等
    const actMatch = (node.act || node.title || "").match(/第([一二三四五])幕/);
    const actNumMap = { "一": "一", "二": "二", "三": "三", "四": "四", "五": "五" };
    const actLabel = actMatch ? `第${actNumMap[actMatch[1]]}幕 / 五幕` : "";

    const hintText = node.type === "choice" ? "选择将被记录，但不代表存在正确答案" : "";

    app.innerHTML = `
      <section class="screen stage" data-role="${node.role}" data-node-type="${node.type}" data-state="loading">
        <div class="stage-bg" aria-hidden="true"${stageBgAttr}></div>
        <video class="stage-video" playsinline webkit-playsinline preload="metadata" src="${videoSrc}" controls></video>
        <div class="placeholder" data-placeholder style="background-image:url('${IMG.placeholder}')"${placeholderHiddenAttr}>
          <div class="placeholder-card">
            <p class="placeholder-sub" style="color:var(--gold);font-weight:600;letter-spacing:0.1em;">残档影像待接入</p>
            <h2 class="placeholder-title">${node.title}</h2>
            <p class="placeholder-sub">该段影像已完成策划编号，等待剪辑成片归档。</p>
            <p class="placeholder-meta">当前节点：${node.title} / 文件：${node.video}</p>
            <p class="placeholder-hint">可先继续测试分支；最终效果以剪辑成片接入后为准。</p>
          </div>
        </div>
        <div class="stage-subtitle" data-subtitle aria-live="polite"></div>
        <header class="stage-topbar">
          <div class="stage-topbar-left">${roleLabels[node.role] || "晋阳残档"} · 成片${node.number}</div>
          <div class="stage-topbar-right">
            ${actLabel ? `<span class="stage-act-indicator">${actLabel}</span>` : ""}
            <button class="icon-btn" data-ctrl="replay" title="重播" aria-label="重播">↻</button>
            <button class="icon-btn" data-action="home" title="返回首页" aria-label="返回首页">⌂</button>
            ${node.role !== "common" ? `<button class="icon-btn" data-action="roles" title="回到人物选择" aria-label="回到人物选择">☰</button>` : ""}
          </div>
        </header>
        <div class="play-overlay" data-play-overlay hidden>
          <button class="play-btn" data-ctrl="manualplay" title="播放片段" aria-label="播放片段">▶ 播放片段</button>
        </div>
        <div class="status-live" data-status-live aria-live="polite" aria-atomic="true"></div>
        <div class="stage-info${node.type === "roleSelect" ? " stage-info-center" : ""}">
          <div class="stage-info-top">
            ${node.type === "ending" ? "" : `<div class="stage-meta">
              <p class="node-act">${node.act || node.title}</p>
              <h2 class="node-title">${node.type === "choice" ? getChoiceQuestion(node) : node.title}</h2>
              ${node.type !== "choice" && node.summary ? `<p class="node-summary">${node.summary}</p>` : ""}
            </div>`}
          </div>
          <div class="action-area" data-action-area style="visibility:hidden" aria-hidden="true"></div>
        </div>
        ${hintText ? `<p class="stage-hint">${hintText}</p>` : ""}
      </section>
    `;

    const video = app.querySelector("video");
    const placeholder = app.querySelector("[data-placeholder]");
    const stageBgEl = app.querySelector(".stage-bg");
    const actionArea = app.querySelector("[data-action-area]");
    const replayBtn = app.querySelector('[data-ctrl="replay"]');
    const playOverlay = app.querySelector("[data-play-overlay]");
    const statusLive = app.querySelector("[data-status-live]");
    const subtitleEl = app.querySelector("[data-subtitle]");

    bind("home", renderHome);
    bind("roles", () => renderNode(story.roleSelectNode));

    if (hasDedicatedBg) video.style.visibility = "hidden";

    currentPlayer = createVideoPlayer(node, video, placeholder, stageBgEl, actionArea, replayBtn, playOverlay, statusLive, subtitleEl);
    bindControls(currentPlayer);
    renderStageActions(node, actionArea);

    requestAnimationFrame(() => { currentPlayer.play(); });
  }

  // 获取choice节点的问题文本（从title或summary推断）
  function getChoiceQuestion(node) {
    // 赵怀忠第一幕特殊处理
    if (node.id === "zhao_m1_choice") return "水门与民坊同时告急，你先救哪一处？";
    return node.title.replace(/第[一二三四五]幕\s*·\s*/, "");
  }

  // 获取选项小字描述
  function getChoiceDetail(node, optKey) {
    const id = node.id;
    const map = {
      "zhao_m1_choice": { A: "遵守军令，保住城防要隘", B: "违令离岗，先救被困百姓" },
      "zhao_m2_choice": { A: "冒险袭营，打乱敌军部署", B: "坚守不出，等待援军" },
      "qian_m1_choice": { A: "开仓放粮，救城中饥民", B: "闭仓自保，等待官军" },
      "sun_m1_choice": { A: "如实登记，保全残档", B: "销毁密信，换取功名" }
    };
    return (map[id] && map[id][optKey]) || (optKey === "A" ? "选择此项" : "选择此项");
  }

  // ========== 渲染：结局页（P04） ==========
  function renderEnding(node) {
    destroyCurrentPlayer();
    const endingKey = node.ending;
    const ending = story.endings[endingKey] || {};
    const role = node.role;
    const rec = inferRecord(role, endingKey);
    const extra = endingExtras[endingKey] || { quote: "晋阳旧城的水声从未真正停歇。" };
    const artifactImg = IMG.artifact;
    const roleImg = IMG.roles[role];

    app.innerHTML = `
      <section class="screen ending-page" style="position:relative;">
        <div class="ending-bg" aria-hidden="true" style="background-image:url('${IMG.bgStart}')"></div>
        <div class="ending-bg-overlay" aria-hidden="true"></div>
        <div class="ending-left">
          <p class="ending-kicker">残档结局 · 留证</p>
          <h1 class="ending-title">${ending.title || node.title}</h1>
          <p class="ending-line">${ending.line || ""}</p>
          <div class="ending-quote">
            <p class="ending-quote-label">后世记忆</p>
            <p class="ending-quote-text">${extra.quote}</p>
          </div>
          <div class="ending-buttons">
            <button class="btn-cinnabar" data-action="view">查看完整残档</button>
            <button class="btn-outline" data-action="roles">选择另一人物</button>
            <button class="btn-text-link" data-action="home">返回封面</button>
          </div>
          <p class="ending-footnote">北汉覆亡与晋阳旧城毁弃不可改写</p>
          <div class="path-log" data-path-log hidden style="margin-top:20px;color:var(--paper-dim);font-family:var(--sans);font-size:0.88rem;line-height:1.8;"></div>
        </div>
        <div class="ending-right">
          <div class="ending-artifact" style="background-image:url('${roleImg || artifactImg}')" aria-hidden="true"></div>
          <div class="ending-record">
            <p class="ending-record-title">本轮记录</p>
            <div class="ending-record-list">
              <div class="ending-record-item"><span class="ending-record-key">人物线</span><span class="ending-record-val">${roleNames[role] || role}</span></div>
              <div class="ending-record-item"><span class="ending-record-key">军令</span><span class="ending-record-val">${rec.junling}</span></div>
              <div class="ending-record-item"><span class="ending-record-key">民心</span><span class="ending-record-val">${rec.minxin}</span></div>
              <div class="ending-record-item"><span class="ending-record-key">证据</span><span class="ending-record-val">${rec.zhengju}</span></div>
            </div>
            <p class="ending-record-id">${rec.archiveId}</p>
          </div>
        </div>
      </section>
    `;
    bind("home", renderHome);
    bind("roles", () => renderNode(story.roleSelectNode));
    const viewBtn = app.querySelector('[data-action="view"]');
    const log = app.querySelector("[data-path-log]");
    viewBtn.addEventListener("click", () => {
      log.hidden = !log.hidden;
      if (!log.hidden) log.innerHTML = renderPathLog(role);
    });
  }

  // ========== 节点路由 ==========
  function renderNode(nodeId) {
    destroyCurrentPlayer();
    const node = story.nodes[nodeId];
    if (!node) { renderHome(); return; }
    state.currentNodeId = nodeId;
    if (!state.visited.includes(nodeId)) state.visited.push(nodeId);
    saveState();

    // 所有节点类型（包括ending）都走renderStage播放视频
    renderStage(node);
  }

  // ========== stage内操作区渲染 ==========
  function renderStageActions(node, actionArea) {
    if (node.type === "roleSelect") {
      var cardsHtml = node.options.map(function(opt) {
        var role = story.roles[opt.key] || {};
        return '<button class="choice choice-role" data-option="' + opt.key + '" style="background-image:url(\'' + (IMG.roles[opt.key] || "") + '\')" aria-label="选择' + opt.label + '">' +
          '<span class="choice-role-veil" aria-hidden="true"></span>' +
          '<span class="choice-role-text">' +
            '<strong class="choice-role-relic">' + (role.relic || opt.label) + '</strong>' +
            '<span class="choice-role-name">' + (role.name || "") + '</span>' +
            '<span class="choice-role-identity">' + (role.identity || "") + '</span>' +
            '<span class="choice-role-theme">' + (role.theme || "") + '</span>' +
            '<span class="choice-role-enter">进入此残档 →</span>' +
          '</span>' +
        '</button>';
      }).join("");
      var footnoteHtml = node.footnote ? '<p class="role-footnote">' + node.footnote + '</p>' : '';
      actionArea.innerHTML = '<div class="choice-list choice-list-3">' + cardsHtml + '</div>' + footnoteHtml;
      actionArea.querySelectorAll(".choice-role").forEach(function(btn) {
        btn.addEventListener("click", function() { chooseRole(node, btn.dataset.option); });
      });
      return;
    }

    if (node.type === "choice") {
      actionArea.innerHTML =
        `<div class="choice-list">` +
        node.options.map((opt, i) => `
          <button class="choice ${opt.key === "A" ? "choice-a" : "choice-b"}" data-option="${opt.key}">
            <span class="choice-label">${opt.label}</span>
            <span class="choice-detail">${getChoiceDetail(node, opt.key)}</span>
          </button>`).join("") +
        `</div>`;
      actionArea.querySelectorAll("[data-option]").forEach((btn) => {
        btn.addEventListener("click", () => chooseOption(node, btn.dataset.option));
      });
      return;
    }

    if (node.resolver) {
      actionArea.innerHTML = `<div class="action-row"><button class="btn btn-primary" data-next>查看结局</button></div>`;
      actionArea.querySelector("[data-next]").addEventListener("click", () => {
        const endingId = resolveEnding(node.resolver);
        renderNode(endingId);
      });
      return;
    }

    if (node.type === "ending") {
      const ending = story.endings[node.ending] || {};
      const extra = endingExtras[node.ending] || { quote: "晋阳旧城的水声从未真正停歇。" };
      const rec = inferRecord(node.role, node.ending);
      actionArea.innerHTML = `
        <div class="ending-block">
          <p class="ending-kicker">残档结局 · 留证</p>
          <h2 class="ending-title">${ending.title || node.title}</h2>
          <p class="ending-line">${ending.line || ""}</p>
          <div class="ending-quote">
            <p class="ending-quote-text">${extra.quote}</p>
          </div>
        </div>
        <div class="action-row">
          <button class="btn btn-primary" data-action="roles">选择另一人物</button>
          <button class="btn" data-action="view">查看完整残档</button>
          <button class="btn btn-ghost" data-action="reset">重置全部进度</button>
        </div>
        <div class="path-log" data-path-log hidden></div>
      `;
      actionArea.querySelector('[data-action="roles"]').addEventListener("click", () => renderNode(story.roleSelectNode));
      actionArea.querySelector('[data-action="view"]').addEventListener("click", () => {
        const log = actionArea.querySelector("[data-path-log]");
        log.hidden = !log.hidden;
        if (!log.hidden) log.innerHTML = renderPathLog(node.role);
      });
      actionArea.querySelector('[data-action="reset"]').addEventListener("click", () => { clearSave(); renderHome(); });
      return;
    }

    // prologue / intro / result
    actionArea.innerHTML = `
      <div class="action-row">
        <button class="btn btn-primary" data-next>继续</button>
        ${node.role !== "common" ? '<button class="btn-ghost btn" data-roles>回到人物选择</button>' : ""}
      </div>
    `;
    actionArea.querySelector("[data-next]").addEventListener("click", () => renderNode(node.next));
    const rolesBtn = actionArea.querySelector("[data-roles]");
    if (rolesBtn) rolesBtn.addEventListener("click", () => renderNode(story.roleSelectNode));
  }

  function renderPathLog(role) {
    const path = state.paths[role] || [];
    if (!path.length) return "<p>本线尚无选择记录。</p>";
    const labels = [];
    for (let i = 0; i < path.length; i += 1) {
      const choiceNode = findChoiceNode(role, i + 1);
      const opt = choiceNode && choiceNode.options.find((o) => o.key === path[i]);
      labels.push(`<p>第${i + 1}幕：${opt ? opt.label : path[i]}（${path[i]}）</p>`);
    }
    return labels.join("");
  }

  function findChoiceNode(role, index) {
    const id = `${role}_m${index}_choice`;
    return story.nodes[id];
  }

  function chooseRole(node, roleKey) {
    state.selectedRole = roleKey;
    state.paths[roleKey] = [];
    state.scores[roleKey] = {};
    saveState();
    const opt = node.options.find((o) => o.key === roleKey);
    renderNode(opt.target);
  }

  function chooseOption(node, optionKey) {
    const opt = node.options.find((o) => o.key === optionKey);
    if (!opt) return;
    const role = node.role;
    state.paths[role].push(optionKey);
    if (opt.score) {
      state.scores[role] = state.scores[role] || {};
      for (const k in opt.score) {
        state.scores[role][k] = (state.scores[role][k] || 0) + opt.score[k];
      }
    }
    saveState();
    renderNode(opt.target);
  }

  function bind(action, handler) {
    const el = app.querySelector(`[data-action="${action}"]`);
    if (el) el.addEventListener("click", handler);
  }

  window.__skipVideo = function() {
    const p = currentPlayer;
    if (p && p.video) {
      try {
        p.video.pause();
        p.video.currentTime = p.video.duration && isFinite(p.video.duration) ? p.video.duration - 0.1 : 9999;
      } catch(_) {}
      p.ended = true;
      p.setState("ended");
      return "skipped";
    }
    return "no player";
  };

  renderHome();
})();
