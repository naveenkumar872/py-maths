// Mini Java Interpreter & Step-by-Step Tracer for B.Tech IT Programming in Java (Units I-V)
// Runs 100% in the browser (and in Node.js for testing) with zero external dependencies.
(function (global) {
  'use strict';

  const KEYWORDS = new Set([
    'abstract', 'boolean', 'break', 'byte', 'case', 'catch', 'char', 'class',
    'continue', 'default', 'do', 'double', 'else', 'extends', 'false', 'final',
    'finally', 'float', 'for', 'if', 'implements', 'import', 'instanceof', 'int',
    'interface', 'long', 'new', 'null', 'package', 'private', 'protected', 'public',
    'return', 'short', 'static', 'super', 'switch', 'synchronized', 'this', 'throw',
    'throws', 'true', 'try', 'void', 'while', 'var'
  ]);

  function tokenize(src) {
    const tokens = [];
    let i = 0, ln = 1;
    const n = src.length;
    while (i < n) {
      const ch = src[i];
      if (ch === '\n') { ln++; i++; continue; }
      if (/\s/.test(ch)) { i++; continue; }
      if (ch === '/' && src[i + 1] === '/') {
        while (i < n && src[i] !== '\n') i++;
        continue;
      }
      if (ch === '/' && src[i + 1] === '*') {
        i += 2;
        while (i < n && !(src[i] === '*' && src[i + 1] === '/')) {
          if (src[i] === '\n') ln++;
          i++;
        }
        i += 2;
        continue;
      }
      if (ch === '"') {
        const startLn = ln;
        i++;
        let s = '';
        while (i < n && src[i] !== '"') {
          if (src[i] === '\n') throw new Error(`Line ${startLn}: Unterminated string literal`);
          if (src[i] === '\\') {
            i++;
            const esc = src[i];
            if (esc === 'n') s += '\n';
            else if (esc === 't') s += '\t';
            else if (esc === 'r') s += '\r';
            else if (esc === '\\') s += '\\';
            else if (esc === '"') s += '"';
            else if (esc === '\'') s += '\'';
            else s += esc;
          } else {
            s += src[i];
          }
          i++;
        }
        if (i >= n) throw new Error(`Line ${startLn}: Unterminated string literal`);
        i++;
        tokens.push({ t: 'str', v: s, ln: startLn });
        continue;
      }
      if (ch === '\'') {
        const startLn = ln;
        i++;
        let c = '';
        if (src[i] === '\\') {
          i++;
          const esc = src[i];
          if (esc === 'n') c = '\n';
          else if (esc === 't') c = '\t';
          else if (esc === '\\') c = '\\';
          else if (esc === '\'') c = '\'';
          else if (esc === '0') c = '\0';
          else c = esc;
          i++;
        } else {
          c = src[i++];
        }
        if (src[i] !== '\'') throw new Error(`Line ${startLn}: Invalid char literal`);
        i++;
        tokens.push({ t: 'char', v: c, ln: startLn });
        continue;
      }
      if (/[0-9]/.test(ch) || (ch === '.' && /[0-9]/.test(src[i + 1] || ''))) {
        const startLn = ln;
        let num = '', isFloat = false;
        while (i < n && /[0-9.]/.test(src[i])) {
          if (src[i] === '.') { if (isFloat) break; isFloat = true; }
          num += src[i++];
        }
        if (i < n && (src[i] === 'e' || src[i] === 'E')) {
          isFloat = true; num += src[i++];
          if (src[i] === '+' || src[i] === '-') num += src[i++];
          while (i < n && /[0-9]/.test(src[i])) num += src[i++];
        }
        if (i < n && /[fFdDlL]/.test(src[i])) {
          const suf = src[i++].toLowerCase();
          if (suf === 'f' || suf === 'd') isFloat = true;
        }
        tokens.push({ t: isFloat ? 'double' : 'int', v: isFloat ? parseFloat(num) : parseInt(num, 10), ln: startLn });
        continue;
      }
      if (/[A-Za-z_$]/.test(ch)) {
        const startLn = ln;
        let id = '';
        while (i < n && /[A-Za-z0-9_$]/.test(src[i])) id += src[i++];
        if (id === 'true' || id === 'false') tokens.push({ t: 'bool', v: id === 'true', ln: startLn });
        else if (id === 'null') tokens.push({ t: 'null', v: null, ln: startLn });
        else if (KEYWORDS.has(id)) tokens.push({ t: 'kw', v: id, ln: startLn });
        else tokens.push({ t: 'id', v: id, ln: startLn });
        continue;
      }
      const two = src.slice(i, i + 2);
      const three = src.slice(i, i + 3);
      if (['>>>'].includes(three)) { tokens.push({ t: 'op', v: three, ln }); i += 3; continue; }
      if (['==', '!=', '<=', '>=', '&&', '||', '++', '--', '+=', '-=', '*=', '/=', '%=', '<<', '>>', '->'].includes(two)) {
        tokens.push({ t: 'op', v: two, ln }); i += 2; continue;
      }
      if ('+-*/%<>=!&|^~?:;,.()[]{}'.includes(ch)) {
        tokens.push({ t: 'op', v: ch, ln }); i++; continue;
      }
      throw new Error(`Line ${ln}: Unexpected character '${ch}'`);
    }
    tokens.push({ t: 'eof', v: '', ln });
    return tokens;
  }

  const PRIMITIVES = new Set(['int', 'double', 'float', 'long', 'short', 'byte', 'char', 'boolean', 'void', 'var']);

  function parse(src) {
    const toks = tokenize(src);
    let pos = 0;
    const peek = (k = 0) => toks[Math.min(pos + k, toks.length - 1)];
    const next = () => toks[pos++];
    const is = (t, v) => { const p = peek(); return p.t === t && (v === undefined || p.v === v); };
    const isOp = v => is('op', v);
    const isKw = v => is('kw', v);
    const eat = (t, v) => {
      const p = peek();
      if (p.t !== t || (v !== undefined && p.v !== v)) {
        throw new Error(`Line ${p.ln}: Expected '${v || t}' but found '${p.v || p.t}'`);
      }
      return next();
    };
    const matchOp = v => { if (isOp(v)) { next(); return true; } return false; };
    const matchKw = v => { if (isKw(v)) { next(); return true; } return false; };

    function isTypeStart() {
      const p = peek();
      if (p.t === 'kw' && PRIMITIVES.has(p.v)) return true;
      if (p.t === 'id') {
        let k = 1;
        while (peek(k).t === 'op' && peek(k).v === '.') k += 2;
        if (peek(k).t === 'op' && peek(k).v === '<') {
          let depth = 1; k++;
          while (peek(k).t !== 'eof' && depth > 0) {
            if (peek(k).v === '<') depth++;
            else if (peek(k).v === '>') depth--;
            k++;
          }
        }
        while (peek(k).t === 'op' && peek(k).v === '[' && peek(k + 1).t === 'op' && peek(k + 1).v === ']') k += 2;
        if (peek(k).t === 'id') return true;
      }
      return false;
    }

    function parseType() {
      let base = '';
      if (peek().t === 'kw' && PRIMITIVES.has(peek().v)) base = next().v;
      else {
        base = eat('id').v;
        while (matchOp('.')) base += '.' + eat('id').v;
      }
      if (isOp('<')) {
        let depth = 1; next();
        while (!is('eof') && depth > 0) {
          if (isOp('<')) depth++;
          else if (isOp('>')) depth--;
          next();
        }
      }
      let dims = 0;
      while (isOp('[') && peek(1).v === ']') { next(); next(); dims++; }
      return { base, dims };
    }

    function parseModifiers() {
      const mods = new Set();
      while (peek().t === 'kw' && ['public', 'private', 'protected', 'static', 'final', 'abstract', 'synchronized'].includes(peek().v)) {
        mods.add(next().v);
      }
      return mods;
    }

    function parseProgram() {
      const classes = [];
      while (!is('eof')) {
        if (isKw('package') || isKw('import')) {
          while (!is('eof') && !isOp(';')) next();
          matchOp(';');
          continue;
        }
        classes.push(parseClass());
      }
      return { type: 'Program', classes };
    }

    function parseClass() {
      const mods = parseModifiers();
      return parseClassBodyWithMods(mods);
    }

    function parseClassBodyWithMods(mods) {
      const ln = peek().ln;
      const isInterface = matchKw('interface');
      if (!isInterface) eat('kw', 'class');
      const name = eat('id').v;
      let superClass = null;
      const interfaces = [];
      if (matchKw('extends')) {
        superClass = eat('id').v;
        while (matchOp(',')) interfaces.push(eat('id').v);
      }
      if (matchKw('implements')) {
        interfaces.push(eat('id').v);
        while (matchOp(',')) interfaces.push(eat('id').v);
      }
      eat('op', '{');
      const fields = [], methods = [], constructors = [], nested = [];
      while (!is('eof') && !isOp('}')) {
        if (matchOp(';')) continue;
        const mMods = parseModifiers();
        if (isKw('class') || isKw('interface')) {
          nested.push(parseClassBodyWithMods(mMods));
          continue;
        }
        const mLn = peek().ln;
        if (is('id', name) && peek(1).t === 'op' && peek(1).v === '(') {
          next();
          const params = parseParams();
          if (matchKw('throws')) { eat('id'); while (matchOp(',')) eat('id'); }
          const body = parseBlock();
          constructors.push({ name, params, body, mods: mMods, ln: mLn });
          continue;
        }
        const ty = parseType();
        const memName = eat('id').v;
        if (isOp('(')) {
          const params = parseParams();
          if (matchKw('throws')) { eat('id'); while (matchOp(',')) eat('id'); }
          let body = null;
          if (isOp(';')) next();
          else body = parseBlock();
          methods.push({ name: memName, ret: ty, params, body, mods: mMods, ln: mLn });
        } else {
          const decls = [];
          let dims = ty.dims;
          while (isOp('[') && peek(1).v === ']') { next(); next(); dims++; }
          let init = matchOp('=') ? parseExprOrArrayInit() : null;
          decls.push({ name: memName, type: { base: ty.base, dims }, init, mods: mMods, ln: mLn });
          while (matchOp(',')) {
            const fn = eat('id').v;
            let fd = ty.dims;
            while (isOp('[') && peek(1).v === ']') { next(); next(); fd++; }
            const fi = matchOp('=') ? parseExprOrArrayInit() : null;
            decls.push({ name: fn, type: { base: ty.base, dims: fd }, init: fi, mods: mMods, ln: mLn });
          }
          eat('op', ';');
          fields.push(...decls);
        }
      }
      eat('op', '}');
      return { type: 'Class', name, isInterface, superClass, interfaces, mods, fields, methods, constructors, nested, ln };
    }

    function parseParams() {
      eat('op', '(');
      const params = [];
      if (!isOp(')')) {
        do {
          matchKw('final');
          const ty = parseType();
          const name = eat('id').v;
          let dims = ty.dims;
          while (isOp('[') && peek(1).v === ']') { next(); next(); dims++; }
          params.push({ type: { base: ty.base, dims }, name });
        } while (matchOp(','));
      }
      eat('op', ')');
      return params;
    }

    function parseBlock() {
      const ln = peek().ln;
      eat('op', '{');
      const stmts = [];
      while (!is('eof') && !isOp('}')) stmts.push(parseStmt());
      eat('op', '}');
      return { type: 'Block', stmts, ln };
    }

    function parseStmt() {
      const p = peek();
      const ln = p.ln;
      if (isOp('{')) return parseBlock();
      if (matchOp(';')) return { type: 'Empty', ln };
      if (matchKw('synchronized')) {
        eat('op', '('); parseExpr(); eat('op', ')');
        return parseBlock();
      }
      if (matchKw('try')) {
        const tryB = parseBlock();
        const catches = [];
        while (matchKw('catch')) {
          eat('op', '(');
          const ty = parseType();
          const varName = eat('id').v;
          eat('op', ')');
          const body = parseBlock();
          catches.push({ exType: ty.base, varName, body });
        }
        const finallyB = matchKw('finally') ? parseBlock() : null;
        return { type: 'Try', tryB, catches, finallyB, ln };
      }
      if (matchKw('throw')) {
        const expr = parseExpr();
        eat('op', ';');
        return { type: 'Throw', expr, ln };
      }
      if (matchKw('if')) {
        eat('op', '('); const cond = parseExpr(); eat('op', ')');
        const thenB = parseStmt();
        const elseB = matchKw('else') ? parseStmt() : null;
        return { type: 'If', cond, thenB, elseB, ln };
      }
      if (matchKw('while')) {
        eat('op', '('); const cond = parseExpr(); eat('op', ')');
        const body = parseStmt();
        return { type: 'While', cond, body, ln };
      }
      if (matchKw('do')) {
        const body = parseStmt();
        eat('kw', 'while'); eat('op', '('); const cond = parseExpr(); eat('op', ')'); eat('op', ';');
        return { type: 'DoWhile', body, cond, ln };
      }
      if (matchKw('for')) {
        eat('op', '(');
        const save = pos;
        let isEnhanced = false;
        if (isTypeStart()) {
          parseType();
          if (peek().t === 'id' && peek(1).v === ':') isEnhanced = true;
        }
        pos = save;
        if (isEnhanced) {
          const ty = parseType();
          const name = eat('id').v;
          eat('op', ':');
          const iter = parseExpr();
          eat('op', ')');
          const body = parseStmt();
          return { type: 'ForEach', vtype: ty, name, iter, body, ln };
        }
        let init = null;
        if (!isOp(';')) {
          if (isTypeStart() || isKw('final')) init = parseVarDecl(false);
          else init = parseExprList();
        }
        eat('op', ';');
        const cond = isOp(';') ? null : parseExpr();
        eat('op', ';');
        const upd = isOp(')') ? null : parseExprList();
        eat('op', ')');
        const body = parseStmt();
        return { type: 'For', init, cond, upd, body, ln };
      }
      if (matchKw('switch')) {
        eat('op', '('); const expr = parseExpr(); eat('op', ')');
        eat('op', '{');
        const cases = [];
        while (!is('eof') && !isOp('}')) {
          if (matchKw('case')) {
            const val = parseExpr(); eat('op', ':');
            const stmts = [];
            while (!is('eof') && !isKw('case') && !isKw('default') && !isOp('}')) stmts.push(parseStmt());
            cases.push({ val, stmts });
          } else if (matchKw('default')) {
            eat('op', ':');
            const stmts = [];
            while (!is('eof') && !isKw('case') && !isKw('default') && !isOp('}')) stmts.push(parseStmt());
            cases.push({ val: null, stmts });
          } else throw new Error(`Line ${peek().ln}: Expected 'case' or 'default'`);
        }
        eat('op', '}');
        return { type: 'Switch', expr, cases, ln };
      }
      if (matchKw('return')) {
        const val = isOp(';') ? null : parseExpr();
        eat('op', ';');
        return { type: 'Return', val, ln };
      }
      if (matchKw('break')) { eat('op', ';'); return { type: 'Break', ln }; }
      if (matchKw('continue')) { eat('op', ';'); return { type: 'Continue', ln }; }
      if (isKw('final') || isTypeStart()) return parseVarDecl(true);
      const expr = parseExpr();
      eat('op', ';');
      return { type: 'ExprStmt', expr, ln };
    }

    function parseVarDecl(eatSemi) {
      const ln = peek().ln;
      const isFinal = matchKw('final');
      const ty = parseType();
      const decls = [];
      do {
        const name = eat('id').v;
        let dims = ty.dims;
        while (isOp('[') && peek(1).v === ']') { next(); next(); dims++; }
        const init = matchOp('=') ? parseExprOrArrayInit() : null;
        decls.push({ name, type: { base: ty.base, dims }, init, isFinal });
      } while (matchOp(','));
      if (eatSemi) eat('op', ';');
      return { type: 'VarDecl', decls, ln };
    }

    function parseExprList() {
      const list = [parseExpr()];
      while (matchOp(',')) list.push(parseExpr());
      return { type: 'ExprList', list };
    }

    function parseExprOrArrayInit() {
      if (isOp('{')) return parseArrayInit();
      return parseExpr();
    }

    function parseArrayInit() {
      const ln = peek().ln;
      eat('op', '{');
      const items = [];
      if (!isOp('}')) {
        do { if (isOp('}')) break; items.push(parseExprOrArrayInit()); } while (matchOp(','));
      }
      eat('op', '}');
      return { type: 'ArrayInit', items, ln };
    }

    function parseExpr() {
      // Check lambda: id -> ... or (id1, id2) -> ... or () -> ...
      const save = pos;
      if (peek().t === 'id' && peek(1).t === 'op' && peek(1).v === '->') {
        const pName = next().v; next();
        const body = isOp('{') ? parseBlock() : parseExpr();
        return { type: 'Lambda', params: [pName], body, ln: peek().ln };
      }
      if (isOp('(')) {
        next();
        const lp = [];
        let ok = true;
        if (!isOp(')')) {
          while (true) {
            if (peek().t === 'id') lp.push(next().v);
            else { ok = false; break; }
            if (!matchOp(',')) break;
          }
        }
        if (ok && matchOp(')') && matchOp('->')) {
          const body = isOp('{') ? parseBlock() : parseExpr();
          return { type: 'Lambda', params: lp, body, ln: peek().ln };
        }
        pos = save;
      }
      return parseAssign();
    }

    function parseAssign() {
      const left = parseTernary();
      const p = peek();
      if (p.t === 'op' && ['=', '+=', '-=', '*=', '/=', '%='].includes(p.v)) {
        next();
        const right = parseAssign();
        return { type: 'Assign', op: p.v, left, right, ln: p.ln };
      }
      return left;
    }

    function parseTernary() {
      let c = parseOr();
      if (matchOp('?')) {
        const t = parseExpr(); eat('op', ':');
        const f = parseTernary();
        return { type: 'Ternary', c, t, f, ln: c.ln };
      }
      return c;
    }

    function parseOr() {
      let l = parseAnd();
      while (matchOp('||')) l = { type: 'Bin', op: '||', l, r: parseAnd(), ln: l.ln };
      return l;
    }

    function parseAnd() {
      let l = parseEq();
      while (matchOp('&&')) l = { type: 'Bin', op: '&&', l, r: parseEq(), ln: l.ln };
      return l;
    }

    function parseEq() {
      let l = parseRel();
      while (isOp('==') || isOp('!=')) { const op = next().v; l = { type: 'Bin', op, l, r: parseRel(), ln: l.ln }; }
      return l;
    }

    function parseRel() {
      let l = parseAdd();
      while (isOp('<') || isOp('<=') || isOp('>') || isOp('>=') || isKw('instanceof')) {
        const op = next().v;
        if (op === 'instanceof') { const ty = parseType(); l = { type: 'InstanceOf', l, ty, ln: l.ln }; }
        else l = { type: 'Bin', op, l, r: parseAdd(), ln: l.ln };
      }
      return l;
    }

    function parseAdd() {
      let l = parseMul();
      while (isOp('+') || isOp('-')) { const op = next().v; l = { type: 'Bin', op, l, r: parseMul(), ln: l.ln }; }
      return l;
    }

    function parseMul() {
      let l = parseUnary();
      while (isOp('*') || isOp('/') || isOp('%')) { const op = next().v; l = { type: 'Bin', op, l, r: parseUnary(), ln: l.ln }; }
      return l;
    }

    function parseUnary() {
      const p = peek();
      if (p.t === 'op' && ['+', '-', '!', '++', '--'].includes(p.v)) {
        next();
        return { type: 'Unary', op: p.v, expr: parseUnary(), ln: p.ln };
      }
      if (isOp('(')) {
        const save = pos; next();
        if (peek().t === 'kw' && PRIMITIVES.has(peek().v) && peek(1).v === ')') {
          const to = next().v; next();
          return { type: 'Cast', to, expr: parseUnary(), ln: p.ln };
        }
        pos = save;
      }
      return parsePostfix();
    }

    function parsePostfix() {
      let expr = parsePrimary();
      while (true) {
        if (matchOp('.')) {
          const name = eat('id').v;
          if (isOp('(')) { const args = parseArgs(); expr = { type: 'Call', obj: expr, name, args, ln: expr.ln }; }
          else expr = { type: 'Member', obj: expr, name, ln: expr.ln };
        } else if (matchOp('[')) {
          const idx = parseExpr(); eat('op', ']');
          expr = { type: 'Index', obj: expr, idx, ln: expr.ln };
        } else if (isOp('++') || isOp('--')) {
          const op = next().v;
          expr = { type: 'Post', op, expr, ln: expr.ln };
        } else break;
      }
      return expr;
    }

    function parseArgs() {
      eat('op', '(');
      const args = [];
      if (!isOp(')')) { do { args.push(parseExpr()); } while (matchOp(',')); }
      eat('op', ')');
      return args;
    }

    function parsePrimary() {
      const p = peek();
      if (p.t === 'int' || p.t === 'double' || p.t === 'bool' || p.t === 'char' || p.t === 'str' || p.t === 'null') {
        next(); return { type: 'Lit', kind: p.t, v: p.v, ln: p.ln };
      }
      if (matchKw('this')) {
        if (isOp('(')) return { type: 'ThisCall', args: parseArgs(), ln: p.ln };
        return { type: 'This', ln: p.ln };
      }
      if (matchKw('super')) {
        if (isOp('(')) return { type: 'SuperCall', args: parseArgs(), ln: p.ln };
        if (matchOp('.')) {
          const name = eat('id').v;
          if (isOp('(')) return { type: 'SuperMethod', name, args: parseArgs(), ln: p.ln };
          return { type: 'SuperField', name, ln: p.ln };
        }
        return { type: 'Super', ln: p.ln };
      }
      if (matchKw('new')) {
        let base = '';
        if (peek().t === 'kw' && PRIMITIVES.has(peek().v)) base = next().v;
        else { base = eat('id').v; while (matchOp('.')) base += '.' + eat('id').v; }
        if (isOp('<')) {
          let depth = 1; next();
          while (!is('eof') && depth > 0) { if (isOp('<')) depth++; else if (isOp('>')) depth--; next(); }
        }
        if (isOp('[')) {
          const sizes = [];
          while (matchOp('[')) {
            if (isOp(']')) { next(); sizes.push(null); }
            else { sizes.push(parseExpr()); eat('op', ']'); }
          }
          if (isOp('{')) return { type: 'NewArrayInit', base, sizes, init: parseArrayInit(), ln: p.ln };
          return { type: 'NewArray', base, sizes, ln: p.ln };
        }
        const args = parseArgs();
        return { type: 'New', cls: base, args, ln: p.ln };
      }
      if (matchOp('(')) { const e = parseExpr(); eat('op', ')'); return e; }
      if (p.t === 'id') {
        next();
        if (isOp('(')) return { type: 'Call', obj: null, name: p.v, args: parseArgs(), ln: p.ln };
        return { type: 'Var', name: p.v, ln: p.ln };
      }
      throw new Error(`Line ${p.ln}: Unexpected token '${p.v || p.t}'`);
    }

    return parseProgram();
  }

  function mkVal(t, v) { return { t, v }; }
  function defaultVal(ty) {
    if (ty.dims > 0) return { t: 'null', v: null };
    switch (ty.base) {
      case 'int': case 'long': case 'short': case 'byte': return mkVal('int', 0);
      case 'double': case 'float': return mkVal('double', 0.0);
      case 'boolean': return mkVal('bool', false);
      case 'char': return mkVal('char', '\0');
      default: return { t: 'null', v: null };
    }
  }
  function isNum(val) { return val && (val.t === 'int' || val.t === 'double' || val.t === 'char'); }
  function numOf(val) { return val.t === 'char' ? val.v.charCodeAt(0) : val.v; }
  function toStr(val) {
    if (!val || val.t === 'null') return 'null';
    if (val.t === 'str' || val.t === 'char' || val.t === 'bool' || val.t === 'int') return String(val.v);
    if (val.t === 'double') return Number.isInteger(val.v) ? val.v.toFixed(1) : String(val.v);
    if (val.t === 'sb') return val.v;
    if (val.t === 'arr') return '[' + val.elems.map(toStr).join(', ') + ']';
    if (val.t === 'col') {
      if (val.kind === 'HashMap') return '{' + Object.entries(val.map).map(([k, v]) => `${k}=${toStr(v)}`).join(', ') + '}';
      return '[' + val.items.map(toStr).join(', ') + ']';
    }
    if (val.t === 'obj') {
      if (val.fields && val.fields.message) return `${val.cls}: ${toStr(val.fields.message)}`;
      return `${val.cls}@${val.id}`;
    }
    return String(val.v);
  }
  function toTraceVal(val) {
    if (!val || val.t === 'null') return { t: 'null', v: 'null' };
    if (val.t === 'int') return { t: 'int', v: String(val.v) };
    if (val.t === 'double') return { t: 'double', v: Number.isInteger(val.v) ? val.v.toFixed(1) : String(val.v) };
    if (val.t === 'bool') return { t: 'bool', v: val.v ? 'true' : 'false' };
    if (val.t === 'char') return { t: 'char', v: `'${val.v}'` };
    if (val.t === 'str') return { t: 'str', v: JSON.stringify(val.v) };
    if (val.t === 'sb') return { t: 'str', v: `${val.cls}("${val.v}")` };
    if (val.t === 'arr') return { t: 'list', n: val.elems.length, items: val.elems.slice(0, 12).map(toStr) };
    if (val.t === 'col') {
      if (val.kind === 'HashMap') return { t: 'obj', v: toStr(val) };
      return { t: 'list', n: val.items.length, items: val.items.slice(0, 12).map(toStr) };
    }
    if (val.t === 'obj') {
      const pairs = Object.entries(val.fields).slice(0, 5).map(([k, v]) => `${k}=${toStr(v)}`);
      return { t: 'obj', v: `${val.cls}{${pairs.join(', ')}}` };
    }
    return { t: 'other', v: String(val.v) };
  }

  class ReturnSignal { constructor(val) { this.val = val; } }
  class BreakSignal {}
  class ContinueSignal {}
  class JavaException { constructor(exType, msg, obj) { this.exType = exType; this.msg = msg; this.obj = obj; } }

  const BUILTIN_CLASSES = new Set([
    'System', 'Math', 'Arrays', 'Collections', 'String', 'Integer', 'Double', 'Character',
    'Thread', 'Exception', 'RuntimeException', 'ArithmeticException', 'ArrayIndexOutOfBoundsException', 'NullPointerException',
    'DriverManager'
  ]);

  function execute(src, wantTrace) {
    const ast = parse(src);
    const classMap = {};
    const staticFields = {};
    const vfs = {}; // Virtual in-memory file system for Unit IV I/O streams
    const jdbcRows = [
      { id: 101, name: 'Asha', dept: 'IT', marks: 92 },
      { id: 102, name: 'Ravi', dept: 'IT', marks: 85 },
      { id: 103, name: 'Meena', dept: 'IT', marks: 88 }
    ];
    let objCounter = 1;
    let out = '';
    const steps = [];
    let ops = 0;
    const MAX_OPS = 4000;

    function registerClass(c, parentName) {
      const fullName = parentName ? `${parentName}.${c.name}` : c.name;
      classMap[c.name] = c;
      classMap[fullName] = c;
      staticFields[c.name] = {};
      staticFields[fullName] = staticFields[c.name];
      c.nested.forEach(nc => registerClass(nc, c.name));
    }
    ast.classes.forEach(c => registerClass(c, null));

    ast.classes.forEach(c => {
      c.fields.filter(f => f.mods.has('static') || c.isInterface).forEach(f => {
        staticFields[c.name][f.name] = f.init ? evalExpr(f.init, [{ __cls: c.name }]) : defaultVal(f.type);
      });
    });

    function snapEnv(envStack) {
      const vars = {};
      for (const frame of envStack) {
        for (const [k, v] of Object.entries(frame)) {
          if (k.startsWith('__')) continue;
          vars[k] = toTraceVal(v);
        }
      }
      return vars;
    }

    function recordStep(ln, envStack) {
      if (!wantTrace || !ln) return;
      steps.push({ ln, vars: snapEnv(envStack), out });
    }

    function tick(ln) {
      ops++;
      if (ops > MAX_OPS) throw new Error(`Line ${ln}: Execution stopped (exceeded ${MAX_OPS} steps)`);
    }

    function isSubtype(clsName, targetType) {
      if (!clsName) return false;
      if (targetType === 'Exception' || targetType === 'Throwable') return true;
      if (clsName === targetType) return true;
      const c = classMap[clsName];
      if (!c) return false;
      if (c.superClass && isSubtype(c.superClass, targetType)) return true;
      return c.interfaces && c.interfaces.some(i => isSubtype(i, targetType));
    }

    function lookupVar(name, envStack) {
      for (let i = envStack.length - 1; i >= 0; i--) {
        if (Object.prototype.hasOwnProperty.call(envStack[i], name)) return { store: envStack[i], key: name };
      }
      for (let i = envStack.length - 1; i >= 0; i--) {
        const th = envStack[i].__this;
        if (th && Object.prototype.hasOwnProperty.call(th.fields, name)) return { store: th.fields, key: name };
        const cls = envStack[i].__cls;
        if (cls && staticFields[cls] && Object.prototype.hasOwnProperty.call(staticFields[cls], name)) return { store: staticFields[cls], key: name };
      }
      return null;
    }

    function pickMethod(clsNode, name, args) {
      const cands = clsNode.methods.filter(m => m.name === name && m.params.length === args.length && m.body !== null);
      if (cands.length === 1) return { m: cands[0], cls: clsNode };
      if (cands.length > 1) {
        for (const m of cands) {
          let score = 0;
          for (let i = 0; i < args.length; i++) {
            const pt = m.params[i].type.base, at = args[i].t;
            if ((pt === 'int' && at === 'int') || (pt === 'double' && at === 'double') || (pt === 'String' && at === 'str') || (pt === 'boolean' && at === 'bool') || (pt === 'char' && at === 'char')) score++;
          }
          if (score === args.length) return { m, cls: clsNode };
        }
        return { m: cands[0], cls: clsNode };
      }
      if (clsNode.superClass && classMap[clsNode.superClass]) return pickMethod(classMap[clsNode.superClass], name, args);
      return null;
    }

    function pickCtor(clsNode, args) {
      if (!clsNode.constructors.length && args.length === 0) return null;
      const cands = clsNode.constructors.filter(c => c.params.length === args.length);
      if (cands.length >= 1) {
        for (const c of cands) {
          let ok = true;
          for (let i = 0; i < args.length; i++) {
            const pt = c.params[i].type.base, at = args[i].t;
            if (pt === 'int' && at === 'double') ok = false;
            if (pt === 'String' && at !== 'str' && at !== 'null') ok = false;
          }
          if (ok) return c;
        }
        return cands[0];
      }
      throw new Error(`No matching constructor for ${clsNode.name} with ${args.length} argument(s)`);
    }

    function initHierarchyFields(clsNode, obj) {
      if (clsNode.superClass && classMap[clsNode.superClass]) initHierarchyFields(classMap[clsNode.superClass], obj);
      clsNode.fields.filter(f => !f.mods.has('static')).forEach(f => {
        obj.fields[f.name] = f.init ? evalExpr(f.init, [{ __this: obj, __cls: clsNode.name }]) : defaultVal(f.type);
      });
    }

    function createObject(clsName, args, envStack, ln) {
      if (clsName === 'StringBuilder' || clsName === 'StringBuffer') return { t: 'sb', cls: clsName, v: args.length ? toStr(args[0]) : '' };
      if (clsName === 'String') return mkVal('str', args.length ? toStr(args[0]) : '');
      if (clsName === 'Integer') return mkVal('int', args.length ? parseInt(toStr(args[0]), 10) : 0);
      if (clsName === 'Double') return mkVal('double', args.length ? parseFloat(toStr(args[0])) : 0.0);
      if (['ArrayList', 'LinkedList', 'HashSet', 'TreeSet', 'Stack', 'Queue'].includes(clsName)) {
        return { t: 'col', kind: clsName, items: [] };
      }
      if (clsName === 'HashMap') return { t: 'col', kind: 'HashMap', map: {} };
      if (['FileOutputStream', 'FileWriter'].includes(clsName)) {
        const fname = toStr(args[0]);
        vfs[fname] = '';
        return { t: 'obj', cls: clsName, id: objCounter++, fields: { fname } };
      }
      if (['FileInputStream', 'FileReader'].includes(clsName)) {
        const fname = toStr(args[0]);
        if (!(fname in vfs)) throw new JavaException('FileNotFoundException', fname, null);
        return { t: 'obj', cls: clsName, id: objCounter++, fields: { fname, pos: 0 } };
      }
      if (['JFrame', 'Frame'].includes(clsName)) {
        const title = args.length ? toStr(args[0]) : 'Window';
        return { t: 'obj', cls: clsName, id: objCounter++, fields: { title, layout: 'BorderLayout', components: [] } };
      }
      if (['JButton', 'Button', 'JLabel', 'Label', 'JTextField', 'TextField'].includes(clsName)) {
        return { t: 'obj', cls: clsName, id: objCounter++, fields: { text: args.length ? toStr(args[0]) : '' } };
      }
      if (['FlowLayout', 'BorderLayout', 'GridLayout'].includes(clsName)) {
        return { t: 'obj', cls: clsName, id: objCounter++, fields: {} };
      }
      if (['Exception', 'RuntimeException', 'ArithmeticException', 'IllegalArgumentException'].includes(clsName)) {
        return { t: 'obj', cls: clsName, id: objCounter++, fields: { message: mkVal('str', args.length ? toStr(args[0]) : '') } };
      }
      if (clsName === 'Scanner') {
        const raw = (args[0] && args[0].t === 'str') ? args[0].v : '20\nAsha\n';
        return { t: 'obj', cls: 'Scanner', id: objCounter++, fields: { buf: raw, pos: 0 } };
      }
      if (clsName === 'Thread') {
        const target = args.length && args[0].t === 'obj' ? args[0] : null;
        const name = args.length && args[0].t === 'str' ? args[0].v : `Thread-${objCounter}`;
        return { t: 'obj', cls: 'Thread', id: objCounter++, fields: { target, name: mkVal('str', name), priority: mkVal('int', 5) } };
      }

      const clsNode = classMap[clsName];
      if (!clsNode) throw new Error(`Line ${ln}: Unknown class '${clsName}'`);
      if (clsNode.mods.has('abstract') || clsNode.isInterface) throw new Error(`Line ${ln}: Cannot instantiate abstract/interface '${clsName}'`);
      const obj = { t: 'obj', cls: clsNode.name, id: objCounter++, fields: {} };
      initHierarchyFields(clsNode, obj);
      const ctor = pickCtor(clsNode, args);
      if (ctor) {
        const frame = { __this: obj, __cls: clsNode.name };
        ctor.params.forEach((p, idx) => { frame[p.name] = args[idx]; });
        try { execBlock(ctor.body, [frame], false); }
        catch (e) { if (!(e instanceof ReturnSignal)) throw e; }
      }
      return obj;
    }

    function makeArray(base, sizes, idx) {
      const len = numOf(sizes[idx]);
      const elems = [];
      for (let i = 0; i < len; i++) {
        if (idx + 1 < sizes.length && sizes[idx + 1] !== null) elems.push(makeArray(base, sizes, idx + 1));
        else elems.push(defaultVal({ base, dims: sizes.length - idx - 1 }));
      }
      return { t: 'arr', base, elems };
    }

    function evalArrayInit(node, envStack) {
      const elems = node.items.map(it => it.type === 'ArrayInit' ? evalArrayInit(it, envStack) : evalExpr(it, envStack));
      return { t: 'arr', base: 'var', elems };
    }

    function invokeLambda(fn, argVals, envStack) {
      const frame = {};
      fn.params.forEach((p, idx) => { frame[p] = argVals[idx]; });
      const newStack = [...envStack, frame];
      if (fn.body.type === 'Block') {
        try { execBlock(fn.body, newStack, false); }
        catch (e) { if (e instanceof ReturnSignal) return e.val; throw e; }
        return mkVal('void', undefined);
      }
      return evalExpr(fn.body, newStack);
    }

    function callMethod(obj, name, args, envStack, ln) {
      if (obj && obj.__staticCls === 'Math') {
        const a = args.map(numOf);
        if (name === 'sqrt') return mkVal('double', Math.sqrt(a[0]));
        if (name === 'pow') return mkVal('double', Math.pow(a[0], a[1]));
        if (name === 'abs') return mkVal(args[0].t === 'double' ? 'double' : 'int', Math.abs(a[0]));
        if (name === 'max') return mkVal(args.some(x => x.t === 'double') ? 'double' : 'int', Math.max(a[0], a[1]));
        if (name === 'min') return mkVal(args.some(x => x.t === 'double') ? 'double' : 'int', Math.min(a[0], a[1]));
        if (name === 'round') return mkVal('int', Math.round(a[0]));
      }
      if (obj && obj.__staticCls === 'Arrays') {
        if (name === 'toString' || name === 'deepToString') return mkVal('str', toStr(args[0]));
        if (name === 'sort') { args[0].elems.sort((x, y) => isNum(x) ? numOf(x) - numOf(y) : toStr(x).localeCompare(toStr(y))); return mkVal('void', undefined); }
      }
      if (obj && obj.__staticCls === 'Collections') {
        if (name === 'sort') { args[0].items.sort((x, y) => isNum(x) ? numOf(x) - numOf(y) : toStr(x).localeCompare(toStr(y))); return mkVal('void', undefined); }
        if (name === 'reverse') { args[0].items.reverse(); return mkVal('void', undefined); }
      }
      if (obj && obj.__staticCls === 'System') {
        if (name === 'gc') return mkVal('void', undefined);
        if (name === 'currentTimeMillis') return mkVal('int', Date.now());
        if (name === 'exit') throw new ReturnSignal(mkVal('void', undefined));
      }
      if (obj && (obj.__staticCls === 'System.out' || obj.__staticCls === 'System.err')) {
        if (name === 'println') { out += (args.length ? toStr(args[0]) : '') + '\n'; return mkVal('void', undefined); }
        if (name === 'print') { out += (args.length ? toStr(args[0]) : ''); return mkVal('void', undefined); }
        if (name === 'printf') {
          let fmt = toStr(args[0]), ai = 1;
          out += fmt.replace(/%(\.\d+)?[dfsbc%n]/g, m => {
            if (m === '%%') return '%';
            if (m === '%n') return '\n';
            const v = args[ai++];
            if (m.endsWith('f') && m.includes('.')) return numOf(v).toFixed(parseInt(m.slice(2, -1), 10));
            return toStr(v);
          });
          return mkVal('void', undefined);
        }
      }
      if (obj && obj.__staticCls === 'Integer') {
        if (name === 'parseInt') return mkVal('int', parseInt(toStr(args[0]), 10));
        if (name === 'valueOf') return mkVal('int', parseInt(toStr(args[0]), 10));
      }
      if (obj && obj.__staticCls === 'Double' && (name === 'parseDouble' || name === 'valueOf')) return mkVal('double', parseFloat(toStr(args[0])));
      if (obj && obj.__staticCls === 'String' && name === 'valueOf') return mkVal('str', toStr(args[0]));
      if (obj && obj.__staticCls === 'Thread') {
        if (name === 'sleep') return mkVal('void', undefined);
      }
      if (obj && obj.__staticCls === 'DriverManager' && name === 'getConnection') {
        return { t: 'obj', cls: 'Connection', id: objCounter++, fields: { url: toStr(args[0]) } };
      }

      // Collections (ArrayList, LinkedList, HashSet, TreeSet, HashMap, Stack, Queue)
      if (obj && obj.t === 'col') {
        if (obj.kind === 'HashMap') {
          const k = args[0] ? toStr(args[0]) : '';
          if (name === 'put') { obj.map[k] = args[1]; return mkVal('void', undefined); }
          if (name === 'get') return obj.map[k] || mkVal('null', null);
          if (name === 'containsKey') return mkVal('bool', k in obj.map);
          if (name === 'remove') { const v = obj.map[k]; delete obj.map[k]; return v || mkVal('null', null); }
          if (name === 'size') return mkVal('int', Object.keys(obj.map).length);
          if (name === 'keySet') return { t: 'col', kind: 'HashSet', items: Object.keys(obj.map).map(x => mkVal('str', x)) };
        } else {
          if (name === 'add' || name === 'offer') {
            if (args.length === 2 && name === 'add') obj.items.splice(numOf(args[0]), 0, args[1]);
            else {
              const val = args[0];
              if (obj.kind === 'HashSet' || obj.kind === 'TreeSet') {
                if (!obj.items.some(x => toStr(x) === toStr(val))) {
                  obj.items.push(val);
                  if (obj.kind === 'TreeSet') obj.items.sort((x, y) => isNum(x) ? numOf(x) - numOf(y) : toStr(x).localeCompare(toStr(y)));
                }
              } else obj.items.push(val);
            }
            return mkVal('bool', true);
          }
          if (name === 'push') { obj.items.push(args[0]); return args[0]; }
          if (name === 'pop') return obj.items.pop() || mkVal('null', null);
          if (name === 'peek') return obj.items[obj.items.length - 1] || mkVal('null', null);
          if (name === 'poll') return obj.items.shift() || mkVal('null', null);
          if (name === 'get') return obj.items[numOf(args[0])];
          if (name === 'set') { obj.items[numOf(args[0])] = args[1]; return args[1]; }
          if (name === 'remove') {
            if (isNum(args[0])) return obj.items.splice(numOf(args[0]), 1)[0];
            const idx = obj.items.findIndex(x => toStr(x) === toStr(args[0]));
            if (idx >= 0) obj.items.splice(idx, 1);
            return mkVal('bool', idx >= 0);
          }
          if (name === 'size') return mkVal('int', obj.items.length);
          if (name === 'isEmpty') return mkVal('bool', obj.items.length === 0);
          if (name === 'contains') return mkVal('bool', obj.items.some(x => toStr(x) === toStr(args[0])));
          if (name === 'forEach' && args[0] && args[0].t === 'lambda') {
            for (const it of obj.items) invokeLambda(args[0], [it], envStack);
            return mkVal('void', undefined);
          }
        }
      }

      // Virtual I/O Streams, Swing/AWT, JDBC, Exception & Thread objects
      if (obj && obj.t === 'obj') {
        if (['FileOutputStream', 'FileWriter'].includes(obj.cls)) {
          if (name === 'write') {
            const v = args[0];
            vfs[obj.fields.fname] += v.t === 'int' ? String.fromCharCode(v.v) : toStr(v);
            return mkVal('void', undefined);
          }
          if (name === 'close') return mkVal('void', undefined);
        }
        if (['FileInputStream', 'FileReader'].includes(obj.cls)) {
          if (name === 'read') {
            const content = vfs[obj.fields.fname] || '';
            if (obj.fields.pos >= content.length) return mkVal('int', -1);
            return mkVal('int', content.charCodeAt(obj.fields.pos++));
          }
          if (name === 'close') return mkVal('void', undefined);
        }
        if (['JFrame', 'Frame'].includes(obj.cls)) {
          if (name === 'setLayout') { obj.fields.layout = args[0].cls; return mkVal('void', undefined); }
          if (name === 'add') { obj.fields.components.push(args[0]); return mkVal('void', undefined); }
          if (name === 'setSize' || name === 'setDefaultCloseOperation') return mkVal('void', undefined);
          if (name === 'setVisible' && args[0].v) {
            out += `[GUI Window "${obj.fields.title}" | Layout: ${obj.fields.layout} | Components: ${obj.fields.components.map(c => c.cls + '("' + c.fields.text + '")').join(', ')}]\n`;
            return mkVal('void', undefined);
          }
        }
        if (obj.cls === 'Connection') {
          if (name === 'createStatement') return { t: 'obj', cls: 'Statement', id: objCounter++, fields: {} };
          if (name === 'close') return mkVal('void', undefined);
        }
        if (obj.cls === 'Statement') {
          if (name === 'executeQuery') return { t: 'obj', cls: 'ResultSet', id: objCounter++, fields: { idx: -1, rows: jdbcRows } };
          if (name === 'executeUpdate') return mkVal('int', 1);
          if (name === 'close') return mkVal('void', undefined);
        }
        if (obj.cls === 'Scanner') {
          const skipWs = () => { while (obj.fields.pos < obj.fields.buf.length && /\s/.test(obj.fields.buf[obj.fields.pos])) obj.fields.pos++; };
          const readTok = () => { skipWs(); let s = ''; while (obj.fields.pos < obj.fields.buf.length && !/\s/.test(obj.fields.buf[obj.fields.pos])) s += obj.fields.buf[obj.fields.pos++]; return s; };
          if (name === 'nextInt') return mkVal('int', parseInt(readTok() || '0', 10));
          if (name === 'nextDouble') return mkVal('double', parseFloat(readTok() || '0'));
          if (name === 'nextBoolean') return mkVal('bool', readTok() === 'true');
          if (name === 'next') return mkVal('str', readTok());
          if (name === 'nextLine') {
            let line = '';
            while (obj.fields.pos < obj.fields.buf.length && obj.fields.buf[obj.fields.pos] !== '\n') {
              if (obj.fields.buf[obj.fields.pos] !== '\r') line += obj.fields.buf[obj.fields.pos];
              obj.fields.pos++;
            }
            if (obj.fields.pos < obj.fields.buf.length && obj.fields.buf[obj.fields.pos] === '\n') obj.fields.pos++;
            return mkVal('str', line);
          }
          if (name === 'close') return mkVal('void', undefined);
        }
        if (obj.cls === 'ResultSet') {
          if (name === 'next') { obj.fields.idx++; return mkVal('bool', obj.fields.idx < obj.fields.rows.length); }
          if (name === 'getInt') return mkVal('int', obj.fields.rows[obj.fields.idx][toStr(args[0])] || 0);
          if (name === 'getString') return mkVal('str', String(obj.fields.rows[obj.fields.idx][toStr(args[0])] || ''));
        }
        if (name === 'getMessage') return obj.fields.message || mkVal('str', '');
        if (obj.cls === 'Thread' || isSubtype(obj.cls, 'Thread')) {
          if (name === 'start') {
            const target = (obj.fields && obj.fields.target) || obj;
            return callMethod(target, 'run', [], envStack, ln);
          }
          if (name === 'setPriority') { obj.fields.priority = args[0]; return mkVal('void', undefined); }
          if (name === 'getPriority') return obj.fields.priority || mkVal('int', 5);
          if (name === 'getName') return obj.fields.name || mkVal('str', obj.cls);
        }
      }

      // String methods
      if (obj && obj.t === 'str') {
        const s = obj.v;
        if (name === 'length') return mkVal('int', s.length);
        if (name === 'charAt') return mkVal('char', s.charAt(numOf(args[0])));
        if (name === 'substring') return mkVal('str', args.length === 1 ? s.substring(numOf(args[0])) : s.substring(numOf(args[0]), numOf(args[1])));
        if (name === 'toUpperCase') return mkVal('str', s.toUpperCase());
        if (name === 'toLowerCase') return mkVal('str', s.toLowerCase());
        if (name === 'trim') return mkVal('str', s.trim());
        if (name === 'equals') return mkVal('bool', args[0] && args[0].t === 'str' && s === args[0].v);
        if (name === 'equalsIgnoreCase') return mkVal('bool', args[0] && args[0].t === 'str' && s.toLowerCase() === args[0].v.toLowerCase());
        if (name === 'compareTo') return mkVal('int', s < args[0].v ? -1 : s > args[0].v ? 1 : 0);
        if (name === 'indexOf') return mkVal('int', args.length === 1 ? s.indexOf(toStr(args[0])) : s.indexOf(toStr(args[0]), numOf(args[1])));
        if (name === 'contains') return mkVal('bool', s.includes(toStr(args[0])));
        if (name === 'replace') return mkVal('str', s.split(toStr(args[0])).join(toStr(args[1])));
        if (name === 'split') return { t: 'arr', base: 'String', elems: s.split(toStr(args[0])).map(x => mkVal('str', x)) };
        if (name === 'startsWith') return mkVal('bool', s.startsWith(toStr(args[0])));
        if (name === 'endsWith') return mkVal('bool', s.endsWith(toStr(args[0])));
        if (name === 'isEmpty') return mkVal('bool', s.length === 0);
        if (name === 'concat') return mkVal('str', s + toStr(args[0]));
      }
      if (obj && obj.t === 'sb') {
        if (name === 'append') { obj.v += toStr(args[0]); return obj; }
        if (name === 'insert') { const idx = numOf(args[0]); const ins = toStr(args[1]); obj.v = obj.v.slice(0, idx) + ins + obj.v.slice(idx); return obj; }
        if (name === 'replace') { const a = numOf(args[0]), b = numOf(args[1]); obj.v = obj.v.slice(0, a) + toStr(args[2]) + obj.v.slice(b); return obj; }
        if (name === 'delete') { const a = numOf(args[0]), b = numOf(args[1]); obj.v = obj.v.slice(0, a) + obj.v.slice(b); return obj; }
        if (name === 'reverse') { obj.v = [...obj.v].reverse().join(''); return obj; }
        if (name === 'length') return mkVal('int', obj.v.length);
        if (name === 'charAt') return mkVal('char', obj.v.charAt(numOf(args[0])));
        if (name === 'toString') return mkVal('str', obj.v);
      }

      // User-defined class methods (with inheritance lookup)
      let clsName = null, th = null;
      if (obj && obj.t === 'obj') { clsName = obj.cls; th = obj; }
      else if (obj && obj.__staticCls) clsName = obj.__staticCls;
      else if (!obj) {
        for (let i = envStack.length - 1; i >= 0; i--) {
          if (envStack[i].__cls) { clsName = envStack[i].__cls; th = envStack[i].__this || null; break; }
        }
      }
      const clsNode = classMap[clsName];
      if (!clsNode) throw new Error(`Line ${ln}: Cannot call method '${name}'`);
      const hit = pickMethod(clsNode, name, args);
      if (!hit) throw new Error(`Line ${ln}: Method '${name}(${args.length} args)' not found in ${clsName}`);
      const frame = { __cls: hit.cls.name };
      if (th && !hit.m.mods.has('static')) frame.__this = th;
      hit.m.params.forEach((p, idx) => { frame[p.name] = args[idx]; });
      try { execBlock(hit.m.body, [frame], false); }
      catch (e) { if (e instanceof ReturnSignal) return e.val; throw e; }
      return mkVal('void', undefined);
    }

    function evalExpr(node, envStack) {
      tick(node.ln);
      switch (node.type) {
        case 'Lit': return mkVal(node.kind, node.v);
        case 'Lambda': return { t: 'lambda', params: node.params, body: node.body };
        case 'This': {
          for (let i = envStack.length - 1; i >= 0; i--) if (envStack[i].__this) return envStack[i].__this;
          throw new Error(`Line ${node.ln}: 'this' used outside instance context`);
        }
        case 'SuperField': {
          for (let i = envStack.length - 1; i >= 0; i--) {
            if (envStack[i].__this) return envStack[i].__this.fields[node.name];
          }
          throw new Error(`Line ${node.ln}: 'super' used outside instance context`);
        }
        case 'SuperMethod': {
          let th = null, curCls = null;
          for (let i = envStack.length - 1; i >= 0; i--) {
            if (envStack[i].__this) { th = envStack[i].__this; curCls = envStack[i].__cls; break; }
          }
          const sup = classMap[curCls] && classMap[classMap[curCls].superClass];
          const args = node.args.map(a => evalExpr(a, envStack));
          const hit = sup && pickMethod(sup, node.name, args);
          if (!hit) throw new Error(`Line ${node.ln}: super.${node.name}() not found`);
          const frame = { __cls: hit.cls.name, __this: th };
          hit.m.params.forEach((p, idx) => { frame[p.name] = args[idx]; });
          try { execBlock(hit.m.body, [frame], false); }
          catch (e) { if (e instanceof ReturnSignal) return e.val; throw e; }
          return mkVal('void', undefined);
        }
        case 'SuperCall': {
          let th = null, curCls = null;
          for (let i = envStack.length - 1; i >= 0; i--) {
            if (envStack[i].__this) { th = envStack[i].__this; curCls = envStack[i].__cls; break; }
          }
          const supName = curCls && classMap[curCls] ? classMap[curCls].superClass : null;
          const sup = supName && classMap[supName];
          const args = node.args.map(a => evalExpr(a, envStack));
          if (!sup && supName && ['Exception', 'RuntimeException'].includes(supName) && th) {
            if (args.length) th.fields.message = mkVal('str', toStr(args[0]));
            return mkVal('void', undefined);
          }
          const ctor = sup && pickCtor(sup, args);
          if (ctor) {
            const frame = { __cls: sup.name, __this: th };
            ctor.params.forEach((p, idx) => { frame[p.name] = args[idx]; });
            try { execBlock(ctor.body, [frame], false); }
            catch (e) { if (!(e instanceof ReturnSignal)) throw e; }
          }
          return mkVal('void', undefined);
        }
        case 'Var': {
          const hit = lookupVar(node.name, envStack);
          if (hit) return hit.store[hit.key];
          if (BUILTIN_CLASSES.has(node.name) || classMap[node.name]) return { __staticCls: node.name };
          throw new Error(`Line ${node.ln}: Undefined variable '${node.name}'`);
        }
        case 'Member': {
          const obj = evalExpr(node.obj, envStack);
          if (obj && obj.__staticCls === 'System' && node.name === 'out') return { __staticCls: 'System.out' };
          if (obj && obj.__staticCls === 'System' && node.name === 'err') return { __staticCls: 'System.err' };
          if (obj && obj.__staticCls === 'System' && node.name === 'in') return { __staticCls: 'System.in' };
          if (obj && obj.__staticCls === 'Math' && node.name === 'PI') return mkVal('double', Math.PI);
          if (obj && obj.__staticCls === 'Math' && node.name === 'E') return mkVal('double', Math.E);
          if (obj && obj.__staticCls && staticFields[obj.__staticCls] && Object.prototype.hasOwnProperty.call(staticFields[obj.__staticCls], node.name)) {
            return staticFields[obj.__staticCls][node.name];
          }
          if (obj && obj.t === 'arr' && node.name === 'length') return mkVal('int', obj.elems.length);
          if (obj && obj.t === 'obj') {
            if (Object.prototype.hasOwnProperty.call(obj.fields, node.name)) return obj.fields[node.name];
            if (staticFields[obj.cls] && Object.prototype.hasOwnProperty.call(staticFields[obj.cls], node.name)) return staticFields[obj.cls][node.name];
          }
          throw new Error(`Line ${node.ln}: Cannot access property '${node.name}'`);
        }
        case 'Index': {
          const arr = evalExpr(node.obj, envStack);
          const idx = numOf(evalExpr(node.idx, envStack));
          if (!arr || arr.t !== 'arr') throw new Error(`Line ${node.ln}: Not an array`);
          if (idx < 0 || idx >= arr.elems.length) throw new JavaException('ArrayIndexOutOfBoundsException', `Index ${idx} out of bounds`, null);
          return arr.elems[idx];
        }
        case 'New': return createObject(node.cls, node.args.map(a => evalExpr(a, envStack)), envStack, node.ln);
        case 'NewArray': return makeArray(node.base, node.sizes.map(s => s ? evalExpr(s, envStack) : null), 0);
        case 'NewArrayInit': return evalArrayInit(node.init, envStack);
        case 'ArrayInit': return evalArrayInit(node, envStack);
        case 'Call': {
          const obj = node.obj ? evalExpr(node.obj, envStack) : null;
          const args = node.args.map(a => evalExpr(a, envStack));
          return callMethod(obj, node.name, args, envStack, node.ln);
        }
        case 'Cast': {
          const v = evalExpr(node.expr, envStack);
          if (['int', 'long', 'short', 'byte'].includes(node.to)) return mkVal('int', Math.trunc(numOf(v)));
          if (node.to === 'double' || node.to === 'float') return mkVal('double', numOf(v));
          if (node.to === 'char') return mkVal('char', String.fromCharCode(numOf(v)));
          return v;
        }
        case 'Unary': {
          if (node.op === '++' || node.op === '--') {
            const d = node.op === '++' ? 1 : -1;
            const ref = resolveLValue(node.expr, envStack);
            const cur = ref.get();
            const nv = mkVal(cur.t, cur.v + d);
            ref.set(nv); return nv;
          }
          const v = evalExpr(node.expr, envStack);
          if (node.op === '-') return mkVal(v.t === 'double' ? 'double' : 'int', -numOf(v));
          if (node.op === '+') return mkVal(v.t === 'double' ? 'double' : 'int', +numOf(v));
          if (node.op === '!') return mkVal('bool', !v.v);
          return v;
        }
        case 'Post': {
          const d = node.op === '++' ? 1 : -1;
          const ref = resolveLValue(node.expr, envStack);
          const cur = ref.get();
          ref.set(mkVal(cur.t, cur.v + d));
          return cur;
        }
        case 'Bin': {
          if (node.op === '&&') { const l = evalExpr(node.l, envStack); return !l.v ? mkVal('bool', false) : mkVal('bool', !!evalExpr(node.r, envStack).v); }
          if (node.op === '||') { const l = evalExpr(node.l, envStack); return l.v ? mkVal('bool', true) : mkVal('bool', !!evalExpr(node.r, envStack).v); }
          const l = evalExpr(node.l, envStack), r = evalExpr(node.r, envStack);
          if (node.op === '+') {
            if (l.t === 'str' || r.t === 'str') return mkVal('str', toStr(l) + toStr(r));
            const isD = l.t === 'double' || r.t === 'double';
            return mkVal(isD ? 'double' : 'int', numOf(l) + numOf(r));
          }
          if (node.op === '-') return mkVal((l.t === 'double' || r.t === 'double') ? 'double' : 'int', numOf(l) - numOf(r));
          if (node.op === '*') return mkVal((l.t === 'double' || r.t === 'double') ? 'double' : 'int', numOf(l) * numOf(r));
          if (node.op === '/') {
            const isD = l.t === 'double' || r.t === 'double';
            if (!isD && numOf(r) === 0) throw new JavaException('ArithmeticException', '/ by zero', null);
            return mkVal(isD ? 'double' : 'int', isD ? numOf(l) / numOf(r) : Math.trunc(numOf(l) / numOf(r)));
          }
          if (node.op === '%') return mkVal((l.t === 'double' || r.t === 'double') ? 'double' : 'int', numOf(l) % numOf(r));
          if (node.op === '==') {
            if (l.t === 'null' || r.t === 'null') return mkVal('bool', l.t === 'null' && r.t === 'null');
            if (isNum(l) && isNum(r)) return mkVal('bool', numOf(l) === numOf(r));
            return mkVal('bool', l.v === r.v && l.t === r.t);
          }
          if (node.op === '!=') {
            if (l.t === 'null' || r.t === 'null') return mkVal('bool', !(l.t === 'null' && r.t === 'null'));
            if (isNum(l) && isNum(r)) return mkVal('bool', numOf(l) !== numOf(r));
            return mkVal('bool', l.v !== r.v || l.t !== r.t);
          }
          if (node.op === '<') return mkVal('bool', numOf(l) < numOf(r));
          if (node.op === '<=') return mkVal('bool', numOf(l) <= numOf(r));
          if (node.op === '>') return mkVal('bool', numOf(l) > numOf(r));
          if (node.op === '>=') return mkVal('bool', numOf(l) >= numOf(r));
          return mkVal('null', null);
        }
        case 'Ternary': return evalExpr(node.c, envStack).v ? evalExpr(node.t, envStack) : evalExpr(node.f, envStack);
        case 'InstanceOf': { const l = evalExpr(node.l, envStack); return mkVal('bool', l.t === 'obj' && isSubtype(l.cls, node.ty.base)); }
        case 'Assign': {
          const ref = resolveLValue(node.left, envStack);
          let val = evalExpr(node.right, envStack);
          if (node.op !== '=') {
            const cur = ref.get(), op = node.op[0];
            if (op === '+' && (cur.t === 'str' || val.t === 'str')) val = mkVal('str', toStr(cur) + toStr(val));
            else {
              const isD = cur.t === 'double' || val.t === 'double', a = numOf(cur), b = numOf(val);
              const res = op === '+' ? a + b : op === '-' ? a - b : op === '*' ? a * b : op === '/' ? (isD ? a / b : Math.trunc(a / b)) : a % b;
              val = mkVal(cur.t === 'int' ? 'int' : (isD ? 'double' : 'int'), cur.t === 'int' ? Math.trunc(res) : res);
            }
          }
          ref.set(val); return val;
        }
        case 'ExprList': { let last = mkVal('void', undefined); node.list.forEach(e => { last = evalExpr(e, envStack); }); return last; }
      }
      return mkVal('null', null);
    }

    function resolveLValue(node, envStack) {
      if (node.type === 'Var') {
        const hit = lookupVar(node.name, envStack);
        if (!hit) throw new Error(`Line ${node.ln}: Undefined variable '${node.name}'`);
        return { get: () => hit.store[hit.key], set: v => { hit.store[hit.key] = v; } };
      }
      if (node.type === 'Member') {
        const obj = evalExpr(node.obj, envStack);
        if (obj && obj.__staticCls && staticFields[obj.__staticCls]) {
          return { get: () => staticFields[obj.__staticCls][node.name], set: v => { staticFields[obj.__staticCls][node.name] = v; } };
        }
        if (obj && obj.t === 'obj') return { get: () => obj.fields[node.name], set: v => { obj.fields[node.name] = v; } };
      }
      if (node.type === 'Index') {
        const arr = evalExpr(node.obj, envStack), idx = numOf(evalExpr(node.idx, envStack));
        if (!arr || arr.t !== 'arr' || idx < 0 || idx >= arr.elems.length) throw new JavaException('ArrayIndexOutOfBoundsException', `Index ${idx}`, null);
        return { get: () => arr.elems[idx], set: v => { arr.elems[idx] = v; } };
      }
      throw new Error(`Line ${node.ln}: Invalid assignment target`);
    }

    function execBlock(block, envStack, topTrace) {
      envStack.push({});
      try { for (const st of block.stmts) execStmt(st, envStack, topTrace); }
      finally { envStack.pop(); }
    }

    function execStmt(st, envStack, traceHere) {
      tick(st.ln);
      switch (st.type) {
        case 'Empty': return;
        case 'Block': return execBlock(st, envStack, traceHere);
        case 'VarDecl': {
          const frame = envStack[envStack.length - 1];
          for (const d of st.decls) frame[d.name] = d.init ? evalExpr(d.init, envStack) : defaultVal(d.type);
          if (traceHere) recordStep(st.ln, envStack);
          return;
        }
        case 'ExprStmt': { evalExpr(st.expr, envStack); if (traceHere) recordStep(st.ln, envStack); return; }
        case 'Try': {
          try { execBlock(st.tryB, envStack, traceHere); }
          catch (e) {
            if (e instanceof JavaException) {
              const handler = st.catches.find(c => isSubtype(e.exType, c.exType));
              if (handler) {
                const exObj = e.obj || { t: 'obj', cls: e.exType, id: objCounter++, fields: { message: mkVal('str', e.msg || '') } };
                envStack.push({ [handler.varName]: exObj });
                try { execBlock(handler.body, envStack, traceHere); }
                finally { envStack.pop(); }
              } else throw e;
            } else throw e;
          } finally {
            if (st.finallyB) execBlock(st.finallyB, envStack, traceHere);
          }
          return;
        }
        case 'Throw': {
          const v = evalExpr(st.expr, envStack);
          if (traceHere) recordStep(st.ln, envStack);
          const msg = v && v.fields && v.fields.message ? v.fields.message.v : toStr(v);
          throw new JavaException(v.cls || 'Exception', msg, v);
        }
        case 'If': {
          const c = evalExpr(st.cond, envStack);
          if (traceHere) recordStep(st.ln, envStack);
          if (c.v) execStmt(st.thenB, envStack, traceHere);
          else if (st.elseB) execStmt(st.elseB, envStack, traceHere);
          return;
        }
        case 'While': {
          while (true) {
            const c = evalExpr(st.cond, envStack);
            if (traceHere) recordStep(st.ln, envStack);
            if (!c.v) break;
            try { execStmt(st.body, envStack, traceHere); }
            catch (e) { if (e instanceof BreakSignal) break; if (e instanceof ContinueSignal) continue; throw e; }
          }
          return;
        }
        case 'DoWhile': {
          do {
            try { execStmt(st.body, envStack, traceHere); }
            catch (e) { if (e instanceof BreakSignal) break; if (!(e instanceof ContinueSignal)) throw e; }
            if (traceHere) recordStep(st.cond.ln, envStack);
          } while (evalExpr(st.cond, envStack).v);
          return;
        }
        case 'For': {
          envStack.push({});
          try {
            if (st.init) {
              if (st.init.type === 'VarDecl') execStmt(st.init, envStack, traceHere);
              else { evalExpr(st.init, envStack); if (traceHere) recordStep(st.ln, envStack); }
            }
            while (true) {
              if (st.cond) { const c = evalExpr(st.cond, envStack); if (traceHere) recordStep(st.ln, envStack); if (!c.v) break; }
              try { execStmt(st.body, envStack, traceHere); }
              catch (e) { if (e instanceof BreakSignal) break; if (!(e instanceof ContinueSignal)) throw e; }
              if (st.upd) evalExpr(st.upd, envStack);
            }
          } finally { envStack.pop(); }
          return;
        }
        case 'ForEach': {
          const iter = evalExpr(st.iter, envStack);
          const arr = iter.t === 'arr' ? iter.elems : iter.t === 'col' ? iter.items : null;
          if (!arr) throw new Error(`Line ${st.ln}: Cannot iterate over value`);
          envStack.push({});
          try {
            for (const el of arr) {
              envStack[envStack.length - 1][st.name] = el;
              if (traceHere) recordStep(st.ln, envStack);
              try { execStmt(st.body, envStack, traceHere); }
              catch (e) { if (e instanceof BreakSignal) break; if (e instanceof ContinueSignal) continue; throw e; }
            }
          } finally { envStack.pop(); }
          return;
        }
        case 'Switch': {
          const v = evalExpr(st.expr, envStack);
          if (traceHere) recordStep(st.ln, envStack);
          let matched = false;
          try {
            for (const c of st.cases) {
              if (!matched && c.val !== null && evalExpr(c.val, envStack).v === v.v) matched = true;
              if (!matched && c.val === null) matched = true;
              if (matched) for (const s of c.stmts) execStmt(s, envStack, traceHere);
            }
          } catch (e) { if (!(e instanceof BreakSignal)) throw e; }
          return;
        }
        case 'Return': {
          const v = st.val ? evalExpr(st.val, envStack) : mkVal('void', undefined);
          if (traceHere) recordStep(st.ln, envStack);
          throw new ReturnSignal(v);
        }
        case 'Break': { if (traceHere) recordStep(st.ln, envStack); throw new BreakSignal(); }
        case 'Continue': { if (traceHere) recordStep(st.ln, envStack); throw new ContinueSignal(); }
      }
    }

    let mainCls = null, mainMethod = null;
    for (const c of ast.classes) {
      const m = c.methods.find(mt => mt.name === 'main' && mt.mods.has('static'));
      if (m) { mainCls = c; mainMethod = m; break; }
    }
    if (!mainMethod) throw new Error('No public static void main(String[] args) method found.');

    try { execBlock(mainMethod.body, [{ __cls: mainCls.name }], true); }
    catch (e) {
      if (e instanceof JavaException) throw new Error(`${e.exType}: ${e.msg}`);
      if (!(e instanceof ReturnSignal)) throw e;
    }

    return { out, steps, error: null };
  }

  function runJava(src) {
    try { const r = execute(src, false); return { out: r.out, error: null }; }
    catch (e) { return { out: '', error: e.message || String(e) }; }
  }
  function traceJava(src) {
    try { const r = execute(src, true); return { steps: r.steps, out: r.out, error: null }; }
    catch (e) { return { steps: [], out: '', error: e.message || String(e) }; }
  }
  function checkJava(src, tests) {
    const r = runJava(src);
    if (r.error) return { ok: false, results: [], error: r.error };
    const actual = r.out.replace(/\r\n/g, '\n').trim();
    const results = tests.map(t => {
      let ok = false;
      if (t.exact !== undefined) ok = actual === t.exact.trim();
      else if (t.contains) ok = t.contains.every(sub => actual.includes(sub));
      else if (t.regex) ok = new RegExp(t.regex, t.flags || 'm').test(actual);
      return { label: t.label, ok, expected: t.exact || (t.contains ? t.contains.join(', ') : t.regex), got: actual };
    });
    return { ok: results.every(x => x.ok), results, out: actual, error: null };
  }

  global.JavaEngine = { runJava, traceJava, checkJava };
})(typeof window !== 'undefined' ? window : globalThis);
