/* Tiny template engine: renders the page template with {{holes}}, <sc-for> and <sc-if>. */
(function () {
  var HOLE = /\{\{\s*([^}]+?)\s*\}\}/g;

  function lookup(path, scope) {
    path = path.trim();
    if (path === 'true') return true;
    if (path === 'false') return false;
    if (path === 'null') return null;
    if (/^-?\d+(\.\d+)?$/.test(path)) return Number(path);
    var parts = path.split('.');
    var v = scope;
    for (var i = 0; i < parts.length; i++) {
      if (v == null) return undefined;
      v = v[parts[i]];
    }
    return v;
  }

  function whole(str) {
    var m = /^\s*\{\{\s*([^}]+?)\s*\}\}\s*$/.exec(str);
    return m ? m[1] : null;
  }

  function interp(str, scope) {
    return str.replace(HOLE, function (_, p) {
      var v = lookup(p, scope);
      return v == null ? '' : String(v);
    });
  }

  function renderChildren(src, out, scope) {
    for (var c = src.firstChild; c; c = c.nextSibling) renderNode(c, out, scope);
  }

  function renderNode(node, out, scope) {
    if (node.nodeType === 3) {
      out.appendChild(document.createTextNode(interp(node.nodeValue, scope)));
      return;
    }
    if (node.nodeType !== 1) return;
    var tag = node.tagName.toLowerCase();
    if (tag === 'sc-for') {
      var list = lookup(whole(node.getAttribute('list')), scope) || [];
      var as = node.getAttribute('as') || 'item';
      for (var i = 0; i < list.length; i++) {
        var s = Object.create(scope);
        s[as] = list[i];
        s.$index = i;
        renderChildren(node, out, s);
      }
      return;
    }
    if (tag === 'sc-if') {
      if (lookup(whole(node.getAttribute('value')), scope)) renderChildren(node, out, scope);
      return;
    }
    var el = node.namespaceURI === 'http://www.w3.org/2000/svg'
      ? document.createElementNS(node.namespaceURI, node.tagName)
      : document.createElement(tag);
    for (var a = 0; a < node.attributes.length; a++) {
      var at = node.attributes[a];
      var name = at.name;
      if (name.indexOf('hint-') === 0) continue;
      var w = whole(at.value);
      if (/^on[a-z]+$/i.test(name) && w) {
        var fn = lookup(w, scope);
        if (typeof fn === 'function') el.addEventListener(name.slice(2).toLowerCase(), fn);
        continue;
      }
      el.setAttribute(name, interp(at.value, scope));
    }
    renderChildren(node, el, scope);
    out.appendChild(el);
  }

  window.DCLogic = function DCLogic(props) {
    this.props = props || {};
    this.state = {};
  };
  window.DCLogic.prototype.setState = function (patch) {
    var p = typeof patch === 'function' ? patch(this.state, this.props) : patch;
    for (var k in p) this.state[k] = p[k];
    this.forceUpdate();
  };
  window.DCLogic.prototype.forceUpdate = function () {
    var self = this;
    if (self._queued) return;
    self._queued = true;
    requestAnimationFrame(function () { self._queued = false; self._render(); });
  };

  window.mountPage = function (Component, templateEl, root, props) {
    var tpl = templateEl.content;
    var comp = new Component(props);
    comp._render = function () {
      var active = document.activeElement;
      var label = active && active.getAttribute && (active.getAttribute('aria-label') || active.textContent);
      var frag = document.createDocumentFragment();
      renderChildren(tpl, frag, comp.renderVals());
      root.replaceChildren(frag);
      if (label) {
        var again = Array.prototype.find.call(root.querySelectorAll('button, a'), function (b) {
          return (b.getAttribute('aria-label') || b.textContent) === label;
        });
        if (again) again.focus({ preventScroll: true });
      }
    };
    comp._render();
    if (comp.componentDidMount) comp.componentDidMount();
    return comp;
  };
})();
