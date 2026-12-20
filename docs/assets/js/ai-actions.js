(function () {
  var T = {
    pl: {
      copy: "Kopiuj dla AI",
      copied: "Skopiowano!",
      failed: "Nie udało się skopiować",
      claude: "Otwórz w Claude",
      chatgpt: "Otwórz w ChatGPT",
      prompt: "Poniżej treść strony dokumentacji AlfaHost. Użyj jej, aby mi pomóc.\n\n",
      paste: "Treść strony dokumentacji AlfaHost jest w moim schowku. Wkleję ją poniżej (Ctrl+V), a Ty użyj jej, aby mi pomóc.\n\n",
      hint: "Skopiuj treść strony lub otwórz ją od razu w asystencie AI."
    },
    en: {
      copy: "Copy for AI",
      copied: "Copied!",
      failed: "Copy failed",
      claude: "Open in Claude",
      chatgpt: "Open in ChatGPT",
      prompt: "Below is an AlfaHost documentation page. Use it to help me.\n\n",
      paste: "The AlfaHost documentation page is in my clipboard. I will paste it below (Ctrl+V); use it to help me.\n\n",
      hint: "Copy the page content or open it straight in an AI assistant."
    }
  };

  function txt(n) { return n.textContent.replace(/\s+/g, " "); }

  function md(node, ctx) {
    ctx = ctx || {};
    if (node.nodeType === 3) return txt(node);
    if (node.nodeType !== 1) return "";
    var tag = node.tagName.toLowerCase();
    if (node.classList.contains("headerlink") || node.classList.contains("md-ai-actions") ||
        node.classList.contains("md-clipboard") || tag === "button" || tag === "script" || tag === "style") return "";
    var kids = function () {
      return Array.prototype.map.call(node.childNodes, function (c) { return md(c, ctx); }).join("");
    };
    var m = /^h([1-6])$/.exec(tag);
    if (m) return "\n\n" + "#".repeat(+m[1]) + " " + kids().trim() + "\n\n";
    switch (tag) {
      case "p": return "\n\n" + kids().trim() + "\n\n";
      case "br": return "\n";
      case "strong": case "b": return "**" + kids() + "**";
      case "em": case "i": return "*" + kids() + "*";
      case "a": return "[" + kids() + "](" + node.href + ")";
      case "img": return "![" + (node.alt || "") + "](" + node.src + ")";
      case "code": return node.parentNode.tagName === "PRE" ? kids() : "`" + node.textContent + "`";
      case "pre": return "\n\n```\n" + node.textContent.replace(/\n$/, "") + "\n```\n\n";
      case "ul": case "ol":
        var i = 0;
        return "\n\n" + Array.prototype.map.call(node.children, function (li) {
          i++;
          var body = md(li, ctx).trim().replace(/\n/g, "\n   ");
          return (tag === "ol" ? i + ". " : "- ") + body;
        }).join("\n") + "\n\n";
      case "li": return kids();
      case "table":
        var rows = Array.prototype.map.call(node.querySelectorAll("tr"), function (tr) {
          return "| " + Array.prototype.map.call(tr.children, function (c) { return c.textContent.trim().replace(/\|/g, "\\|"); }).join(" | ") + " |";
        });
        if (rows.length) {
          var cols = node.querySelector("tr").children.length;
          rows.splice(1, 0, "|" + " --- |".repeat(cols));
        }
        return "\n\n" + rows.join("\n") + "\n\n";
      case "div":
        if (node.classList.contains("admonition")) {
          var title = node.querySelector(".admonition-title");
          var t = title ? title.textContent.trim() : "Note";
          var clone = node.cloneNode(true);
          var ct = clone.querySelector(".admonition-title");
          if (ct) ct.remove();
          var inner = Array.prototype.map.call(clone.childNodes, function (c) { return md(c, ctx); }).join("").trim().replace(/\n/g, "\n> ");
          return "\n\n> **" + t + "**\n> " + inner + "\n\n";
        }
        return kids();
      default: return kids();
    }
  }

  function pageMarkdown() {
    var el = document.querySelector("article.md-content__inner");
    if (!el) return "";
    var out = md(el).replace(/\n[ \t]+(?=\n)/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
    return out + "\n\nSource: " + location.href + "\n";
  }

  function copy(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise(function (ok, fail) {
      var ta = document.createElement("textarea");
      ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy") ? ok() : fail(); } catch (e) { fail(e); }
      document.body.removeChild(ta);
    });
  }

  function icon(path) {
    return '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + path + "</svg>";
  }
  var ICON_COPY = icon('<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>');
  var ICON_SPARK = icon('<path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 17v4M17 19h4"/>');

  function build() {
    var article = document.querySelector("article.md-content__inner");
    if (!article || article.querySelector(".md-ai-actions")) return;
    var h1 = article.querySelector("h1");
    if (!h1) return;
    var lang = (document.documentElement.lang || "pl").slice(0, 2);
    var s = T[lang] || T.pl;

    var box = document.createElement("div");
    box.className = "md-ai-actions";
    box.innerHTML =
      '<span class="md-ai-actions__hint">' + s.hint + "</span>" +
      '<div class="md-ai-actions__buttons">' +
      '<button type="button" class="md-ai-btn md-ai-btn--primary">' + ICON_COPY + "<span>" + s.copy + "</span></button>" +
      '<a class="md-ai-btn" data-ai="claude" target="_blank" rel="noopener" href="https://claude.ai/new">' + ICON_SPARK + "<span>" + s.claude + "</span></a>" +
      '<a class="md-ai-btn" data-ai="chatgpt" target="_blank" rel="noopener" href="https://chatgpt.com/">' + ICON_SPARK + "<span>" + s.chatgpt + "</span></a>" +
      "</div>";
    h1.insertAdjacentElement("afterend", box);

    var MAX_URL_TEXT = 6000; // encoded characters that fit safely in a ?q= URL
    var bases = { claude: "https://claude.ai/new?q=", chatgpt: "https://chatgpt.com/?q=" };
    Array.prototype.forEach.call(box.querySelectorAll("a[data-ai]"), function (a) {
      a.addEventListener("click", function () {
        var text = pageMarkdown();
        copy(text).catch(function () {}); // always keep a copy in the clipboard as a fallback
        var full = encodeURIComponent(s.prompt + text);
        // full page text in the link when it fits; otherwise the page is pasted from the clipboard
        a.href = bases[a.getAttribute("data-ai")] +
          (full.length <= MAX_URL_TEXT ? full : encodeURIComponent(s.paste));
      });
    });

    var btn = box.querySelector("button");
    var label = btn.querySelector("span");
    btn.addEventListener("click", function () {
      copy(pageMarkdown()).then(function () {
        label.textContent = s.copied; btn.classList.add("is-done");
      }, function () {
        label.textContent = s.failed;
      }).then(function () {
        setTimeout(function () { label.textContent = s.copy; btn.classList.remove("is-done"); }, 2000);
      });
    });
  }

  if (window.document$ && window.document$.subscribe) window.document$.subscribe(build);
  else if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", build);
  else build();
})();
