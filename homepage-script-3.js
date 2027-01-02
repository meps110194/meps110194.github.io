/* homepage-round279：課堂六分位距比
   接續百分位距系列，這一輪換六分
   位距：每組殘差排好，六分之五
   位置 P83.3 減六分之一位置 P16.7，
   只看中間三分之二有多寬，兩端
   各六分之一不算，介於五分位距
   （中間六成）與八分位距（中間
   七成五）之間。比值 R＝高半／低半，R＝1
   散布一樣寬，大於 1 高半較散。
   p 用所有重新分組組合精確數出
   來，p 小於 0.05 才說散布明顯
   不同。用 Ctrl+Alt+F72（也可從
   指令面板搜「六分位距」開啟；
   只按 Alt+F72 不觸發），可改數
   字、隨機出題練習，
   Shift+Ctrl+Alt+F72 清除成績，
   Esc 或再按 Ctrl+Alt+F72 關閉。
*/
(function () {
  "use strict";
  var notice = null, noticeTimer = 0;
  var overlay = null, panel = null, bigEl = null, stageEl = null;
  var gridEl = null, infoEl = null, quizEl = null, scoreEl = null;
  var liveEl = null, clearBtn = null, lastFocus = null;
  var STORE_KEY = "homepage279-sex";
  var clearArmUntil = 0;
  var KINDS = ["sexr", "sexdev", "sexp", "sexlow"];
  function dnt() {
    try {
      return navigator.globalPrivacyControl === true ||
        navigator.doNotTrack === "1" || window.doNotTrack === "1";
    } catch (e) { return false; }
  }
  function clampInt(v, lo, hi, def) {
    v = Math.floor(Number(v));
    if (!isFinite(v)) return def;
    return Math.max(lo, Math.min(hi, v));
  }
  function cleanKind(k) { return KINDS.indexOf(k) >= 0 ? k : "sexr"; }
  function cleanList(raw, def) {
    if (!raw || typeof raw.length !== "number" ||
        raw.length < 5 || raw.length > 7) return def.slice();
    var out = [], i, v;
    for (i = 0; i < raw.length; i++) {
      v = Number(raw[i]);
      if (!isFinite(v) || Math.floor(v) !== v || v < 0 || v > 20) {
        return def.slice();
      }
      out.push(v);
    }
    return out;
  }
  function sorted(list) {
    return list.slice().sort(function (x, y) { return x - y; });
  }
  function minOf(list) { return Math.min.apply(null, list); }
  function maxOf(list) { return Math.max.apply(null, list); }
  function sumOf(list) {
    return list.reduce(function (a, b) { return a + b; }, 0);
  }
  function meanOf(list) { return sumOf(list) / list.length; }
  function stdOf(list) {
    var m = meanOf(list);
    var v = list.reduce(function (a, b) {
      return a + (b - m) * (b - m);
    }, 0) / list.length;
    return Math.sqrt(v);
  }
  function sampVarOf(list) {
    var m = meanOf(list);
    return list.reduce(function (a, b) {
      return a + (b - m) * (b - m);
    }, 0) / (list.length - 1);
  }
  function sampSdOf(list) { return Math.sqrt(sampVarOf(list)); }
  function dfOf(list) { return list.length - 1; }
  function tcritOf(list) {
    var table = { 4: 2.776, 5: 2.571, 6: 2.447 };
    return table[dfOf(list)] || 1.96;
  }
  function extraOf(list) { return tcritOf(list) - 1.96; }
  function medianOf(list) {
    var a = sorted(list), n = a.length;
    return n % 2 ? a[(n - 1) / 2] : (a[n / 2 - 1] + a[n / 2]) / 2;
  }
  function seOf(list) {
    return stdOf(list) / Math.sqrt(list.length);
  }
  function diffOf(list) { return meanOf(list) - 5; }
  function zOf(list) {
    var se = seOf(list);
    return se > 0 ? diffOf(list) / se : 0;
  }
  function dOf(list) {
    var sd = stdOf(list);
    return sd > 0 ? diffOf(list) / sd : 0;
  }
  function normCdf(x) {
    var t = 1 / (1 + 0.2316419 * Math.abs(x));
    var d = 0.3989422904014327 * Math.exp(-x * x / 2);
    var p = d * t * (0.31938153 + t * (-0.356563782 +
      t * (1.781477937 + t * (-1.821455978 + t * 1.330274429))));
    return x >= 0 ? 1 - p : p;
  }
  function pOf(list) {
    var p = 2 * (1 - normCdf(Math.abs(zOf(list))));
    return Math.max(0, Math.min(1, p));
  }
  function powerOf(list) {
    var z = Math.abs(zOf(list));
    var p = normCdf(z - 1.96) + normCdf(-z - 1.96);
    return Math.max(0, Math.min(1, p));
  }
  function sampSeOf(list) {
    return sampSdOf(list) / Math.sqrt(list.length);
  }
  function tOf(list) {
    var se = sampSeOf(list);
    return se > 0 ? diffOf(list) / se : 0;
  }
  function absTOf(list) { return Math.abs(tOf(list)); }
  function gapToCritOf(list) { return tcritOf(list) - absTOf(list); }
  function significantOf(list) { return absTOf(list) > tcritOf(list); }
  function betacf(a, b, x) {
    var qab = a + b, qap = a + 1, qam = a - 1;
    var cc = 1, d = 1 - qab * x / qap, i, m2, aa, del, h;
    if (Math.abs(d) < 1e-30) d = 1e-30;
    d = 1 / d; h = d;
    for (i = 1; i <= 200; i++) {
      m2 = 2 * i;
      aa = i * (b - i) * x / ((qam + m2) * (a + m2));
      d = 1 + aa * d; if (Math.abs(d) < 1e-30) d = 1e-30;
      cc = 1 + aa / cc; if (Math.abs(cc) < 1e-30) cc = 1e-30;
      d = 1 / d; h *= d * cc;
      aa = -(a + i) * (qab + i) * x / ((a + m2) * (qap + m2));
      d = 1 + aa * d; if (Math.abs(d) < 1e-30) d = 1e-30;
      cc = 1 + aa / cc; if (Math.abs(cc) < 1e-30) cc = 1e-30;
      d = 1 / d; del = d * cc; h *= del;
      if (Math.abs(del - 1) < 3e-12) break;
    }
    return h;
  }
  function betai(a, b, x) {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    var bt = Math.exp(lgamma(a + b) - lgamma(a) - lgamma(b) +
      a * Math.log(x) + b * Math.log(1 - x));
    if (x < (a + 1) / (a + b + 2)) return bt * betacf(a, b, x) / a;
    return 1 - bt * betacf(b, a, 1 - x) / b;
  }
  function lgamma(x) {
    var cof = [76.18009172947146, -86.50532032941677,
      24.01409824083091, -1.231739572450155, 0.001208650973866179,
      -0.000005395239384953];
    var y = x, tmp = x + 5.5, ser = 1.000000000190015, j;
    tmp -= (x + 0.5) * Math.log(tmp);
    for (j = 0; j < 6; j++) ser += cof[j] / ++y;
    return -tmp + Math.log(2.5066282746310005 * ser / x);
  }
  function tpOf(list) {
    var t = tOf(list), df = dfOf(list);
    if (!isFinite(t)) return 0;
    return Math.max(0, Math.min(1, betai(df / 2, 0.5, df / (df + t * t))));
  }
  function corrFnOf(list) { return tpOf(list) / 2; }
  function alphaOf(list) { return 0.05; }
  function confOf(list) { return 1 - alphaOf(list); }
  function false20Of(list) { return 20 * alphaOf(list); }
  function false100Of(list) { return 100 * alphaOf(list); }
  function pMinusAlphaOf(list) { return tpOf(list) - alphaOf(list); }
  function deltaOf(list) { return tOf(list); }
  function nctCdf(x, df, delta) {
    var vmax = df + 14 * Math.sqrt(2 * df) + 40;
    var n = 720, h = vmax / n, sum = 0, i, v, logpdf, term;
    for (i = 0; i <= n; i++) {
      v = i * h;
      if (v <= 0) { term = 0; }
      else {
        logpdf = (df / 2 - 1) * Math.log(v) - v / 2 -
          (df / 2) * Math.log(2) - lgamma(df / 2);
        term = Math.exp(logpdf) *
          normCdf(x * Math.sqrt(v / df) - delta);
      }
      sum += term * ((i === 0 || i === n) ? 1 : (i % 2 ? 4 : 2));
    }
    return Math.max(0, Math.min(1, sum * h / 3));
  }
  var betaCache = {};
  function betaOf(list) {
    var key = list.join(",");
    if (betaCache[key] != null) return betaCache[key];
    var se = sampSeOf(list), out;
    if (se <= 0) out = diffOf(list) === 0 ? 0.95 : 0;
    else {
      var crit = tcritOf(list), df = dfOf(list), delta = deltaOf(list);
      out = Math.max(0, Math.min(1,
        nctCdf(crit, df, delta) - nctCdf(-crit, df, delta)));
    }
    betaCache[key] = out;
    return out;
  }
  function tPowerOf(list) { return 1 - betaOf(list); }
  function miss20Of(list) { return 20 * betaOf(list); }
  function miss100Of(list) { return 100 * betaOf(list); }
  function marginOf(list) {
    return tcritOf(list) * sampSeOf(list);
  }
  function zMarginOf(list) {
    return 1.96 * sampSeOf(list);
  }
  function critLowOf(list) { return 5 - marginOf(list); }
  function critHighOf(list) { return 5 + marginOf(list); }
  function zCritLowOf(list) { return 5 - zMarginOf(list); }
  function zCritHighOf(list) { return 5 + zMarginOf(list); }
  function insideCritOf(list) {
    return meanOf(list) >= critLowOf(list) &&
      meanOf(list) <= critHighOf(list);
  }
  function gapOf(list) {
    var m = meanOf(list);
    if (m > critHighOf(list)) return m - critHighOf(list);
    if (m < critLowOf(list)) return critLowOf(list) - m;
    return Math.min(m - critLowOf(list), critHighOf(list) - m);
  }
  function oneTcritOf(list) {
    var table = { 4: 2.132, 5: 2.015, 6: 1.943 };
    return table[dfOf(list)] || 1.645;
  }
  function oneMarginOf(list) {
    return oneTcritOf(list) * sampSeOf(list);
  }
  function oneCritHighOf(list) { return 5 + oneMarginOf(list); }
  function savingOf(list) {
    return critHighOf(list) - oneCritHighOf(list);
  }
  function onePOf(list) {
    var t = tOf(list);
    if (!isFinite(t)) return t > 0 ? 0 : 1;
    var p = t >= 0 ? tpOf(list) / 2 : 1 - tpOf(list) / 2;
    return Math.max(0, Math.min(1, p));
  }
  function oneSignificantOf(list) {
    return meanOf(list) > oneCritHighOf(list);
  }
  function oneGapOf(list) {
    return Math.abs(meanOf(list) - oneCritHighOf(list));
  }
  var YVALS = [3, 5, 4, 6, 9, 7, 8];
  function yOf(list) { return YVALS.slice(0, list.length); }
  function meanYOf(list) { return meanOf(yOf(list)); }
  function covOf(list) {
    var mx = meanOf(list), my = meanYOf(list), y = yOf(list), i, t = 0;
    for (i = 0; i < list.length; i++) t += (list[i] - mx) * (y[i] - my);
    return t / list.length;
  }
  function corrOf(list) {
    var sx = stdOf(list), sy = stdOf(yOf(list));
    if (sx <= 0 || sy <= 0) return 0;
    return Math.max(-1, Math.min(1, covOf(list) / (sx * sy)));
  }
  function rsqOf(list) { var r = corrOf(list); return r * r; }
  function slopeOf(list) {
    var v = stdOf(list);
    return v > 0 ? covOf(list) / (v * v) : 0;
  }
  function interceptOf(list) {
    return meanYOf(list) - slopeOf(list) * meanOf(list);
  }
  function fittedOf(list, x) {
    return interceptOf(list) + slopeOf(list) * x;
  }
  function pred10Of(list) { return fittedOf(list, 10); }
  function residOf(list, i) {
    return yOf(list)[i] - fittedOf(list, list[i]);
  }
  function maxResidOf(list) {
    var m = 0, i;
    for (i = 0; i < list.length; i++) {
      m = Math.max(m, Math.abs(residOf(list, i)));
    }
    return m;
  }
  function sseOf(list) {
    var t = 0, i, r;
    for (i = 0; i < list.length; i++) { r = residOf(list, i); t += r * r; }
    return t;
  }
  function rmseOf(list) { return Math.sqrt(sseOf(list) / list.length); }
  function sxxOf(list) {
    var mx = meanOf(list);
    return list.reduce(function (a, b) {
      return a + (b - mx) * (b - mx);
    }, 0);
  }
  function residSdOf(list) {
    return Math.sqrt(sseOf(list) / Math.max(1, list.length - 2));
  }
  function regDfOf(list) { return list.length - 2; }
  function regTcritOf(list) {
    var table = { 3: 3.182, 4: 2.776, 5: 2.571 };
    return table[regDfOf(list)] || 1.96;
  }
  function lev10Of(list) {
    var sxx = sxxOf(list);
    return sxx > 0 ? (10 - meanOf(list)) * (10 - meanOf(list)) / sxx : 0;
  }
  function piHalfOf(list) {
    return regTcritOf(list) * residSdOf(list) *
      Math.sqrt(1 + 1 / list.length + lev10Of(list));
  }
  function ciHalfOf(list) {
    return regTcritOf(list) * residSdOf(list) *
      Math.sqrt(1 / list.length + lev10Of(list));
  }
  function piLowOf(list) { return pred10Of(list) - piHalfOf(list); }
  function piHighOf(list) { return pred10Of(list) + piHalfOf(list); }
  function ciLowOf(list) { return pred10Of(list) - ciHalfOf(list); }
  function ciHighOf(list) { return pred10Of(list) + ciHalfOf(list); }
  function piWidthOf(list) { return 2 * piHalfOf(list); }
  function piRatioOf(list) {
    var c = ciHalfOf(list);
    return c > 0 ? piHalfOf(list) / c : 0;
  }
  function slopeSeOf(list) {
    var sxx = sxxOf(list);
    return sxx > 0 ? residSdOf(list) / Math.sqrt(sxx) : 0;
  }
  function slopeTOf(list) {
    var se = slopeSeOf(list);
    return se > 0 ? slopeOf(list) / se : 0;
  }
  function slopePOf(list) {
    var df = regDfOf(list), t = slopeTOf(list);
    if (!(df > 0) || slopeSeOf(list) <= 0) return 1;
    return betai(df / 2, 0.5, df / (df + t * t));
  }
  function slopeHalfOf(list) {
    return regTcritOf(list) * slopeSeOf(list);
  }
  function slopeLowOf(list) { return slopeOf(list) - slopeHalfOf(list); }
  function slopeHighOf(list) { return slopeOf(list) + slopeHalfOf(list); }
  function slopeSignificantOf(list) {
    return slopeSeOf(list) > 0 &&
      Math.abs(slopeTOf(list)) > regTcritOf(list);
  }
  function sstOf(list) {
    var my = meanYOf(list), y = yOf(list), t = 0, i;
    for (i = 0; i < list.length; i++) t += (y[i] - my) * (y[i] - my);
    return t;
  }
  function ssrOf(list) { return Math.max(0, sstOf(list) - sseOf(list)); }
  function msrOf(list) { return ssrOf(list); }
  function mseOf(list) {
    return sseOf(list) / Math.max(1, list.length - 2);
  }
  function fStatOf(list) {
    var mse = mseOf(list);
    return mse > 0 && stdOf(list) > 0 ? msrOf(list) / mse : 0;
  }
  function fPOf(list) { return slopePOf(list); }
  function fCritOf(list) {
    var c = regTcritOf(list); return c * c;
  }
  function fSignificantOf(list) {
    return stdOf(list) > 0 && fStatOf(list) > fCritOf(list);
  }
  function adjRsqOf(list) {
    var n = list.length;
    if (stdOf(list) <= 0 || n <= 2) return 0;
    return 1 - (1 - rsqOf(list)) * (n - 1) / (n - 2);
  }
  function explainedPctOf(list) { return rsqOf(list) * 100; }
  function unexplainedOf(list) { return 1 - rsqOf(list); }
  function unexplainedPctOf(list) { return unexplainedOf(list) * 100; }
  function rseOf(list) {
    return stdOf(list) > 0 ? residSdOf(list) : 0;
  }
  function meanAbsResidOf(list) {
    var t = 0, i;
    for (i = 0; i < list.length; i++) t += Math.abs(residOf(list, i));
    return t / list.length;
  }
  function levOf(list, i) {
    var sxx = sxxOf(list);
    if (sxx <= 0) return 0;
    var d = list[i] - meanOf(list);
    return 1 / list.length + d * d / sxx;
  }
  function levMaxOf(list) {
    var m = 0, i;
    for (i = 0; i < list.length; i++) m = Math.max(m, levOf(list, i));
    return m;
  }
  function levMinOf(list) {
    var m = Infinity, i;
    for (i = 0; i < list.length; i++) m = Math.min(m, levOf(list, i));
    return isFinite(m) ? m : 0;
  }
  function levSumOf(list) {
    var t = 0, i;
    for (i = 0; i < list.length; i++) t += levOf(list, i);
    return t;
  }
  function levAvgOf(list) {
    return sxxOf(list) > 0 ? 2 / list.length : 0;
  }
  function levThrOf(list) { return 4 / list.length; }
  function levMaxXOf(list) {
    var best = list[0], bh = -1, i, h;
    for (i = 0; i < list.length; i++) {
      h = levOf(list, i);
      if (h > bh) { bh = h; best = list[i]; }
    }
    return best;
  }
  function stdResidOf(list, i) {
    var h = levOf(list, i), mse = mseOf(list);
    if (sxxOf(list) <= 0 || mse <= 0 || h >= 1) return 0;
    return residOf(list, i) / (Math.sqrt(mse) * Math.sqrt(1 - h));
  }
  function studOf(list, i) {
    var h = levOf(list, i), r = stdResidOf(list, i);
    if (sxxOf(list) <= 0 || h >= 1) return 0;
    return (r * r / 2) * (h / (1 - h));
  }
  function studMaxOf(list) {
    var m = 0, i;
    for (i = 0; i < list.length; i++) m = Math.max(m, studOf(list, i));
    return m;
  }
  function studMaxIndexOf(list) {
    var best = 0, bd = -1, i, d;
    for (i = 0; i < list.length; i++) {
      d = studOf(list, i);
      if (d > bd) { bd = d; best = i; }
    }
    return best;
  }
  function studMaxXOf(list) { return list[studMaxIndexOf(list)]; }
  function studThrOf(list) { return 4 / list.length; }
  function studHOf(list) { return levOf(list, studMaxIndexOf(list)); }
  function studResidAbsOf(list) {
    return Math.abs(residOf(list, studMaxIndexOf(list)));
  }
  function studStdAbsOf(list) {
    return Math.abs(stdResidOf(list, studMaxIndexOf(list)));
  }
  function studOf(list, i) {
    var n = list.length, r = stdResidOf(list, i);
    var denom = (n - 2) - r * r;
    if (sxxOf(list) <= 0 || n <= 3 || denom <= 0) return 0;
    return r * Math.sqrt((n - 3) / denom);
  }
  function studMaxAbsOf(list) {
    var m = 0, i;
    for (i = 0; i < list.length; i++) {
      m = Math.max(m, Math.abs(studOf(list, i)));
    }
    return m;
  }
  function studMaxIndexOf(list) {
    var best = 0, bd = -1, i, d;
    for (i = 0; i < list.length; i++) {
      d = Math.abs(studOf(list, i));
      if (d > bd) { bd = d; best = i; }
    }
    return best;
  }
  function studMaxXOf(list) { return list[studMaxIndexOf(list)]; }
  function studCritOf(list) {
    var table = { 2: 4.303, 3: 3.182, 4: 2.776 };
    return table[list.length - 3] || 1.96;
  }
  function studResidAbsOf(list) {
    return Math.abs(residOf(list, studMaxIndexOf(list)));
  }
  function studStdAbsOf2(list) {
    return Math.abs(stdResidOf(list, studMaxIndexOf(list)));
  }
  function studPOf(list) {
    var t = studMaxAbsOf(list), df = list.length - 3;
    if (df <= 0 || !isFinite(t)) return 0;
    return Math.max(0, Math.min(1, betai(df / 2, 0.5, df / (df + t * t))));
  }
  function dfbOf(list, i) {
    var h = levOf(list, i), sxx = sxxOf(list);
    if (sxx <= 0 || h >= 1) return 0;
    return studOf(list, i) * (list[i] - meanOf(list)) /
      Math.sqrt(sxx * (1 - h));
  }
  function dfbMaxAbsOf(list) {
    var m = 0, i;
    for (i = 0; i < list.length; i++) {
      m = Math.max(m, Math.abs(dfbOf(list, i)));
    }
    return m;
  }
  function dfbMaxIndexOf(list) {
    var best = 0, bd = -1, i, d;
    for (i = 0; i < list.length; i++) {
      d = Math.abs(dfbOf(list, i));
      if (d > bd) { bd = d; best = i; }
    }
    return best;
  }
  function dfbMaxXOf(list) { return list[dfbMaxIndexOf(list)]; }
  function dfbThrOf(list) { return 2 / Math.sqrt(list.length); }
  function dfbHOf(list) { return levOf(list, dfbMaxIndexOf(list)); }
  function dfbResidAbsOf(list) {
    return Math.abs(residOf(list, dfbMaxIndexOf(list)));
  }
  function dfbStudAbsOf(list) {
    return Math.abs(studOf(list, dfbMaxIndexOf(list)));
  }
  function dfbSignedOf(list) { return dfbOf(list, dfbMaxIndexOf(list)); }
  function slopeWithoutOf(list, skip) {
    var xs = [], ys = [], y = yOf(list), i;
    for (i = 0; i < list.length; i++) {
      if (i !== skip) { xs.push(list[i]); ys.push(y[i]); }
    }
    var mx = meanOf(xs), my = meanOf(ys), sxx = 0, sxy = 0;
    for (i = 0; i < xs.length; i++) {
      sxx += (xs[i] - mx) * (xs[i] - mx);
      sxy += (xs[i] - mx) * (ys[i] - my);
    }
    return sxx > 0 ? sxy / sxx : 0;
  }
  function dfbSlopeWithoutOf(list) {
    return slopeWithoutOf(list, dfbMaxIndexOf(list));
  }
  function dfbSlopeDiffOf(list) {
    return slopeOf(list) - dfbSlopeWithoutOf(list);
  }
  function delResidOf(list, i) {
    var h = levOf(list, i);
    if (sxxOf(list) <= 0 || h >= 1) return 0;
    return residOf(list, i) / (1 - h);
  }
  function pressOf(list) {
    if (sxxOf(list) <= 0) return 0;
    var t = 0, i, d;
    for (i = 0; i < list.length; i++) { d = delResidOf(list, i); t += d * d; }
    return t;
  }
  function predRsqOf(list) {
    var sst = sstOf(list);
    if (sxxOf(list) <= 0 || sst <= 0) return 0;
    return 1 - pressOf(list) / sst;
  }
  function pressRatioOf(list) {
    var sse = sseOf(list);
    return sxxOf(list) > 0 && sse > 0 ? pressOf(list) / sse : 0;
  }
  function pressRmseOf(list) {
    return Math.sqrt(pressOf(list) / list.length);
  }
  function pressMaxDelAbsOf(list) {
    var m = 0, i;
    for (i = 0; i < list.length; i++) {
      m = Math.max(m, Math.abs(delResidOf(list, i)));
    }
    return m;
  }
  function pressMaxDelIndexOf(list) {
    var best = 0, bd = -1, i, d;
    for (i = 0; i < list.length; i++) {
      d = Math.abs(delResidOf(list, i));
      if (d > bd) { bd = d; best = i; }
    }
    return best;
  }
  function pressMaxDelXOf(list) { return list[pressMaxDelIndexOf(list)]; }
  function dwNumOf(list) {
    if (sxxOf(list) <= 0) return 0;
    var t = 0, i, d;
    for (i = 1; i < list.length; i++) {
      d = residOf(list, i) - residOf(list, i - 1);
      t += d * d;
    }
    return t;
  }
  function dwOf(list) {
    var sse = sseOf(list);
    return sxxOf(list) > 0 && sse > 0 ? dwNumOf(list) / sse : 0;
  }
  function dwR1Of(list) { return 1 - dwOf(list) / 2; }
  function dwDev2Of(list) { return Math.abs(dwOf(list) - 2); }
  function dwMaxJumpOf(list) {
    var m = 0, i;
    for (i = 1; i < list.length; i++) {
      m = Math.max(m, Math.abs(residOf(list, i) - residOf(list, i - 1)));
    }
    return m;
  }
  function dwMaxJumpIndexOf(list) {
    var best = 1, bd = -1, i, d;
    for (i = 1; i < list.length; i++) {
      d = Math.abs(residOf(list, i) - residOf(list, i - 1));
      if (d > bd) { bd = d; best = i; }
    }
    return best;
  }
  function dwMaxJumpXOf(list) { return list[dwMaxJumpIndexOf(list)]; }
  function sqResidOf(list, i) { var r = residOf(list, i); return r * r; }
  function sqResidListOf(list) {
    return list.map(function (v, i) { return sqResidOf(list, i); });
  }
  function auxSlopeOf(list) {
    var sxx = sxxOf(list);
    if (sxx <= 0) return 0;
    var e2 = sqResidListOf(list), mx = meanOf(list), me = meanOf(e2), t = 0, i;
    for (i = 0; i < list.length; i++) t += (list[i] - mx) * (e2[i] - me);
    return t / sxx;
  }
  function auxRsqOf(list) {
    var e2 = sqResidListOf(list);
    var mx = meanOf(list), me = meanOf(e2), cov = 0, vx = 0, ve = 0, i;
    for (i = 0; i < list.length; i++) {
      cov += (list[i] - mx) * (e2[i] - me);
      vx += (list[i] - mx) * (list[i] - mx);
      ve += (e2[i] - me) * (e2[i] - me);
    }
    if (vx <= 0 || ve <= 0) return 0;
    var r = cov / Math.sqrt(vx * ve);
    return r * r;
  }
  function bpOf(list) { return list.length * auxRsqOf(list); }
  function bpCritOf(list) { return 3.84; }
  function bpPOf(list) {
    if (sxxOf(list) <= 0) return 1;
    return 2 * (1 - normCdf(Math.sqrt(Math.max(0, bpOf(list)))));
  }
  function bpFOf(list) {
    var r2 = auxRsqOf(list);
    return r2 >= 1 ? 999 : (r2 / (1 - r2)) * (list.length - 2);
  }
  function bpMaxSqOf(list) {
    var m = 0, i;
    for (i = 0; i < list.length; i++) m = Math.max(m, sqResidOf(list, i));
    return m;
  }
  function bpMaxSqIndexOf(list) {
    var best = 0, bd = -1, i, d;
    for (i = 0; i < list.length; i++) {
      d = sqResidOf(list, i);
      if (d > bd) { bd = d; best = i; }
    }
    return best;
  }
  function bpMaxSqXOf(list) { return list[bpMaxSqIndexOf(list)]; }
  function bpSignificantOf(list) { return bpOf(list) > bpCritOf(list); }
  function residListOf(list) {
    return list.map(function (v, i) { return residOf(list, i); });
  }
  function residMomentOf(list, k) {
    var e = residListOf(list), t = 0, i;
    for (i = 0; i < e.length; i++) t += Math.pow(e[i], k);
    return t / e.length;
  }
  function jbSkewOf(list) {
    var m2 = residMomentOf(list, 2);
    if (sxxOf(list) <= 0 || m2 <= 0) return 0;
    return residMomentOf(list, 3) / Math.pow(m2, 1.5);
  }
  function jbKurtOf(list) {
    var m2 = residMomentOf(list, 2);
    if (sxxOf(list) <= 0 || m2 <= 0) return 0;
    return residMomentOf(list, 4) / (m2 * m2);
  }
  function jbExcessOf(list) { return jbKurtOf(list) - 3; }
  function jbOf(list) {
    if (sxxOf(list) <= 0) return 0;
    var sk = jbSkewOf(list), ex = jbExcessOf(list);
    return list.length / 6 * (sk * sk + ex * ex / 4);
  }
  function jbCritOf(list) { return 5.99; }
  function jbPOf(list) {
    if (sxxOf(list) <= 0) return 1;
    return Math.exp(-jbOf(list) / 2);
  }
  function jbMaxAbsOf(list) { return maxResidOf(list); }
  function jbMaxAbsIndexOf(list) {
    var best = 0, bd = -1, i, d;
    for (i = 0; i < list.length; i++) {
      d = Math.abs(residOf(list, i));
      if (d > bd) { bd = d; best = i; }
    }
    return best;
  }
  function jbMaxAbsXOf(list) { return list[jbMaxAbsIndexOf(list)]; }
  function jbSignificantOf(list) { return jbOf(list) > jbCritOf(list); }

  function icDistinctOf(list) {
    var seen = {}, c = 0, i;
    for (i = 0; i < list.length; i++) {
      if (!seen[list[i]]) { seen[list[i]] = 1; c++; }
    }
    return c;
  }
  function icValidOf(list) {
    return sxxOf(list) > 0 && icDistinctOf(list) >= 3 &&
      list.length >= 5;
  }
  function solveLin(A, b) {
    var k = b.length, i, j, r, p, f, t;
    var M = A.map(function (row, idx) { return row.concat([b[idx]]); });
    for (i = 0; i < k; i++) {
      p = i;
      for (r = i + 1; r < k; r++) {
        if (Math.abs(M[r][i]) > Math.abs(M[p][i])) p = r;
      }
      if (Math.abs(M[p][i]) < 1e-12) return null;
      t = M[i]; M[i] = M[p]; M[p] = t;
      for (r = 0; r < k; r++) {
        if (r === i) continue;
        f = M[r][i] / M[i][i];
        for (j = i; j <= k; j++) M[r][j] -= f * M[i][j];
      }
    }
    return M.map(function (row, idx) { return row[k] / row[idx]; });
  }
  function icSseQuadOf(list) {
    if (!icValidOf(list)) return sseOf(list);
    var y = yOf(list), mx = meanOf(list), i, j, r;
    var X = list.map(function (v) {
      var z = (v - mx) / 10;
      return [1, z, z * z];
    });
    var A = [], b = [];
    for (i = 0; i < 3; i++) {
      A.push([]);
      for (j = 0; j < 3; j++) {
        var t = 0;
        for (r = 0; r < list.length; r++) t += X[r][i] * X[r][j];
        A[i].push(t);
      }
      var u = 0;
      for (r = 0; r < list.length; r++) u += X[r][i] * y[r];
      b.push(u);
    }
    var beta = solveLin(A, b);
    if (!beta) return sseOf(list);
    var sse2 = 0;
    for (r = 0; r < list.length; r++) {
      var fit = beta[0] + beta[1] * X[r][1] + beta[2] * X[r][2];
      sse2 += (y[r] - fit) * (y[r] - fit);
    }
    return Math.min(sseOf(list), Math.max(0, sse2));
  }
  function icAicOf(list, sse, k) {
    var n = list.length;
    return n * Math.log(Math.max(sse, 1e-10) / n) + 2 * k;
  }
  function icBicOf(list, sse, k) {
    var n = list.length;
    return n * Math.log(Math.max(sse, 1e-10) / n) + k * Math.log(n);
  }
  function icAicLinOf(list) { return icAicOf(list, sseOf(list), 3); }
  function icAicQuadOf(list) { return icAicOf(list, icSseQuadOf(list), 4); }
  function icBicLinOf(list) { return icBicOf(list, sseOf(list), 3); }
  function icBicQuadOf(list) { return icBicOf(list, icSseQuadOf(list), 4); }
  function icDaicOf(list) { return icAicQuadOf(list) - icAicLinOf(list); }
  function icDbicOf(list) { return icBicQuadOf(list) - icBicLinOf(list); }
  function icDropOf(list) {
    return Math.max(0, sseOf(list) - icSseQuadOf(list));
  }
  function icDropPctOf(list) {
    var sse = sseOf(list);
    return sse > 0 ? icDropOf(list) / sse * 100 : 0;
  }
  function icRsqQuadOf(list) {
    var sst = sstOf(list);
    return sst > 0 ? 1 - icSseQuadOf(list) / sst : 0;
  }
  function icPickAicOf(list) {
    return icDaicOf(list) < 0 ? "曲線" : "直線";
  }
  function icPickBicOf(list) {
    return icDbicOf(list) < 0 ? "曲線" : "直線";
  }
  function icAgreeOf(list) {
    return icPickAicOf(list) === icPickBicOf(list);
  }
  function cpMseFullOf(list) {
    var n = list.length;
    return n > 3 ? icSseQuadOf(list) / (n - 3) : 0;
  }
  function cpLinOf(list) {
    var mse = cpMseFullOf(list);
    return mse > 0 ? sseOf(list) / mse - list.length + 4 : 0;
  }
  function cpQuadOf(list) { return 3; }
  function cpGapLinOf(list) { return cpLinOf(list) - 2; }
  function cpGapQuadOf(list) { return cpQuadOf(list) - 3; }
  function cpDiffOf(list) { return cpQuadOf(list) - cpLinOf(list); }
  function cpPickOf(list) {
    return cpLinOf(list) <= cpQuadOf(list) ? "直線" : "曲線";
  }
  function fpeOf(list, sse, k) {
    var n = list.length;
    return n > k ? (sse / n) * ((n + k) / (n - k)) : 0;
  }
  function fpeLinOf(list) { return fpeOf(list, sseOf(list), 2); }
  function fpeQuadOf(list) { return fpeOf(list, icSseQuadOf(list), 3); }
  function fpeGapLinOf(list) {
    var n = list.length;
    return n > 2 ? (n + 2) / (n - 2) : 0;
  }
  function fpeGapQuadOf(list) {
    var n = list.length;
    return n > 3 ? (n + 3) / (n - 3) : 0;
  }
  function fpeDiffOf(list) { return fpeQuadOf(list) - fpeLinOf(list); }
  function fpePickOf(list) {
    return fpeQuadOf(list) < fpeLinOf(list) ? "曲線" : "直線";
  }
  function ebicChooseOf(kk) {
    /* 課堂版固定 10 個候選係數位置：C(10,2)=45、C(10,3)=120 */
    return kk === 3 ? 120 : 45;
  }
  function ebicPenOf(list) {
    return Math.log(list.length) +
      2 * Math.log(ebicChooseOf(3) / ebicChooseOf(2));
  }
  function ebicOf(list, sse, k) {
    var n = list.length, kk = k - 1;
    return n * Math.log(Math.max(sse, 1e-10) / n) +
      kk * Math.log(n) + 2 * Math.log(ebicChooseOf(kk));
  }
  function ebicLinOf(list) { return ebicOf(list, sseOf(list), 3); }
  function ebicQuadOf(list) { return ebicOf(list, icSseQuadOf(list), 4); }
  function ebicDiffOf(list) { return ebicQuadOf(list) - ebicLinOf(list); }
  function ebicPickOf(list) {
    return ebicQuadOf(list) < ebicLinOf(list) ? "曲線" : "直線";
  }
  function lrtLamOf(list) {
    /* 似然比檢定 LRT：Λ＝個數×ln（直線殘差
       平方和／曲線殘差平方和），是兩個模型
       最大似然比取 ln 再乘 2 的課堂版寫法；
       Λ 越大，曲線的似然贏直線越多。 */
    var q = icSseQuadOf(list), lin = sseOf(list);
    if (lin <= 1e-10) return 0;
    if (q <= 1e-10) return 999;
    return Math.max(0, list.length * Math.log(lin / q));
  }
  function lrtCritOf(list) {
    /* 多用 1 個係數，最大值自由度 1，
       5% 臨界值固定約 3.84。 */
    return 3.84;
  }
  function lrtPOf(list) {
    var lam = lrtLamOf(list);
    if (!isFinite(lam)) return 1;
    return Math.max(0, Math.min(1,
      2 * (1 - normCdf(Math.sqrt(Math.max(0, lam))))));
  }
  function lrtSigOf(list) { return lrtLamOf(list) > lrtCritOf(list); }
  function lrtPickOf(list) {
    return lrtSigOf(list) ? "曲線" : "直線";
  }
  function waldFitOf(list) {
    /* Wald 檢定：曲線模型 y＝a＋b×z＋c×z²
       （z＝（x－平均 x）／10），彎曲係數 c
       的標準誤來自完整模型的 MSE 乘上
       （X'X）反矩陣右下角；W＝（c／標準誤）²。
       c 離 0 越多個標準誤，彎曲越不像巧合。 */
    if (!icValidOf(list)) return [0, 0];
    var y = yOf(list), mx = meanOf(list), i, j, r;
    var X = list.map(function (v) {
      var z = (v - mx) / 10;
      return [1, z, z * z];
    });
    var A = [], b = [];
    for (i = 0; i < 3; i++) {
      A.push([]);
      for (j = 0; j < 3; j++) {
        var t = 0;
        for (r = 0; r < list.length; r++) t += X[r][i] * X[r][j];
        A[i].push(t);
      }
      var u = 0;
      for (r = 0; r < list.length; r++) u += X[r][i] * y[r];
      b.push(u);
    }
    var beta = solveLin(A, b);
    var invCol = solveLin(A, [0, 0, 1]);
    if (!beta || !invCol) return [0, 0];
    var mseQ = icSseQuadOf(list) / Math.max(1, list.length - 3);
    var se = Math.sqrt(Math.max(0, mseQ * invCol[2]));
    return [beta[2], se];
  }
  function waldCoefOf(list) { return waldFitOf(list)[0]; }
  function waldSeOf(list) { return waldFitOf(list)[1]; }
  function waldWOf(list) {
    var f = waldFitOf(list);
    if (f[1] <= 1e-12) return Math.abs(f[0]) > 1e-12 ? 999 : 0;
    var t = f[0] / f[1];
    return t * t;
  }
  function waldCritOf(list) {
    /* 只檢定 1 個彎曲係數，最大值自由度 1，
       5% 臨界值固定約 3.84。 */
    return 3.84;
  }
  function waldPOf(list) {
    var w = waldWOf(list);
    if (!isFinite(w)) return 1;
    return Math.max(0, Math.min(1,
      2 * (1 - normCdf(Math.sqrt(Math.max(0, w))))));
  }
  function waldSigOf(list) { return waldWOf(list) > waldCritOf(list); }
  function waldPickOf(list) {
    return waldSigOf(list) ? "曲線" : "直線";
  }
  function chowSplitOf(list) {
    /* 切點固定在中間：前段 ceil(個數/2)
       個、後段其餘個，事先定好不挑。 */
    return Math.ceil(list.length / 2);
  }
  function chowSegFitOf(list, from, to) {
    var y = yOf(list), n = to - from, i, mx = 0, my = 0, sxx = 0, sxy = 0;
    for (i = from; i < to; i++) { mx += list[i]; my += y[i]; }
    mx /= n; my /= n;
    for (i = from; i < to; i++) {
      sxx += (list[i] - mx) * (list[i] - mx);
      sxy += (list[i] - mx) * (y[i] - my);
    }
    var b = sxx > 0 ? sxy / sxx : 0;
    return [my - b * mx, b];
  }
  function chowSegSseOf(list, from, to) {
    var y = yOf(list), f = chowSegFitOf(list, from, to), i, ss = 0, r;
    for (i = from; i < to; i++) {
      r = y[i] - (f[0] + f[1] * list[i]); ss += r * r;
    }
    return ss;
  }
  function chowSepOf(list) {
    var k = chowSplitOf(list);
    return chowSegSseOf(list, 0, k) + chowSegSseOf(list, k, list.length);
  }
  function chowValidOf(list) {
    var k = chowSplitOf(list), i, a = false, b = false;
    for (i = 1; i < k; i++) if (list[i] !== list[0]) a = true;
    for (i = k + 1; i < list.length; i++) if (list[i] !== list[k]) b = true;
    return a && b && list.length >= 5;
  }
  function chowDropOf(list) {
    /* 兩段線比一條線少掉的殘差平方和。 */
    return Math.max(0, sseOf(list) - chowSepOf(list));
  }
  function chowDropPctOf(list) {
    var lin = sseOf(list);
    return lin > 1e-10 ? chowDropOf(list) / lin * 100 : 0;
  }
  function chowFOf(list) {
    /* F＝((一條線－兩段線)/2)/(兩段線/(個數-4))；
       分子自由度 2（多一條線多 2 個係數）。 */
    var sep = chowSepOf(list);
    if (!chowValidOf(list) || sep <= 1e-10) return 0;
    return (chowDropOf(list) / 2) / (sep / (list.length - 4));
  }
  function chowCritOf(list) {
    /* F(2, 個數-4) 的 5% 臨界值。 */
    var table = { 1: 199.5, 2: 19, 3: 9.55 };
    return table[list.length - 4] || 9.55;
  }
  function chowPOf(list) {
    var f = chowFOf(list), df2 = list.length - 4;
    if (!isFinite(f) || df2 <= 0) return 1;
    return Math.max(0, Math.min(1,
      betai(df2 / 2, 1, df2 / (df2 + 2 * f))));
  }
  function chowSigOf(list) { return chowFOf(list) > chowCritOf(list); }
  function chowPickOf(list) {
    return chowSigOf(list) ? "兩段線" : "一條線";
  }
  function whiteAuxRsqOf(list) {
    /* White 檢定輔助迴歸：殘差平方對
       x 和 x 的平方（用置中縮放的 z 和
       z 的平方，R² 不受影響），R² 是殘差
       大小被 x 與 x² 說明的比例。 */
    var n = list.length, mx = meanOf(list), i, j, r;
    var u = [], X = [];
    for (i = 0; i < n; i++) {
      var e = residOf(list, i), z = (list[i] - mx) / 10;
      u.push(e * e); X.push([1, z, z * z]);
    }
    var A = [], bb = [];
    for (i = 0; i < 3; i++) {
      A.push([]);
      for (j = 0; j < 3; j++) {
        var t = 0;
        for (r = 0; r < n; r++) t += X[r][i] * X[r][j];
        A[i].push(t);
      }
      var s = 0;
      for (r = 0; r < n; r++) s += X[r][i] * u[r];
      bb.push(s);
    }
    var beta = solveLin(A, bb);
    if (!beta) return 0;
    var mu = meanOf(u), sse = 0, sst = 0;
    for (r = 0; r < n; r++) {
      var fit = beta[0] + beta[1] * X[r][1] + beta[2] * X[r][2];
      sse += (u[r] - fit) * (u[r] - fit);
      sst += (u[r] - mu) * (u[r] - mu);
    }
    if (sst <= 1e-12) return 0;
    return Math.max(0, Math.min(1, 1 - sse / sst));
  }
  function whiteValidOf(list) {
    return list.length >= 5 && icDistinctOf(list) >= 3 &&
      sseOf(list) > 1e-10;
  }
  function whiteLmOf(list) {
    /* LM＝個數×輔助迴歸 R²。 */
    return whiteValidOf(list) ?
      list.length * whiteAuxRsqOf(list) : 0;
  }
  function whiteCritOf(list) { return 5.99; }
  function whitePOf(list) {
    /* 最大值自由度 2 的 p 值＝exp(-LM/2)。 */
    return Math.max(0, Math.min(1,
      Math.exp(-whiteLmOf(list) / 2)));
  }
  function whiteSigOf(list) {
    return whiteLmOf(list) > whiteCritOf(list);
  }
  function whitePickOf(list) {
    return whiteSigOf(list) ? "異質變異" : "同質變異";
  }
  function bgAuxFitOf(list) {
    /* Breusch-Godfrey 輔助迴歸：殘差
       e_i 對常數、x_i（置中縮放的 z）
       和上一個殘差 e_{i-1}，i 從第二
       個開始；回傳係數，算不出來回
       null。 */
    var n = list.length, mx = meanOf(list), i, j, r;
    var u = [], X = [];
    for (i = 1; i < n; i++) {
      u.push(residOf(list, i));
      X.push([1, (list[i] - mx) / 10, residOf(list, i - 1)]);
    }
    var A = [], bb = [];
    for (i = 0; i < 3; i++) {
      A.push([]);
      for (j = 0; j < 3; j++) {
        var t = 0;
        for (r = 0; r < u.length; r++) t += X[r][i] * X[r][j];
        A[i].push(t);
      }
      var sm = 0;
      for (r = 0; r < u.length; r++) sm += X[r][i] * u[r];
      bb.push(sm);
    }
    return solveLin(A, bb);
  }
  function bgAuxRsqOf(list) {
    /* 輔助迴歸 R²：殘差被 x 和上一個
       殘差說明的比例。 */
    var beta = bgAuxFitOf(list);
    if (!beta) return 0;
    var n = list.length, mx = meanOf(list), i;
    var u = [], sse = 0, sst = 0;
    for (i = 1; i < n; i++) u.push(residOf(list, i));
    var mu = meanOf(u);
    for (i = 1; i < n; i++) {
      var fit = beta[0] + beta[1] * ((list[i] - mx) / 10) +
        beta[2] * residOf(list, i - 1);
      sse += (residOf(list, i) - fit) * (residOf(list, i) - fit);
      sst += (residOf(list, i) - mu) * (residOf(list, i) - mu);
    }
    if (sst <= 1e-12) return 0;
    return Math.max(0, Math.min(1, 1 - sse / sst));
  }
  function bgLagCoefOf(list) {
    var beta = bgAuxFitOf(list);
    return beta ? beta[2] : 0;
  }
  function bgValidOf(list) {
    return list.length >= 5 && icDistinctOf(list) >= 3 &&
      sseOf(list) > 1e-10 && bgAuxFitOf(list) != null;
  }
  function bgLmOf(list) {
    /* LM＝(個數-1)×輔助迴歸 R²，第一
       個殘差沒有上一個，所以少一個。 */
    return bgValidOf(list) ?
      (list.length - 1) * bgAuxRsqOf(list) : 0;
  }
  function bgCritOf(list) { return 3.84; }
  function bgPOf(list) {
    /* 最大值自由度 1 的 p 值。 */
    return Math.max(0, Math.min(1,
      2 * (1 - normCdf(Math.sqrt(Math.max(0, bgLmOf(list)))))));
  }
  function bgSigOf(list) { return bgLmOf(list) > bgCritOf(list); }
  function bgPickOf(list) {
    return bgSigOf(list) ? "有自我相關" : "無自我相關";
  }
  function normInv(p) {
    /* 反常態累積（Acklam 近似），把名次
       名次檢定備用。 */
    var a = [-3.969683028665376e+01, 2.209460984245205e+02,
      -2.759285984469534e+02, 1.383577518672690e+02,
      -3.066479806614716e+01, 2.506628277459239e+00];
    var b = [-5.447609879822406e+01, 1.615858368580409e+02,
      -1.556989798598866e+02, 6.680131188771972e+01,
      -1.328068155288572e+01];
    var c = [-7.784894002430293e-03, -3.223964580411365e-01,
      -2.400758277161838e+00, -2.549732539343734e+00,
      4.374664141464968e+00, 2.938163982698783e+00];
    var d = [7.784695709041462e-03, 3.224671290700398e-01,
      2.445134137142996e+00, 3.754408661907416e+00];
    var plow = 0.02425, phigh = 1 - plow, q, r;
    if (p < plow) {
      q = Math.sqrt(-2 * Math.log(p));
      return (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q +
        c[4]) * q + c[5]) /
        ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1);
    }
    if (p > phigh) {
      q = Math.sqrt(-2 * Math.log(1 - p));
      return -(((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q +
        c[4]) * q + c[5]) /
        ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1);
    }
    q = p - 0.5; r = q * q;
    return (((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r +
      a[4]) * r + a[5]) * q /
      (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r +
      b[4]) * r + 1);
  }
  function quantileOf(vals, q) {
    var s = sorted(vals);
    if (!s.length) return 0;
    var pos = (s.length - 1) * q;
    var lo = Math.floor(pos), hi = Math.ceil(pos);
    return s[lo] + (s[hi] - s[lo]) * (pos - lo);
  }
  function sexScaleOf(vals) {
    /* 六分位距：這組殘差排好後，
       六分之五位置 P83.3 減六分之一位置 P16.7（線性內插），
       只看中間三分之二有多寬。只看組
       內散布，不受兩組位置差影響，
       同組一起平移六分位距不變；兩
       端各六分之一不算，比四分位距
       寬一點，個數很少時
       P16.7、P83.3 只由少數殘差
       內插決定、位置靠近兩端。 */
    if (vals.length < 2) return { g: 0, pairs: vals.length };
    return { g: quantileOf(vals, 5 / 6) - quantileOf(vals, 1 / 6),
      pairs: vals.length };
  }
  function sexStatOf(all, labels) {
    /* 組內 六分位距比 R：高半的
       六分位距 除以低半的 六分位距。R＝1
       兩組散布一樣寬，大於 1 高半
       較散，小於 1 低半較散。偏離
       用 |ln R|，這樣 R 和 1/R
       （寬窄互換）偏離一樣大。 */
    var low = [], high = [], i;
    for (i = 0; i < all.length; i++) {
      if (labels[i]) high.push(all[i]); else low.push(all[i]);
    }
    var gl = sexScaleOf(low), gh = sexScaleOf(high);
    var ratio = gl.g > 0 ? gh.g / gl.g : 0;
    return { e: ratio,
      cross: ratio > 0 ? Math.abs(Math.log(ratio)) : 0,
      withinLow: gl.g, withinHigh: gh.g,
      avgDist: gl.pairs + gh.pairs };
  }
  function sexGroupsOf(list) {
    /* 依 x 分低半與高半（奇數個時
       中間那個算低半），各算組內
       標準差（離組內平均的平方偏差開根號），
       比值 R＝高半／低半。p 不用
       近似：把殘差重新分到低半／
       高半的所有組合都數一遍（個數
       最多 7 個、組合很少），p 是
       |ln R| 大到這種程度或更大的
       組合比例，期望值是這些組合
       R 的平均。 */
    var pairs = list.map(function (v, i) {
      return { x: v, r: residOf(list, i) };
    }).sort(function (p, q) { return p.x - q.x; });
    var k = Math.ceil(list.length / 2);
    var low = pairs.slice(0, k).map(function (p) { return p.r; });
    var high = pairs.slice(k).map(function (p) { return p.r; });
    var all = pairs.map(function (p) { return p.r; });
    var labels = all.map(function (_, i) { return i < k ? 0 : 1; });
    var cur = sexStatOf(all, labels);
    var n = list.length, m = high.length;
    var total = 0, le = 0, sumE = 0, mask, j, cnt, lab, bad = 0;
    for (mask = 0; mask < (1 << n); mask++) {
      cnt = 0; lab = [];
      for (j = 0; j < n; j++) {
        if (mask & (1 << j)) { cnt++; lab.push(1); }
        else lab.push(0);
      }
      if (cnt !== m || m === 0) continue;
      var st = sexStatOf(all, lab);
      if (!(st.e > 0) || !isFinite(st.e)) { bad++; continue; }
      total++; sumE += st.e;
      if (st.cross >= cur.cross - 1e-12) le++;
    }
    var seq = low.map(function (r) { return { r: r, g: 0 }; })
      .concat(high.map(function (r) { return { r: r, g: 1 }; }))
      .sort(function (p, q) { return (p.r - q.r) || (p.g - q.g); });
    var seqText = seq.map(function (x) {
      return x.g ? "高" : "低";
    }).join("");
    return { low: low, high: high, dLow: low, dHigh: high,
      e: cur.e, cross: cur.cross, avgDist: cur.avgDist,
      withinLow: cur.withinLow, withinHigh: cur.withinHigh,
      mu: total ? sumE / total : 0, bad: bad,
      p: total ? le / total : 1,
      seqText: seqText, w: cur.e, d: cur.e, zLoc: cur.e,
      zScale: 0, rho: 0 };
  }
  function sexEOf(list) {
    /* R：高半六分位距 除以
       低半的，1 是散布一樣寬，
       大於 1 高半較散、小於 1
       低半較散。 */
    return sexGroupsOf(list).e;
  }
  function sexValidOf(list) {
    var g = sexGroupsOf(list);
    return list.length >= 5 && icDistinctOf(list) >= 3 &&
      sseOf(list) > 1e-10 && g.bad === 0 &&
      g.withinLow > 1e-12 && g.withinHigh > 1e-12 &&
      (Math.max.apply(null, g.dLow.concat(g.dHigh)) -
        Math.min.apply(null, g.dLow.concat(g.dHigh)) > 1e-12);
  }
  function sexWithinOf(list) {
    /* 低半六分位距：
       低半殘差散布有多寬。 */
    return sexGroupsOf(list).withinLow;
  }
  function sexCrossOf(list) {
    /* 偏離 |ln R|：不管哪邊較散，
       散布比離 1 有多遠（對數尺度，
       R 和 1/R 偏離一樣大）。 */
    return sexGroupsOf(list).cross;
  }
  function sexPOf(list) {
    /* p 是精確比例：所有重新分組
       組合裡，|ln R| 大到這種程度
       或更大的比例。 */
    return Math.max(0.001, Math.min(1, sexGroupsOf(list).p));
  }
  function sexSigOf(list) {
    return sexPOf(list) < 0.05;
  }
  function sexPickOf(list) {
    return sexSigOf(list) ? "散布明顯不同" : "散布差不多";
  }
  function covrOf(list, i) {
    var n = list.length, h = levOf(list, i), mse = mseOf(list);
    if (sxxOf(list) <= 0 || n <= 3 || mse <= 0 || h >= 1) return 0;
    var r = residOf(list, i);
    var delMse = ((n - 2) * mse - r * r / (1 - h)) / (n - 3);
    if (delMse < 0) delMse = 0;
    var ratio = delMse / mse;
    return ratio * ratio / (1 - h);
  }
  function covrMaxOf(list) {
    var m = 0, i;
    for (i = 0; i < list.length; i++) m = Math.max(m, covrOf(list, i));
    return m;
  }
  function covrMinOf(list) {
    var m = Infinity, i;
    for (i = 0; i < list.length; i++) m = Math.min(m, covrOf(list, i));
    return isFinite(m) ? m : 0;
  }
  function covrDevOf(list, i) { return Math.abs(covrOf(list, i) - 1); }
  function covrMaxDevOf(list) {
    var m = 0, i;
    for (i = 0; i < list.length; i++) m = Math.max(m, covrDevOf(list, i));
    return m;
  }
  function covrMaxDevIndexOf(list) {
    var best = 0, bd = -1, i, d;
    for (i = 0; i < list.length; i++) {
      d = covrDevOf(list, i);
      if (d > bd) { bd = d; best = i; }
    }
    return best;
  }
  function covrMaxDevXOf(list) { return list[covrMaxDevIndexOf(list)]; }
  function covrAtMaxDevOf(list) { return covrOf(list, covrMaxDevIndexOf(list)); }
  function covrThrDevOf(list) { return 6 / list.length; }
  function covrUpperOf(list) { return 1 + covrThrDevOf(list); }
  function covrLowerOf(list) { return Math.max(0, 1 - covrThrDevOf(list)); }
  function covrHOf(list) { return levOf(list, covrMaxDevIndexOf(list)); }
  function covrResidAbsOf(list) {
    return Math.abs(residOf(list, covrMaxDevIndexOf(list)));
  }
  function covrStudAbsOf(list) {
    return Math.abs(studOf(list, covrMaxDevIndexOf(list)));
  }
  function lowerOf(list) { return meanOf(list) - marginOf(list); }
  function upperOf(list) { return meanOf(list) + marginOf(list); }
  function widthOf(list) { return upperOf(list) - lowerOf(list); }
  function ciWidthOf(list) { return 2 * 1.96 * seOf(list); }
  function zLowerOf(list) { return meanOf(list) - zMarginOf(list); }
  function zUpperOf(list) { return meanOf(list) + zMarginOf(list); }
  function zWidthOf(list) { return zUpperOf(list) - zLowerOf(list); }
  function containsFive(list) {
    return lowerOf(list) <= 5 && 5 <= upperOf(list);
  }
  function nearestGapOf(list) {
    if (containsFive(list)) return 0;
    return 5 < lowerOf(list) ? lowerOf(list) - 5 : 5 - upperOf(list);
  }
  function meanadOf(list) {
    var m = meanOf(list);
    return list.reduce(function (a, b) {
      return a + Math.abs(b - m);
    }, 0) / list.length;
  }
  function directionOf(list) {
    if (stdOf(list) <= 0) {
      return "上面的數字全部一樣、沒有變化，迴歸線和六分位距比都算不出來，先把數字改得不一樣";
    }
    if (!sexValidOf(list)) {
      return "不同的 x 少於 3 種、殘差全部一樣、或某種分組下中間三分之二殘差擠成一點到六分位距為 0，六分位距比算不出來，先把數字改成至少 3 種不同的 x、讓殘差有變化";
    }
    var g = sexGroupsOf(list);
    if (!sexSigOf(list)) {
      return "六分位距比選散布差不多：比值 R 約 " + fmt2(g.e) + "（偏離 |ln R| 約 " + fmt2(g.cross) + "、低半六分位距約 " + fmt2(g.withinLow) + "、高半六分位距約 " + fmt2(g.withinHigh) + "、組內殘差總數約 " + fmt2(g.avgDist) + "、混排順序 " + g.seqText + "、隨機分組期望 R 約 " + fmt2(g.mu) + "），p 約 " + fmt2(sexPOf(list)) + " 大於 0.05，低半與高半殘差的散布寬窄沒有明顯差別";
    }
    return "六分位距比選散布明顯不同：比值 R 約 " + fmt2(g.e) + "（偏離 |ln R| 約 " + fmt2(g.cross) + "、低半六分位距約 " + fmt2(g.withinLow) + "、高半六分位距約 " + fmt2(g.withinHigh) + "、組內殘差總數約 " + fmt2(g.avgDist) + "、混排順序 " + g.seqText + "、隨機分組期望 R 約 " + fmt2(g.mu) + "），p 約 " + fmt2(sexPOf(list)) + " 小於 0.05，這麼大的散布比不尋常，兩組殘差寬窄明顯不同";
  }
  function rangeOf(list) { return maxOf(list) - minOf(list); }
  function fmt2(v) { return String(Math.round(v * 100) / 100); }
  function listText(list) { return list.join("、"); }
  function mainText(list) {
    if (!sexValidOf(list)) {
      return "六分位距比算不出來（" + directionOf(list) + "）";
    }
    var g = sexGroupsOf(list);
    return "比值 R 約 " + fmt2(sexEOf(list)) + "" +
      "、偏離 |ln R| 約 " + fmt2(sexCrossOf(list)) +
      "、p 約 " + fmt2(sexPOf(list)) +
      "（低半六分位距約 " + fmt2(g.withinLow) + "" +
      "、高半六分位距約 " + fmt2(g.withinHigh) + "" +
      "、隨機分組期望 R 約 " + fmt2(g.mu) + "" +
      "，p 小於 0.05 才說兩組散布明顯不同" +
      "，選" + sexPickOf(list) + "）";
  }
  function fullText(list) {
    return "資料 " + listText(list) + "，最小 " +
      fmt2(minOf(list)) + "，最大 " + fmt2(maxOf(list)) +
      "，總和 " + fmt2(sumOf(list)) +
      "，算術平均約 " + fmt2(meanOf(list)) +
      "，中位數約 " + fmt2(medianOf(list)) +
      "，標準差約 " + fmt2(stdOf(list)) +
      "，標準誤約 " + fmt2(seOf(list)) +
      "，假設平均 5，平均數減假設平均約 " + fmt2(diffOf(list)) +
      "，檢定統計量約 " + fmt2(zOf(list)) +
      "，p 值約 " + fmt2(pOf(list)) +
      "，效果量約 " + fmt2(dOf(list)) +
      "，檢定力約 " + fmt2(powerOf(list)) +
      "，樣本標準差約 " + fmt2(sampSdOf(list)) +
      "，樣本標準誤約 " + fmt2(sampSeOf(list)) +
      "，t 臨界值約 " + fmt2(tcritOf(list)) +
      "，邊際誤差約 " + fmt2(marginOf(list)) +
      "（" + directionOf(list) + "）" +
      "，用 1.96 算的邊際誤差約 " + fmt2(zMarginOf(list)) +
      "，母體標準差約 " + fmt2(stdOf(list)) +
      "，樣本變異數約 " + fmt2(sampVarOf(list)) +
      "，t 檢定統計量約 " + fmt2(lowerOf(list)) +
      " 到 " + fmt2(upperOf(list)) +
      "（" + directionOf(list) + "）" +
      "，區間寬度約 " + fmt2(widthOf(list)) +
      "，用 1.96 算的區間約 " + fmt2(zLowerOf(list)) +
      " 到 " + fmt2(zUpperOf(list)) +
      "，寬度約 " + fmt2(zWidthOf(list)) +
      "，5 離區間最近端約 " + fmt2(nearestGapOf(list)) +
      "，t 檢定統計量約 " + fmt2(tOf(list)) +
      "，絕對值約 " + fmt2(absTOf(list)) +
      "，離 t 臨界值還差約 " + fmt2(gapToCritOf(list)) +
      "（" + directionOf(list) + "）" +
      "，t 檢定 p 值約 " + fmt2(tpOf(list)) +
      "，單尾 p 值約 " + fmt2(corrFnOf(list)) +
      "，自由度 " + dfOf(list) + "，個數 " + list.length +
      "，全距 " + fmt2(rangeOf(list)) +
      "，第一型錯誤 α 約 " + fmt2(alphaOf(list)) +
      "，信心水準約 " + fmt2(confOf(list)) +
      "，假設平均 5 成立時做 20 次檢定約誤判 " + fmt2(false20Of(list)) + " 次" +
      "，做 100 次約誤判 " + fmt2(false100Of(list)) + " 次" +
      "，p 值減 α 約 " + fmt2(pMinusAlphaOf(list)) +
      "，第二型錯誤 β 約 " + fmt2(betaOf(list)) +
      "，檢定力約 " + fmt2(tPowerOf(list)) +
      "，假設真的平均就是目前平均時做 20 次檢定約漏掉 " + fmt2(miss20Of(list)) + " 次" +
      "，做 100 次約漏掉 " + fmt2(miss100Of(list)) + " 次" +
      "，非中心參數 δ 約 " + fmt2(deltaOf(list)) +
      "，下臨界平均數約 " + fmt2(critLowOf(list)) +
      "，上臨界平均數約 " + fmt2(critHighOf(list)) +
      "，離最近門檻約 " + fmt2(gapOf(list)) +
      "，用 1.96 算的臨界平均數約 " + fmt2(zCritLowOf(list)) +
      " 到 " + fmt2(zCritHighOf(list)) +
      "，單尾 t 臨界值約 " + fmt2(oneTcritOf(list)) +
      "，單尾邊際誤差約 " + fmt2(oneMarginOf(list)) +
      "，單尾上門檻約 " + fmt2(oneCritHighOf(list)) +
      "，比雙尾上門檻低約 " + fmt2(savingOf(list)) +
      "，單尾 p 值約 " + fmt2(onePOf(list)) +
      "，離單尾上門檻約 " + fmt2(oneGapOf(list)) +
      "，配對的 y 是 " + listText(yOf(list)) +
      "，y 的平均約 " + fmt2(meanYOf(list)) +
      "，共變異數約 " + fmt2(covOf(list)) +
      "，相關係數 r 約 " + fmt2(corrOf(list)) +
      "，r 的平方約 " + fmt2(rsqOf(list)) +
      "，趨勢線斜率約 " + fmt2(slopeOf(list)) +
      "，趨勢線截距約 " + fmt2(interceptOf(list)) +
      "，x 是 10 時預測 y 約 " + fmt2(pred10Of(list)) +
      "，最大殘差絕對值約 " + fmt2(maxResidOf(list)) +
      "，殘差平方和約 " + fmt2(sseOf(list)) +
      "，RMSE 約 " + fmt2(rmseOf(list)) +
      "，殘差標準差約 " + fmt2(residSdOf(list)) +
      "，迴歸自由度 " + regDfOf(list) +
      "，迴歸 t 臨界值約 " + fmt2(regTcritOf(list)) +
      "，x 是 10 的預測區間約 " + fmt2(piLowOf(list)) +
      " 到 " + fmt2(piHighOf(list)) +
      "，預測區間半寬約 " + fmt2(piHalfOf(list)) +
      "，預測區間寬度約 " + fmt2(piWidthOf(list)) +
      "，平均 y 的信賴區間約 " + fmt2(ciLowOf(list)) +
      " 到 " + fmt2(ciHighOf(list)) +
      "，平均信賴區間半寬約 " + fmt2(ciHalfOf(list)) +
      "，預測區間約為平均信賴區間的 " + fmt2(piRatioOf(list)) + " 倍寬" +
      "，斜率標準誤約 " + fmt2(slopeSeOf(list)) +
      "，斜率 t 值約 " + fmt2(slopeTOf(list)) +
      "，斜率 p 值約 " + fmt2(slopePOf(list)) +
      "，斜率信賴區間半寬約 " + fmt2(slopeHalfOf(list)) +
      "，斜率信賴區間約 " + fmt2(slopeLowOf(list)) +
      " 到 " + fmt2(slopeHighOf(list)) +
      "，y 的總變化 SST 約 " + fmt2(sstOf(list)) +
      "，迴歸線說明的 SSR 約 " + fmt2(ssrOf(list)) +
      "，平均說明量 MSR 約 " + fmt2(msrOf(list)) +
      "，剩下沒說明的平均量 MSE 約 " + fmt2(mseOf(list)) +
      "，迴歸 F 值約 " + fmt2(fStatOf(list)) +
      "，卡方臨界值約 " + fmt2(fCritOf(list)) +
      "，迴歸 F 檢定 p 值約 " + fmt2(fPOf(list)) +
      "，決定係數 R² 約 " + fmt2(rsqOf(list)) +
      "，迴歸線說明了 y 總變化的約 " + fmt2(explainedPctOf(list)) + "%" +
      "，剩下沒說明的比例約 " + fmt2(unexplainedOf(list)) +
      "（約 " + fmt2(unexplainedPctOf(list)) + "%）" +
      "，調整後 R² 約 " + fmt2(adjRsqOf(list)) +
      "，殘差標準誤 s 約 " + fmt2(rseOf(list)) +
      "，點離迴歸線的典型距離約 " + fmt2(rseOf(list)) +
      "，平均絕對殘差約 " + fmt2(meanAbsResidOf(list)) +
      "，最大槓桿值約 " + fmt2(levMaxOf(list)) +
      "（在 x 是 " + levMaxXOf(list) + " 的點）" +
      "，最小槓桿值約 " + fmt2(levMinOf(list)) +
      "，槓桿值總和約 " + fmt2(levSumOf(list)) +
      "，平均槓桿值約 " + fmt2(levAvgOf(list)) +
      "，高槓桿門檻約 " + fmt2(levThrOf(list)) +
      "，最大庫克距離約 " + fmt2(studMaxOf(list)) +
      "（在 x 是 " + studMaxXOf(list) + " 的點）" +
      "，庫克距離篩選門檻約 " + fmt2(studThrOf(list)) +
      "，最有影響那個點的槓桿值約 " + fmt2(studHOf(list)) +
      "，它的殘差絕對值約 " + fmt2(studResidAbsOf(list)) +
      "，它的標準化殘差絕對值約 " + fmt2(studStdAbsOf(list)) +
      "，最大學生化殘差絕對值約 " + fmt2(studMaxAbsOf(list)) +
      "（在 x 是 " + studMaxXOf(list) + " 的點）" +
      "，學生化殘差 t 臨界值約 " + fmt2(studCritOf(list)) +
      "，它的殘差絕對值約 " + fmt2(studResidAbsOf(list)) +
      "，它的標準化殘差絕對值約 " + fmt2(studStdAbsOf2(list)) +
      "，學生化殘差 p 值約 " + fmt2(studPOf(list)) +
      "，最大 DFBETAS 絕對值約 " + fmt2(dfbMaxAbsOf(list)) +
      "（在 x 是 " + dfbMaxXOf(list) + " 的點，帶正負號約 " +
      fmt2(dfbSignedOf(list)) + "）" +
      "，DFBETAS 門檻約 " + fmt2(dfbThrOf(list)) +
      "，最能拉動斜率那個點的槓桿值約 " + fmt2(dfbHOf(list)) +
      "，它的殘差絕對值約 " + fmt2(dfbResidAbsOf(list)) +
      "，它的學生化殘差絕對值約 " + fmt2(dfbStudAbsOf(list)) +
      "，拿掉它後斜率約 " + fmt2(dfbSlopeWithoutOf(list)) +
      "，斜率改變約 " + fmt2(dfbSlopeDiffOf(list)) +
      "，PRESS 約 " + fmt2(pressOf(list)) +
      "，預測 R² 約 " + fmt2(predRsqOf(list)) +
      "，PRESS 約是 SSE 的 " + fmt2(pressRatioOf(list)) + " 倍" +
      "，PRESS 的 RMSE 約 " + fmt2(pressRmseOf(list)) +
      "，最大刪除殘差絕對值約 " + fmt2(pressMaxDelAbsOf(list)) +
      "（在 x 是 " + pressMaxDelXOf(list) + " 的點）" +
      "，Durbin-Watson 約 " + fmt2(dwOf(list)) +
      "，相鄰殘差差的平方和約 " + fmt2(dwNumOf(list)) +
      "，殘差平方和 SSE 約 " + fmt2(sseOf(list)) +
      "，一階自我相關約 " + fmt2(dwR1Of(list)) +
      "，DW 離 2 的距離約 " + fmt2(dwDev2Of(list)) +
      "，相鄰殘差最大跳動約 " + fmt2(dwMaxJumpOf(list)) +
      "（在 x 是 " + dwMaxJumpXOf(list) + " 的點）" +
      "，Breusch-Pagan 約 " + fmt2(bpOf(list)) +
      "，輔助迴歸 R² 約 " + fmt2(auxRsqOf(list)) +
      "，輔助迴歸斜率約 " + fmt2(auxSlopeOf(list)) +
      "，t 臨界值約 " + fmt2(bpCritOf(list)) +
      "，BP p 值約 " + fmt2(bpPOf(list)) +
      "，BP 的 F 版本約 " + fmt2(bpFOf(list)) +
      "，最大殘差平方約 " + fmt2(bpMaxSqOf(list)) +
      "（在 x 是 " + bpMaxSqXOf(list) + " 的點）" +
      "，Jarque-Bera 約 " + fmt2(jbOf(list)) +
      "，殘差偏態約 " + fmt2(jbSkewOf(list)) +
      "，殘差峰度約 " + fmt2(jbKurtOf(list)) +
      "，超額峰度約 " + fmt2(jbExcessOf(list)) +
      "，t 臨界值約 " + fmt2(jbCritOf(list)) +
      "，JB p 值約 " + fmt2(jbPOf(list)) +
      "，最大殘差絕對值約 " + fmt2(jbMaxAbsOf(list)) +
      "（在 x 是 " + jbMaxAbsXOf(list) + " 的點）" +
      "，直線 Cp 約 " + fmt2(cpLinOf(list)) +
      "，曲線 Cp 約 " + fmt2(cpQuadOf(list)) +
      "，直線 Cp 減參數個數 2 約 " + fmt2(cpGapLinOf(list)) +
      "，曲線 Cp 減參數個數 3 約 " + fmt2(cpGapQuadOf(list)) +
      "，完整模型 MSE 約 " + fmt2(cpMseFullOf(list)) +
      "，曲線殘差平方和約 " + fmt2(icSseQuadOf(list)) +
      "，下降約 " + fmt2(icDropOf(list)) +
      "（約 " + fmt2(icDropPctOf(list)) + "%）" +
      "，曲線 R² 約 " + fmt2(icRsqQuadOf(list)) +
      "，直線 FPE 約 " + fmt2(fpeLinOf(list)) +
      "，曲線 FPE 約 " + fmt2(fpeQuadOf(list)) +
      "，FPE 選" + fpePickOf(list) +
      "，似然比 Λ 約 " + fmt2(lrtLamOf(list)) +
      "，t 臨界值約 " + fmt2(lrtCritOf(list)) +
      "，p 約 " + fmt2(lrtPOf(list)) +
      "，似然比選" + lrtPickOf(list) +
      "，彎曲係數約 " + fmt2(waldCoefOf(list)) +
      "，彎曲係數標準誤約 " + fmt2(waldSeOf(list)) +
      "，Wald W 約 " + fmt2(waldWOf(list)) +
      "，t 臨界值約 " + fmt2(waldCritOf(list)) +
      "，Wald p 約 " + fmt2(waldPOf(list)) +
      "，Wald 選" + waldPickOf(list) +
      "，兩段線殘差平方和約 " + fmt2(chowSepOf(list)) +
      "，少約 " + fmt2(chowDropOf(list)) +
      "（約 " + fmt2(chowDropPctOf(list)) + "%）" +
      "，Chow F 約 " + fmt2(chowFOf(list)) +
      "，卡方臨界值約 " + fmt2(chowCritOf(list)) +
      "，Chow p 約 " + fmt2(chowPOf(list)) +
      "，Chow 選" + chowPickOf(list) +
      "，White 輔助迴歸 R² 約 " + fmt2(whiteAuxRsqOf(list)) +
      "，White |t| 約 " + fmt2(whiteLmOf(list)) +
      "，t 臨界值約 " + fmt2(whiteCritOf(list)) +
      "，White p 約 " + fmt2(whitePOf(list)) +
      "，White 選" + whitePickOf(list) +
      "，Breusch-Godfrey 輔助迴歸 R² 約 " + fmt2(bgAuxRsqOf(list)) +
      "，上一個殘差係數約 " + fmt2(bgLagCoefOf(list)) +
      "，Breusch-Godfrey |t| 約 " + fmt2(bgLmOf(list)) +
      "，t 臨界值約 " + fmt2(bgCritOf(list)) +
      "，Breusch-Godfrey p 約 " + fmt2(bgPOf(list)) +
      "，Breusch-Godfrey 選" + bgPickOf(list) +
      "，六分位距比 R 約 " + fmt2(sexEOf(list)) +
      "，低半六分位距約 " + fmt2(sexWithinOf(list)) +
      "，高半六分位距約 " + fmt2(sexGroupsOf(list).withinHigh) +
      "，隨機分組期望 R 約 " + fmt2(sexGroupsOf(list).mu) +
      "，偏離 |ln R| 約 " + fmt2(sexCrossOf(list)) +
      "，六分位距比 p 約 " + fmt2(sexPOf(list)) +
      "，六分位距比選" + sexPickOf(list) +
      "，直線 EBIC 約 " + fmt2(ebicLinOf(list)) +
      "，曲線 EBIC 約 " + fmt2(ebicQuadOf(list)) +
      "，不同的 x 有 " + icDistinctOf(list) + " 種" +
      "（" + directionOf(list) + "）";
  }
  function kindAnswer(kind, list) {
    if (kind === "sexdev") return fmt2(sexCrossOf(list));
    if (kind === "sexp") return fmt2(sexPOf(list));
    if (kind === "sexlow") return fmt2(sexWithinOf(list));
    return fmt2(sexEOf(list));
  }
  function validQuiz(kind, list) {
    return sexValidOf(list) && stdOf(list) > 0.5 &&
      Math.abs(sexPOf(list) - 0.05) > 0.01 &&
      sexEOf(list) > 0.05 && sexWithinOf(list) > 0.01 &&
      sexCrossOf(list) > 0.01 && sseOf(list) > 0.01;
  }
  function validOption(str) {
    return /^-?\d+(\.\d+)?$/.test(str);
  }
  function cleanOptions(raw, ans) {
    if (!raw || typeof raw.length !== "number" ||
        raw.length !== 4) return [];
    var out = [], i, str;
    for (i = 0; i < 4; i++) {
      str = String(raw[i]);
      if (!validOption(str) || out.indexOf(str) >= 0) return [];
      out.push(str);
    }
    return out.indexOf(String(ans)) >= 0 ? out : [];
  }
  var DEF = [2, 5, 6, 7, 20];
  function clean(raw) {
    var out = { list: DEF.slice(),
      quizKind: null, quizList: null, quizOptions: [],
      quizDone: false, quizRight: false,
      total: 0, correct: 0, streak: 0, best: 0 };
    if (!raw || typeof raw !== "object") return out;
    out.list = cleanList(raw.list, DEF);
    if (raw.quizKind != null && raw.quizList != null) {
      var kind = cleanKind(raw.quizKind);
      var ql = cleanList(raw.quizList, []);
      var opts = cleanOptions(raw.quizOptions, kindAnswer(kind, ql));
      if (ql.length >= 5 && opts.length === 4 && validQuiz(kind, ql)) {
        out.quizKind = kind; out.quizList = ql; out.quizOptions = opts;
      }
    }
    out.quizDone = raw.quizDone === true && out.quizKind != null;
    out.quizRight = raw.quizRight === true && out.quizDone;
    out.total = clampInt(raw.total, 0, 9999, 0);
    out.correct = Math.min(out.total, clampInt(raw.correct, 0, 9999, 0));
    out.streak = Math.min(out.correct, clampInt(raw.streak, 0, 9999, 0));
    out.best = Math.max(out.streak,
      Math.min(out.correct, clampInt(raw.best, 0, 9999, 0)));
    return out;
  }
  var state = load();
  function load() {
    if (dnt()) return clean(null);
    try {
      return clean(JSON.parse(window.localStorage.getItem(STORE_KEY)));
    } catch (e) { return clean(null); }
  }
  function save() {
    if (dnt()) return;
    try {
      window.localStorage.setItem(STORE_KEY, JSON.stringify(state));
    } catch (e) { /* 存不了只在本次有效 */ }
  }
  function show(msg) {
    if (!notice) {
      notice = document.createElement("div");
      notice.className = "homepage48-notice homepage279-notice";
      notice.setAttribute("role", "status");
      notice.setAttribute("aria-live", "polite");
      document.body.appendChild(notice);
    }
    notice.textContent = msg;
    notice.hidden = false;
    clearTimeout(noticeTimer);
    noticeTimer = setTimeout(function () { notice.hidden = true; }, 4600);
  }
  function isOpen() { return !!(overlay && !overlay.hidden); }
  function quizActive() { return state.quizKind != null && !state.quizDone; }
  function shownList() {
    return state.quizKind != null ? state.quizList : state.list;
  }
  function scoreText() {
    return "練習成績：答對 " + state.correct + "／" + state.total +
      " 題，連續答對 " + state.streak + " 題，最佳連續 " +
      state.best + " 題";
  }
  function detailText() {
    var list = shownList();
    if (!sexValidOf(list)) {
      return fullText(list) + "。" + scoreText() + "。";
    }
    var g = sexGroupsOf(list);
    return fullText(list) + "。六分位距比問的是：依 x 分低半與高半，各算六分位距散布（組內殘差排好後 P83.3 減 P16.7，只看中間三分之二），高半除以低半的比值 R 是不是離 1 很遠；R＝1 是散布一樣寬，大於 1 高半較散、小於 1 低半較散，p 小於 0.05 才說散布明顯不同。" +
      "比值 R 約 " + fmt2(g.e) + "（偏離 |ln R| 約 " + fmt2(g.cross) + "、低半六分位距約 " + fmt2(g.withinLow) + "、高半六分位距約 " + fmt2(g.withinHigh) + "、組內殘差總數約 " + fmt2(g.avgDist) + "、混排順序 " + g.seqText + "、隨機分組期望 R 約 " + fmt2(g.mu) + "），p 約 " + fmt2(sexPOf(list)) + "，" + directionOf(list) + "。" +
      "和四分位距比的差別是：那個只看中間一半（第三四分位數減第一四分位數）；這個只看中間三分之二、比四分位距寬一點，資訊多一點但穩健性低一點。和五分位距比的差別是：那個只看中間六成（P80 減 P20）；這個看中間三分之二、寬一點，資訊多一點但穩健性低一點。和八分位距／十分位距比的差別是：那兩個看中間七成五到八成（P87.5 減 P12.5、P90 減 P10）、更靠近兩端；這個兩端各六分之一不算、比那兩個穩健一點。和百分位距／九成五百分位距／九成八百分位距比的差別是：那幾個看中間九成到九成八、幾乎看完整段、最容易被兩端拉動；這個兩端各六分之一不算、穩健得多。和標準差比的差別是：那個每個殘差離平均的偏差平方平均再開根號、超大殘差權重最大；這個只看中間三分之二的寬度，兩端各六分之一不算、比標準差穩健得多。和平均絕對偏差比（AAD 估計）的差別是：那個把離中心的絕對偏差全部平均、每個都算；這個只用 P16.7、P83.3 兩個位置。和極差比的差別是：那個只看最大減最小、完全被兩端決定；這個把兩端各六分之一切掉、不被單一極端完全決定。和配對距離中位數比（Shamos 估計）的差別是：那個把組內兩兩距離排好取中位數；這個只看排序後六分之一與六分之五兩個位置。和中位數絕對偏差比（MAD 估計）的差別是：那個取離中位數中心偏差的中位數；這個取中間三分之二的兩端相減，比四分位距寬一點、穩健性低一點，但資訊多一點。和雙中位數散布比（Sn 估計）的差別是：那個每個殘差先算它到同組距離的中位數、再取中位數；這個直接看排序位置。和穩健散布比（Qn 估計）的差別是：那個只取組內距離排好後第 k 小的一對；這個看中間三分之二寬度。和組內配對距離比（Gini 平均差）的差別是：那個把組內每一對距離全部平均；這個兩端各六分之一不算。和位移估計（Hodges-Lehmann）的差別是：那個取跨組配對差的中位數問典型位置，這個算組內六分位距問散布寬窄；兩組一起平移時六分位距完全不變，所以位置差不會冒充散布差。" +
      "和相對效應（Brunner-Munzel）／Rosenbaum 的差別是：那兩個看誰大誰小或跑出範圍的個數；這個算組內六分位距。" +
      "和最小生成樹／最近鄰的差別是：那兩個只看相鄰或最近的那一個；這個只看組內六分之一與六分之五兩個位置，不用選鄰居。" +
      "和 MMD／能量距離的差別是：那幾個把跨組距離也算進去、位置和形狀混在一起；這個只用組內兩個五分位位置，專問寬窄，但也因此看不到位置和形狀的其他差別。" +
      "和 BWS／Anderson-Darling／Watson U²／Cramér-von Mises／Kuiper／Kolmogorov-Smirnov 的差別是：那些看名次或累積比例階梯的整體差距；這個只問散布比，形狀不同但寬窄一樣時 R 仍可能是 1。" +
      "和 Terry-Hoeffding／van der Waerden／Wilcoxon／Savage／中位數檢定的差別是：那幾個用名次分數問位置，這個直接算組內六分位距。" +
      "和 Lepage／Cucconi／Neuhäuser／Klotz／Mood／Conover／Fligner-Killeen／Ansari-Bradley／Siegel-Tukey 的差別是：那些用名次或名次分數問散布，這個只用實際五分位位置，超大殘差影響很小。" +
      "和 Bartlett／Levene／Goldfeld-Quandt 的差別是：Bartlett 比變異數、Goldfeld-Quandt 比兩組殘差平方和，都用平方、超大殘差拉得最兇；Levene 算離中心絕對偏差再做變異數分析的 F 檢定，每個殘差都算；這個把兩組六分位距相除成比值 R、再用所有重新分組組合精確算 p，不假設常態。" +
      "和 Wald-Wolfowitz 連串／Moses 極端反應的差別是：連串數低高交錯段數，Moses 只看高半名次跨度，這個算組內六分位距。" +
      "和 Breusch-Pagan／White／Glejser／Park 的差別是：那幾個用輔助迴歸看殘差隨 x 連續改變，這個只分低高兩組，組內 x 的差別就用不到了。" +
      "個數很少時每組只有 2 到 4 個殘差，P16.7、P83.3 只由少數殘差內插決定、位置靠近兩端、結果一格一格跳，p 常常到不了 0.05，p 在 0.05 附近不要太認真；不同的 x 少於 3 種、殘差全部一樣、或某種分組下中間三分之二擠成一點到六分位距為 0 就算不出來。" +
      scoreText() + "。";
  }
  function quizText() {
    if (state.quizKind == null) return "";
    var q = {
      sexr: "比值 R 約是多少？（高半六分位距除以低半六分位距，1 代表散布一樣寬，大於 1 代表高半較散）",
      sexdev: "偏離 |ln R| 約是多少？（不管哪邊較散，散布比離 1 有多遠）",
      sexp: "p 值約是多少？（所有重新分組組合裡 |ln R| 大到這種程度或更大的比例，小於 0.05 代表散布比大得不尋常）",
      sexlow: "低半六分位距約是多少？（低半殘差排好後 P83.3 減 P16.7）"
    }[state.quizKind];
    if (state.quizDone) {
      q += state.quizRight ? " 答對了！" :
        " 正確答案是 " + kindAnswer(state.quizKind, state.quizList) + "。";
    }
    return q;
  }
  function hideAnswer() { return quizActive(); }
  function svgEl(name, attrs, text) {
    var el = document.createElementNS ?
      document.createElementNS("http://www.w3.org/2000/svg", name) :
      document.createElement(name);
    for (var k in attrs) el.setAttribute(k, attrs[k]);
    if (text != null) el.textContent = text;
    return el;
  }
  function renderStage() {
    stageEl.textContent = "";
    var list = shownList(), hide = hideAnswer(), y = yOf(list);
    function X(v) { return 52 + Math.max(0, Math.min(20, v)) * 21.5; }
    function Y(v) { return 150 - Math.max(0, Math.min(10, v)) * 12; }
    function lab(kind, value) {
      return hide && state.quizKind === kind ? "?" : fmt2(value);
    }
    var svg = svgEl("svg", { "class": "homepage279-svg",
      viewBox: "0 0 520 190", role: "img",
      "aria-label": hide ? "資料 x " + listText(list) + "，配對 y " + listText(y) + "，答案先藏起來" :
        "六分位距比散布圖：" + fullText(list) });
    svg.appendChild(svgEl("line", { x1: X(0), y1: Y(0), x2: X(20), y2: Y(0),
      "class": "homepage279-axis" }));
    svg.appendChild(svgEl("line", { x1: X(0), y1: Y(0), x2: X(0), y2: Y(10),
      "class": "homepage279-axis" }));
    [0, 5, 10, 15, 20].forEach(function (v) {
      svg.appendChild(svgEl("line", { x1: X(v), y1: Y(0) - 5, x2: X(v), y2: Y(0) + 5,
        "class": "homepage279-axis" }));
      svg.appendChild(svgEl("text", { x: X(v), y: Y(0) + 22,
        "class": "homepage279-term-index" }, String(v)));
    });
    [0, 5, 10].forEach(function (v) {
      svg.appendChild(svgEl("text", { x: X(0) - 12, y: Y(v) + 4,
        "class": "homepage279-term-index" }, String(v)));
    });
    svg.appendChild(svgEl("text", { x: X(20), y: Y(0) + 38,
      "class": "homepage279-unit-label" }, "x"));
    svg.appendChild(svgEl("text", { x: X(0) - 24, y: Y(10) - 6,
      "class": "homepage279-unit-label" }, "y"));
    /* 迴歸線（超出圖面截斷）、平均虛線與斜率為 0 的水平線 */
    var b = slopeOf(list), a0 = interceptOf(list);
    svg.appendChild(svgEl("line", { x1: X(0), y1: Y(a0), x2: X(20),
      y2: Y(a0 + b * 20), "class": "homepage279-fence" }));
    svg.appendChild(svgEl("line", { x1: X(meanOf(list)), y1: Y(0),
      x2: X(meanOf(list)), y2: Y(10), "class": "homepage279-whisker" }));
    svg.appendChild(svgEl("line", { x1: X(0), y1: Y(meanYOf(list)),
      x2: X(20), y2: Y(meanYOf(list)), "class": "homepage279-whisker" }));
    svg.appendChild(svgEl("line", { x1: X(0), y1: Y(meanYOf(list)),
      x2: X(20), y2: Y(meanYOf(list)),
      "class": "homepage279-median-line" }));
    svg.appendChild(svgEl("text", { x: X(17), y: Y(meanYOf(list)) - 8,
      "class": "homepage279-out-label" }, "平均 y 水平線（斜率 0）"));
    svg.appendChild(svgEl("text", { x: X(3), y: Y(fittedOf(list, 3)) - 10,
      "class": "homepage279-out-label" },
      "迴歸線 R " + (hide ? "?" : fmt2(sexEOf(list)))));
    /* 六分位距示意：|ln R| 越大
       代表兩組散布寬窄差越多，
       結論用文字呈現 */
    svg.appendChild(svgEl("text", { x: X(14), y: Y(1) - 8,
      "class": "homepage279-out-label" },
      hide ? "散布明顯不同嗎？" :
        "六分位距比選" + sexPickOf(list)));
    /* 配對資料點與殘差線 */
    list.forEach(function (v, i) {
      svg.appendChild(svgEl("line", { x1: X(v), y1: Y(y[i]),
        x2: X(v), y2: Y(fittedOf(list, v)),
        "class": "homepage279-whisker" }));
      svg.appendChild(svgEl("circle", { cx: X(v), cy: Y(y[i]), r: 9,
        "class": v === maxOf(list) || v === minOf(list) ?
          "homepage279-point-out" : "homepage279-point" }));
      svg.appendChild(svgEl("text", { x: X(v), y: Y(y[i]) + 4,
        "class": "homepage279-point-num" }, String(v)));
      svg.appendChild(svgEl("text", { x: X(v), y: Y(y[i]) - 14,
        "class": "homepage279-out-label" }, "y=" + y[i]));
    });
    var marks = [
      ["R", lab("sexr", sexEOf(list)), 4],
      ["偏離 |ln R|", lab("sexdev", sexCrossOf(list)), 10],
      ["p 值", lab("sexp", sexPOf(list)), 16]
    ];
    marks.forEach(function (m) {
      svg.appendChild(svgEl("text", { x: X(m[2]), y: 14,
        "class": "homepage279-unit-label" }, m[0]));
      svg.appendChild(svgEl("text", { x: X(m[2]), y: 32,
        "class": m[1] === "?" ? "homepage279-unknown-label" :
          "homepage279-term-value" }, m[1]));
    });
    stageEl.appendChild(svg);
  }
  function render() {
    if (!overlay) return;
    var list = shownList(), hide = hideAnswer();
    bigEl.textContent = hide ? "資料：" + listText(list) :
      mainText(list);
    renderStage();
    gridEl.textContent = "";
    if (state.quizKind != null) {
      state.quizOptions.forEach(function (opt) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "homepage279-cell" +
          (state.quizDone &&
           opt === kindAnswer(state.quizKind, state.quizList) ?
           " homepage279-cell-answer" : "");
        b.textContent = opt;
        b.setAttribute("aria-label", "選答案 " + opt);
        b.addEventListener("click", function () { pick(opt); });
        gridEl.appendChild(b);
      });
    } else {
      list.forEach(function (v, i) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "homepage279-cell";
        b.textContent = String(v);
        b.setAttribute("aria-label",
          "第 " + (i + 1) + " 個數字 " + v + "，點一下加一，超過 20 回到 0");
        b.addEventListener("click", function () { bump(i); });
        gridEl.appendChild(b);
      });
    }
    infoEl.textContent = hide ?
      "六分位距比問的是：依 x 分低半與高半，各算六分位距散布（組內殘差排好後 P83.3 減 P16.7，只看中間三分之二），比值 R＝高半／低半是不是離 1 很遠，p 小於 0.05 才說散布明顯不同。" :
      "比值 R 約 " + fmt2(sexEOf(list)) +
      "（低半六分位距約 " + fmt2(sexGroupsOf(list).withinLow) + "、高半六分位距約 " + fmt2(sexGroupsOf(list).withinHigh) + "、組內殘差總數約 " + fmt2(sexGroupsOf(list).avgDist) + "、混排順序 " + sexGroupsOf(list).seqText + "、隨機分組期望 R 約 " + fmt2(sexGroupsOf(list).mu) + "）" +
      "；偏離 |ln R| 約 " + fmt2(sexCrossOf(list)) +
      "（p 約 " + fmt2(sexPOf(list)) + "），" + directionOf(list) + "。" +
      "公式：先算整條迴歸線的殘差，依 x 分低半與高半（奇數個時中間那個算低半）；每組把殘差排好，算六分之五位置 P83.3 減六分之一位置 P16.7（線性內插）得到六分位距，R＝高半六分位距／低半六分位距，偏離用 |ln R|，讓 R 和 1/R 一樣大。p 不用近似，把殘差重新分到低半／高半的所有組合都數一遍，p 是 |ln R| 大到這種程度或更大的組合比例，期望值是這些組合 R 的平均。" +
      "R 接近 1 代表兩組殘差散布一樣寬；R 大於 1 代表高半殘差跨得較開、散布較寬，小於 1 代表低半較寬。代價是只問寬窄、看不到位置和形狀差別，而且只看中間三分之二、資訊比四分位距多一點，個數很少時由少數殘差內插決定、結果一格一格跳；好處是兩端各六分之一不算、比八分位距穩健一點，超大殘差影響很小，不用算中心、兩組一起平移完全不影響，不會把位置差誤認成散布差。" +
      "和八分位距／十分位距比的差別是那兩個看中間七成五到八成、更靠近兩端，這個看中間三分之二、比那兩個穩健一點；和百分位距／九成五百分位距／九成八百分位距比的差別是那幾個幾乎看完整段、這個兩端各六分之一不算；和標準差比的差別是那個平方平均開根號、超大殘差權重最大，這個只看中間三分之二；和四分位距比的差別是那個只看中間一半（P75 減 P25），這個只看中間三分之二、比四分位距寬一點但穩健性低一點；和平均絕對偏差比（AAD 估計）的差別是那個把離中心的絕對偏差全部平均、每個都算，這個只用 P16.7、P83.3；和配對距離中位數比（Shamos 估計）的差別是那個把兩兩距離排好取中位數、這個看排序位置；和中位數絕對偏差比（MAD 估計）的差別是那個取偏差中位數、這個取中間三分之二兩端相減、比四分位距寬一點；和雙中位數散布比（Sn 估計）的差別是那個先算每個殘差的距離中位數再取中位數、這個直接看 P83.3 減 P16.7；和穩健散布比（Qn 估計）的差別是那個只取第 k 小的一對、這個看中間三分之二寬度；和組內配對距離比（Gini 平均差）的差別是那個把組內每一對距離全部平均、這個兩端各六分之一不算；和位移估計（Hodges-Lehmann）的差別是那個問典型位置、這個問散布；和相對效應（Brunner-Munzel）／Rosenbaum 的差別是那兩個數誰大誰小或極端個數；和最小生成樹／最近鄰的差別是那兩個只看相鄰或最近的；和 MMD／能量距離的差別是那幾個跨組距離也算、位置形狀混在一起；和 BWS／Anderson-Darling／Watson U²／Cramér-von Mises／Kuiper／Kolmogorov-Smirnov 的差別是那些看名次或累積比例階梯差距；和 Terry-Hoeffding／van der Waerden／Wilcoxon／Savage／中位數檢定的差別是那幾個用名次問位置；和 Lepage／Cucconi／Neuhäuser／Klotz／Mood／Conover／Fligner-Killeen／Ansari-Bradley／Siegel-Tukey 的差別是那幾個用名次問散布、這個用實際 P83.3 減 P16.7；和 Bartlett／Levene／Goldfeld-Quandt 的差別是 Bartlett 與 Goldfeld-Quandt 用平方、Levene 把偏差拿去做 F 檢定、這個直接比六分位距比值；和 Wald-Wolfowitz 連串／Moses 極端反應的差別是連串數交錯段數、Moses 只看高半名次跨度；" +
"個數很少時每組只有 2 到 4 個殘差，p 是精確比例但一格一格跳，常常到不了 0.05，p 在 0.05 附近不要太認真；不同的 x 少於 3 種、或殘差全部一樣就先改數字。";
    quizEl.textContent = quizText();
    scoreEl.textContent = scoreText() + "。";
    liveEl.textContent = detailText();
    if (clearBtn) {
      clearBtn.textContent = Date.now() < clearArmUntil ?
        "再按一次確定清除" : "清除成績";
    }
  }
  function bump(i) {
    if (state.quizKind != null) return;
    state.list[i] = state.list[i] >= 20 ? 0 : state.list[i] + 1;
    save(); render();
    show("第 " + (i + 1) + " 個數字改成 " + state.list[i] + "；" +
      fullText(state.list) + "。");
  }
  function addOne() {
    if (state.quizKind != null) return;
    if (state.list.length >= 7) {
      show("最多 7 個數字，已經滿了，保持不變。"); return;
    }
    state.list.push(5); save(); render();
    show("多加一個數字 5，現在 " + state.list.length + " 個；" +
      fullText(state.list) + "。");
  }
  function removeOne() {
    if (state.quizKind != null) return;
    if (state.list.length <= 5) {
      show("最少 5 個數字，不能再少，保持不變。"); return;
    }
    state.list.pop(); save(); render();
    show("少了一個數字，現在 " + state.list.length + " 個；" +
      fullText(state.list) + "。");
  }
  function randomList(kind) {
    var tries = 0, list, i, n;
    do {
      n = 5 + Math.floor(Math.random() * 2);
      list = [];
      for (i = 0; i < n; i++) {
        list.push(1 + Math.floor(Math.random() * 15));
      }
      tries++;
    } while (!validQuiz(kind, list) && tries < 200);
    if (!validQuiz(kind, list)) list = [2, 5, 6, 7, 20];
    return list;
  }
  function shuffle(arr) {
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = arr[i]; arr[i] = arr[j]; arr[j] = t;
    }
    return arr;
  }
  function makeOptions(kind, list) {
    var ans = kindAnswer(kind, list);
    var pool = [fmt2(sexEOf(list)), fmt2(sexCrossOf(list)), fmt2(sexPOf(list)), fmt2(sexWithinOf(list)), fmt2(sexGroupsOf(list).withinHigh), fmt2(sexGroupsOf(list).mu), fmt2(sexCrossOf(list)), fmt2(sexPOf(list)), fmt2(sexWithinOf(list)), fmt2(sexGroupsOf(list).withinHigh), fmt2(sexGroupsOf(list).mu), fmt2(bgLmOf(list)), fmt2(bgCritOf(list)), fmt2(bgPOf(list)), fmt2(bgAuxRsqOf(list)), fmt2(bgLagCoefOf(list)), fmt2(whiteLmOf(list)), fmt2(whiteCritOf(list)), fmt2(whitePOf(list)), fmt2(whiteAuxRsqOf(list)), fmt2(chowFOf(list)), fmt2(chowCritOf(list)), fmt2(chowPOf(list)), fmt2(chowDropOf(list)), fmt2(waldWOf(list)), fmt2(waldCritOf(list)), fmt2(waldPOf(list)), fmt2(waldCoefOf(list)), fmt2(waldSeOf(list)), fmt2(lrtLamOf(list)), fmt2(lrtCritOf(list)), fmt2(lrtPOf(list)), fmt2(lrtLamOf(list)), fmt2(ebicLinOf(list)), fmt2(ebicQuadOf(list)), fmt2(ebicPenOf(list)), fmt2(ebicDiffOf(list)), fmt2(icBicLinOf(list)), fmt2(icBicQuadOf(list)), fmt2(icDbicOf(list)), fmt2(fpeLinOf(list)), fmt2(fpeQuadOf(list)), fmt2(cpLinOf(list)), fmt2(cpQuadOf(list)), fmt2(cpGapLinOf(list)), fmt2(cpMseFullOf(list)), fmt2(cpDiffOf(list)), fmt2(icDaicOf(list)), fmt2(icDbicOf(list)), fmt2(icAicLinOf(list)), fmt2(icAicQuadOf(list)), fmt2(icBicLinOf(list)), fmt2(icBicQuadOf(list)), fmt2(icSseQuadOf(list)), fmt2(icDropOf(list)), fmt2(icRsqQuadOf(list)), fmt2(icDaicOf(list)), fmt2(icDbicOf(list)), fmt2(icSseQuadOf(list)), fmt2(icDropOf(list)), fmt2(icAicLinOf(list)), fmt2(icRsqQuadOf(list)), fmt2(icDropPctOf(list)), fmt2(jbOf(list)), fmt2(jbSkewOf(list)), fmt2(jbKurtOf(list)), fmt2(jbExcessOf(list)), fmt2(jbCritOf(list)), fmt2(jbPOf(list)), fmt2(jbMaxAbsOf(list)), fmt2(bpOf(list)), fmt2(auxRsqOf(list)), fmt2(bpPOf(list)), fmt2(bpMaxSqOf(list)), fmt2(bpCritOf(list)), fmt2(bpFOf(list)), fmt2(auxSlopeOf(list)), fmt2(dwOf(list)), fmt2(dwR1Of(list)), fmt2(dwNumOf(list)), fmt2(dwDev2Of(list)), fmt2(dwMaxJumpOf(list)), fmt2(2), fmt2(4), fmt2(-dwR1Of(list)), fmt2(covrMaxOf(list)), fmt2(covrMaxDevOf(list)), fmt2(pressOf(list)), fmt2(predRsqOf(list)), fmt2(pressRatioOf(list)), fmt2(pressRmseOf(list)), fmt2(pressMaxDelAbsOf(list)), fmt2(dfbMaxAbsOf(list)), fmt2(dfbThrOf(list)), fmt2(dfbHOf(list)), fmt2(dfbStudAbsOf(list)), fmt2(dfbSlopeWithoutOf(list)), fmt2(dfbSlopeDiffOf(list)), fmt2(dfbSignedOf(list)), fmt2(dfbResidAbsOf(list)), fmt2(studMaxAbsOf(list)), fmt2(studCritOf(list)), fmt2(studResidAbsOf(list)), fmt2(studPOf(list)), fmt2(studStdAbsOf2(list)), fmt2(2), fmt2(studMaxOf(list)), fmt2(studThrOf(list)), fmt2(studHOf(list)), fmt2(studStdAbsOf(list)), fmt2(levMaxOf(list)), fmt2(levMinOf(list)), fmt2(levAvgOf(list)), fmt2(levThrOf(list)), fmt2(levSumOf(list)), fmt2(1 / list.length), fmt2(rseOf(list)), fmt2(meanAbsResidOf(list)), fmt2(rsqOf(list)), fmt2(adjRsqOf(list)), fmt2(explainedPctOf(list)), fmt2(unexplainedOf(list)), fmt2(unexplainedPctOf(list)), fmt2(fStatOf(list)), fmt2(ssrOf(list)), fmt2(sstOf(list)), fmt2(fPOf(list)), fmt2(msrOf(list)), fmt2(mseOf(list)), fmt2(fCritOf(list)), fmt2(slopeTOf(list) * slopeTOf(list)), fmt2(slopeSeOf(list)), fmt2(slopeTOf(list)), fmt2(slopePOf(list)), fmt2(slopeHalfOf(list)), fmt2(slopeLowOf(list)), fmt2(slopeHighOf(list)), fmt2(-slopeTOf(list)), fmt2(piLowOf(list)), fmt2(piHighOf(list)), fmt2(piHalfOf(list)), fmt2(ciHalfOf(list)), fmt2(ciLowOf(list)), fmt2(ciHighOf(list)), fmt2(piWidthOf(list)), fmt2(piRatioOf(list)), fmt2(residSdOf(list)), fmt2(regTcritOf(list)), fmt2(pred10Of(list)), fmt2(maxResidOf(list)), fmt2(sseOf(list)), fmt2(rmseOf(list)), fmt2(fittedOf(list, 0)), fmt2(fittedOf(list, 20)), fmt2(corrOf(list)), fmt2(rsqOf(list)), fmt2(covOf(list)), fmt2(slopeOf(list)), fmt2(interceptOf(list)), fmt2(meanYOf(list)), fmt2(-corrOf(list)), fmt2(1), fmt2(-1), fmt2(0), fmt2(oneCritHighOf(list)), fmt2(onePOf(list)), fmt2(savingOf(list)), fmt2(oneTcritOf(list)), fmt2(oneMarginOf(list)), fmt2(oneGapOf(list)), fmt2(critHighOf(list)), fmt2(critLowOf(list)), fmt2(gapOf(list)), fmt2(zCritHighOf(list)), fmt2(zCritLowOf(list)), fmt2(betaOf(list)), fmt2(tPowerOf(list)), fmt2(miss20Of(list)), fmt2(miss100Of(list)), fmt2(deltaOf(list)), fmt2(alphaOf(list)), fmt2(confOf(list)), fmt2(false20Of(list)), fmt2(false100Of(list)), fmt2(pMinusAlphaOf(list)), fmt2(0.01), fmt2(0.1), fmt2(tpOf(list)), fmt2(corrFnOf(list)), fmt2(pOf(list)), fmt2(1 - tpOf(list)), fmt2(tOf(list)), fmt2(absTOf(list)), fmt2(gapToCritOf(list)), fmt2(zOf(list)), fmt2(marginOf(list)), fmt2(zMarginOf(list)), fmt2(sampSeOf(list)), fmt2(tcritOf(list)), fmt2(extraOf(list)), fmt2(1.96), fmt2(dfOf(list)), fmt2(list.length), fmt2(sampSdOf(list)), fmt2(sampVarOf(list)), fmt2(widthOf(list)), fmt2(ciWidthOf(list)), fmt2(widthOf(list) / 2), fmt2(zLowerOf(list)), fmt2(zUpperOf(list)), fmt2(zWidthOf(list)), fmt2(nearestGapOf(list)),
      fmt2(marginOf(list)), fmt2(lowerOf(list)), fmt2(upperOf(list)),
      fmt2(meanOf(list) - stdOf(list)), fmt2(meanOf(list) + stdOf(list)),
      fmt2(dOf(list)), fmt2(zOf(list)), fmt2(pOf(list)),
      fmt2(diffOf(list)), fmt2(meanOf(list)),
      fmt2(seOf(list)), fmt2(stdOf(list)),
      fmt2(medianOf(list)), fmt2(rangeOf(list)),
      fmt2(minOf(list)), fmt2(maxOf(list)),
      fmt2(Number(ans) + 1), fmt2(Number(ans) - 1),
      fmt2(Number(ans) + 2), fmt2(Number(ans) * 1.5)];
    var out = [ans], i;
    shuffle(pool);
    for (i = 0; i < pool.length && out.length < 4; i++) {
      if (validOption(pool[i]) && out.indexOf(pool[i]) < 0) {
        out.push(pool[i]);
      }
    }
    var extra = 2;
    while (out.length < 4) {
      var cand = fmt2((Number(ans) || 0) + extra);
      if (out.indexOf(cand) < 0) out.push(cand);
      extra++;
    }
    return shuffle(out);
  }
  var lastKind = null;
  function newQuiz() {
    var kinds = KINDS.filter(function (k) { return k !== lastKind; });
    var kind = kinds[Math.floor(Math.random() * kinds.length)];
    lastKind = kind;
    var list = randomList(kind), guard = 0;
    while (state.quizList &&
           listText(list) === listText(state.quizList) && guard++ < 20) {
      list = randomList(kind);
    }
    state.quizKind = kind; state.quizList = list;
    state.quizOptions = makeOptions(kind, list);
    state.quizDone = false; state.quizRight = false;
    save(); render();
    show("練習題：" + quizText() + "資料 " + listText(list) + "。");
  }
  function freeView() {
    state.quizKind = null; state.quizList = null;
    state.quizOptions = []; state.quizDone = false;
    state.quizRight = false;
    save(); render();
    show("自由看 六分位距比：" + fullText(state.list) + "。");
  }
  function pick(opt) {
    if (!quizActive()) {
      if (state.quizKind != null && state.quizDone) newQuiz();
      return;
    }
    checkAnswer(opt);
  }
  function checkAnswer(opt) {
    if (!quizActive()) return;
    opt = String(opt);
    if (state.quizOptions.indexOf(opt) < 0) {
      show("這個答案不在選項裡，不計分，請選上面四個答案之一。");
      return;
    }
    var ans = kindAnswer(state.quizKind, state.quizList);
    state.quizDone = true;
    state.quizRight = opt === ans;
    state.total++;
    if (state.quizRight) {
      state.correct++; state.streak++;
      if (state.streak > state.best) state.best = state.streak;
    } else state.streak = 0;
    save(); render();
    show(state.quizRight ? "答對了！" + fullText(state.quizList) + "。" :
      "答錯了，正確答案是 " + ans + "。" + fullText(state.quizList) + "。");
  }
  function copyResult() {
    var text = "課堂六分位距比：" + fullText(shownList()) + "。" +
      scoreText() + "。";
    function done(ok) {
      show(ok ? "已複製結果：" + text :
        "複製失敗，請自己抄下來：" + text);
    }
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(
          function () { done(true); }, function () { done(false); });
      } else done(false);
    } catch (e) { done(false); }
  }
  function clearScore() {
    if (!overlay) build();
    if (!isOpen()) open();
    if (Date.now() >= clearArmUntil) {
      clearArmUntil = Date.now() + 8000;
      render();
      show("確定要清除六分位距比練習成績嗎？8 秒內再按一次「清除成績」" +
        "才會清除，不按就自動取消。");
      setTimeout(function () {
        if (Date.now() >= clearArmUntil) render();
      }, 8100);
      return;
    }
    clearArmUntil = 0;
    state.total = 0; state.correct = 0;
    state.streak = 0; state.best = 0;
    save(); render();
    show("已清除六分位距比練習成績。");
  }
  function build() {
    overlay = document.createElement("div");
    overlay.className = "homepage279-overlay";
    overlay.hidden = true;
    panel = document.createElement("div");
    panel.className = "homepage279-panel";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-modal", "true");
    panel.setAttribute("aria-label",
      "課堂六分位距比：低 x 半與高 x 半殘差的散布誰比較寬，可改數字與出題練習");
    panel.tabIndex = -1;
    var head = document.createElement("p");
    head.className = "homepage279-head";
    head.textContent = "課堂六分位距比（Ctrl+Alt+F72 開關，Esc 關閉）";
    bigEl = document.createElement("p");
    bigEl.className = "homepage279-big";
    stageEl = document.createElement("div");
    stageEl.className = "homepage279-stage";
    var unit = document.createElement("p");
    unit.className = "homepage279-unit";
    unit.textContent = "上面的數字是 x、配好一組 y：粉紅點是 x 最小與最大兩端，線段是殘差；各算六分位距散布（組內殘差排好後 P83.3 減 P16.7，只看中間三分之二），比值 R＝高半／低半，|ln R| 大到 p 小於 0.05 才說兩組散布明顯不同。";
    gridEl = document.createElement("div");
    gridEl.className = "homepage279-grid";
    var tools = document.createElement("div");
    tools.className = "homepage279-tools";
    function tool(text, fn) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "homepage279-tool";
      b.textContent = text;
      b.addEventListener("click", fn);
      tools.appendChild(b);
      return b;
    }
    tool("隨機出題", function () { newQuiz(); });
    tool("自由看 六分位距比", function () { freeView(); });
    tool("加一個數字", function () { addOne(); });
    tool("減一個數字", function () { removeOne(); });
    infoEl = document.createElement("p");
    infoEl.className = "homepage279-info";
    quizEl = document.createElement("p");
    quizEl.className = "homepage279-quiz";
    quizEl.setAttribute("aria-hidden", "true");
    scoreEl = document.createElement("p");
    scoreEl.className = "homepage279-score";
    liveEl = document.createElement("p");
    liveEl.className = "homepage279-live";
    liveEl.setAttribute("aria-live", "polite");
    var foot = document.createElement("div");
    foot.className = "homepage279-foot";
    function btn(text, fn) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "homepage279-btn";
      b.textContent = text;
      b.addEventListener("click", fn);
      foot.appendChild(b);
      return b;
    }
    btn("複製結果", function () { copyResult(); });
    clearBtn = btn("清除成績", function () { clearScore(); });
    btn("關閉", function () { close(); });
    panel.appendChild(head);
    panel.appendChild(bigEl);
    panel.appendChild(stageEl);
    panel.appendChild(unit);
    panel.appendChild(gridEl);
    panel.appendChild(tools);
    panel.appendChild(infoEl);
    panel.appendChild(quizEl);
    panel.appendChild(scoreEl);
    panel.appendChild(liveEl);
    panel.appendChild(foot);
    overlay.appendChild(panel);
    overlay.addEventListener("click", function (e) {
      if (e.target === overlay) close();
    });
    document.body.appendChild(overlay);
  }
  function open() {
    if (!overlay) build();
    if (isOpen()) return true;
    lastFocus = document.activeElement;
    overlay.hidden = false;
    document.documentElement.classList.add("homepage279-open");
    render();
    if (panel.focus) {
      try { panel.focus({ preventScroll: true }); }
      catch (e) { panel.focus(); }
    }
    show("課堂六分位距比：" + detailText() + "Esc 關閉。");
    return true;
  }
  function close() {
    if (!isOpen()) return;
    overlay.hidden = true;
    document.documentElement.classList.remove("homepage279-open");
    if (lastFocus && lastFocus.focus) {
      try { lastFocus.focus({ preventScroll: true }); }
      catch (e) { lastFocus.focus(); }
    }
    show("已關閉六分位距比；Ctrl+Alt+F72 可再打開。");
  }
  function toggle(clearFirst) {
    if (clearFirst) {
      if (!overlay) build();
      if (!isOpen()) open();
      clearScore();
      return true;
    }
    if (isOpen()) { close(); return false; }
    return open();
  }
  window.__homepage279Sex = function (clearFirst) {
    return toggle(!!clearFirst);
  };
  window.__homepage279SexState = function () {
    var list = shownList();
    return {
      open: isOpen(), list: state.list.slice(),
      shownList: list.slice(),
      seText: fmt2(seOf(list)),
      diffText: fmt2(diffOf(list)),
      zText: fmt2(zOf(list)), pText: fmt2(pOf(list)), dText: fmt2(dOf(list)), powerText: fmt2(powerOf(list)), widthText: fmt2(widthOf(list)), lowerText: fmt2(lowerOf(list)), upperText: fmt2(upperOf(list)), marginText: fmt2(marginOf(list)), ciWidthText: fmt2(ciWidthOf(list)),
      medianText: fmt2(medianOf(list)),
      meanadText: fmt2(meanadOf(list)),
      meanText: fmt2(meanOf(list)), stdText: fmt2(stdOf(list)),
      sampSdText: fmt2(sampSdOf(list)), sampVarText: fmt2(sampVarOf(list)),
      dfText: String(dfOf(list)), tcritText: fmt2(tcritOf(list)), extraText: fmt2(extraOf(list)), sampSeText: fmt2(sampSeOf(list)), zMarginText: fmt2(zMarginOf(list)), countText: String(list.length),
      directionText: directionOf(list), corrText: fmt2(corrOf(list)), rsqText: fmt2(rsqOf(list)), covText: fmt2(covOf(list)), slopeText: fmt2(slopeOf(list)), interceptText: fmt2(interceptOf(list)), predText: fmt2(pred10Of(list)), maxResidText: fmt2(maxResidOf(list)), sseText: fmt2(sseOf(list)), rmseText: fmt2(rmseOf(list)), piLowText: fmt2(piLowOf(list)), piHighText: fmt2(piHighOf(list)), piHalfText: fmt2(piHalfOf(list)), ciHalfText: fmt2(ciHalfOf(list)), ciLowText: fmt2(ciLowOf(list)), ciHighText: fmt2(ciHighOf(list)), piWidthText: fmt2(piWidthOf(list)), piRatioText: fmt2(piRatioOf(list)), slopeSeText: fmt2(slopeSeOf(list)), slopeTText: fmt2(slopeTOf(list)), slopePText: fmt2(slopePOf(list)), slopeHalfText: fmt2(slopeHalfOf(list)), slopeLowText: fmt2(slopeLowOf(list)), slopeHighText: fmt2(slopeHighOf(list)), slopeSignificant: slopeSignificantOf(list), fStatText: fmt2(fStatOf(list)), ssrText: fmt2(ssrOf(list)), sstText: fmt2(sstOf(list)), msrText: fmt2(msrOf(list)), mseText: fmt2(mseOf(list)), fPText: fmt2(fPOf(list)), fCritText: fmt2(fCritOf(list)), fSignificant: fSignificantOf(list), adjRsqText: fmt2(adjRsqOf(list)), explainedPctText: fmt2(explainedPctOf(list)), unexplainedText: fmt2(unexplainedOf(list)), unexplainedPctText: fmt2(unexplainedPctOf(list)), residSdText: fmt2(residSdOf(list)), rseText: fmt2(rseOf(list)), meanAbsResidText: fmt2(meanAbsResidOf(list)), levMaxText: fmt2(levMaxOf(list)), levMinText: fmt2(levMinOf(list)), levSumText: fmt2(levSumOf(list)), levAvgText: fmt2(levAvgOf(list)), levThrText: fmt2(levThrOf(list)), levMaxXText: String(levMaxXOf(list)), studMaxText: fmt2(studMaxOf(list)), studThrText: fmt2(studThrOf(list)), studHText: fmt2(studHOf(list)), studResidAbsText: fmt2(studResidAbsOf(list)), studStdAbsText: fmt2(studStdAbsOf(list)), studMaxXText: String(studMaxXOf(list)), studMaxAbsText: fmt2(studMaxAbsOf(list)), studCritText: fmt2(studCritOf(list)), studResidAbsText: fmt2(studResidAbsOf(list)), studStdAbsText: fmt2(studStdAbsOf2(list)), studPText: fmt2(studPOf(list)), studMaxX2Text: String(studMaxXOf(list)), dfbMaxAbsText: fmt2(dfbMaxAbsOf(list)), dfbSignedText: fmt2(dfbSignedOf(list)), dfbThrText: fmt2(dfbThrOf(list)), dfbHText: fmt2(dfbHOf(list)), dfbResidAbsText: fmt2(dfbResidAbsOf(list)), dfbStudAbsText: fmt2(dfbStudAbsOf(list)), dfbSlopeWithoutText: fmt2(dfbSlopeWithoutOf(list)), dfbSlopeDiffText: fmt2(dfbSlopeDiffOf(list)), dfbMaxXText: String(dfbMaxXOf(list)), pressText: fmt2(pressOf(list)), predRsqText: fmt2(predRsqOf(list)), pressRatioText: fmt2(pressRatioOf(list)), pressRmseText: fmt2(pressRmseOf(list)), pressMaxDelAbsText: fmt2(pressMaxDelAbsOf(list)), pressMaxDelXText: String(pressMaxDelXOf(list)), covrMaxText: fmt2(covrMaxOf(list)), covrMinText: fmt2(covrMinOf(list)), covrMaxDevText: fmt2(covrMaxDevOf(list)), covrAtMaxDevText: fmt2(covrAtMaxDevOf(list)), covrThrDevText: fmt2(covrThrDevOf(list)), covrUpperText: fmt2(covrUpperOf(list)), covrLowerText: fmt2(covrLowerOf(list)), covrHText: fmt2(covrHOf(list)), covrResidAbsText: fmt2(covrResidAbsOf(list)), covrStudAbsText: fmt2(covrStudAbsOf(list)), covrMaxDevXText: String(covrMaxDevXOf(list)), dwText: fmt2(dwOf(list)), dwR1Text: fmt2(dwR1Of(list)), dwNumText: fmt2(dwNumOf(list)), dwDev2Text: fmt2(dwDev2Of(list)), dwMaxJumpText: fmt2(dwMaxJumpOf(list)), dwMaxJumpXText: String(dwMaxJumpXOf(list)), bpText: fmt2(bpOf(list)), auxRsqText: fmt2(auxRsqOf(list)), auxSlopeText: fmt2(auxSlopeOf(list)), bpCritText: fmt2(bpCritOf(list)), bpPText: fmt2(bpPOf(list)), bpFText: fmt2(bpFOf(list)), bpMaxSqText: fmt2(bpMaxSqOf(list)), bpMaxSqXText: String(bpMaxSqXOf(list)), bpSignificant: bpSignificantOf(list), jbText: fmt2(jbOf(list)), jbSkewText: fmt2(jbSkewOf(list)), jbKurtText: fmt2(jbKurtOf(list)), jbExcessText: fmt2(jbExcessOf(list)), jbCritText: fmt2(jbCritOf(list)), jbPText: fmt2(jbPOf(list)), jbMaxAbsText: fmt2(jbMaxAbsOf(list)), jbMaxAbsXText: String(jbMaxAbsXOf(list)), jbSignificant: jbSignificantOf(list), icDaicText: fmt2(icDaicOf(list)), icDbicText: fmt2(icDbicOf(list)), icSseQuadText: fmt2(icSseQuadOf(list)), icDropText: fmt2(icDropOf(list)), icDropPctText: fmt2(icDropPctOf(list)), icRsqQuadText: fmt2(icRsqQuadOf(list)), icAicLinText: fmt2(icAicLinOf(list)), icAicQuadText: fmt2(icAicQuadOf(list)), icBicLinText: fmt2(icBicLinOf(list)), icBicQuadText: fmt2(icBicQuadOf(list)), icPickAicText: icPickAicOf(list), icPickBicText: icPickBicOf(list), icAgree: icAgreeOf(list), cpLinText: fmt2(cpLinOf(list)), cpQuadText: fmt2(cpQuadOf(list)), cpGapLinText: fmt2(cpGapLinOf(list)), cpGapQuadText: fmt2(cpGapQuadOf(list)), cpMseFullText: fmt2(cpMseFullOf(list)), cpDiffText: fmt2(cpDiffOf(list)), cpPickText: cpPickOf(list), fpeLinText: fmt2(fpeLinOf(list)), fpeQuadText: fmt2(fpeQuadOf(list)), fpeGapLinText: fmt2(fpeGapLinOf(list)), fpeGapQuadText: fmt2(fpeGapQuadOf(list)), fpeDiffText: fmt2(fpeDiffOf(list)), fpePickText: fpePickOf(list), ebicLinText: fmt2(ebicLinOf(list)), ebicQuadText: fmt2(ebicQuadOf(list)), ebicPenText: fmt2(ebicPenOf(list)), ebicDiffText: fmt2(ebicDiffOf(list)), ebicPickText: ebicPickOf(list), lrtLamText: fmt2(lrtLamOf(list)), lrtCritText: fmt2(lrtCritOf(list)), lrtPText: fmt2(lrtPOf(list)), lrtSigText: lrtSigOf(list), lrtPickText: lrtPickOf(list), waldWText: fmt2(waldWOf(list)), waldCritText: fmt2(waldCritOf(list)), waldPText: fmt2(waldPOf(list)), waldCoefText: fmt2(waldCoefOf(list)), waldSeText: fmt2(waldSeOf(list)), waldSigText: waldSigOf(list), waldPickText: waldPickOf(list), chowFText: fmt2(chowFOf(list)), chowCritText: fmt2(chowCritOf(list)), chowPText: fmt2(chowPOf(list)), chowDropText: fmt2(chowDropOf(list)), chowSigText: chowSigOf(list), chowPickText: chowPickOf(list), whiteLmText: fmt2(whiteLmOf(list)), whiteCritText: fmt2(whiteCritOf(list)), whitePText: fmt2(whitePOf(list)), whiteRsqText: fmt2(whiteAuxRsqOf(list)), whiteSigText: whiteSigOf(list), whitePickText: whitePickOf(list), bgLmText: fmt2(bgLmOf(list)), bgCritText: fmt2(bgCritOf(list)), bgPText: fmt2(bgPOf(list)), bgRsqText: fmt2(bgAuxRsqOf(list)), bgLagCoefText: fmt2(bgLagCoefOf(list)), bgSigText: bgSigOf(list), bgPickText: bgPickOf(list), sexEText: fmt2(sexEOf(list)), sexCrossText: fmt2(sexCrossOf(list)), sexPText: fmt2(sexPOf(list)), sexWithinText: fmt2(sexWithinOf(list)), sexWithinHighText: fmt2(sexGroupsOf(list).withinHigh), sexMuText: fmt2(sexGroupsOf(list).mu), sexSigText: sexSigOf(list), sexPickText: sexPickOf(list), icDistinctText: String(icDistinctOf(list)), icValid: icValidOf(list), sxxText: fmt2(sxxOf(list)), regDfText: String(regDfOf(list)), regTcritText: fmt2(regTcritOf(list)), meanYText: fmt2(meanYOf(list)), yList: yOf(list), oneTcritText: fmt2(oneTcritOf(list)), oneMarginText: fmt2(oneMarginOf(list)), oneCritHighText: fmt2(oneCritHighOf(list)), savingText: fmt2(savingOf(list)), onePText: fmt2(onePOf(list)), oneGapText: fmt2(oneGapOf(list)), oneSignificant: oneSignificantOf(list), critLowText: fmt2(critLowOf(list)), critHighText: fmt2(critHighOf(list)), gapText: fmt2(gapOf(list)), zCritLowText: fmt2(zCritLowOf(list)), zCritHighText: fmt2(zCritHighOf(list)), insideCrit: insideCritOf(list), betaText: fmt2(betaOf(list)), tPowerText: fmt2(tPowerOf(list)), miss20Text: fmt2(miss20Of(list)), miss100Text: fmt2(miss100Of(list)), deltaText: fmt2(deltaOf(list)), alphaText: fmt2(alphaOf(list)), confText: fmt2(confOf(list)), false20Text: fmt2(false20Of(list)), false100Text: fmt2(false100Of(list)), pMinusAlphaText: fmt2(pMinusAlphaOf(list)), tpText: fmt2(tpOf(list)), corrFnText: fmt2(corrFnOf(list)), tText: fmt2(tOf(list)), absTText: fmt2(absTOf(list)), gapToCritText: fmt2(gapToCritOf(list)), significant: significantOf(list),
      containsFive: containsFive(list),
      nearestGapText: fmt2(nearestGapOf(list)),
      zLowerText: fmt2(zLowerOf(list)), zUpperText: fmt2(zUpperOf(list)),
      zWidthText: fmt2(zWidthOf(list)),
      rangeText: fmt2(rangeOf(list)), sumText: fmt2(sumOf(list)),
      mainText: mainText(list), numberText: fullText(list),
      detailText: detailText(),
      quizKind: state.quizKind,
      quizList: state.quizList ? state.quizList.slice() : null,
      quizAnswer: state.quizKind == null ? null :
        kindAnswer(state.quizKind, list),
      quizOptions: state.quizOptions.slice(),
      quizDone: state.quizDone, quizRight: state.quizRight,
      quizText: quizText(), scoreText: scoreText(),
      totalAnswered: state.total, correct: state.correct,
      streak: state.streak, best: state.best
    };
  };
  window.__homepage279SexControl = function (action, value) {
    if (!overlay) build();
    if (action === "set" && value) {
      freeViewSilent();
      state.list = cleanList(value.list || value, DEF);
      save(); render();
    } else if (action === "bump") bump(Number(value));
    else if (action === "add") addOne();
    else if (action === "remove") removeOne();
    else if (action === "free") freeView();
    else if (action === "newQuiz") newQuiz();
    else if (action === "setQuiz" && value) {
      var kind = cleanKind(value.kind);
      var ql = cleanList(value.list, []);
      var opts = cleanOptions(value.options, kindAnswer(kind, ql));
      if (ql.length >= 5 && opts.length === 4 && validQuiz(kind, ql)) {
        state.quizKind = kind; state.quizList = ql;
      } else {
        state.quizKind = null; state.quizList = null; opts = [];
      }
      state.quizOptions = opts;
      state.quizDone = false; state.quizRight = false;
      save(); render();
    } else if (action === "answer") checkAnswer(value);
    else if (action === "pick") pick(value);
    else if (action === "clearScore") clearScore();
    else if (action === "copy") copyResult();
    return window.__homepage279SexState();
  };
  function freeViewSilent() {
    state.quizKind = null; state.quizList = null;
    state.quizOptions = []; state.quizDone = false;
    state.quizRight = false;
  }
  function inField(t) {
    return !!(t && (t.isContentEditable ||
      /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName || "") ||
      (t.closest && t.closest(".cklk"))));
  }
  function otherDialogOpen() {
    var dlg = document.querySelector("dialog.cklk");
    if (dlg && dlg.open) return true;
    var sel = ".homepage58-overlay,.homepage60-overlay,.homepage61-panel";
    for (var n = 76; n <= 279; n++) {
      sel += ",.homepage" + n + "-overlay";
    }
    var els = document.querySelectorAll(sel);
    for (var i = 0; i < els.length; i++) {
      if (!els[i].hidden) return true;
    }
    return false;
  }
  window.addEventListener("storage", function (e) {
    if (!e || e.key !== STORE_KEY || dnt()) return;
    try { state = clean(JSON.parse(e.newValue)); }
    catch (err) { return; }
    if (isOpen()) render();
  });
  window.addEventListener("keydown", function (e) {
    if (e.isComposing) return;
    var isKey = e.code === "F72";
    if (isOpen()) {
      if (e.key === "Escape") {
        e.preventDefault(); e.stopPropagation(); close(); return;
      }
      if (e.ctrlKey && e.altKey && !e.metaKey && isKey) {
        e.preventDefault(); e.stopPropagation();
        if (e.shiftKey) clearScore(); else close();
        return;
      }
      if (e.altKey) {
        e.preventDefault(); e.stopPropagation(); return;
      }
      if (e.key === "Tab") {
        var els = panel.querySelectorAll("button, input");
        var usable = [];
        for (var i = 0; i < els.length; i++) {
          if (!els[i].disabled) usable.push(els[i]);
        }
        if (!usable.length) return;
        var firstBtn = usable[0];
        var lastBtn = usable[usable.length - 1];
        var idx = usable.indexOf(document.activeElement);
        if (e.shiftKey && idx <= 0) {
          e.preventDefault(); lastBtn.focus();
        } else if (!e.shiftKey && idx === usable.length - 1) {
          e.preventDefault(); firstBtn.focus();
        }
      }
      return;
    }
    if (e.metaKey || !e.ctrlKey || !e.altKey || !isKey) return;
    if (inField(e.target) || otherDialogOpen()) return;
    try {
      if (window.getSelection &&
          String(window.getSelection()).length) return;
    } catch (err) { /* 選字檢查失敗就照常 */ }
    e.preventDefault(); e.stopPropagation();
    toggle(!!e.shiftKey);
  }, true);
  function patchFoot() {
    var foot = document.querySelector(".cklk .cklk-foot");
    if (!foot || foot.querySelector("[data-homepage279]")) return;
    var hint = document.createElement("span");
    hint.setAttribute("data-homepage279", "1");
    hint.textContent = "Ctrl+Alt+F72 看六分位距比";
    foot.appendChild(hint);
  }
  if (window.MutationObserver) {
    new MutationObserver(patchFoot).observe(document.documentElement, {
      childList: true, subtree: true
    });
  }
  patchFoot();
})();


<script>/* homepage-round280：課堂七分位距比
   接續百分位距系列，這一輪換七分
   位距：每組殘差排好，七分之六
   位置 P85.7 減七分之一位置 P14.3，
   只看中間七分之五有多寬，兩端
   各七分之一不算，介於六分位距
   （中間三分之二）與八分位距
   （中間七成五）之間。比值 R＝高半／低半，R＝1
   散布一樣寬，大於 1 高半較散。
   p 用所有重新分組組合精確數出
   來，p 小於 0.05 才說散布明顯
   不同。用 Ctrl+Alt+F73（也可從
   指令面板搜「七分位距」開啟；
   只按 Alt+F73 不觸發），可改數
   字、隨機出題練習，
   Shift+Ctrl+Alt+F73 清除成績，
   Esc 或再按 Ctrl+Alt+F73 關閉。
*/
(function () {
  "use strict";
  var notice = null, noticeTimer = 0;
  var overlay = null, panel = null, bigEl = null, stageEl = null;
  var gridEl = null, infoEl = null, quizEl = null, scoreEl = null;
  var liveEl = null, clearBtn = null, lastFocus = null;
  var STORE_KEY = "homepage280-sep";
  var clearArmUntil = 0;
  var KINDS = ["sepr", "sepdev", "sepp", "seplow"];
  function dnt() {
    try {
      return navigator.globalPrivacyControl === true ||
        navigator.doNotTrack === "1" || window.doNotTrack === "1";
    } catch (e) { return false; }
  }
  function clampInt(v, lo, hi, def) {
    v = Math.floor(Number(v));
    if (!isFinite(v)) return def;
    return Math.max(lo, Math.min(hi, v));
  }
  function cleanKind(k) { return KINDS.indexOf(k) >= 0 ? k : "sepr"; }
  function cleanList(raw, def) {
    if (!raw || typeof raw.length !== "number" ||
        raw.length < 5 || raw.length > 7) return def.slice();
    var out = [], i, v;
    for (i = 0; i < raw.length; i++) {
      v = Number(raw[i]);
      if (!isFinite(v) || Math.floor(v) !== v || v < 0 || v > 20) {
        return def.slice();
      }
      out.push(v);
    }
    return out;
  }
  function sorted(list) {
    return list.slice().sort(function (x, y) { return x - y; });
  }
  function minOf(list) { return Math.min.apply(null, list); }
  function maxOf(list) { return Math.max.apply(null, list); }
  function sumOf(list) {
    return list.reduce(function (a, b) { return a + b; }, 0);
  }
  function meanOf(list) { return sumOf(list) / list.length; }
  function stdOf(list) {
    var m = meanOf(list);
    var v = list.reduce(function (a, b) {
      return a + (b - m) * (b - m);
    }, 0) / list.length;
    return Math.sqrt(v);
  }
  function sampVarOf(list) {
    var m = meanOf(list);
    return list.reduce(function (a, b) {
      return a + (b - m) * (b - m);
    }, 0) / (list.length - 1);
  }
  function sampSdOf(list) { return Math.sqrt(sampVarOf(list)); }
  function dfOf(list) { return list.length - 1; }
  function tcritOf(list) {
    var table = { 4: 2.776, 5: 2.571, 6: 2.447 };
    return table[dfOf(list)] || 1.96;
  }
  function extraOf(list) { return tcritOf(list) - 1.96; }
  function medianOf(list) {
    var a = sorted(list), n = a.length;
    return n % 2 ? a[(n - 1) / 2] : (a[n / 2 - 1] + a[n / 2]) / 2;
  }
  function seOf(list) {
    return stdOf(list) / Math.sqrt(list.length);
  }
  function diffOf(list) { return meanOf(list) - 5; }
  function zOf(list) {
    var se = seOf(list);
    return se > 0 ? diffOf(list) / se : 0;
  }
  function dOf(list) {
    var sd = stdOf(list);
    return sd > 0 ? diffOf(list) / sd : 0;
  }
  function normCdf(x) {
    var t = 1 / (1 + 0.2316419 * Math.abs(x));
    var d = 0.3989422904014327 * Math.exp(-x * x / 2);
    var p = d * t * (0.31938153 + t * (-0.356563782 +
      t * (1.781477937 + t * (-1.821455978 + t * 1.330274429))));
    return x >= 0 ? 1 - p : p;
  }
  function pOf(list) {
    var p = 2 * (1 - normCdf(Math.abs(zOf(list))));
    return Math.max(0, Math.min(1, p));
  }
  function powerOf(list) {
    var z = Math.abs(zOf(list));
    var p = normCdf(z - 1.96) + normCdf(-z - 1.96);
    return Math.max(0, Math.min(1, p));
  }
  function sampSeOf(list) {
    return sampSdOf(list) / Math.sqrt(list.length);
  }
  function tOf(list) {
    var se = sampSeOf(list);
    return se > 0 ? diffOf(list) / se : 0;
  }
  function absTOf(list) { return Math.abs(tOf(list)); }
  function gapToCritOf(list) { return tcritOf(list) - absTOf(list); }
  function significantOf(list) { return absTOf(list) > tcritOf(list); }
  function betacf(a, b, x) {
    var qab = a + b, qap = a + 1, qam = a - 1;
    var cc = 1, d = 1 - qab * x / qap, i, m2, aa, del, h;
    if (Math.abs(d) < 1e-30) d = 1e-30;
    d = 1 / d; h = d;
    for (i = 1; i <= 200; i++) {
      m2 = 2 * i;
      aa = i * (b - i) * x / ((qam + m2) * (a + m2));
      d = 1 + aa * d; if (Math.abs(d) < 1e-30) d = 1e-30;
      cc = 1 + aa / cc; if (Math.abs(cc) < 1e-30) cc = 1e-30;
      d = 1 / d; h *= d * cc;
      aa = -(a + i) * (qab + i) * x / ((a + m2) * (qap + m2));
      d = 1 + aa * d; if (Math.abs(d) < 1e-30) d = 1e-30;
      cc = 1 + aa / cc; if (Math.abs(cc) < 1e-30) cc = 1e-30;
      d = 1 / d; del = d * cc; h *= del;
      if (Math.abs(del - 1) < 3e-12) break;
    }
    return h;
  }
  function betai(a, b, x) {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    var bt = Math.exp(lgamma(a + b) - lgamma(a) - lgamma(b) +
      a * Math.log(x) + b * Math.log(1 - x));
    if (x < (a + 1) / (a + b + 2)) return bt * betacf(a, b, x) / a;
    return 1 - bt * betacf(b, a, 1 - x) / b;
  }
  function lgamma(x) {
    var cof = [76.18009172947146, -86.50532032941677,
      24.01409824083091, -1.231739572450155, 0.001208650973866179,
      -0.000005395239384953];
    var y = x, tmp = x + 5.5, ser = 1.000000000190015, j;
    tmp -= (x + 0.5) * Math.log(tmp);
    for (j = 0; j < 6; j++) ser += cof[j] / ++y;
    return -tmp + Math.log(2.5066282746310005 * ser / x);
  }
  function tpOf(list) {
    var t = tOf(list), df = dfOf(list);
    if (!isFinite(t)) return 0;
    return Math.max(0, Math.min(1, betai(df / 2, 0.5, df / (df + t * t))));
  }
  function corrFnOf(list) { return tpOf(list) / 2; }
  function alphaOf(list) { return 0.05; }
  function confOf(list) { return 1 - alphaOf(list); }
  function false20Of(list) { return 20 * alphaOf(list); }
  function false100Of(list) { return 100 * alphaOf(list); }
  function pMinusAlphaOf(list) { return tpOf(list) - alphaOf(list); }
  function deltaOf(list) { return tOf(list); }
  function nctCdf(x, df, delta) {
    var vmax = df + 14 * Math.sqrt(2 * df) + 40;
    var n = 720, h = vmax / n, sum = 0, i, v, logpdf, term;
    for (i = 0; i <= n; i++) {
      v = i * h;
      if (v <= 0) { term = 0; }
      else {
        logpdf = (df / 2 - 1) * Math.log(v) - v / 2 -
          (df / 2) * Math.log(2) - lgamma(df / 2);
        term = Math.exp(logpdf) *
          normCdf(x * Math.sqrt(v / df) - delta);
      }
      sum += term * ((i === 0 || i === n) ? 1 : (i % 2 ? 4 : 2));
    }
    return Math.max(0, Math.min(1, sum * h / 3));
  }
  var betaCache = {};
  function betaOf(list) {
    var key = list.join(",");
    if (betaCache[key] != null) return betaCache[key];
    var se = sampSeOf(list), out;
    if (se <= 0) out = diffOf(list) === 0 ? 0.95 : 0;
    else {
      var crit = tcritOf(list), df = dfOf(list), delta = deltaOf(list);
      out = Math.max(0, Math.min(1,
        nctCdf(crit, df, delta) - nctCdf(-crit, df, delta)));
    }
    betaCache[key] = out;
    return out;
  }
  function tPowerOf(list) { return 1 - betaOf(list); }
  function miss20Of(list) { return 20 * betaOf(list); }
  function miss100Of(list) { return 100 * betaOf(list); }
  function marginOf(list) {
    return tcritOf(list) * sampSeOf(list);
  }
  function zMarginOf(list) {
    return 1.96 * sampSeOf(list);
  }
  function critLowOf(list) { return 5 - marginOf(list); }
  function critHighOf(list) { return 5 + marginOf(list); }
  function zCritLowOf(list) { return 5 - zMarginOf(list); }
  function zCritHighOf(list) { return 5 + zMarginOf(list); }
  function insideCritOf(list) {
    return meanOf(list) >= critLowOf(list) &&
      meanOf(list) <= critHighOf(list);
  }
  function gapOf(list) {
    var m = meanOf(list);
    if (m > critHighOf(list)) return m - critHighOf(list);
    if (m < critLowOf(list)) return critLowOf(list) - m;
    return Math.min(m - critLowOf(list), critHighOf(list) - m);
  }
  function oneTcritOf(list) {
    var table = { 4: 2.132, 5: 2.015, 6: 1.943 };
    return table[dfOf(list)] || 1.645;
  }
  function oneMarginOf(list) {
    return oneTcritOf(list) * sampSeOf(list);
  }
  function oneCritHighOf(list) { return 5 + oneMarginOf(list); }
  function savingOf(list) {
    return critHighOf(list) - oneCritHighOf(list);
  }
  function onePOf(list) {
    var t = tOf(list);
    if (!isFinite(t)) return t > 0 ? 0 : 1;
    var p = t >= 0 ? tpOf(list) / 2 : 1 - tpOf(list) / 2;
    return Math.max(0, Math.min(1, p));
  }
  function oneSignificantOf(list) {
    return meanOf(list) > oneCritHighOf(list);
  }
  function oneGapOf(list) {
    return Math.abs(meanOf(list) - oneCritHighOf(list));
  }
  var YVALS = [3, 5, 4, 6, 9, 7, 8];
  function yOf(list) { return YVALS.slice(0, list.length); }
  function meanYOf(list) { return meanOf(yOf(list)); }
  function covOf(list) {
    var mx = meanOf(list), my = meanYOf(list), y = yOf(list), i, t = 0;
    for (i = 0; i < list.length; i++) t += (list[i] - mx) * (y[i] - my);
    return t / list.length;
  }
  function corrOf(list) {
    var sx = stdOf(list), sy = stdOf(yOf(list));
    if (sx <= 0 || sy <= 0) return 0;
    return Math.max(-1, Math.min(1, covOf(list) / (sx * sy)));
  }
  function rsqOf(list) { var r = corrOf(list); return r * r; }
  function slopeOf(list) {
    var v = stdOf(list);
    return v > 0 ? covOf(list) / (v * v) : 0;
  }
  function interceptOf(list) {
    return meanYOf(list) - slopeOf(list) * meanOf(list);
  }
  function fittedOf(list, x) {
    return interceptOf(list) + slopeOf(list) * x;
  }
  function pred10Of(list) { return fittedOf(list, 10); }
  function residOf(list, i) {
    return yOf(list)[i] - fittedOf(list, list[i]);
  }
  function maxResidOf(list) {
    var m = 0, i;
    for (i = 0; i < list.length; i++) {
      m = Math.max(m, Math.abs(residOf(list, i)));
    }
    return m;
  }
  function sseOf(list) {
    var t = 0, i, r;
    for (i = 0; i < list.length; i++) { r = residOf(list, i); t += r * r; }
    return t;
  }
  function rmseOf(list) { return Math.sqrt(sseOf(list) / list.length); }
  function sxxOf(list) {
    var mx = meanOf(list);
    return list.reduce(function (a, b) {
      return a + (b - mx) * (b - mx);
    }, 0);
  }
  function residSdOf(list) {
    return Math.sqrt(sseOf(list) / Math.max(1, list.length - 2));
  }
  function regDfOf(list) { return list.length - 2; }
  function regTcritOf(list) {
    var table = { 3: 3.182, 4: 2.776, 5: 2.571 };
    return table[regDfOf(list)] || 1.96;
  }
  function lev10Of(list) {
    var sxx = sxxOf(list);
    return sxx > 0 ? (10 - meanOf(list)) * (10 - meanOf(list)) / sxx : 0;
  }
  function piHalfOf(list) {
    return regTcritOf(list) * residSdOf(list) *
      Math.sqrt(1 + 1 / list.length + lev10Of(list));
  }
  function ciHalfOf(list) {
    return regTcritOf(list) * residSdOf(list) *
      Math.sqrt(1 / list.length + lev10Of(list));
  }
  function piLowOf(list) { return pred10Of(list) - piHalfOf(list); }
  function piHighOf(list) { return pred10Of(list) + piHalfOf(list); }
  function ciLowOf(list) { return pred10Of(list) - ciHalfOf(list); }
  function ciHighOf(list) { return pred10Of(list) + ciHalfOf(list); }
  function piWidthOf(list) { return 2 * piHalfOf(list); }
  function piRatioOf(list) {
    var c = ciHalfOf(list);
    return c > 0 ? piHalfOf(list) / c : 0;
  }
  function slopeSeOf(list) {
    var sxx = sxxOf(list);
    return sxx > 0 ? residSdOf(list) / Math.sqrt(sxx) : 0;
  }
  function slopeTOf(list) {
    var se = slopeSeOf(list);
    return se > 0 ? slopeOf(list) / se : 0;
  }
  function slopePOf(list) {
    var df = regDfOf(list), t = slopeTOf(list);
    if (!(df > 0) || slopeSeOf(list) <= 0) return 1;
    return betai(df / 2, 0.5, df / (df + t * t));
  }
  function slopeHalfOf(list) {
    return regTcritOf(list) * slopeSeOf(list);
  }
  function slopeLowOf(list) { return slopeOf(list) - slopeHalfOf(list); }
  function slopeHighOf(list) { return slopeOf(list) + slopeHalfOf(list); }
  function slopeSignificantOf(list) {
    return slopeSeOf(list) > 0 &&
      Math.abs(slopeTOf(list)) > regTcritOf(list);
  }
  function sstOf(list) {
    var my = meanYOf(list), y = yOf(list), t = 0, i;
    for (i = 0; i < list.length; i++) t += (y[i] - my) * (y[i] - my);
    return t;
  }
  function ssrOf(list) { return Math.max(0, sstOf(list) - sseOf(list)); }
  function msrOf(list) { return ssrOf(list); }
  function mseOf(list) {
    return sseOf(list) / Math.max(1, list.length - 2);
  }
  function fStatOf(list) {
    var mse = mseOf(list);
    return mse > 0 && stdOf(list) > 0 ? msrOf(list) / mse : 0;
  }
  function fPOf(list) { return slopePOf(list); }
  function fCritOf(list) {
    var c = regTcritOf(list); return c * c;
  }
  function fSignificantOf(list) {
    return stdOf(list) > 0 && fStatOf(list) > fCritOf(list);
  }
  function adjRsqOf(list) {
    var n = list.length;
    if (stdOf(list) <= 0 || n <= 2) return 0;
    return 1 - (1 - rsqOf(list)) * (n - 1) / (n - 2);
  }
  function explainedPctOf(list) { return rsqOf(list) * 100; }
  function unexplainedOf(list) { return 1 - rsqOf(list); }
  function unexplainedPctOf(list) { return unexplainedOf(list) * 100; }
  function rseOf(list) {
    return stdOf(list) > 0 ? residSdOf(list) : 0;
  }
  function meanAbsResidOf(list) {
    var t = 0, i;
    for (i = 0; i < list.length; i++) t += Math.abs(residOf(list, i));
    return t / list.length;
  }
  function levOf(list, i) {
    var sxx = sxxOf(list);
    if (sxx <= 0) return 0;
    var d = list[i] - meanOf(list);
    return 1 / list.length + d * d / sxx;
  }
  function levMaxOf(list) {
    var m = 0, i;
    for (i = 0; i < list.length; i++) m = Math.max(m, levOf(list, i));
    return m;
  }
  function levMinOf(list) {
    var m = Infinity, i;
    for (i = 0; i < list.length; i++) m = Math.min(m, levOf(list, i));
    return isFinite(m) ? m : 0;
  }
  function levSumOf(list) {
    var t = 0, i;
    for (i = 0; i < list.length; i++) t += levOf(list, i);
    return t;
  }
  function levAvgOf(list) {
    return sxxOf(list) > 0 ? 2 / list.length : 0;
  }
  function levThrOf(list) { return 4 / list.length; }
  function levMaxXOf(list) {
    var best = list[0], bh = -1, i, h;
    for (i = 0; i < list.length; i++) {
      h = levOf(list, i);
      if (h > bh) { bh = h; best = list[i]; }
    }
    return best;
  }
  function stdResidOf(list, i) {
    var h = levOf(list, i), mse = mseOf(list);
    if (sxxOf(list) <= 0 || mse <= 0 || h >= 1) return 0;
    return residOf(list, i) / (Math.sqrt(mse) * Math.sqrt(1 - h));
  }
  function studOf(list, i) {
    var h = levOf(list, i), r = stdResidOf(list, i);
    if (sxxOf(list) <= 0 || h >= 1) return 0;
    return (r * r / 2) * (h / (1 - h));
  }
  function studMaxOf(list) {
    var m = 0, i;
    for (i = 0; i < list.length; i++) m = Math.max(m, studOf(list, i));
    return m;
  }
  function studMaxIndexOf(list) {
    var best = 0, bd = -1, i, d;
    for (i = 0; i < list.length; i++) {
      d = studOf(list, i);
      if (d > bd) { bd = d; best = i; }
    }
    return best;
  }
  function studMaxXOf(list) { return list[studMaxIndexOf(list)]; }
  function studThrOf(list) { return 4 / list.length; }
  function studHOf(list) { return levOf(list, studMaxIndexOf(list)); }
  function studResidAbsOf(list) {
    return Math.abs(residOf(list, studMaxIndexOf(list)));
  }
  function studStdAbsOf(list) {
    return Math.abs(stdResidOf(list, studMaxIndexOf(list)));
  }
  function studOf(list, i) {
    var n = list.length, r = stdResidOf(list, i);
    var denom = (n - 2) - r * r;
    if (sxxOf(list) <= 0 || n <= 3 || denom <= 0) return 0;
    return r * Math.sqrt((n - 3) / denom);
  }
  function studMaxAbsOf(list) {
    var m = 0, i;
    for (i = 0; i < list.length; i++) {
      m = Math.max(m, Math.abs(studOf(list, i)));
    }
    return m;
  }
  function studMaxIndexOf(list) {
    var best = 0, bd = -1, i, d;
    for (i = 0; i < list.length; i++) {
      d = Math.abs(studOf(list, i));
      if (d > bd) { bd = d; best = i; }
    }
    return best;
  }
  function studMaxXOf(list) { return list[studMaxIndexOf(list)]; }
  function studCritOf(list) {
    var table = { 2: 4.303, 3: 3.182, 4: 2.776 };
    return table[list.length - 3] || 1.96;
  }
  function studResidAbsOf(list) {
    return Math.abs(residOf(list, studMaxIndexOf(list)));
  }
  function studStdAbsOf2(list) {
    return Math.abs(stdResidOf(list, studMaxIndexOf(list)));
  }
  function studPOf(list) {
    var t = studMaxAbsOf(list), df = list.length - 3;
    if (df <= 0 || !isFinite(t)) return 0;
    return Math.max(0, Math.min(1, betai(df / 2, 0.5, df / (df + t * t))));
  }
  function dfbOf(list, i) {
    var h = levOf(list, i), sxx = sxxOf(list);
    if (sxx <= 0 || h >= 1) return 0;
    return studOf(list, i) * (list[i] - meanOf(list)) /
      Math.sqrt(sxx * (1 - h));
  }
  function dfbMaxAbsOf(list) {
    var m = 0, i;
    for (i = 0; i < list.length; i++) {
      m = Math.max(m, Math.abs(dfbOf(list, i)));
    }
    return m;
  }
  function dfbMaxIndexOf(list) {
    var best = 0, bd = -1, i, d;
    for (i = 0; i < list.length; i++) {
      d = Math.abs(dfbOf(list, i));
      if (d > bd) { bd = d; best = i; }
    }
    return best;
  }
  function dfbMaxXOf(list) { return list[dfbMaxIndexOf(list)]; }
  function dfbThrOf(list) { return 2 / Math.sqrt(list.length); }
  function dfbHOf(list) { return levOf(list, dfbMaxIndexOf(list)); }
  function dfbResidAbsOf(list) {
    return Math.abs(residOf(list, dfbMaxIndexOf(list)));
  }
  function dfbStudAbsOf(list) {
    return Math.abs(studOf(list, dfbMaxIndexOf(list)));
  }
  function dfbSignedOf(list) { return dfbOf(list, dfbMaxIndexOf(list)); }
  function slopeWithoutOf(list, skip) {
    var xs = [], ys = [], y = yOf(list), i;
    for (i = 0; i < list.length; i++) {
      if (i !== skip) { xs.push(list[i]); ys.push(y[i]); }
    }
    var mx = meanOf(xs), my = meanOf(ys), sxx = 0, sxy = 0;
    for (i = 0; i < xs.length; i++) {
      sxx += (xs[i] - mx) * (xs[i] - mx);
      sxy += (xs[i] - mx) * (ys[i] - my);
    }
    return sxx > 0 ? sxy / sxx : 0;
  }
  function dfbSlopeWithoutOf(list) {
    return slopeWithoutOf(list, dfbMaxIndexOf(list));
  }
  function dfbSlopeDiffOf(list) {
    return slopeOf(list) - dfbSlopeWithoutOf(list);
  }
  function delResidOf(list, i) {
    var h = levOf(list, i);
    if (sxxOf(list) <= 0 || h >= 1) return 0;
    return residOf(list, i) / (1 - h);
  }
  function pressOf(list) {
    if (sxxOf(list) <= 0) return 0;
    var t = 0, i, d;
    for (i = 0; i < list.length; i++) { d = delResidOf(list, i); t += d * d; }
    return t;
  }
  function predRsqOf(list) {
    var sst = sstOf(list);
    if (sxxOf(list) <= 0 || sst <= 0) return 0;
    return 1 - pressOf(list) / sst;
  }
  function pressRatioOf(list) {
    var sse = sseOf(list);
    return sxxOf(list) > 0 && sse > 0 ? pressOf(list) / sse : 0;
  }
  function pressRmseOf(list) {
    return Math.sqrt(pressOf(list) / list.length);
  }
  function pressMaxDelAbsOf(list) {
    var m = 0, i;
    for (i = 0; i < list.length; i++) {
      m = Math.max(m, Math.abs(delResidOf(list, i)));
    }
    return m;
  }
  function pressMaxDelIndexOf(list) {
    var best = 0, bd = -1, i, d;
    for (i = 0; i < list.length; i++) {
      d = Math.abs(delResidOf(list, i));
      if (d > bd) { bd = d; best = i; }
    }
    return best;
  }
  function pressMaxDelXOf(list) { return list[pressMaxDelIndexOf(list)]; }
  function dwNumOf(list) {
    if (sxxOf(list) <= 0) return 0;
    var t = 0, i, d;
    for (i = 1; i < list.length; i++) {
      d = residOf(list, i) - residOf(list, i - 1);
      t += d * d;
    }
    return t;
  }
  function dwOf(list) {
    var sse = sseOf(list);
    return sxxOf(list) > 0 && sse > 0 ? dwNumOf(list) / sse : 0;
  }
  function dwR1Of(list) { return 1 - dwOf(list) / 2; }
  function dwDev2Of(list) { return Math.abs(dwOf(list) - 2); }
  function dwMaxJumpOf(list) {
    var m = 0, i;
    for (i = 1; i < list.length; i++) {
      m = Math.max(m, Math.abs(residOf(list, i) - residOf(list, i - 1)));
    }
    return m;
  }
  function dwMaxJumpIndexOf(list) {
    var best = 1, bd = -1, i, d;
    for (i = 1; i < list.length; i++) {
      d = Math.abs(residOf(list, i) - residOf(list, i - 1));
      if (d > bd) { bd = d; best = i; }
    }
    return best;
  }
  function dwMaxJumpXOf(list) { return list[dwMaxJumpIndexOf(list)]; }
  function sqResidOf(list, i) { var r = residOf(list, i); return r * r; }
  function sqResidListOf(list) {
    return list.map(function (v, i) { return sqResidOf(list, i); });
  }
  function auxSlopeOf(list) {
    var sxx = sxxOf(list);
    if (sxx <= 0) return 0;
    var e2 = sqResidListOf(list), mx = meanOf(list), me = meanOf(e2), t = 0, i;
    for (i = 0; i < list.length; i++) t += (list[i] - mx) * (e2[i] - me);
    return t / sxx;
  }
  function auxRsqOf(list) {
    var e2 = sqResidListOf(list);
    var mx = meanOf(list), me = meanOf(e2), cov = 0, vx = 0, ve = 0, i;
    for (i = 0; i < list.length; i++) {
      cov += (list[i] - mx) * (e2[i] - me);
      vx += (list[i] - mx) * (list[i] - mx);
      ve += (e2[i] - me) * (e2[i] - me);
    }
    if (vx <= 0 || ve <= 0) return 0;
    var r = cov / Math.sqrt(vx * ve);
    return r * r;
  }
  function bpOf(list) { return list.length * auxRsqOf(list); }
  function bpCritOf(list) { return 3.84; }
  function bpPOf(list) {
    if (sxxOf(list) <= 0) return 1;
    return 2 * (1 - normCdf(Math.sqrt(Math.max(0, bpOf(list)))));
  }
  function bpFOf(list) {
    var r2 = auxRsqOf(list);
    return r2 >= 1 ? 999 : (r2 / (1 - r2)) * (list.length - 2);
  }
  function bpMaxSqOf(list) {
    var m = 0, i;
    for (i = 0; i < list.length; i++) m = Math.max(m, sqResidOf(list, i));
    return m;
  }
  function bpMaxSqIndexOf(list) {
    var best = 0, bd = -1, i, d;
    for (i = 0; i < list.length; i++) {
      d = sqResidOf(list, i);
      if (d > bd) { bd = d; best = i; }
    }
    return best;
  }
  function bpMaxSqXOf(list) { return list[bpMaxSqIndexOf(list)]; }
  function bpSignificantOf(list) { return bpOf(list) > bpCritOf(list); }
  function residListOf(list) {
    return list.map(function (v, i) { return residOf(list, i); });
  }
  function residMomentOf(list, k) {
    var e = residListOf(list), t = 0, i;
    for (i = 0; i < e.length; i++) t += Math.pow(e[i], k);
    return t / e.length;
  }
  function jbSkewOf(list) {
    var m2 = residMomentOf(list, 2);
    if (sxxOf(list) <= 0 || m2 <= 0) return 0;
    return residMomentOf(list, 3) / Math.pow(m2, 1.5);
  }
  function jbKurtOf(list) {
    var m2 = residMomentOf(list, 2);
    if (sxxOf(list) <= 0 || m2 <= 0) return 0;
    return residMomentOf(list, 4) / (m2 * m2);
  }
  function jbExcessOf(list) { return jbKurtOf(list) - 3; }
  function jbOf(list) {
    if (sxxOf(list) <= 0) return 0;
    var sk = jbSkewOf(list), ex = jbExcessOf(list);
    return list.length / 6 * (sk * sk + ex * ex / 4);
  }
  function jbCritOf(list) { return 5.99; }
  function jbPOf(list) {
    if (sxxOf(list) <= 0) return 1;
    return Math.exp(-jbOf(list) / 2);
  }
  function jbMaxAbsOf(list) { return maxResidOf(list); }
  function jbMaxAbsIndexOf(list) {
    var best = 0, bd = -1, i, d;
    for (i = 0; i < list.length; i++) {
      d = Math.abs(residOf(list, i));
      if (d > bd) { bd = d; best = i; }
    }
    return best;
  }
  function jbMaxAbsXOf(list) { return list[jbMaxAbsIndexOf(list)]; }
  function jbSignificantOf(list) { return jbOf(list) > jbCritOf(list); }

  function icDistinctOf(list) {
    var seen = {}, c = 0, i;
    for (i = 0; i < list.length; i++) {
      if (!seen[list[i]]) { seen[list[i]] = 1; c++; }
    }
    return c;
  }
  function icValidOf(list) {
    return sxxOf(list) > 0 && icDistinctOf(list) >= 3 &&
      list.length >= 5;
  }
  function solveLin(A, b) {
    var k = b.length, i, j, r, p, f, t;
    var M = A.map(function (row, idx) { return row.concat([b[idx]]); });
    for (i = 0; i < k; i++) {
      p = i;
      for (r = i + 1; r < k; r++) {
        if (Math.abs(M[r][i]) > Math.abs(M[p][i])) p = r;
      }
      if (Math.abs(M[p][i]) < 1e-12) return null;
      t = M[i]; M[i] = M[p]; M[p] = t;
      for (r = 0; r < k; r++) {
        if (r === i) continue;
        f = M[r][i] / M[i][i];
        for (j = i; j <= k; j++) M[r][j] -= f * M[i][j];
      }
    }
    return M.map(function (row, idx) { return row[k] / row[idx]; });
  }
  function icSseQuadOf(list) {
    if (!icValidOf(list)) return sseOf(list);
    var y = yOf(list), mx = meanOf(list), i, j, r;
    var X = list.map(function (v) {
      var z = (v - mx) / 10;
      return [1, z, z * z];
    });
    var A = [], b = [];
    for (i = 0; i < 3; i++) {
      A.push([]);
      for (j = 0; j < 3; j++) {
        var t = 0;
        for (r = 0; r < list.length; r++) t += X[r][i] * X[r][j];
        A[i].push(t);
      }
      var u = 0;
      for (r = 0; r < list.length; r++) u += X[r][i] * y[r];
      b.push(u);
    }
    var beta = solveLin(A, b);
    if (!beta) return sseOf(list);
    var sse2 = 0;
    for (r = 0; r < list.length; r++) {
      var fit = beta[0] + beta[1] * X[r][1] + beta[2] * X[r][2];
      sse2 += (y[r] - fit) * (y[r] - fit);
    }
    return Math.min(sseOf(list), Math.max(0, sse2));
  }
  function icAicOf(list, sse, k) {
    var n = list.length;
    return n * Math.log(Math.max(sse, 1e-10) / n) + 2 * k;
  }
  function icBicOf(list, sse, k) {
    var n = list.length;
    return n * Math.log(Math.max(sse, 1e-10) / n) + k * Math.log(n);
  }
  function icAicLinOf(list) { return icAicOf(list, sseOf(list), 3); }
  function icAicQuadOf(list) { return icAicOf(list, icSseQuadOf(list), 4); }
  function icBicLinOf(list) { return icBicOf(list, sseOf(list), 3); }
  function icBicQuadOf(list) { return icBicOf(list, icSseQuadOf(list), 4); }
  function icDaicOf(list) { return icAicQuadOf(list) - icAicLinOf(list); }
  function icDbicOf(list) { return icBicQuadOf(list) - icBicLinOf(list); }
  function icDropOf(list) {
    return Math.max(0, sseOf(list) - icSseQuadOf(list));
  }
  function icDropPctOf(list) {
    var sse = sseOf(list);
    return sse > 0 ? icDropOf(list) / sse * 100 : 0;
  }
  function icRsqQuadOf(list) {
    var sst = sstOf(list);
    return sst > 0 ? 1 - icSseQuadOf(list) / sst : 0;
  }
  function icPickAicOf(list) {
    return icDaicOf(list) < 0 ? "曲線" : "直線";
  }
  function icPickBicOf(list) {
    return icDbicOf(list) < 0 ? "曲線" : "直線";
  }
  function icAgreeOf(list) {
    return icPickAicOf(list) === icPickBicOf(list);
  }
  function cpMseFullOf(list) {
    var n = list.length;
    return n > 3 ? icSseQuadOf(list) / (n - 3) : 0;
  }
  function cpLinOf(list) {
    var mse = cpMseFullOf(list);
    return mse > 0 ? sseOf(list) / mse - list.length + 4 : 0;
  }
  function cpQuadOf(list) { return 3; }
  function cpGapLinOf(list) { return cpLinOf(list) - 2; }
  function cpGapQuadOf(list) { return cpQuadOf(list) - 3; }
  function cpDiffOf(list) { return cpQuadOf(list) - cpLinOf(list); }
  function cpPickOf(list) {
    return cpLinOf(list) <= cpQuadOf(list) ? "直線" : "曲線";
  }
  function fpeOf(list, sse, k) {
    var n = list.length;
    return n > k ? (sse / n) * ((n + k) / (n - k)) : 0;
  }
  function fpeLinOf(list) { return fpeOf(list, sseOf(list), 2); }
  function fpeQuadOf(list) { return fpeOf(list, icSseQuadOf(list), 3); }
  function fpeGapLinOf(list) {
    var n = list.length;
    return n > 2 ? (n + 2) / (n - 2) : 0;
  }
  function fpeGapQuadOf(list) {
    var n = list.length;
    return n > 3 ? (n + 3) / (n - 3) : 0;
  }
  function fpeDiffOf(list) { return fpeQuadOf(list) - fpeLinOf(list); }
  function fpePickOf(list) {
    return fpeQuadOf(list) < fpeLinOf(list) ? "曲線" : "直線";
  }
  function ebicChooseOf(kk) {
    /* 課堂版固定 10 個候選係數位置：C(10,2)=45、C(10,3)=120 */
    return kk === 3 ? 120 : 45;
  }
  function ebicPenOf(list) {
    return Math.log(list.length) +
      2 * Math.log(ebicChooseOf(3) / ebicChooseOf(2));
  }
  function ebicOf(list, sse, k) {
    var n = list.length, kk = k - 1;
    return n * Math.log(Math.max(sse, 1e-10) / n) +
      kk * Math.log(n) + 2 * Math.log(ebicChooseOf(kk));
  }
  function ebicLinOf(list) { return ebicOf(list, sseOf(list), 3); }
  function ebicQuadOf(list) { return ebicOf(list, icSseQuadOf(list), 4); }
  function ebicDiffOf(list) { return ebicQuadOf(list) - ebicLinOf(list); }
  function ebicPickOf(list) {
    return ebicQuadOf(list) < ebicLinOf(list) ? "曲線" : "直線";
  }
  function lrtLamOf(list) {
    /* 似然比檢定 LRT：Λ＝個數×ln（直線殘差
       平方和／曲線殘差平方和），是兩個模型
       最大似然比取 ln 再乘 2 的課堂版寫法；
       Λ 越大，曲線的似然贏直線越多。 */
    var q = icSseQuadOf(list), lin = sseOf(list);
    if (lin <= 1e-10) return 0;
    if (q <= 1e-10) return 999;
    return Math.max(0, list.length * Math.log(lin / q));
  }
  function lrtCritOf(list) {
    /* 多用 1 個係數，最大值自由度 1，
       5% 臨界值固定約 3.84。 */
    return 3.84;
  }
  function lrtPOf(list) {
    var lam = lrtLamOf(list);
    if (!isFinite(lam)) return 1;
    return Math.max(0, Math.min(1,
      2 * (1 - normCdf(Math.sqrt(Math.max(0, lam))))));
  }
  function lrtSigOf(list) { return lrtLamOf(list) > lrtCritOf(list); }
  function lrtPickOf(list) {
    return lrtSigOf(list) ? "曲線" : "直線";
  }
  function waldFitOf(list) {
    /* Wald 檢定：曲線模型 y＝a＋b×z＋c×z²
       （z＝（x－平均 x）／10），彎曲係數 c
       的標準誤來自完整模型的 MSE 乘上
       （X'X）反矩陣右下角；W＝（c／標準誤）²。
       c 離 0 越多個標準誤，彎曲越不像巧合。 */
    if (!icValidOf(list)) return [0, 0];
    var y = yOf(list), mx = meanOf(list), i, j, r;
    var X = list.map(function (v) {
      var z = (v - mx) / 10;
      return [1, z, z * z];
    });
    var A = [], b = [];
    for (i = 0; i < 3; i++) {
      A.push([]);
      for (j = 0; j < 3; j++) {
        var t = 0;
        for (r = 0; r < list.length; r++) t += X[r][i] * X[r][j];
        A[i].push(t);
      }
      var u = 0;
      for (r = 0; r < list.length; r++) u += X[r][i] * y[r];
      b.push(u);
    }
    var beta = solveLin(A, b);
    var invCol = solveLin(A, [0, 0, 1]);
    if (!beta || !invCol) return [0, 0];
    var mseQ = icSseQuadOf(list) / Math.max(1, list.length - 3);
    var se = Math.sqrt(Math.max(0, mseQ * invCol[2]));
    return [beta[2], se];
  }
  function waldCoefOf(list) { return waldFitOf(list)[0]; }
  function waldSeOf(list) { return waldFitOf(list)[1]; }
  function waldWOf(list) {
    var f = waldFitOf(list);
    if (f[1] <= 1e-12) return Math.abs(f[0]) > 1e-12 ? 999 : 0;
    var t = f[0] / f[1];
    return t * t;
  }
  function waldCritOf(list) {
    /* 只檢定 1 個彎曲係數，最大值自由度 1，
       5% 臨界值固定約 3.84。 */
    return 3.84;
  }
  function waldPOf(list) {
    var w = waldWOf(list);
    if (!isFinite(w)) return 1;
    return Math.max(0, Math.min(1,
      2 * (1 - normCdf(Math.sqrt(Math.max(0, w))))));
  }
  function waldSigOf(list) { return waldWOf(list) > waldCritOf(list); }
  function waldPickOf(list) {
    return waldSigOf(list) ? "曲線" : "直線";
  }
  function chowSplitOf(list) {
    /* 切點固定在中間：前段 ceil(個數/2)
       個、後段其餘個，事先定好不挑。 */
    return Math.ceil(list.length / 2);
  }
  function chowSegFitOf(list, from, to) {
    var y = yOf(list), n = to - from, i, mx = 0, my = 0, sxx = 0, sxy = 0;
    for (i = from; i < to; i++) { mx += list[i]; my += y[i]; }
    mx /= n; my /= n;
    for (i = from; i < to; i++) {
      sxx += (list[i] - mx) * (list[i] - mx);
      sxy += (list[i] - mx) * (y[i] - my);
    }
    var b = sxx > 0 ? sxy / sxx : 0;
    return [my - b * mx, b];
  }
  function chowSegSseOf(list, from, to) {
    var y = yOf(list), f = chowSegFitOf(list, from, to), i, ss = 0, r;
    for (i = from; i < to; i++) {
      r = y[i] - (f[0] + f[1] * list[i]); ss += r * r;
    }
    return ss;
  }
  function chowSepOf(list) {
    var k = chowSplitOf(list);
    return chowSegSseOf(list, 0, k) + chowSegSseOf(list, k, list.length);
  }
  function chowValidOf(list) {
    var k = chowSplitOf(list), i, a = false, b = false;
    for (i = 1; i < k; i++) if (list[i] !== list[0]) a = true;
    for (i = k + 1; i < list.length; i++) if (list[i] !== list[k]) b = true;
    return a && b && list.length >= 5;
  }
  function chowDropOf(list) {
    /* 兩段線比一條線少掉的殘差平方和。 */
    return Math.max(0, sseOf(list) - chowSepOf(list));
  }
  function chowDropPctOf(list) {
    var lin = sseOf(list);
    return lin > 1e-10 ? chowDropOf(list) / lin * 100 : 0;
  }
  function chowFOf(list) {
    /* F＝((一條線－兩段線)/2)/(兩段線/(個數-4))；
       分子自由度 2（多一條線多 2 個係數）。 */
    var sep = chowSepOf(list);
    if (!chowValidOf(list) || sep <= 1e-10) return 0;
    return (chowDropOf(list) / 2) / (sep / (list.length - 4));
  }
  function chowCritOf(list) {
    /* F(2, 個數-4) 的 5% 臨界值。 */
    var table = { 1: 199.5, 2: 19, 3: 9.55 };
    return table[list.length - 4] || 9.55;
  }
  function chowPOf(list) {
    var f = chowFOf(list), df2 = list.length - 4;
    if (!isFinite(f) || df2 <= 0) return 1;
    return Math.max(0, Math.min(1,
      betai(df2 / 2, 1, df2 / (df2 + 2 * f))));
  }
  function chowSigOf(list) { return chowFOf(list) > chowCritOf(list); }
  function chowPickOf(list) {
    return chowSigOf(list) ? "兩段線" : "一條線";
  }
  function whiteAuxRsqOf(list) {
    /* White 檢定輔助迴歸：殘差平方對
       x 和 x 的平方（用置中縮放的 z 和
       z 的平方，R² 不受影響），R² 是殘差
       大小被 x 與 x² 說明的比例。 */
    var n = list.length, mx = meanOf(list), i, j, r;
    var u = [], X = [];
    for (i = 0; i < n; i++) {
      var e = residOf(list, i), z = (list[i] - mx) / 10;
      u.push(e * e); X.push([1, z, z * z]);
    }
    var A = [], bb = [];
    for (i = 0; i < 3; i++) {
      A.push([]);
      for (j = 0; j < 3; j++) {
        var t = 0;
        for (r = 0; r < n; r++) t += X[r][i] * X[r][j];
        A[i].push(t);
      }
      var s = 0;
      for (r = 0; r < n; r++) s += X[r][i] * u[r];
      bb.push(s);
    }
    var beta = solveLin(A, bb);
    if (!beta) return 0;
    var mu = meanOf(u), sse = 0, sst = 0;
    for (r = 0; r < n; r++) {
      var fit = beta[0] + beta[1] * X[r][1] + beta[2] * X[r][2];
      sse += (u[r] - fit) * (u[r] - fit);
      sst += (u[r] - mu) * (u[r] - mu);
    }
    if (sst <= 1e-12) return 0;
    return Math.max(0, Math.min(1, 1 - sse / sst));
  }
  function whiteValidOf(list) {
    return list.length >= 5 && icDistinctOf(list) >= 3 &&
      sseOf(list) > 1e-10;
  }
  function whiteLmOf(list) {
    /* LM＝個數×輔助迴歸 R²。 */
    return whiteValidOf(list) ?
      list.length * whiteAuxRsqOf(list) : 0;
  }
  function whiteCritOf(list) { return 5.99; }
  function whitePOf(list) {
    /* 最大值自由度 2 的 p 值＝exp(-LM/2)。 */
    return Math.max(0, Math.min(1,
      Math.exp(-whiteLmOf(list) / 2)));
  }
  function whiteSigOf(list) {
    return whiteLmOf(list) > whiteCritOf(list);
  }
  function whitePickOf(list) {
    return whiteSigOf(list) ? "異質變異" : "同質變異";
  }
  function bgAuxFitOf(list) {
    /* Breusch-Godfrey 輔助迴歸：殘差
       e_i 對常數、x_i（置中縮放的 z）
       和上一個殘差 e_{i-1}，i 從第二
       個開始；回傳係數，算不出來回
       null。 */
    var n = list.length, mx = meanOf(list), i, j, r;
    var u = [], X = [];
    for (i = 1; i < n; i++) {
      u.push(residOf(list, i));
      X.push([1, (list[i] - mx) / 10, residOf(list, i - 1)]);
    }
    var A = [], bb = [];
    for (i = 0; i < 3; i++) {
      A.push([]);
      for (j = 0; j < 3; j++) {
        var t = 0;
        for (r = 0; r < u.length; r++) t += X[r][i] * X[r][j];
        A[i].push(t);
      }
      var sm = 0;
      for (r = 0; r < u.length; r++) sm += X[r][i] * u[r];
      bb.push(sm);
    }
    return solveLin(A, bb);
  }
  function bgAuxRsqOf(list) {
    /* 輔助迴歸 R²：殘差被 x 和上一個
       殘差說明的比例。 */
    var beta = bgAuxFitOf(list);
    if (!beta) return 0;
    var n = list.length, mx = meanOf(list), i;
    var u = [], sse = 0, sst = 0;
    for (i = 1; i < n; i++) u.push(residOf(list, i));
    var mu = meanOf(u);
    for (i = 1; i < n; i++) {
      var fit = beta[0] + beta[1] * ((list[i] - mx) / 10) +
        beta[2] * residOf(list, i - 1);
      sse += (residOf(list, i) - fit) * (residOf(list, i) - fit);
      sst += (residOf(list, i) - mu) * (residOf(list, i) - mu);
    }
    if (sst <= 1e-12) return 0;
    return Math.max(0, Math.min(1, 1 - sse / sst));
  }
  function bgLagCoefOf(list) {
    var beta = bgAuxFitOf(list);
    return beta ? beta[2] : 0;
  }
  function bgValidOf(list) {
    return list.length >= 5 && icDistinctOf(list) >= 3 &&
      sseOf(list) > 1e-10 && bgAuxFitOf(list) != null;
  }
  function bgLmOf(list) {
    /* LM＝(個數-1)×輔助迴歸 R²，第一
       個殘差沒有上一個，所以少一個。 */
    return bgValidOf(list) ?
      (list.length - 1) * bgAuxRsqOf(list) : 0;
  }
  function bgCritOf(list) { return 3.84; }
  function bgPOf(list) {
    /* 最大值自由度 1 的 p 值。 */
    return Math.max(0, Math.min(1,
      2 * (1 - normCdf(Math.sqrt(Math.max(0, bgLmOf(list)))))));
  }
  function bgSigOf(list) { return bgLmOf(list) > bgCritOf(list); }
  function bgPickOf(list) {
    return bgSigOf(list) ? "有自我相關" : "無自我相關";
  }
  function normInv(p) {
    /* 反常態累積（Acklam 近似），把名次
       名次檢定備用。 */
    var a = [-3.969683028665376e+01, 2.209460984245205e+02,
      -2.759285984469534e+02, 1.383577518672690e+02,
      -3.066479806614716e+01, 2.506628277459239e+00];
    var b = [-5.447609879822406e+01, 1.615858368580409e+02,
      -1.556989798598866e+02, 6.680131188771972e+01,
      -1.328068155288572e+01];
    var c = [-7.784894002430293e-03, -3.223964580411365e-01,
      -2.400758277161838e+00, -2.549732539343734e+00,
      4.374664141464968e+00, 2.938163982698783e+00];
    var d = [7.784695709041462e-03, 3.224671290700398e-01,
      2.445134137142996e+00, 3.754408661907416e+00];
    var plow = 0.02425, phigh = 1 - plow, q, r;
    if (p < plow) {
      q = Math.sqrt(-2 * Math.log(p));
      return (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q +
        c[4]) * q + c[5]) /
        ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1);
    }
    if (p > phigh) {
      q = Math.sqrt(-2 * Math.log(1 - p));
      return -(((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q +
        c[4]) * q + c[5]) /
        ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1);
    }
    q = p - 0.5; r = q * q;
    return (((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r +
      a[4]) * r + a[5]) * q /
      (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r +
      b[4]) * r + 1);
  }
  function quantileOf(vals, q) {
    var s = sorted(vals);
    if (!s.length) return 0;
    var pos = (s.length - 1) * q;
    var lo = Math.floor(pos), hi = Math.ceil(pos);
    return s[lo] + (s[hi] - s[lo]) * (pos - lo);
  }
  function sepScaleOf(vals) {
    /* 七分位距：這組殘差排好後，
       七分之六位置 P85.7 減七分之一位置 P14.3（線性內插），
       只看中間七分之五有多寬。只看組
       內散布，不受兩組位置差影響，
       同組一起平移七分位距不變；兩
       端各七分之一不算，比四分位距
       寬一點，個數很少時
       P14.3、P85.7 只由少數殘差
       內插決定、位置靠近兩端。 */
    if (vals.length < 2) return { g: 0, pairs: vals.length };
    return { g: quantileOf(vals, 6 / 7) - quantileOf(vals, 1 / 7),
      pairs: vals.length };
  }
  function sepStatOf(all, labels) {
    /* 組內 七分位距比 R：高半的
       七分位距 除以低半的 七分位距。R＝1
       兩組散布一樣寬，大於 1 高半
       較散，小於 1 低半較散。偏離
       用 |ln R|，這樣 R 和 1/R
       （寬窄互換）偏離一樣大。 */
    var low = [], high = [], i;
    for (i = 0; i < all.length; i++) {
      if (labels[i]) high.push(all[i]); else low.push(all[i]);
    }
    var gl = sepScaleOf(low), gh = sepScaleOf(high);
    var ratio = gl.g > 0 ? gh.g / gl.g : 0;
    return { e: ratio,
      cross: ratio > 0 ? Math.abs(Math.log(ratio)) : 0,
      withinLow: gl.g, withinHigh: gh.g,
      avgDist: gl.pairs + gh.pairs };
  }
  function sepGroupsOf(list) {
    /* 依 x 分低半與高半（奇數個時
       中間那個算低半），各算組內
       標準差（離組內平均的平方偏差開根號），
       比值 R＝高半／低半。p 不用
       近似：把殘差重新分到低半／
       高半的所有組合都數一遍（個數
       最多 7 個、組合很少），p 是
       |ln R| 大到這種程度或更大的
       組合比例，期望值是這些組合
       R 的平均。 */
    var pairs = list.map(function (v, i) {
      return { x: v, r: residOf(list, i) };
    }).sort(function (p, q) { return p.x - q.x; });
    var k = Math.ceil(list.length / 2);
    var low = pairs.slice(0, k).map(function (p) { return p.r; });
    var high = pairs.slice(k).map(function (p) { return p.r; });
    var all = pairs.map(function (p) { return p.r; });
    var labels = all.map(function (_, i) { return i < k ? 0 : 1; });
    var cur = sepStatOf(all, labels);
    var n = list.length, m = high.length;
    var total = 0, le = 0, sumE = 0, mask, j, cnt, lab, bad = 0;
    for (mask = 0; mask < (1 << n); mask++) {
      cnt = 0; lab = [];
      for (j = 0; j < n; j++) {
        if (mask & (1 << j)) { cnt++; lab.push(1); }
        else lab.push(0);
      }
      if (cnt !== m || m === 0) continue;
      var st = sepStatOf(all, lab);
      if (!(st.e > 0) || !isFinite(st.e)) { bad++; continue; }
      total++; sumE += st.e;
      if (st.cross >= cur.cross - 1e-12) le++;
    }
    var seq = low.map(function (r) { return { r: r, g: 0 }; })
      .concat(high.map(function (r) { return { r: r, g: 1 }; }))
      .sort(function (p, q) { return (p.r - q.r) || (p.g - q.g); });
    var seqText = seq.map(function (x) {
      return x.g ? "高" : "低";
    }).join("");
    return { low: low, high: high, dLow: low, dHigh: high,
      e: cur.e, cross: cur.cross, avgDist: cur.avgDist,
      withinLow: cur.withinLow, withinHigh: cur.withinHigh,
      mu: total ? sumE / total : 0, bad: bad,
      p: total ? le / total : 1,
      seqText: seqText, w: cur.e, d: cur.e, zLoc: cur.e,
      zScale: 0, rho: 0 };
  }
  function sepEOf(list) {
    /* R：高半七分位距 除以
       低半的，1 是散布一樣寬，
       大於 1 高半較散、小於 1
       低半較散。 */
    return sepGroupsOf(list).e;
  }
  function sepValidOf(list) {
    var g = sepGroupsOf(list);
    return list.length >= 5 && icDistinctOf(list) >= 3 &&
      sseOf(list) > 1e-10 && g.bad === 0 &&
      g.withinLow > 1e-12 && g.withinHigh > 1e-12 &&
      (Math.max.apply(null, g.dLow.concat(g.dHigh)) -
        Math.min.apply(null, g.dLow.concat(g.dHigh)) > 1e-12);
  }
  function sepWithinOf(list) {
    /* 低半七分位距：
       低半殘差散布有多寬。 */
    return sepGroupsOf(list).withinLow;
  }
  function sepCrossOf(list) {
    /* 偏離 |ln R|：不管哪邊較散，
       散布比離 1 有多遠（對數尺度，
       R 和 1/R 偏離一樣大）。 */
    return sepGroupsOf(list).cross;
  }
  function sepPOf(list) {
    /* p 是精確比例：所有重新分組
       組合裡，|ln R| 大到這種程度
       或更大的比例。 */
    return Math.max(0.001, Math.min(1, sepGroupsOf(list).p));
  }
  function sepSigOf(list) {
    return sepPOf(list) < 0.05;
  }
  function sepPickOf(list) {
    return sepSigOf(list) ? "散布明顯不同" : "散布差不多";
  }
  function covrOf(list, i) {
    var n = list.length, h = levOf(list, i), mse = mseOf(list);
    if (sxxOf(list) <= 0 || n <= 3 || mse <= 0 || h >= 1) return 0;
    var r = residOf(list, i);
    var delMse = ((n - 2) * mse - r * r / (1 - h)) / (n - 3);
    if (delMse < 0) delMse = 0;
    var ratio = delMse / mse;
    return ratio * ratio / (1 - h);
  }
  function covrMaxOf(list) {
    var m = 0, i;
    for (i = 0; i < list.length; i++) m = Math.max(m, covrOf(list, i));
    return m;
  }
  function covrMinOf(list) {
    var m = Infinity, i;
    for (i = 0; i < list.length; i++) m = Math.min(m, covrOf(list, i));
    return isFinite(m) ? m : 0;
  }
  function covrDevOf(list, i) { return Math.abs(covrOf(list, i) - 1); }
  function covrMaxDevOf(list) {
    var m = 0, i;
    for (i = 0; i < list.length; i++) m = Math.max(m, covrDevOf(list, i));
    return m;
  }
  function covrMaxDevIndexOf(list) {
    var best = 0, bd = -1, i, d;
    for (i = 0; i < list.length; i++) {
      d = covrDevOf(list, i);
      if (d > bd) { bd = d; best = i; }
    }
    return best;
  }
  function covrMaxDevXOf(list) { return list[covrMaxDevIndexOf(list)]; }
  function covrAtMaxDevOf(list) { return covrOf(list, covrMaxDevIndexOf(list)); }
  function covrThrDevOf(list) { return 6 / list.length; }
  function covrUpperOf(list) { return 1 + covrThrDevOf(list); }
  function covrLowerOf(list) { return Math.max(0, 1 - covrThrDevOf(list)); }
  function covrHOf(list) { return levOf(list, covrMaxDevIndexOf(list)); }
  function covrResidAbsOf(list) {
    return Math.abs(residOf(list, covrMaxDevIndexOf(list)));
  }
  function covrStudAbsOf(list) {
    return Math.abs(studOf(list, covrMaxDevIndexOf(list)));
  }
  function lowerOf(list) { return meanOf(list) - marginOf(list); }
  function upperOf(list) { return meanOf(list) + marginOf(list); }
  function widthOf(list) { return upperOf(list) - lowerOf(list); }
  function ciWidthOf(list) { return 2 * 1.96 * seOf(list); }
  function zLowerOf(list) { return meanOf(list) - zMarginOf(list); }
  function zUpperOf(list) { return meanOf(list) + zMarginOf(list); }
  function zWidthOf(list) { return zUpperOf(list) - zLowerOf(list); }
  function containsFive(list) {
    return lowerOf(list) <= 5 && 5 <= upperOf(list);
  }
  function nearestGapOf(list) {
    if (containsFive(list)) return 0;
    return 5 < lowerOf(list) ? lowerOf(list) - 5 : 5 - upperOf(list);
  }
  function meanadOf(list) {
    var m = meanOf(list);
    return list.reduce(function (a, b) {
      return a + Math.abs(b - m);
    }, 0) / list.length;
  }
  function directionOf(list) {
    if (stdOf(list) <= 0) {
      return "上面的數字全部一樣、沒有變化，迴歸線和七分位距比都算不出來，先把數字改得不一樣";
    }
    if (!sepValidOf(list)) {
      return "不同的 x 少於 3 種、殘差全部一樣、或某種分組下中間七分之五殘差擠成一點到七分位距為 0，七分位距比算不出來，先把數字改成至少 3 種不同的 x、讓殘差有變化";
    }
    var g = sepGroupsOf(list);
    if (!sepSigOf(list)) {
      return "七分位距比選散布差不多：比值 R 約 " + fmt2(g.e) + "（偏離 |ln R| 約 " + fmt2(g.cross) + "、低半七分位距約 " + fmt2(g.withinLow) + "、高半七分位距約 " + fmt2(g.withinHigh) + "、組內殘差總數約 " + fmt2(g.avgDist) + "、混排順序 " + g.seqText + "、隨機分組期望 R 約 " + fmt2(g.mu) + "），p 約 " + fmt2(sepPOf(list)) + " 大於 0.05，低半與高半殘差的散布寬窄沒有明顯差別";
    }
    return "七分位距比選散布明顯不同：比值 R 約 " + fmt2(g.e) + "（偏離 |ln R| 約 " + fmt2(g.cross) + "、低半七分位距約 " + fmt2(g.withinLow) + "、高半七分位距約 " + fmt2(g.withinHigh) + "、組內殘差總數約 " + fmt2(g.avgDist) + "、混排順序 " + g.seqText + "、隨機分組期望 R 約 " + fmt2(g.mu) + "），p 約 " + fmt2(sepPOf(list)) + " 小於 0.05，這麼大的散布比不尋常，兩組殘差寬窄明顯不同";
  }
  function rangeOf(list) { return maxOf(list) - minOf(list); }
  function fmt2(v) { return String(Math.round(v * 100) / 100); }
  function listText(list) { return list.join("、"); }
  function mainText(list) {
    if (!sepValidOf(list)) {
      return "七分位距比算不出來（" + directionOf(list) + "）";
    }
    var g = sepGroupsOf(list);
    return "比值 R 約 " + fmt2(sepEOf(list)) + "" +
      "、偏離 |ln R| 約 " + fmt2(sepCrossOf(list)) +
      "、p 約 " + fmt2(sepPOf(list)) +
      "（低半七分位距約 " + fmt2(g.withinLow) + "" +
      "、高半七分位距約 " + fmt2(g.withinHigh) + "" +
      "、隨機分組期望 R 約 " + fmt2(g.mu) + "" +
      "，p 小於 0.05 才說兩組散布明顯不同" +
      "，選" + sepPickOf(list) + "）";
  }
  function fullText(list) {
    return "資料 " + listText(list) + "，最小 " +
      fmt2(minOf(list)) + "，最大 " + fmt2(maxOf(list)) +
      "，總和 " + fmt2(sumOf(list)) +
      "，算術平均約 " + fmt2(meanOf(list)) +
      "，中位數約 " + fmt2(medianOf(list)) +
      "，標準差約 " + fmt2(stdOf(list)) +
      "，標準誤約 " + fmt2(seOf(list)) +
      "，假設平均 5，平均數減假設平均約 " + fmt2(diffOf(list)) +
      "，檢定統計量約 " + fmt2(zOf(list)) +
      "，p 值約 " + fmt2(pOf(list)) +
      "，效果量約 " + fmt2(dOf(list)) +
      "，檢定力約 " + fmt2(powerOf(list)) +
      "，樣本標準差約 " + fmt2(sampSdOf(list)) +
      "，樣本標準誤約 " + fmt2(sampSeOf(list)) +
      "，t 臨界值約 " + fmt2(tcritOf(list)) +
      "，邊際誤差約 " + fmt2(marginOf(list)) +
      "（" + directionOf(list) + "）" +
      "，用 1.96 算的邊際誤差約 " + fmt2(zMarginOf(list)) +
      "，母體標準差約 " + fmt2(stdOf(list)) +
      "，樣本變異數約 " + fmt2(sampVarOf(list)) +
      "，t 檢定統計量約 " + fmt2(lowerOf(list)) +
      " 到 " + fmt2(upperOf(list)) +
      "（" + directionOf(list) + "）" +
      "，區間寬度約 " + fmt2(widthOf(list)) +
      "，用 1.96 算的區間約 " + fmt2(zLowerOf(list)) +
      " 到 " + fmt2(zUpperOf(list)) +
      "，寬度約 " + fmt2(zWidthOf(list)) +
      "，5 離區間最近端約 " + fmt2(nearestGapOf(list)) +
      "，t 檢定統計量約 " + fmt2(tOf(list)) +
      "，絕對值約 " + fmt2(absTOf(list)) +
      "，離 t 臨界值還差約 " + fmt2(gapToCritOf(list)) +
      "（" + directionOf(list) + "）" +
      "，t 檢定 p 值約 " + fmt2(tpOf(list)) +
      "，單尾 p 值約 " + fmt2(corrFnOf(list)) +
      "，自由度 " + dfOf(list) + "，個數 " + list.length +
      "，全距 " + fmt2(rangeOf(list)) +
      "，第一型錯誤 α 約 " + fmt2(alphaOf(list)) +
      "，信心水準約 " + fmt2(confOf(list)) +
      "，假設平均 5 成立時做 20 次檢定約誤判 " + fmt2(false20Of(list)) + " 次" +
      "，做 100 次約誤判 " + fmt2(false100Of(list)) + " 次" +
      "，p 值減 α 約 " + fmt2(pMinusAlphaOf(list)) +
      "，第二型錯誤 β 約 " + fmt2(betaOf(list)) +
      "，檢定力約 " + fmt2(tPowerOf(list)) +
      "，假設真的平均就是目前平均時做 20 次檢定約漏掉 " + fmt2(miss20Of(list)) + " 次" +
      "，做 100 次約漏掉 " + fmt2(miss100Of(list)) + " 次" +
      "，非中心參數 δ 約 " + fmt2(deltaOf(list)) +
      "，下臨界平均數約 " + fmt2(critLowOf(list)) +
      "，上臨界平均數約 " + fmt2(critHighOf(list)) +
      "，離最近門檻約 " + fmt2(gapOf(list)) +
      "，用 1.96 算的臨界平均數約 " + fmt2(zCritLowOf(list)) +
      " 到 " + fmt2(zCritHighOf(list)) +
      "，單尾 t 臨界值約 " + fmt2(oneTcritOf(list)) +
      "，單尾邊際誤差約 " + fmt2(oneMarginOf(list)) +
      "，單尾上門檻約 " + fmt2(oneCritHighOf(list)) +
      "，比雙尾上門檻低約 " + fmt2(savingOf(list)) +
      "，單尾 p 值約 " + fmt2(onePOf(list)) +
      "，離單尾上門檻約 " + fmt2(oneGapOf(list)) +
      "，配對的 y 是 " + listText(yOf(list)) +
      "，y 的平均約 " + fmt2(meanYOf(list)) +
      "，共變異數約 " + fmt2(covOf(list)) +
      "，相關係數 r 約 " + fmt2(corrOf(list)) +
      "，r 的平方約 " + fmt2(rsqOf(list)) +
      "，趨勢線斜率約 " + fmt2(slopeOf(list)) +
      "，趨勢線截距約 " + fmt2(interceptOf(list)) +
      "，x 是 10 時預測 y 約 " + fmt2(pred10Of(list)) +
      "，最大殘差絕對值約 " + fmt2(maxResidOf(list)) +
      "，殘差平方和約 " + fmt2(sseOf(list)) +
      "，RMSE 約 " + fmt2(rmseOf(list)) +
      "，殘差標準差約 " + fmt2(residSdOf(list)) +
      "，迴歸自由度 " + regDfOf(list) +
      "，迴歸 t 臨界值約 " + fmt2(regTcritOf(list)) +
      "，x 是 10 的預測區間約 " + fmt2(piLowOf(list)) +
      " 到 " + fmt2(piHighOf(list)) +
      "，預測區間半寬約 " + fmt2(piHalfOf(list)) +
      "，預測區間寬度約 " + fmt2(piWidthOf(list)) +
      "，平均 y 的信賴區間約 " + fmt2(ciLowOf(list)) +
      " 到 " + fmt2(ciHighOf(list)) +
      "，平均信賴區間半寬約 " + fmt2(ciHalfOf(list)) +
      "，預測區間約為平均信賴區間的 " + fmt2(piRatioOf(list)) + " 倍寬" +
      "，斜率標準誤約 " + fmt2(slopeSeOf(list)) +
      "，斜率 t 值約 " + fmt2(slopeTOf(list)) +
      "，斜率 p 值約 " + fmt2(slopePOf(list)) +
      "，斜率信賴區間半寬約 " + fmt2(slopeHalfOf(list)) +
      "，斜率信賴區間約 " + fmt2(slopeLowOf(list)) +
      " 到 " + fmt2(slopeHighOf(list)) +
      "，y 的總變化 SST 約 " + fmt2(sstOf(list)) +
      "，迴歸線說明的 SSR 約 " + fmt2(ssrOf(list)) +
      "，平均說明量 MSR 約 " + fmt2(msrOf(list)) +
      "，剩下沒說明的平均量 MSE 約 " + fmt2(mseOf(list)) +
      "，迴歸 F 值約 " + fmt2(fStatOf(list)) +
      "，卡方臨界值約 " + fmt2(fCritOf(list)) +
      "，迴歸 F 檢定 p 值約 " + fmt2(fPOf(list)) +
      "，決定係數 R² 約 " + fmt2(rsqOf(list)) +
      "，迴歸線說明了 y 總變化的約 " + fmt2(explainedPctOf(list)) + "%" +
      "，剩下沒說明的比例約 " + fmt2(unexplainedOf(list)) +
      "（約 " + fmt2(unexplainedPctOf(list)) + "%）" +
      "，調整後 R² 約 " + fmt2(adjRsqOf(list)) +
      "，殘差標準誤 s 約 " + fmt2(rseOf(list)) +
      "，點離迴歸線的典型距離約 " + fmt2(rseOf(list)) +
      "，平均絕對殘差約 " + fmt2(meanAbsResidOf(list)) +
      "，最大槓桿值約 " + fmt2(levMaxOf(list)) +
      "（在 x 是 " + levMaxXOf(list) + " 的點）" +
      "，最小槓桿值約 " + fmt2(levMinOf(list)) +
      "，槓桿值總和約 " + fmt2(levSumOf(list)) +
      "，平均槓桿值約 " + fmt2(levAvgOf(list)) +
      "，高槓桿門檻約 " + fmt2(levThrOf(list)) +
      "，最大庫克距離約 " + fmt2(studMaxOf(list)) +
      "（在 x 是 " + studMaxXOf(list) + " 的點）" +
      "，庫克距離篩選門檻約 " + fmt2(studThrOf(list)) +
      "，最有影響那個點的槓桿值約 " + fmt2(studHOf(list)) +
      "，它的殘差絕對值約 " + fmt2(studResidAbsOf(list)) +
      "，它的標準化殘差絕對值約 " + fmt2(studStdAbsOf(list)) +
      "，最大學生化殘差絕對值約 " + fmt2(studMaxAbsOf(list)) +
      "（在 x 是 " + studMaxXOf(list) + " 的點）" +
      "，學生化殘差 t 臨界值約 " + fmt2(studCritOf(list)) +
      "，它的殘差絕對值約 " + fmt2(studResidAbsOf(list)) +
      "，它的標準化殘差絕對值約 " + fmt2(studStdAbsOf2(list)) +
      "，學生化殘差 p 值約 " + fmt2(studPOf(list)) +
      "，最大 DFBETAS 絕對值約 " + fmt2(dfbMaxAbsOf(list)) +
      "（在 x 是 " + dfbMaxXOf(list) + " 的點，帶正負號約 " +
      fmt2(dfbSignedOf(list)) + "）" +
      "，DFBETAS 門檻約 " + fmt2(dfbThrOf(list)) +
      "，最能拉動斜率那個點的槓桿值約 " + fmt2(dfbHOf(list)) +
      "，它的殘差絕對值約 " + fmt2(dfbResidAbsOf(list)) +
      "，它的學生化殘差絕對值約 " + fmt2(dfbStudAbsOf(list)) +
      "，拿掉它後斜率約 " + fmt2(dfbSlopeWithoutOf(list)) +
      "，斜率改變約 " + fmt2(dfbSlopeDiffOf(list)) +
      "，PRESS 約 " + fmt2(pressOf(list)) +
      "，預測 R² 約 " + fmt2(predRsqOf(list)) +
      "，PRESS 約是 SSE 的 " + fmt2(pressRatioOf(list)) + " 倍" +
      "，PRESS 的 RMSE 約 " + fmt2(pressRmseOf(list)) +
      "，最大刪除殘差絕對值約 " + fmt2(pressMaxDelAbsOf(list)) +
      "（在 x 是 " + pressMaxDelXOf(list) + " 的點）" +
      "，Durbin-Watson 約 " + fmt2(dwOf(list)) +
      "，相鄰殘差差的平方和約 " + fmt2(dwNumOf(list)) +
      "，殘差平方和 SSE 約 " + fmt2(sseOf(list)) +
      "，一階自我相關約 " + fmt2(dwR1Of(list)) +
      "，DW 離 2 的距離約 " + fmt2(dwDev2Of(list)) +
      "，相鄰殘差最大跳動約 " + fmt2(dwMaxJumpOf(list)) +
      "（在 x 是 " + dwMaxJumpXOf(list) + " 的點）" +
      "，Breusch-Pagan 約 " + fmt2(bpOf(list)) +
      "，輔助迴歸 R² 約 " + fmt2(auxRsqOf(list)) +
      "，輔助迴歸斜率約 " + fmt2(auxSlopeOf(list)) +
      "，t 臨界值約 " + fmt2(bpCritOf(list)) +
      "，BP p 值約 " + fmt2(bpPOf(list)) +
      "，BP 的 F 版本約 " + fmt2(bpFOf(list)) +
      "，最大殘差平方約 " + fmt2(bpMaxSqOf(list)) +
      "（在 x 是 " + bpMaxSqXOf(list) + " 的點）" +
      "，Jarque-Bera 約 " + fmt2(jbOf(list)) +
      "，殘差偏態約 " + fmt2(jbSkewOf(list)) +
      "，殘差峰度約 " + fmt2(jbKurtOf(list)) +
      "，超額峰度約 " + fmt2(jbExcessOf(list)) +
      "，t 臨界值約 " + fmt2(jbCritOf(list)) +
      "，JB p 值約 " + fmt2(jbPOf(list)) +
      "，最大殘差絕對值約 " + fmt2(jbMaxAbsOf(list)) +
      "（在 x 是 " + jbMaxAbsXOf(list) + " 的點）" +
      "，直線 Cp 約 " + fmt2(cpLinOf(list)) +
      "，曲線 Cp 約 " + fmt2(cpQuadOf(list)) +
      "，直線 Cp 減參數個數 2 約 " + fmt2(cpGapLinOf(list)) +
      "，曲線 Cp 減參數個數 3 約 " + fmt2(cpGapQuadOf(list)) +
      "，完整模型 MSE 約 " + fmt2(cpMseFullOf(list)) +
      "，曲線殘差平方和約 " + fmt2(icSseQuadOf(list)) +
      "，下降約 " + fmt2(icDropOf(list)) +
      "（約 " + fmt2(icDropPctOf(list)) + "%）" +
      "，曲線 R² 約 " + fmt2(icRsqQuadOf(list)) +
      "，直線 FPE 約 " + fmt2(fpeLinOf(list)) +
      "，曲線 FPE 約 " + fmt2(fpeQuadOf(list)) +
      "，FPE 選" + fpePickOf(list) +
      "，似然比 Λ 約 " + fmt2(lrtLamOf(list)) +
      "，t 臨界值約 " + fmt2(lrtCritOf(list)) +
      "，p 約 " + fmt2(lrtPOf(list)) +
      "，似然比選" + lrtPickOf(list) +
      "，彎曲係數約 " + fmt2(waldCoefOf(list)) +
      "，彎曲係數標準誤約 " + fmt2(waldSeOf(list)) +
      "，Wald W 約 " + fmt2(waldWOf(list)) +
      "，t 臨界值約 " + fmt2(waldCritOf(list)) +
      "，Wald p 約 " + fmt2(waldPOf(list)) +
      "，Wald 選" + waldPickOf(list) +
      "，兩段線殘差平方和約 " + fmt2(chowSepOf(list)) +
      "，少約 " + fmt2(chowDropOf(list)) +
      "（約 " + fmt2(chowDropPctOf(list)) + "%）" +
      "，Chow F 約 " + fmt2(chowFOf(list)) +
      "，卡方臨界值約 " + fmt2(chowCritOf(list)) +
      "，Chow p 約 " + fmt2(chowPOf(list)) +
      "，Chow 選" + chowPickOf(list) +
      "，White 輔助迴歸 R² 約 " + fmt2(whiteAuxRsqOf(list)) +
      "，White |t| 約 " + fmt2(whiteLmOf(list)) +
      "，t 臨界值約 " + fmt2(whiteCritOf(list)) +
      "，White p 約 " + fmt2(whitePOf(list)) +
      "，White 選" + whitePickOf(list) +
      "，Breusch-Godfrey 輔助迴歸 R² 約 " + fmt2(bgAuxRsqOf(list)) +
      "，上一個殘差係數約 " + fmt2(bgLagCoefOf(list)) +
      "，Breusch-Godfrey |t| 約 " + fmt2(bgLmOf(list)) +
      "，t 臨界值約 " + fmt2(bgCritOf(list)) +
      "，Breusch-Godfrey p 約 " + fmt2(bgPOf(list)) +
      "，Breusch-Godfrey 選" + bgPickOf(list) +
      "，七分位距比 R 約 " + fmt2(sepEOf(list)) +
      "，低半七分位距約 " + fmt2(sepWithinOf(list)) +
      "，高半七分位距約 " + fmt2(sepGroupsOf(list).withinHigh) +
      "，隨機分組期望 R 約 " + fmt2(sepGroupsOf(list).mu) +
      "，偏離 |ln R| 約 " + fmt2(sepCrossOf(list)) +
      "，七分位距比 p 約 " + fmt2(sepPOf(list)) +
      "，七分位距比選" + sepPickOf(list) +
      "，直線 EBIC 約 " + fmt2(ebicLinOf(list)) +
      "，曲線 EBIC 約 " + fmt2(ebicQuadOf(list)) +
      "，不同的 x 有 " + icDistinctOf(list) + " 種" +
      "（" + directionOf(list) + "）";
  }
  function kindAnswer(kind, list) {
    if (kind === "sepdev") return fmt2(sepCrossOf(list));
    if (kind === "sepp") return fmt2(sepPOf(list));
    if (kind === "seplow") return fmt2(sepWithinOf(list));
    return fmt2(sepEOf(list));
  }
  function validQuiz(kind, list) {
    return sepValidOf(list) && stdOf(list) > 0.5 &&
      Math.abs(sepPOf(list) - 0.05) > 0.01 &&
      sepEOf(list) > 0.05 && sepWithinOf(list) > 0.01 &&
      sepCrossOf(list) > 0.01 && sseOf(list) > 0.01;
  }
  function validOption(str) {
    return /^-?\d+(\.\d+)?$/.test(str);
  }
  function cleanOptions(raw, ans) {
    if (!raw || typeof raw.length !== "number" ||
        raw.length !== 4) return [];
    var out = [], i, str;
    for (i = 0; i < 4; i++) {
      str = String(raw[i]);
      if (!validOption(str) || out.indexOf(str) >= 0) return [];
      out.push(str);
    }
    return out.indexOf(String(ans)) >= 0 ? out : [];
  }
  var DEF = [2, 5, 6, 7, 20];
  function clean(raw) {
    var out = { list: DEF.slice(),
      quizKind: null, quizList: null, quizOptions: [],
      quizDone: false, quizRight: false,
      total: 0, correct: 0, streak: 0, best: 0 };
    if (!raw || typeof raw !== "object") return out;
    out.list = cleanList(raw.list, DEF);
    if (raw.quizKind != null && raw.quizList != null) {
      var kind = cleanKind(raw.quizKind);
      var ql = cleanList(raw.quizList, []);
      var opts = cleanOptions(raw.quizOptions, kindAnswer(kind, ql));
      if (ql.length >= 5 && opts.length === 4 && validQuiz(kind, ql)) {
        out.quizKind = kind; out.quizList = ql; out.quizOptions = opts;
      }
    }
    out.quizDone = raw.quizDone === true && out.quizKind != null;
    out.quizRight = raw.quizRight === true && out.quizDone;
    out.total = clampInt(raw.total, 0, 9999, 0);
    out.correct = Math.min(out.total, clampInt(raw.correct, 0, 9999, 0));
    out.streak = Math.min(out.correct, clampInt(raw.streak, 0, 9999, 0));
    out.best = Math.max(out.streak,
      Math.min(out.correct, clampInt(raw.best, 0, 9999, 0)));
    return out;
  }
  var state = load();
  function load() {
    if (dnt()) return clean(null);
    try {
      return clean(JSON.parse(window.localStorage.getItem(STORE_KEY)));
    } catch (e) { return clean(null); }
  }
  function save() {
    if (dnt()) return;
    try {
      window.localStorage.setItem(STORE_KEY, JSON.stringify(state));
    } catch (e) { /* 存不了只在本次有效 */ }
  }
  function show(msg) {
    if (!notice) {
      notice = document.createElement("div");
      notice.className = "homepage48-notice homepage280-notice";
      notice.setAttribute("role", "status");
      notice.setAttribute("aria-live", "polite");
      document.body.appendChild(notice);
    }
    notice.textContent = msg;
    notice.hidden = false;
    clearTimeout(noticeTimer);
    noticeTimer = setTimeout(function () { notice.hidden = true; }, 4600);
  }
  function isOpen() { return !!(overlay && !overlay.hidden); }
  function quizActive() { return state.quizKind != null && !state.quizDone; }
  function shownList() {
    return state.quizKind != null ? state.quizList : state.list;
  }
  function scoreText() {
    return "練習成績：答對 " + state.correct + "／" + state.total +
      " 題，連續答對 " + state.streak + " 題，最佳連續 " +
      state.best + " 題";
  }
  function detailText() {
    var list = shownList();
    if (!sepValidOf(list)) {
      return fullText(list) + "。" + scoreText() + "。";
    }
    var g = sepGroupsOf(list);
    return fullText(list) + "。七分位距比問的是：依 x 分低半與高半，各算七分位距散布（組內殘差排好後 P85.7 減 P14.3，只看中間七分之五），高半除以低半的比值 R 是不是離 1 很遠；R＝1 是散布一樣寬，大於 1 高半較散、小於 1 低半較散，p 小於 0.05 才說散布明顯不同。" +
      "比值 R 約 " + fmt2(g.e) + "（偏離 |ln R| 約 " + fmt2(g.cross) + "、低半七分位距約 " + fmt2(g.withinLow) + "、高半七分位距約 " + fmt2(g.withinHigh) + "、組內殘差總數約 " + fmt2(g.avgDist) + "、混排順序 " + g.seqText + "、隨機分組期望 R 約 " + fmt2(g.mu) + "），p 約 " + fmt2(sepPOf(list)) + "，" + directionOf(list) + "。" +
      "和四分位距比的差別是：那個只看中間一半（第三四分位數減第一四分位數）；這個只看中間七分之五、比四分位距寬一點，資訊多一點但穩健性低一點。和五分位距／六分位距比的差別是：那兩個只看中間六成到三分之二（P80 減 P20、P83.3 減 P16.7）；這個看中間七分之五、寬一點，資訊多一點但穩健性低一點。和八分位距／十分位距比的差別是：那兩個看中間七成五到八成（P87.5 減 P12.5、P90 減 P10）、更靠近兩端；這個兩端各七分之一不算、比那兩個穩健一點。和百分位距／九成五百分位距／九成八百分位距比的差別是：那幾個看中間九成到九成八、幾乎看完整段、最容易被兩端拉動；這個兩端各七分之一不算、穩健得多。和標準差比的差別是：那個每個殘差離平均的偏差平方平均再開根號、超大殘差權重最大；這個只看中間七分之五的寬度，兩端各七分之一不算、比標準差穩健得多。和平均絕對偏差比（AAD 估計）的差別是：那個把離中心的絕對偏差全部平均、每個都算；這個只用 P14.3、P85.7 兩個位置。和極差比的差別是：那個只看最大減最小、完全被兩端決定；這個把兩端各七分之一切掉、不被單一極端完全決定。和配對距離中位數比（Shamos 估計）的差別是：那個把組內兩兩距離排好取中位數；這個只看排序後七分之一與七分之六兩個位置。和中位數絕對偏差比（MAD 估計）的差別是：那個取離中位數中心偏差的中位數；這個取中間七分之五的兩端相減，比四分位距寬一點、穩健性低一點，但資訊多一點。和雙中位數散布比（Sn 估計）的差別是：那個每個殘差先算它到同組距離的中位數、再取中位數；這個直接看排序位置。和穩健散布比（Qn 估計）的差別是：那個只取組內距離排好後第 k 小的一對；這個看中間七分之五寬度。和組內配對距離比（Gini 平均差）的差別是：那個把組內每一對距離全部平均；這個兩端各七分之一不算。和位移估計（Hodges-Lehmann）的差別是：那個取跨組配對差的中位數問典型位置，這個算組內七分位距問散布寬窄；兩組一起平移時七分位距完全不變，所以位置差不會冒充散布差。" +
      "和相對效應（Brunner-Munzel）／Rosenbaum 的差別是：那兩個看誰大誰小或跑出範圍的個數；這個算組內七分位距。" +
      "和最小生成樹／最近鄰的差別是：那兩個只看相鄰或最近的那一個；這個只看組內七分之一與七分之六兩個位置，不用選鄰居。" +
      "和 MMD／能量距離的差別是：那幾個把跨組距離也算進去、位置和形狀混在一起；這個只用組內兩個七分位位置，專問寬窄，但也因此看不到位置和形狀的其他差別。" +
      "和 BWS／Anderson-Darling／Watson U²／Cramér-von Mises／Kuiper／Kolmogorov-Smirnov 的差別是：那些看名次或累積比例階梯的整體差距；這個只問散布比，形狀不同但寬窄一樣時 R 仍可能是 1。" +
      "和 Terry-Hoeffding／van der Waerden／Wilcoxon／Savage／中位數檢定的差別是：那幾個用名次分數問位置，這個直接算組內七分位距。" +
      "和 Lepage／Cucconi／Neuhäuser／Klotz／Mood／Conover／Fligner-Killeen／Ansari-Bradley／Siegel-Tukey 的差別是：那些用名次或名次分數問散布，這個只用實際七分位位置，超大殘差影響很小。" +
      "和 Bartlett／Levene／Goldfeld-Quandt 的差別是：Bartlett 比變異數、Goldfeld-Quandt 比兩組殘差平方和，都用平方、超大殘差拉得最兇；Levene 算離中心絕對偏差再做變異數分析的 F 檢定，每個殘差都算；這個把兩組七分位距相除成比值 R、再用所有重新分組組合精確算 p，不假設常態。" +
      "和 Wald-Wolfowitz 連串／Moses 極端反應的差別是：連串數低高交錯段數，Moses 只看高半名次跨度，這個算組內七分位距。" +
      "和 Breusch-Pagan／White／Glejser／Park 的差別是：那幾個用輔助迴歸看殘差隨 x 連續改變，這個只分低高兩組，組內 x 的差別就用不到了。" +
      "個數很少時每組只有 2 到 4 個殘差，P14.3、P85.7 只由少數殘差內插決定、位置靠近兩端、結果一格一格跳，p 常常到不了 0.05，p 在 0.05 附近不要太認真；不同的 x 少於 3 種、殘差全部一樣、或某種分組下中間七分之五擠成一點到七分位距為 0 就算不出來。" +
      scoreText() + "。";
  }
  function quizText() {
    if (state.quizKind == null) return "";
    var q = {
      sepr: "比值 R 約是多少？（高半七分位距除以低半七分位距，1 代表散布一樣寬，大於 1 代表高半較散）",
      sepdev: "偏離 |ln R| 約是多少？（不管哪邊較散，散布比離 1 有多遠）",
      sepp: "p 值約是多少？（所有重新分組組合裡 |ln R| 大到這種程度或更大的比例，小於 0.05 代表散布比大得不尋常）",
      seplow: "低半七分位距約是多少？（低半殘差排好後 P85.7 減 P14.3）"
    }[state.quizKind];
    if (state.quizDone) {
      q += state.quizRight ? " 答對了！" :
        " 正確答案是 " + kindAnswer(state.quizKind, state.quizList) + "。";
    }
    return q;
  }
  function hideAnswer() { return quizActive(); }
  function svgEl(name, attrs, text) {
    var el = document.createElementNS ?
      document.createElementNS("http://www.w3.org/2000/svg", name) :
      document.createElement(name);
    for (var k in attrs) el.setAttribute(k, attrs[k]);
    if (text != null) el.textContent = text;
    return el;
  }
  function renderStage() {
    stageEl.textContent = "";
    var list = shownList(), hide = hideAnswer(), y = yOf(list);
    function X(v) { return 52 + Math.max(0, Math.min(20, v)) * 21.5; }
    function Y(v) { return 150 - Math.max(0, Math.min(10, v)) * 12; }
    function lab(kind, value) {
      return hide && state.quizKind === kind ? "?" : fmt2(value);
    }
    var svg = svgEl("svg", { "class": "homepage280-svg",
      viewBox: "0 0 520 190", role: "img",
      "aria-label": hide ? "資料 x " + listText(list) + "，配對 y " + listText(y) + "，答案先藏起來" :
        "七分位距比散布圖：" + fullText(list) });
    svg.appendChild(svgEl("line", { x1: X(0), y1: Y(0), x2: X(20), y2: Y(0),
      "class": "homepage280-axis" }));
    svg.appendChild(svgEl("line", { x1: X(0), y1: Y(0), x2: X(0), y2: Y(10),
      "class": "homepage280-axis" }));
    [0, 5, 10, 15, 20].forEach(function (v) {
      svg.appendChild(svgEl("line", { x1: X(v), y1: Y(0) - 5, x2: X(v), y2: Y(0) + 5,
        "class": "homepage280-axis" }));
      svg.appendChild(svgEl("text", { x: X(v), y: Y(0) + 22,
        "class": "homepage280-term-index" }, String(v)));
    });
    [0, 5, 10].forEach(function (v) {
      svg.appendChild(svgEl("text", { x: X(0) - 12, y: Y(v) + 4,
        "class": "homepage280-term-index" }, String(v)));
    });
    svg.appendChild(svgEl("text", { x: X(20), y: Y(0) + 38,
      "class": "homepage280-unit-label" }, "x"));
    svg.appendChild(svgEl("text", { x: X(0) - 24, y: Y(10) - 6,
      "class": "homepage280-unit-label" }, "y"));
    /* 迴歸線（超出圖面截斷）、平均虛線與斜率為 0 的水平線 */
    var b = slopeOf(list), a0 = interceptOf(list);
    svg.appendChild(svgEl("line", { x1: X(0), y1: Y(a0), x2: X(20),
      y2: Y(a0 + b * 20), "class": "homepage280-fence" }));
    svg.appendChild(svgEl("line", { x1: X(meanOf(list)), y1: Y(0),
      x2: X(meanOf(list)), y2: Y(10), "class": "homepage280-whisker" }));
    svg.appendChild(svgEl("line", { x1: X(0), y1: Y(meanYOf(list)),
      x2: X(20), y2: Y(meanYOf(list)), "class": "homepage280-whisker" }));
    svg.appendChild(svgEl("line", { x1: X(0), y1: Y(meanYOf(list)),
      x2: X(20), y2: Y(meanYOf(list)),
      "class": "homepage280-median-line" }));
    svg.appendChild(svgEl("text", { x: X(17), y: Y(meanYOf(list)) - 8,
      "class": "homepage280-out-label" }, "平均 y 水平線（斜率 0）"));
    svg.appendChild(svgEl("text", { x: X(3), y: Y(fittedOf(list, 3)) - 10,
      "class": "homepage280-out-label" },
      "迴歸線 R " + (hide ? "?" : fmt2(sepEOf(list)))));
    /* 七分位距示意：|ln R| 越大
       代表兩組散布寬窄差越多，
       結論用文字呈現 */
    svg.appendChild(svgEl("text", { x: X(14), y: Y(1) - 8,
      "class": "homepage280-out-label" },
      hide ? "散布明顯不同嗎？" :
        "七分位距比選" + sepPickOf(list)));
    /* 配對資料點與殘差線 */
    list.forEach(function (v, i) {
      svg.appendChild(svgEl("line", { x1: X(v), y1: Y(y[i]),
        x2: X(v), y2: Y(fittedOf(list, v)),
        "class": "homepage280-whisker" }));
      svg.appendChild(svgEl("circle", { cx: X(v), cy: Y(y[i]), r: 9,
        "class": v === maxOf(list) || v === minOf(list) ?
          "homepage280-point-out" : "homepage280-point" }));
      svg.appendChild(svgEl("text", { x: X(v), y: Y(y[i]) + 4,
        "class": "homepage280-point-num" }, String(v)));
      svg.appendChild(svgEl("text", { x: X(v), y: Y(y[i]) - 14,
        "class": "homepage280-out-label" }, "y=" + y[i]));
    });
    var marks = [
      ["R", lab("sepr", sepEOf(list)), 4],
      ["偏離 |ln R|", lab("sepdev", sepCrossOf(list)), 10],
      ["p 值", lab("sepp", sepPOf(list)), 16]
    ];
    marks.forEach(function (m) {
      svg.appendChild(svgEl("text", { x: X(m[2]), y: 14,
        "class": "homepage280-unit-label" }, m[0]));
      svg.appendChild(svgEl("text", { x: X(m[2]), y: 32,
        "class": m[1] === "?" ? "homepage280-unknown-label" :
          "homepage280-term-value" }, m[1]));
    });
    stageEl.appendChild(svg);
  }
  function render() {
    if (!overlay) return;
    var list = shownList(), hide = hideAnswer();
    bigEl.textContent = hide ? "資料：" + listText(list) :
      mainText(list);
    renderStage();
    gridEl.textContent = "";
    if (state.quizKind != null) {
      state.quizOptions.forEach(function (opt) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "homepage280-cell" +
          (state.quizDone &&
           opt === kindAnswer(state.quizKind, state.quizList) ?
           " homepage280-cell-answer" : "");
        b.textContent = opt;
        b.setAttribute("aria-label", "選答案 " + opt);
        b.addEventListener("click", function () { pick(opt); });
        gridEl.appendChild(b);
      });
    } else {
      list.forEach(function (v, i) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "homepage280-cell";
        b.textContent = String(v);
        b.setAttribute("aria-label",
          "第 " + (i + 1) + " 個數字 " + v + "，點一下加一，超過 20 回到 0");
        b.addEventListener("click", function () { bump(i); });
        gridEl.appendChild(b);
      });
    }
    infoEl.textContent = hide ?
      "七分位距比問的是：依 x 分低半與高半，各算七分位距散布（組內殘差排好後 P85.7 減 P14.3，只看中間七分之五），比值 R＝高半／低半是不是離 1 很遠，p 小於 0.05 才說散布明顯不同。" :
      "比值 R 約 " + fmt2(sepEOf(list)) +
      "（低半七分位距約 " + fmt2(sepGroupsOf(list).withinLow) + "、高半七分位距約 " + fmt2(sepGroupsOf(list).withinHigh) + "、組內殘差總數約 " + fmt2(sepGroupsOf(list).avgDist) + "、混排順序 " + sepGroupsOf(list).seqText + "、隨機分組期望 R 約 " + fmt2(sepGroupsOf(list).mu) + "）" +
      "；偏離 |ln R| 約 " + fmt2(sepCrossOf(list)) +
      "（p 約 " + fmt2(sepPOf(list)) + "），" + directionOf(list) + "。" +
      "公式：先算整條迴歸線的殘差，依 x 分低半與高半（奇數個時中間那個算低半）；每組把殘差排好，算七分之六位置 P85.7 減七分之一位置 P14.3（線性內插）得到七分位距，R＝高半七分位距／低半七分位距，偏離用 |ln R|，讓 R 和 1/R 一樣大。p 不用近似，把殘差重新分到低半／高半的所有組合都數一遍，p 是 |ln R| 大到這種程度或更大的組合比例，期望值是這些組合 R 的平均。" +
      "R 接近 1 代表兩組殘差散布一樣寬；R 大於 1 代表高半殘差跨得較開、散布較寬，小於 1 代表低半較寬。代價是只問寬窄、看不到位置和形狀差別，而且只看中間七分之五、資訊比四分位距多一點，個數很少時由少數殘差內插決定、結果一格一格跳；好處是兩端各七分之一不算、比八分位距穩健一點，超大殘差影響很小，不用算中心、兩組一起平移完全不影響，不會把位置差誤認成散布差。" +
      "和六分位距比的差別是那個只看中間三分之二、這個看中間七分之五、寬一點但穩健性低一點；和八分位距／十分位距比的差別是那兩個看中間七成五到八成、更靠近兩端，這個看中間七分之五、比那兩個穩健一點；和百分位距／九成五百分位距／九成八百分位距比的差別是那幾個幾乎看完整段、這個兩端各七分之一不算；和標準差比的差別是那個平方平均開根號、超大殘差權重最大，這個只看中間七分之五；和四分位距比的差別是那個只看中間一半（P75 減 P25），這個只看中間七分之五、比四分位距寬一點但穩健性低一點；和平均絕對偏差比（AAD 估計）的差別是那個把離中心的絕對偏差全部平均、每個都算，這個只用 P14.3、P85.7；和配對距離中位數比（Shamos 估計）的差別是那個把兩兩距離排好取中位數、這個看排序位置；和中位數絕對偏差比（MAD 估計）的差別是那個取偏差中位數、這個取中間七分之五兩端相減、比四分位距寬一點；和雙中位數散布比（Sn 估計）的差別是那個先算每個殘差的距離中位數再取中位數、這個直接看 P85.7 減 P14.3；和穩健散布比（Qn 估計）的差別是那個只取第 k 小的一對、這個看中間七分之五寬度；和組內配對距離比（Gini 平均差）的差別是那個把組內每一對距離全部平均、這個兩端各七分之一不算；和位移估計（Hodges-Lehmann）的差別是那個問典型位置、這個問散布；和相對效應（Brunner-Munzel）／Rosenbaum 的差別是那兩個數誰大誰小或極端個數；和最小生成樹／最近鄰的差別是那兩個只看相鄰或最近的；和 MMD／能量距離的差別是那幾個跨組距離也算、位置形狀混在一起；和 BWS／Anderson-Darling／Watson U²／Cramér-von Mises／Kuiper／Kolmogorov-Smirnov 的差別是那些看名次或累積比例階梯差距；和 Terry-Hoeffding／van der Waerden／Wilcoxon／Savage／中位數檢定的差別是那幾個用名次問位置；和 Lepage／Cucconi／Neuhäuser／Klotz／Mood／Conover／Fligner-Killeen／Ansari-Bradley／Siegel-Tukey 的差別是那幾個用名次問散布、這個用實際 P85.7 減 P14.3；和 Bartlett／Levene／Goldfeld-Quandt 的差別是 Bartlett 與 Goldfeld-Quandt 用平方、Levene 把偏差拿去做 F 檢定、這個直接比七分位距比值；和 Wald-Wolfowitz 連串／Moses 極端反應的差別是連串數交錯段數、Moses 只看高半名次跨度；" +
"個數很少時每組只有 2 到 4 個殘差，p 是精確比例但一格一格跳，常常到不了 0.05，p 在 0.05 附近不要太認真；不同的 x 少於 3 種、或殘差全部一樣就先改數字。";
    quizEl.textContent = quizText();
    scoreEl.textContent = scoreText() + "。";
    liveEl.textContent = detailText();
    if (clearBtn) {
      clearBtn.textContent = Date.now() < clearArmUntil ?
        "再按一次確定清除" : "清除成績";
    }
  }
  function bump(i) {
    if (state.quizKind != null) return;
    state.list[i] = state.list[i] >= 20 ? 0 : state.list[i] + 1;
    save(); render();
    show("第 " + (i + 1) + " 個數字改成 " + state.list[i] + "；" +
      fullText(state.list) + "。");
  }
  function addOne() {
    if (state.quizKind != null) return;
    if (state.list.length >= 7) {
      show("最多 7 個數字，已經滿了，保持不變。"); return;
    }
    state.list.push(5); save(); render();
    show("多加一個數字 5，現在 " + state.list.length + " 個；" +
      fullText(state.list) + "。");
  }
  function removeOne() {
    if (state.quizKind != null) return;
    if (state.list.length <= 5) {
      show("最少 5 個數字，不能再少，保持不變。"); return;
    }
    state.list.pop(); save(); render();
    show("少了一個數字，現在 " + state.list.length + " 個；" +
      fullText(state.list) + "。");
  }
  function randomList(kind) {
    var tries = 0, list, i, n;
    do {
      n = 5 + Math.floor(Math.random() * 2);
      list = [];
      for (i = 0; i < n; i++) {
        list.push(1 + Math.floor(Math.random() * 15));
      }
      tries++;
    } while (!validQuiz(kind, list) && tries < 200);
    if (!validQuiz(kind, list)) list = [2, 5, 6, 7, 20];
    return list;
  }
  function shuffle(arr) {
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = arr[i]; arr[i] = arr[j]; arr[j] = t;
    }
    return arr;
  }
  function makeOptions(kind, list) {
    var ans = kindAnswer(kind, list);
    var pool = [fmt2(sepEOf(list)), fmt2(sepCrossOf(list)), fmt2(sepPOf(list)), fmt2(sepWithinOf(list)), fmt2(sepGroupsOf(list).withinHigh), fmt2(sepGroupsOf(list).mu), fmt2(sepCrossOf(list)), fmt2(sepPOf(list)), fmt2(sepWithinOf(list)), fmt2(sepGroupsOf(list).withinHigh), fmt2(sepGroupsOf(list).mu), fmt2(bgLmOf(list)), fmt2(bgCritOf(list)), fmt2(bgPOf(list)), fmt2(bgAuxRsqOf(list)), fmt2(bgLagCoefOf(list)), fmt2(whiteLmOf(list)), fmt2(whiteCritOf(list)), fmt2(whitePOf(list)), fmt2(whiteAuxRsqOf(list)), fmt2(chowFOf(list)), fmt2(chowCritOf(list)), fmt2(chowPOf(list)), fmt2(chowDropOf(list)), fmt2(waldWOf(list)), fmt2(waldCritOf(list)), fmt2(waldPOf(list)), fmt2(waldCoefOf(list)), fmt2(waldSeOf(list)), fmt2(lrtLamOf(list)), fmt2(lrtCritOf(list)), fmt2(lrtPOf(list)), fmt2(lrtLamOf(list)), fmt2(ebicLinOf(list)), fmt2(ebicQuadOf(list)), fmt2(ebicPenOf(list)), fmt2(ebicDiffOf(list)), fmt2(icBicLinOf(list)), fmt2(icBicQuadOf(list)), fmt2(icDbicOf(list)), fmt2(fpeLinOf(list)), fmt2(fpeQuadOf(list)), fmt2(cpLinOf(list)), fmt2(cpQuadOf(list)), fmt2(cpGapLinOf(list)), fmt2(cpMseFullOf(list)), fmt2(cpDiffOf(list)), fmt2(icDaicOf(list)), fmt2(icDbicOf(list)), fmt2(icAicLinOf(list)), fmt2(icAicQuadOf(list)), fmt2(icBicLinOf(list)), fmt2(icBicQuadOf(list)), fmt2(icSseQuadOf(list)), fmt2(icDropOf(list)), fmt2(icRsqQuadOf(list)), fmt2(icDaicOf(list)), fmt2(icDbicOf(list)), fmt2(icSseQuadOf(list)), fmt2(icDropOf(list)), fmt2(icAicLinOf(list)), fmt2(icRsqQuadOf(list)), fmt2(icDropPctOf(list)), fmt2(jbOf(list)), fmt2(jbSkewOf(list)), fmt2(jbKurtOf(list)), fmt2(jbExcessOf(list)), fmt2(jbCritOf(list)), fmt2(jbPOf(list)), fmt2(jbMaxAbsOf(list)), fmt2(bpOf(list)), fmt2(auxRsqOf(list)), fmt2(bpPOf(list)), fmt2(bpMaxSqOf(list)), fmt2(bpCritOf(list)), fmt2(bpFOf(list)), fmt2(auxSlopeOf(list)), fmt2(dwOf(list)), fmt2(dwR1Of(list)), fmt2(dwNumOf(list)), fmt2(dwDev2Of(list)), fmt2(dwMaxJumpOf(list)), fmt2(2), fmt2(4), fmt2(-dwR1Of(list)), fmt2(covrMaxOf(list)), fmt2(covrMaxDevOf(list)), fmt2(pressOf(list)), fmt2(predRsqOf(list)), fmt2(pressRatioOf(list)), fmt2(pressRmseOf(list)), fmt2(pressMaxDelAbsOf(list)), fmt2(dfbMaxAbsOf(list)), fmt2(dfbThrOf(list)), fmt2(dfbHOf(list)), fmt2(dfbStudAbsOf(list)), fmt2(dfbSlopeWithoutOf(list)), fmt2(dfbSlopeDiffOf(list)), fmt2(dfbSignedOf(list)), fmt2(dfbResidAbsOf(list)), fmt2(studMaxAbsOf(list)), fmt2(studCritOf(list)), fmt2(studResidAbsOf(list)), fmt2(studPOf(list)), fmt2(studStdAbsOf2(list)), fmt2(2), fmt2(studMaxOf(list)), fmt2(studThrOf(list)), fmt2(studHOf(list)), fmt2(studStdAbsOf(list)), fmt2(levMaxOf(list)), fmt2(levMinOf(list)), fmt2(levAvgOf(list)), fmt2(levThrOf(list)), fmt2(levSumOf(list)), fmt2(1 / list.length), fmt2(rseOf(list)), fmt2(meanAbsResidOf(list)), fmt2(rsqOf(list)), fmt2(adjRsqOf(list)), fmt2(explainedPctOf(list)), fmt2(unexplainedOf(list)), fmt2(unexplainedPctOf(list)), fmt2(fStatOf(list)), fmt2(ssrOf(list)), fmt2(sstOf(list)), fmt2(fPOf(list)), fmt2(msrOf(list)), fmt2(mseOf(list)), fmt2(fCritOf(list)), fmt2(slopeTOf(list) * slopeTOf(list)), fmt2(slopeSeOf(list)), fmt2(slopeTOf(list)), fmt2(slopePOf(list)), fmt2(slopeHalfOf(list)), fmt2(slopeLowOf(list)), fmt2(slopeHighOf(list)), fmt2(-slopeTOf(list)), fmt2(piLowOf(list)), fmt2(piHighOf(list)), fmt2(piHalfOf(list)), fmt2(ciHalfOf(list)), fmt2(ciLowOf(list)), fmt2(ciHighOf(list)), fmt2(piWidthOf(list)), fmt2(piRatioOf(list)), fmt2(residSdOf(list)), fmt2(regTcritOf(list)), fmt2(pred10Of(list)), fmt2(maxResidOf(list)), fmt2(sseOf(list)), fmt2(rmseOf(list)), fmt2(fittedOf(list, 0)), fmt2(fittedOf(list, 20)), fmt2(corrOf(list)), fmt2(rsqOf(list)), fmt2(covOf(list)), fmt2(slopeOf(list)), fmt2(interceptOf(list)), fmt2(meanYOf(list)), fmt2(-corrOf(list)), fmt2(1), fmt2(-1), fmt2(0), fmt2(oneCritHighOf(list)), fmt2(onePOf(list)), fmt2(savingOf(list)), fmt2(oneTcritOf(list)), fmt2(oneMarginOf(list)), fmt2(oneGapOf(list)), fmt2(critHighOf(list)), fmt2(critLowOf(list)), fmt2(gapOf(list)), fmt2(zCritHighOf(list)), fmt2(zCritLowOf(list)), fmt2(betaOf(list)), fmt2(tPowerOf(list)), fmt2(miss20Of(list)), fmt2(miss100Of(list)), fmt2(deltaOf(list)), fmt2(alphaOf(list)), fmt2(confOf(list)), fmt2(false20Of(list)), fmt2(false100Of(list)), fmt2(pMinusAlphaOf(list)), fmt2(0.01), fmt2(0.1), fmt2(tpOf(list)), fmt2(corrFnOf(list)), fmt2(pOf(list)), fmt2(1 - tpOf(list)), fmt2(tOf(list)), fmt2(absTOf(list)), fmt2(gapToCritOf(list)), fmt2(zOf(list)), fmt2(marginOf(list)), fmt2(zMarginOf(list)), fmt2(sampSeOf(list)), fmt2(tcritOf(list)), fmt2(extraOf(list)), fmt2(1.96), fmt2(dfOf(list)), fmt2(list.length), fmt2(sampSdOf(list)), fmt2(sampVarOf(list)), fmt2(widthOf(list)), fmt2(ciWidthOf(list)), fmt2(widthOf(list) / 2), fmt2(zLowerOf(list)), fmt2(zUpperOf(list)), fmt2(zWidthOf(list)), fmt2(nearestGapOf(list)),
      fmt2(marginOf(list)), fmt2(lowerOf(list)), fmt2(upperOf(list)),
      fmt2(meanOf(list) - stdOf(list)), fmt2(meanOf(list) + stdOf(list)),
      fmt2(dOf(list)), fmt2(zOf(list)), fmt2(pOf(list)),
      fmt2(diffOf(list)), fmt2(meanOf(list)),
      fmt2(seOf(list)), fmt2(stdOf(list)),
      fmt2(medianOf(list)), fmt2(rangeOf(list)),
      fmt2(minOf(list)), fmt2(maxOf(list)),
      fmt2(Number(ans) + 1), fmt2(Number(ans) - 1),
      fmt2(Number(ans) + 2), fmt2(Number(ans) * 1.5)];
    var out = [ans], i;
    shuffle(pool);
    for (i = 0; i < pool.length && out.length < 4; i++) {
      if (validOption(pool[i]) && out.indexOf(pool[i]) < 0) {
        out.push(pool[i]);
      }
    }
    var extra = 2;
    while (out.length < 4) {
      var cand = fmt2((Number(ans) || 0) + extra);
      if (out.indexOf(cand) < 0) out.push(cand);
      extra++;
    }
    return shuffle(out);
  }
  var lastKind = null;
  function newQuiz() {
    var kinds = KINDS.filter(function (k) { return k !== lastKind; });
    var kind = kinds[Math.floor(Math.random() * kinds.length)];
    lastKind = kind;
    var list = randomList(kind), guard = 0;
    while (state.quizList &&
           listText(list) === listText(state.quizList) && guard++ < 20) {
      list = randomList(kind);
    }
    state.quizKind = kind; state.quizList = list;
    state.quizOptions = makeOptions(kind, list);
    state.quizDone = false; state.quizRight = false;
    save(); render();
    show("練習題：" + quizText() + "資料 " + listText(list) + "。");
  }
  function freeView() {
    state.quizKind = null; state.quizList = null;
    state.quizOptions = []; state.quizDone = false;
    state.quizRight = false;
    save(); render();
    show("自由看 七分位距比：" + fullText(state.list) + "。");
  }
  function pick(opt) {
    if (!quizActive()) {
      if (state.quizKind != null && state.quizDone) newQuiz();
      return;
    }
    checkAnswer(opt);
  }
  function checkAnswer(opt) {
    if (!quizActive()) return;
    opt = String(opt);
    if (state.quizOptions.indexOf(opt) < 0) {
      show("這個答案不在選項裡，不計分，請選上面四個答案之一。");
      return;
    }
    var ans = kindAnswer(state.quizKind, state.quizList);
    state.quizDone = true;
    state.quizRight = opt === ans;
    state.total++;
    if (state.quizRight) {
      state.correct++; state.streak++;
      if (state.streak > state.best) state.best = state.streak;
    } else state.streak = 0;
    save(); render();
    show(state.quizRight ? "答對了！" + fullText(state.quizList) + "。" :
      "答錯了，正確答案是 " + ans + "。" + fullText(state.quizList) + "。");
  }
  function copyResult() {
    var text = "課堂七分位距比：" + fullText(shownList()) + "。" +
      scoreText() + "。";
    function done(ok) {
      show(ok ? "已複製結果：" + text :
        "複製失敗，請自己抄下來：" + text);
    }
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(
          function () { done(true); }, function () { done(false); });
      } else done(false);
    } catch (e) { done(false); }
  }
  function clearScore() {
    if (!overlay) build();
    if (!isOpen()) open();
    if (Date.now() >= clearArmUntil) {
      clearArmUntil = Date.now() + 8000;
      render();
      show("確定要清除七分位距比練習成績嗎？8 秒內再按一次「清除成績」" +
        "才會清除，不按就自動取消。");
      setTimeout(function () {
        if (Date.now() >= clearArmUntil) render();
      }, 8100);
      return;
    }
    clearArmUntil = 0;
    state.total = 0; state.correct = 0;
    state.streak = 0; state.best = 0;
    save(); render();
    show("已清除七分位距比練習成績。");
  }
  function build() {
    overlay = document.createElement("div");
    overlay.className = "homepage280-overlay";
    overlay.hidden = true;
    panel = document.createElement("div");
    panel.className = "homepage280-panel";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-modal", "true");
    panel.setAttribute("aria-label",
      "課堂七分位距比：低 x 半與高 x 半殘差的散布誰比較寬，可改數字與出題練習");
    panel.tabIndex = -1;
    var head = document.createElement("p");
    head.className = "homepage280-head";
    head.textContent = "課堂七分位距比（Ctrl+Alt+F73 開關，Esc 關閉）";
    bigEl = document.createElement("p");
    bigEl.className = "homepage280-big";
    stageEl = document.createElement("div");
    stageEl.className = "homepage280-stage";
    var unit = document.createElement("p");
    unit.className = "homepage280-unit";
    unit.textContent = "上面的數字是 x、配好一組 y：粉紅點是 x 最小與最大兩端，線段是殘差；各算七分位距散布（組內殘差排好後 P85.7 減 P14.3，只看中間七分之五），比值 R＝高半／低半，|ln R| 大到 p 小於 0.05 才說兩組散布明顯不同。";
    gridEl = document.createElement("div");
    gridEl.className = "homepage280-grid";
    var tools = document.createElement("div");
    tools.className = "homepage280-tools";
    function tool(text, fn) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "homepage280-tool";
      b.textContent = text;
      b.addEventListener("click", fn);
      tools.appendChild(b);
      return b;
    }
    tool("隨機出題", function () { newQuiz(); });
    tool("自由看 七分位距比", function () { freeView(); });
    tool("加一個數字", function () { addOne(); });
    tool("減一個數字", function () { removeOne(); });
    infoEl = document.createElement("p");
    infoEl.className = "homepage280-info";
    quizEl = document.createElement("p");
    quizEl.className = "homepage280-quiz";
    quizEl.setAttribute("aria-hidden", "true");
    scoreEl = document.createElement("p");
    scoreEl.className = "homepage280-score";
    liveEl = document.createElement("p");
    liveEl.className = "homepage280-live";
    liveEl.setAttribute("aria-live", "polite");
    var foot = document.createElement("div");
    foot.className = "homepage280-foot";
    function btn(text, fn) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "homepage280-btn";
      b.textContent = text;
      b.addEventListener("click", fn);
      foot.appendChild(b);
      return b;
    }
    btn("複製結果", function () { copyResult(); });
    clearBtn = btn("清除成績", function () { clearScore(); });
    btn("關閉", function () { close(); });
    panel.appendChild(head);
    panel.appendChild(bigEl);
    panel.appendChild(stageEl);
    panel.appendChild(unit);
    panel.appendChild(gridEl);
    panel.appendChild(tools);
    panel.appendChild(infoEl);
    panel.appendChild(quizEl);
    panel.appendChild(scoreEl);
    panel.appendChild(liveEl);
    panel.appendChild(foot);
    overlay.appendChild(panel);
    overlay.addEventListener("click", function (e) {
      if (e.target === overlay) close();
    });
    document.body.appendChild(overlay);
  }
  function open() {
    if (!overlay) build();
    if (isOpen()) return true;
    lastFocus = document.activeElement;
    overlay.hidden = false;
    document.documentElement.classList.add("homepage280-open");
    render();
    if (panel.focus) {
      try { panel.focus({ preventScroll: true }); }
      catch (e) { panel.focus(); }
    }
    show("課堂七分位距比：" + detailText() + "Esc 關閉。");
    return true;
  }
  function close() {
    if (!isOpen()) return;
    overlay.hidden = true;
    document.documentElement.classList.remove("homepage280-open");
    if (lastFocus && lastFocus.focus) {
      try { lastFocus.focus({ preventScroll: true }); }
      catch (e) { lastFocus.focus(); }
    }
    show("已關閉七分位距比；Ctrl+Alt+F73 可再打開。");
  }
  function toggle(clearFirst) {
    if (clearFirst) {
      if (!overlay) build();
      if (!isOpen()) open();
      clearScore();
      return true;
    }
    if (isOpen()) { close(); return false; }
    return open();
  }
  window.__homepage280Sep = function (clearFirst) {
    return toggle(!!clearFirst);
  };
  window.__homepage280SepState = function () {
    var list = shownList();
    return {
      open: isOpen(), list: state.list.slice(),
      shownList: list.slice(),
      seText: fmt2(seOf(list)),
      diffText: fmt2(diffOf(list)),
      zText: fmt2(zOf(list)), pText: fmt2(pOf(list)), dText: fmt2(dOf(list)), powerText: fmt2(powerOf(list)), widthText: fmt2(widthOf(list)), lowerText: fmt2(lowerOf(list)), upperText: fmt2(upperOf(list)), marginText: fmt2(marginOf(list)), ciWidthText: fmt2(ciWidthOf(list)),
      medianText: fmt2(medianOf(list)),
      meanadText: fmt2(meanadOf(list)),
      meanText: fmt2(meanOf(list)), stdText: fmt2(stdOf(list)),
      sampSdText: fmt2(sampSdOf(list)), sampVarText: fmt2(sampVarOf(list)),
      dfText: String(dfOf(list)), tcritText: fmt2(tcritOf(list)), extraText: fmt2(extraOf(list)), sampSeText: fmt2(sampSeOf(list)), zMarginText: fmt2(zMarginOf(list)), countText: String(list.length),
      directionText: directionOf(list), corrText: fmt2(corrOf(list)), rsqText: fmt2(rsqOf(list)), covText: fmt2(covOf(list)), slopeText: fmt2(slopeOf(list)), interceptText: fmt2(interceptOf(list)), predText: fmt2(pred10Of(list)), maxResidText: fmt2(maxResidOf(list)), sseText: fmt2(sseOf(list)), rmseText: fmt2(rmseOf(list)), piLowText: fmt2(piLowOf(list)), piHighText: fmt2(piHighOf(list)), piHalfText: fmt2(piHalfOf(list)), ciHalfText: fmt2(ciHalfOf(list)), ciLowText: fmt2(ciLowOf(list)), ciHighText: fmt2(ciHighOf(list)), piWidthText: fmt2(piWidthOf(list)), piRatioText: fmt2(piRatioOf(list)), slopeSeText: fmt2(slopeSeOf(list)), slopeTText: fmt2(slopeTOf(list)), slopePText: fmt2(slopePOf(list)), slopeHalfText: fmt2(slopeHalfOf(list)), slopeLowText: fmt2(slopeLowOf(list)), slopeHighText: fmt2(slopeHighOf(list)), slopeSignificant: slopeSignificantOf(list), fStatText: fmt2(fStatOf(list)), ssrText: fmt2(ssrOf(list)), sstText: fmt2(sstOf(list)), msrText: fmt2(msrOf(list)), mseText: fmt2(mseOf(list)), fPText: fmt2(fPOf(list)), fCritText: fmt2(fCritOf(list)), fSignificant: fSignificantOf(list), adjRsqText: fmt2(adjRsqOf(list)), explainedPctText: fmt2(explainedPctOf(list)), unexplainedText: fmt2(unexplainedOf(list)), unexplainedPctText: fmt2(unexplainedPctOf(list)), residSdText: fmt2(residSdOf(list)), rseText: fmt2(rseOf(list)), meanAbsResidText: fmt2(meanAbsResidOf(list)), levMaxText: fmt2(levMaxOf(list)), levMinText: fmt2(levMinOf(list)), levSumText: fmt2(levSumOf(list)), levAvgText: fmt2(levAvgOf(list)), levThrText: fmt2(levThrOf(list)), levMaxXText: String(levMaxXOf(list)), studMaxText: fmt2(studMaxOf(list)), studThrText: fmt2(studThrOf(list)), studHText: fmt2(studHOf(list)), studResidAbsText: fmt2(studResidAbsOf(list)), studStdAbsText: fmt2(studStdAbsOf(list)), studMaxXText: String(studMaxXOf(list)), studMaxAbsText: fmt2(studMaxAbsOf(list)), studCritText: fmt2(studCritOf(list)), studResidAbsText: fmt2(studResidAbsOf(list)), studStdAbsText: fmt2(studStdAbsOf2(list)), studPText: fmt2(studPOf(list)), studMaxX2Text: String(studMaxXOf(list)), dfbMaxAbsText: fmt2(dfbMaxAbsOf(list)), dfbSignedText: fmt2(dfbSignedOf(list)), dfbThrText: fmt2(dfbThrOf(list)), dfbHText: fmt2(dfbHOf(list)), dfbResidAbsText: fmt2(dfbResidAbsOf(list)), dfbStudAbsText: fmt2(dfbStudAbsOf(list)), dfbSlopeWithoutText: fmt2(dfbSlopeWithoutOf(list)), dfbSlopeDiffText: fmt2(dfbSlopeDiffOf(list)), dfbMaxXText: String(dfbMaxXOf(list)), pressText: fmt2(pressOf(list)), predRsqText: fmt2(predRsqOf(list)), pressRatioText: fmt2(pressRatioOf(list)), pressRmseText: fmt2(pressRmseOf(list)), pressMaxDelAbsText: fmt2(pressMaxDelAbsOf(list)), pressMaxDelXText: String(pressMaxDelXOf(list)), covrMaxText: fmt2(covrMaxOf(list)), covrMinText: fmt2(covrMinOf(list)), covrMaxDevText: fmt2(covrMaxDevOf(list)), covrAtMaxDevText: fmt2(covrAtMaxDevOf(list)), covrThrDevText: fmt2(covrThrDevOf(list)), covrUpperText: fmt2(covrUpperOf(list)), covrLowerText: fmt2(covrLowerOf(list)), covrHText: fmt2(covrHOf(list)), covrResidAbsText: fmt2(covrResidAbsOf(list)), covrStudAbsText: fmt2(covrStudAbsOf(list)), covrMaxDevXText: String(covrMaxDevXOf(list)), dwText: fmt2(dwOf(list)), dwR1Text: fmt2(dwR1Of(list)), dwNumText: fmt2(dwNumOf(list)), dwDev2Text: fmt2(dwDev2Of(list)), dwMaxJumpText: fmt2(dwMaxJumpOf(list)), dwMaxJumpXText: String(dwMaxJumpXOf(list)), bpText: fmt2(bpOf(list)), auxRsqText: fmt2(auxRsqOf(list)), auxSlopeText: fmt2(auxSlopeOf(list)), bpCritText: fmt2(bpCritOf(list)), bpPText: fmt2(bpPOf(list)), bpFText: fmt2(bpFOf(list)), bpMaxSqText: fmt2(bpMaxSqOf(list)), bpMaxSqXText: String(bpMaxSqXOf(list)), bpSignificant: bpSignificantOf(list), jbText: fmt2(jbOf(list)), jbSkewText: fmt2(jbSkewOf(list)), jbKurtText: fmt2(jbKurtOf(list)), jbExcessText: fmt2(jbExcessOf(list)), jbCritText: fmt2(jbCritOf(list)), jbPText: fmt2(jbPOf(list)), jbMaxAbsText: fmt2(jbMaxAbsOf(list)), jbMaxAbsXText: String(jbMaxAbsXOf(list)), jbSignificant: jbSignificantOf(list), icDaicText: fmt2(icDaicOf(list)), icDbicText: fmt2(icDbicOf(list)), icSseQuadText: fmt2(icSseQuadOf(list)), icDropText: fmt2(icDropOf(list)), icDropPctText: fmt2(icDropPctOf(list)), icRsqQuadText: fmt2(icRsqQuadOf(list)), icAicLinText: fmt2(icAicLinOf(list)), icAicQuadText: fmt2(icAicQuadOf(list)), icBicLinText: fmt2(icBicLinOf(list)), icBicQuadText: fmt2(icBicQuadOf(list)), icPickAicText: icPickAicOf(list), icPickBicText: icPickBicOf(list), icAgree: icAgreeOf(list), cpLinText: fmt2(cpLinOf(list)), cpQuadText: fmt2(cpQuadOf(list)), cpGapLinText: fmt2(cpGapLinOf(list)), cpGapQuadText: fmt2(cpGapQuadOf(list)), cpMseFullText: fmt2(cpMseFullOf(list)), cpDiffText: fmt2(cpDiffOf(list)), cpPickText: cpPickOf(list), fpeLinText: fmt2(fpeLinOf(list)), fpeQuadText: fmt2(fpeQuadOf(list)), fpeGapLinText: fmt2(fpeGapLinOf(list)), fpeGapQuadText: fmt2(fpeGapQuadOf(list)), fpeDiffText: fmt2(fpeDiffOf(list)), fpePickText: fpePickOf(list), ebicLinText: fmt2(ebicLinOf(list)), ebicQuadText: fmt2(ebicQuadOf(list)), ebicPenText: fmt2(ebicPenOf(list)), ebicDiffText: fmt2(ebicDiffOf(list)), ebicPickText: ebicPickOf(list), lrtLamText: fmt2(lrtLamOf(list)), lrtCritText: fmt2(lrtCritOf(list)), lrtPText: fmt2(lrtPOf(list)), lrtSigText: lrtSigOf(list), lrtPickText: lrtPickOf(list), waldWText: fmt2(waldWOf(list)), waldCritText: fmt2(waldCritOf(list)), waldPText: fmt2(waldPOf(list)), waldCoefText: fmt2(waldCoefOf(list)), waldSeText: fmt2(waldSeOf(list)), waldSigText: waldSigOf(list), waldPickText: waldPickOf(list), chowFText: fmt2(chowFOf(list)), chowCritText: fmt2(chowCritOf(list)), chowPText: fmt2(chowPOf(list)), chowDropText: fmt2(chowDropOf(list)), chowSigText: chowSigOf(list), chowPickText: chowPickOf(list), whiteLmText: fmt2(whiteLmOf(list)), whiteCritText: fmt2(whiteCritOf(list)), whitePText: fmt2(whitePOf(list)), whiteRsqText: fmt2(whiteAuxRsqOf(list)), whiteSigText: whiteSigOf(list), whitePickText: whitePickOf(list), bgLmText: fmt2(bgLmOf(list)), bgCritText: fmt2(bgCritOf(list)), bgPText: fmt2(bgPOf(list)), bgRsqText: fmt2(bgAuxRsqOf(list)), bgLagCoefText: fmt2(bgLagCoefOf(list)), bgSigText: bgSigOf(list), bgPickText: bgPickOf(list), sepEText: fmt2(sepEOf(list)), sepCrossText: fmt2(sepCrossOf(list)), sepPText: fmt2(sepPOf(list)), sepWithinText: fmt2(sepWithinOf(list)), sepWithinHighText: fmt2(sepGroupsOf(list).withinHigh), sepMuText: fmt2(sepGroupsOf(list).mu), sepSigText: sepSigOf(list), sepPickText: sepPickOf(list), icDistinctText: String(icDistinctOf(list)), icValid: icValidOf(list), sxxText: fmt2(sxxOf(list)), regDfText: String(regDfOf(list)), regTcritText: fmt2(regTcritOf(list)), meanYText: fmt2(meanYOf(list)), yList: yOf(list), oneTcritText: fmt2(oneTcritOf(list)), oneMarginText: fmt2(oneMarginOf(list)), oneCritHighText: fmt2(oneCritHighOf(list)), savingText: fmt2(savingOf(list)), onePText: fmt2(onePOf(list)), oneGapText: fmt2(oneGapOf(list)), oneSignificant: oneSignificantOf(list), critLowText: fmt2(critLowOf(list)), critHighText: fmt2(critHighOf(list)), gapText: fmt2(gapOf(list)), zCritLowText: fmt2(zCritLowOf(list)), zCritHighText: fmt2(zCritHighOf(list)), insideCrit: insideCritOf(list), betaText: fmt2(betaOf(list)), tPowerText: fmt2(tPowerOf(list)), miss20Text: fmt2(miss20Of(list)), miss100Text: fmt2(miss100Of(list)), deltaText: fmt2(deltaOf(list)), alphaText: fmt2(alphaOf(list)), confText: fmt2(confOf(list)), false20Text: fmt2(false20Of(list)), false100Text: fmt2(false100Of(list)), pMinusAlphaText: fmt2(pMinusAlphaOf(list)), tpText: fmt2(tpOf(list)), corrFnText: fmt2(corrFnOf(list)), tText: fmt2(tOf(list)), absTText: fmt2(absTOf(list)), gapToCritText: fmt2(gapToCritOf(list)), significant: significantOf(list),
      containsFive: containsFive(list),
      nearestGapText: fmt2(nearestGapOf(list)),
      zLowerText: fmt2(zLowerOf(list)), zUpperText: fmt2(zUpperOf(list)),
      zWidthText: fmt2(zWidthOf(list)),
      rangeText: fmt2(rangeOf(list)), sumText: fmt2(sumOf(list)),
      mainText: mainText(list), numberText: fullText(list),
      detailText: detailText(),
      quizKind: state.quizKind,
      quizList: state.quizList ? state.quizList.slice() : null,
      quizAnswer: state.quizKind == null ? null :
        kindAnswer(state.quizKind, list),
      quizOptions: state.quizOptions.slice(),
      quizDone: state.quizDone, quizRight: state.quizRight,
      quizText: quizText(), scoreText: scoreText(),
      totalAnswered: state.total, correct: state.correct,
      streak: state.streak, best: state.best
    };
  };
  window.__homepage280SepControl = function (action, value) {
    if (!overlay) build();
    if (action === "set" && value) {
      freeViewSilent();
      state.list = cleanList(value.list || value, DEF);
      save(); render();
    } else if (action === "bump") bump(Number(value));
    else if (action === "add") addOne();
    else if (action === "remove") removeOne();
    else if (action === "free") freeView();
    else if (action === "newQuiz") newQuiz();
    else if (action === "setQuiz" && value) {
      var kind = cleanKind(value.kind);
      var ql = cleanList(value.list, []);
      var opts = cleanOptions(value.options, kindAnswer(kind, ql));
      if (ql.length >= 5 && opts.length === 4 && validQuiz(kind, ql)) {
        state.quizKind = kind; state.quizList = ql;
      } else {
        state.quizKind = null; state.quizList = null; opts = [];
      }
      state.quizOptions = opts;
      state.quizDone = false; state.quizRight = false;
      save(); render();
    } else if (action === "answer") checkAnswer(value);
    else if (action === "pick") pick(value);
    else if (action === "clearScore") clearScore();
    else if (action === "copy") copyResult();
    return window.__homepage280SepState();
  };
  function freeViewSilent() {
    state.quizKind = null; state.quizList = null;
    state.quizOptions = []; state.quizDone = false;
    state.quizRight = false;
  }
  function inField(t) {
    return !!(t && (t.isContentEditable ||
      /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName || "") ||
      (t.closest && t.closest(".cklk"))));
  }
  function otherDialogOpen() {
    var dlg = document.querySelector("dialog.cklk");
    if (dlg && dlg.open) return true;
    var sel = ".homepage58-overlay,.homepage60-overlay,.homepage61-panel";
    for (var n = 76; n <= 280; n++) {
      sel += ",.homepage" + n + "-overlay";
    }
    var els = document.querySelectorAll(sel);
    for (var i = 0; i < els.length; i++) {
      if (!els[i].hidden) return true;
    }
    return false;
  }
  window.addEventListener("storage", function (e) {
    if (!e || e.key !== STORE_KEY || dnt()) return;
    try { state = clean(JSON.parse(e.newValue)); }
    catch (err) { return; }
    if (isOpen()) render();
  });
  window.addEventListener("keydown", function (e) {
    if (e.isComposing) return;
    var isKey = e.code === "F73";
    if (isOpen()) {
      if (e.key === "Escape") {
        e.preventDefault(); e.stopPropagation(); close(); return;
      }
      if (e.ctrlKey && e.altKey && !e.metaKey && isKey) {
        e.preventDefault(); e.stopPropagation();
        if (e.shiftKey) clearScore(); else close();
        return;
      }
      if (e.altKey) {
        e.preventDefault(); e.stopPropagation(); return;
      }
      if (e.key === "Tab") {
        var els = panel.querySelectorAll("button, input");
        var usable = [];
        for (var i = 0; i < els.length; i++) {
          if (!els[i].disabled) usable.push(els[i]);
        }
        if (!usable.length) return;
        var firstBtn = usable[0];
        var lastBtn = usable[usable.length - 1];
        var idx = usable.indexOf(document.activeElement);
        if (e.shiftKey && idx <= 0) {
          e.preventDefault(); lastBtn.focus();
        } else if (!e.shiftKey && idx === usable.length - 1) {
          e.preventDefault(); firstBtn.focus();
        }
      }
      return;
    }
    if (e.metaKey || !e.ctrlKey || !e.altKey || !isKey) return;
    if (inField(e.target) || otherDialogOpen()) return;
    try {
      if (window.getSelection &&
          String(window.getSelection()).length) return;
    } catch (err) { /* 選字檢查失敗就照常 */ }
    e.preventDefault(); e.stopPropagation();
    toggle(!!e.shiftKey);
  }, true);
  function patchFoot() {
    var foot = document.querySelector(".cklk .cklk-foot");
    if (!foot || foot.querySelector("[data-homepage280]")) return;
    var hint = document.createElement("span");
    hint.setAttribute("data-homepage280", "1");
    hint.textContent = "Ctrl+Alt+F73 看七分位距比";
    foot.appendChild(hint);
  }
  if (window.MutationObserver) {
    new MutationObserver(patchFoot).observe(document.documentElement, {
      childList: true, subtree: true
    });
  }
  patchFoot();
})();


