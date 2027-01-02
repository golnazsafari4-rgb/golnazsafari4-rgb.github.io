(function(){function rn(e){if(e===void 0)throw ReferenceError(`this hasn't been initialised - super() hasn't been called`);return e}function pn(e,t){e.prototype=Object.create(t.prototype),e.prototype.constructor=e,e.__proto__=t}
/*!
* GSAP 3.15.1
* https://gsap.com
*
* @license Copyright 2008-2026, GreenSock. All rights reserved.
* Subject to the terms at https://gsap.com/standard-license
* @author: Jack Doyle, jack@greensock.com
*/
var hn={autoSleep:120,force3D:`auto`,nullTargetWarn:1,units:{lineHeight:``}},gn={duration:.5,overwrite:!1,delay:0},i,a,o,s=1e-8,c=Math.PI*2,l=c/4,u=0,d=Math.sqrt,f=Math.cos,p=Math.sin,m=function(e){return typeof e==`string`},h=function(e){return typeof e==`function`},g=function(e){return typeof e==`number`},_=function(e){return e===void 0},v=function(e){return typeof e==`object`},y=function(e){return e!==!1},b=function(){return typeof window<`u`},x=function(e){return h(e)||m(e)},S=typeof ArrayBuffer==`function`&&ArrayBuffer.isView||function(){},C=Array.isArray,w=/random\([^)]+\)/g,T=/,\s*/g,E=/(?:-?\.?\d|\.)+/gi,D=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,O=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,k=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,A=/[+-]=-?[.\d]+/,j=/[^,'"\[\]\s]+/gi,M=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,N,P,F,I,L={},R={},ee,te=function(e){return(R=Te(e,L))&&_a},z=function(e,t){return console.warn(`Invalid property`,e,`set to`,t,`Missing plugin? gsap.registerPlugin()`)},B=function(e,t){return!t&&console.warn(e)},ne=function(e,t){return e&&(L[e]=t)&&R&&(R[e]=t)||L},re=function(){return 0},ie={suppressEvents:!0,isStart:!0,kill:!1},ae={suppressEvents:!0,kill:!1},oe={suppressEvents:!0},se={},ce=[],le={},ue,de={},fe={},pe=30,me=[],he=``,ge=function(e){var t=e[0],n,r;if(v(t)||h(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(r=me.length;r--&&!me[r].targetTest(t););n=me[r]}for(r=e.length;r--;)e[r]&&(e[r]._gsap||(e[r]._gsap=new ei(e[r],n)))||e.splice(r,1);return e},_e=function(e){return e._gsap||ge(cn(e))[0]._gsap},V=function(e,t,n){return(n=e[t])&&h(n)?e[t]():_(n)&&e.getAttribute&&e.getAttribute(t)||n},ve=function(e,t){return(e=e.split(`,`)).forEach(t)||e},H=function(e){return Math.round(e*1e5)/1e5||0},U=function(e){return Math.round(e*1e7)/1e7||0},W=function(e,t){var n=t.charAt(0),r=parseFloat(t.substr(2));return e=parseFloat(e),n===`+`?e+r:n===`-`?e-r:n===`*`?e*r:e/r},ye=function(e,t){for(var n=t.length,r=0;e.indexOf(t[r])<0&&++r<n;);return r<n},G=function(){var e=ce.length,t=ce.slice(0),n,r;for(le={},ce.length=0,n=0;n<e;n++)(r=t[n])&&r._lazy&&(r.render(r._lazy[0],r._lazy[1],!0)._lazy=0)},K=function(e){return!!(e._initted||e._startAt||e.add)},be=function(e,t,n,r){ce.length&&!a&&G(),e.render(t,n,r||!!(a&&t<0&&K(e))),ce.length&&!a&&G()},xe=function(e){var t=parseFloat(e);return(t||t===0)&&(e+``).match(j).length<2?t:m(e)?e.trim():e},Se=function(e){return e},Ce=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},we=function(e){return function(t,n){for(var r in n)r in t||r===`duration`&&e||r===`ease`||(t[r]=n[r])}},Te=function(e,t){for(var n in t)e[n]=t[n];return e},q=function e(t,n){for(var r in n)r!==`__proto__`&&r!==`constructor`&&r!==`prototype`&&(t[r]=v(n[r])?e(t[r]||(t[r]={}),n[r]):n[r]);return t},Ee=function(e,t){var n={},r;for(r in e)r in t||(n[r]=e[r]);return n},et=function(e){var t=e.parent||N,n=e.keyframes?we(C(e.keyframes)):Ce;if(y(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},tt=function(e,t){for(var n=e.length,r=n===t.length;r&&n--&&e[n]===t[n];);return n<0},nt=function(e,t,n,r,i){n===void 0&&(n=`_first`),r===void 0&&(r=`_last`);var a=e[r],o;if(i)for(o=t[i];a&&a[i]>o;)a=a._prev;return a?(t._next=a._next,a._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[r]=t,t._prev=a,t.parent=t._dp=e,t},rt=function(e,t,n,r){n===void 0&&(n=`_first`),r===void 0&&(r=`_last`);var i=t._prev,a=t._next;i?i._next=a:e[n]===t&&(e[n]=a),a?a._prev=i:e[r]===t&&(e[r]=i),t._next=t._prev=t.parent=null},it=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},at=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},ot=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},st=function(e,t,n,r){return e._startAt&&(a?e._startAt.revert(ae):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,r))},ct=function e(t){return!t||t._ts&&e(t.parent)},lt=function(e){return e._repeat?ut(e._tTime,e=e.duration()+e._rDelay)*e:0},ut=function(e,t){var n=Math.floor(e=U(e/t));return e&&n===e?n-1:n},dt=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},ft=function(e){return e._end=U(e._start+(e._tDur/Math.abs(e._ts||e._rts||s)||0))},pt=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=U(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),ft(e),n._dirty||at(n,e)),e},mt=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=dt(e.rawTime(),t),!t._dur||tn(0,t.totalDuration(),n)-t._tTime>s)&&t.render(n,!0),at(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-s}},ht=function(e,t,n,r){return t.parent&&it(t),t._start=U((g(n)?n:!n&&yt(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:n||e!==N?Tt(e,n,t):e._time)+t._delay),t._end=U(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),nt(e,t,`_first`,`_last`,e._sort?`_start`:0),yt(t)||(e._recent=t),r||mt(e,t),e._ts<0&&pt(e,e._tTime),e},gt=function(e,t){return(L.ScrollTrigger||z(`scrollTrigger`,t))&&L.ScrollTrigger.create(t,e)},_t=function(e,t,n,r,i){if(li(e,t,i),!e._initted)return 1;if(!n&&e._pt&&!a&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&ue!==pr.frame)return ce.push(e),e._lazy=[i,r],1},vt=function e(t){var n=t.parent;return n&&n._ts&&n._initted&&!n._lock&&(n.rawTime()<0||e(n))},yt=function(e){var t=e.data;return t===`isFromStart`||t===`isStart`},bt=function(e,t,n,r){var i=e.ratio,o=t<0||!t&&(!e._start&&vt(e)&&(e._initted||!yt(e))||(e._ts<0||e._dp._ts<0)&&!yt(e))?0:1,c=e._rDelay,l=0,u,d,f;if(c&&e._repeat&&(l=tn(0,e._tDur,t),d=ut(l,c),e._yoyo&&d&1&&(o=1-o),d!==ut(e._tTime,c)&&(i=1-o,e.vars.repeatRefresh&&e._initted&&e.invalidate())),o!==i||a||r||e._zTime===s||!t&&e._zTime){if(!e._initted&&_t(e,t,r,n,l))return;for(f=e._zTime,e._zTime=t||(n?s:0),n||=t&&!f,e.ratio=o,e._from&&(o=1-o),e._time=0,e._tTime=l,u=e._pt;u;)u.r(o,u.d),u=u._next;t<0&&st(e,t,n,!0),e._onUpdate&&!n&&Tn(e,`onUpdate`),l&&e._repeat&&!n&&e.parent&&Tn(e,`onRepeat`),(t>=e._tDur||t<0)&&e.ratio===o&&(o&&it(e,1),!n&&!a&&(Tn(e,o?`onComplete`:`onReverseComplete`,!0),e._prom&&e._prom()))}else e._zTime||=t},xt=function(e,t,n){var r;if(n>t)for(r=e._first;r&&r._start<=n;){if(r.data===`isPause`&&r._start>t)return r;r=r._next}else for(r=e._last;r&&r._start>=n;){if(r.data===`isPause`&&r._start<t)return r;r=r._prev}},St=function(e,t,n,r){var i=e._repeat,a=U(t)||0,o=e._tTime/e._tDur;return o&&!r&&(e._time*=a/e._dur),e._dur=a,e._tDur=i?i<0?1e10:U(a*(i+1)+e._rDelay*i):a,o>0&&!r&&pt(e,e._tTime=e._tDur*o),e.parent&&ft(e),n||at(e.parent,e),e},Ct=function(e){return e instanceof ni?at(e):St(e,e._dur)},wt={_start:0,endTime:re,totalDuration:re},Tt=function e(t,n,r){var i=t.labels,a=t._recent||wt,o=t.duration()>=1e8?a.endTime(!1):t._dur,s,c,l;return m(n)&&(isNaN(n)||n in i)?(c=n.charAt(0),l=n.substr(-1)===`%`,s=n.indexOf(`=`),c===`<`||c===`>`?(s>=0&&(n=n.replace(/=/,``)),(c===`<`?a._start:a.endTime(a._repeat>=0))+(parseFloat(n.substr(1))||0)*(l?(s<0?a:r).totalDuration()/100:1)):s<0?(n in i||(i[n]=o),i[n]):(c=parseFloat(n.charAt(s-1)+n.substr(s+1)),l&&r&&(c=c/100*(C(r)?r[0]:r).totalDuration()),s>1?e(t,n.substr(0,s-1),r)+c:o+c)):n==null?o:+n},Et=function(e,t,n){var r=g(t[1]),i=(r?2:1)+(e<2?0:1),a=t[i],o,s;if(r&&(a.duration=t[1]),a.parent=n,e){for(o=a,s=n;s&&!(`immediateRender`in o);)o=s.vars.defaults||{},s=y(s.vars.inherit)&&s.parent;a.immediateRender=y(o.immediateRender),e<2?a.runBackwards=1:a.startAt=t[i-1]}return new gi(t[0],a,t[i+1])},en=function(e,t){return e||e===0?t(e):t},tn=function(e,t,n){return n<e?e:n>t?t:n},nn=function(e,t){return!m(e)||!(t=M.exec(e))?``:t[1]},e=function(e,t,n){return en(n,function(n){return tn(e,t,n)})},an=[].slice,on=function(e,t){return e&&v(e)&&`length`in e&&(!t&&!e.length||e.length-1 in e&&v(e[0]))&&!e.nodeType&&e!==P},sn=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(e){var r;return m(e)&&!t||on(e,1)?(r=n).push.apply(r,cn(e)):n.push(e)})||n},cn=function(e,t,n){return o&&!t&&o.selector?o.selector(e):m(e)&&!n&&(F||!mr())?an.call((t||I).querySelectorAll(e),0):C(e)?sn(e,n):on(e)?an.call(e,0):e?[e]:[]},ln=function(e){return e=cn(e)[0]||B(`Invalid scope`)||{},function(t){var n=e.current||e.nativeElement||e;return cn(t,n.querySelectorAll?n:n===e?B(`Invalid scope`)||I.createElement(`div`):e)}},un=function(e){return e.sort(function(){return .5-Math.random()})},dn=function(e){if(h(e))return e;var t=v(e)?e:{each:e},n=Sr(t.ease),r=t.from||0,i=parseFloat(t.base)||0,a={},o=r>0&&r<1,s=isNaN(r)||o,c=t.axis,l=r,u=r;return m(r)?l=u={center:.5,edges:.5,end:1}[r]||0:!o&&s&&(l=r[0],u=r[1]),function(e,o,f){var p=(f||t).length,m=a[p],h,g,_,v,y,b,x,S,C;if(!m){if(!(C=t.grid===`auto`?0:(t.grid||[1,1e8])[1])){for(x=-1e8;x<(x=f[C++].getBoundingClientRect().left)&&C<p;);C<p&&C--}for(m=a[p]=[],h=s?Math.min(C,p)*l-.5:r%C,g=C===1e8?0:s?p*u/C-.5:r/C|0,x=0,S=1e8,b=0;b<p;b++)_=b%C-h,v=g-(b/C|0),m[b]=y=c?Math.abs(c===`y`?v:_):d(_*_+v*v),y>x&&(x=y),y<S&&(S=y);r===`random`&&un(m),m.max=x-S,m.min=S,m.v=p=(parseFloat(t.amount)||parseFloat(t.each)*(C>p?p-1:c?c===`y`?p/C:C:Math.max(C,p/C))||0)*(r===`edges`?-1:1),m.b=p<0?i-p:i,m.u=nn(t.amount||t.each)||0,n=n&&p<0?xr(n):n}return p=(m[e]-m.min)/m.max||0,U(m.b+(n?n(p):p)*m.v)+m.u}},fn=function(e){var t=10**((e+``).split(`.`)[1]||``).length;return function(n){var r=U(Math.round(parseFloat(n)/e)*e*t);return(r-r%1)/t+(g(n)?0:nn(n))}},t=function(e,t){var n=C(e),r,i;return!n&&v(e)&&(r=n=e.radius||1e8,e.values?(e=cn(e.values),(i=!g(e[0]))&&(r*=r)):e=fn(e.increment)),en(t,n?h(e)?function(t){return i=e(t),Math.abs(i-t)<=r?i:t}:function(t){for(var n=parseFloat(i?t.x:t),a=parseFloat(i?t.y:0),o=1e8,s=0,c=e.length,l,u;c--;)i?(l=e[c].x-n,u=e[c].y-a,l=l*l+u*u):l=Math.abs(e[c]-n),l<o&&(o=l,s=c);return s=!r||o<=r?e[s]:t,i||s===t||g(t)?s:s+nn(t)}:fn(e))},mn=function(e,t,n,r){return en(C(e)?!t:n===!0?!!(n=0):!r,function(){return C(e)?e[~~(Math.random()*e.length)]:(n||=1e-5)&&(r=n<1?10**((n+``).length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*r)/r})},n=function(){for(var e=arguments.length,t=Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(e){return t.reduce(function(e,t){return t(e)},e)}},r=function(e,t){return function(n){return e(parseFloat(n))+(t||nn(n))}},_n=function(e,t,n){return Sn(e,t,0,1,n)},vn=function(e,t,n){return en(n,function(n){return e[~~t(n)]})},yn=function e(t,n,r){var i=n-t;return C(t)?vn(t,e(0,t.length),n):en(r,function(e){return(i+(e-t)%i)%i+t})},bn=function e(t,n,r){var i=n-t,a=i*2;return C(t)?vn(t,e(0,t.length-1),n):en(r,function(e){return e=(a+(e-t)%a)%a||0,t+(e>i?a-e:e)})},xn=function(e){return e.replace(w,function(e){var t=e.indexOf(`[`)+1,n=e.substring(t||7,t?e.indexOf(`]`):e.length-1).split(T);return mn(t?n:+n[0],t?0:+n[1],+n[2]||1e-5)})},Sn=function(e,t,n,r,i){var a=t-e,o=r-n;return en(i,function(t){return n+((t-e)/a*o||0)})},Cn=function e(t,n,r,i){var a=isNaN(t+n)?0:function(e){return(1-e)*t+e*n};if(!a){var o=m(t),s={},c,l,u,d,f;if(r===!0&&(i=1)&&(r=null),o)t={p:t},n={p:n};else if(C(t)&&!C(n)){for(u=[],d=t.length,f=d-2,l=1;l<d;l++)u.push(e(t[l-1],t[l]));d--,a=function(e){e*=d;var t=Math.min(f,~~e);return u[t](e-t)},r=n}else i||(t=Te(C(t)?[]:{},t));if(!u){for(c in n)ii.call(s,t,c,`get`,n[c]);a=function(e){return Ti(e,s)||(o?t.p:t)}}}return en(r,a)},wn=function(e,t,n){var r=e.labels,i=1e8,a,o,s;for(a in r)(o=r[a]-t)<0==!!n&&o&&i>(o=Math.abs(o))&&(s=a,i=o);return s},Tn=function(e,t,n){var r=e.vars,i=r[t],a=o,s=e._ctx,c,l,u;if(i)return c=r[t+`Params`],l=r.callbackScope||e,n&&ce.length&&G(),s&&(o=s),u=c?i.apply(l,c):i.call(l),o=a,u},En=function(e){return it(e),e.scrollTrigger&&e.scrollTrigger.kill(!!a),e.progress()<1&&Tn(e,`onInterrupt`),e},er,tr=[],nr=function(e){if(e){if(e=!e.name&&e.default||e,b()||e.headless){var t=e.name,n=h(e),r=t&&!n&&e.init?function(){this._props=[]}:e,i={init:re,render:Ti,add:ii,kill:ea,modifier:Ei,rawVars:0},a={targetTest:0,get:0,getSetter:xi,aliases:{},register:0};if(mr(),e!==r){if(de[t])return;Ce(r,Ce(Ee(e,i),a)),Te(r.prototype,Te(i,Ee(e,a))),de[r.prop=t]=r,e.targetTest&&(me.push(r),se[t]=1),t=(t===`css`?`CSS`:t.charAt(0).toUpperCase()+t.substr(1))+`Plugin`}ne(t,r),e.register&&e.register(_a,r,ra)}else tr.push(e)}},rr=255,ir={aqua:[0,rr,rr],lime:[0,rr,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,rr],navy:[0,0,128],white:[rr,rr,rr],olive:[128,128,0],yellow:[rr,rr,0],orange:[rr,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[rr,0,0],pink:[rr,192,203],cyan:[0,rr,rr],transparent:[rr,rr,rr,0]},ar=function(e,t,n){return((e+=e<0?1:e>1?-1:0)*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*rr+.5|0},or=function(e,t,n){var r=e?g(e)?[e>>16,e>>8&rr,e&rr]:0:ir.black,i,a,o,s,c,l,u,d,f,p;if(!r){if(e.substr(-1)===`,`&&(e=e.substr(0,e.length-1)),ir[e])r=ir[e];else if(e.charAt(0)===`#`){if(e.length<6&&(i=e.charAt(1),a=e.charAt(2),o=e.charAt(3),e=`#`+i+i+a+a+o+o+(e.length===5?e.charAt(4)+e.charAt(4):``)),e.length===9)return r=parseInt(e.substr(1,6),16),[r>>16,r>>8&rr,r&rr,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),r=[e>>16,e>>8&rr,e&rr]}else if(e.substr(0,3)===`hsl`){if(r=p=e.match(E),!t)s=r[0]%360/360,c=r[1]/100,l=r[2]/100,a=l<=.5?l*(c+1):l+c-l*c,i=l*2-a,r.length>3&&(r[3]*=1),r[0]=ar(s+1/3,i,a),r[1]=ar(s,i,a),r[2]=ar(s-1/3,i,a);else if(~e.indexOf(`=`))return r=e.match(D),n&&r.length<4&&(r[3]=1),r}else r=e.match(E)||ir.transparent;r=r.map(Number)}return t&&!p&&(i=r[0]/rr,a=r[1]/rr,o=r[2]/rr,u=Math.max(i,a,o),d=Math.min(i,a,o),l=(u+d)/2,u===d?s=c=0:(f=u-d,c=l>.5?f/(2-u-d):f/(u+d),s=u===i?(a-o)/f+(a<o?6:0):u===a?(o-i)/f+2:(i-a)/f+4,s*=60),r[0]=~~(s+.5),r[1]=~~(c*100+.5),r[2]=~~(l*100+.5)),n&&r.length<4&&(r[3]=1),r},sr=function(e){var t=[],n=[],r=-1;return e.split(lr).forEach(function(e){var i=e.match(O)||[];t.push.apply(t,i),n.push(r+=i.length+1)}),t.c=n,t},cr=function(e,t,n){var r=``,i=(e+r).match(lr),a=t?`hsla(`:`rgba(`,o=0,s,c,l,u;if(!i)return e;if(i=i.map(function(e){return(e=or(e,t,1))&&a+(t?e[0]+`,`+e[1]+`%,`+e[2]+`%,`+e[3]:e.join(`,`))+`)`}),n&&(l=sr(e),(s=n.c).join(r)!==l.c.join(r)))for(c=e.replace(lr,`1`).split(O),u=c.length-1;o<u;o++)r+=c[o]+(~s.indexOf(o)?i.shift()||a+`0,0,0,0)`:(l.length?l:i.length?i:n).shift());if(!c)for(c=e.split(lr),u=c.length-1;o<u;o++)r+=c[o]+i[o];return r+c[u]},lr=function(){var e=`(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b`,t;for(t in ir)e+=`|`+t+`\\b`;return RegExp(e+`)`,`gi`)}(),ur=/hsl[a]?\(/,dr=function(e){var t=e.join(` `),n;if(lr.lastIndex=0,lr.test(t))return n=ur.test(t),e[1]=cr(e[1],n),e[0]=cr(e[0],n,sr(e[1])),!0},fr,pr=function(){var e=Date.now,t=500,n=33,r=e(),i=r,a=1e3/240,o=a,s=[],c,l,u,d,f,p,m=function u(m){var h=e()-i,g=m===!0,_,v,y,b;if((h>t||h<0)&&(r+=h-n),i+=h,y=i-r,((_=y-o)>0||g)&&(b=++d.frame,f=y-d.time*1e3,d.time=y/=1e3,o+=_+(_>=a?0:a-_),v=1),g||(c=l(u)),v)for(p=0;p<s.length;p++)s[p](y,f,b,m)};return d={time:0,frame:0,tick:function(){m(!0)},deltaRatio:function(e){return f/(1e3/(e||60))},wake:function(){ee&&(!F&&b()&&(P=F=window,I=P.document||{},L.gsap=_a,(P.gsapVersions||(P.gsapVersions=[])).push(_a.version),te(R||P.GreenSockGlobals||!P.gsap&&P||{}),tr.forEach(nr)),u=typeof requestAnimationFrame<`u`&&requestAnimationFrame,c&&d.sleep(),l=u||function(e){return setTimeout(e,o-d.time*1e3+1|0)},fr=1,m(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(c),fr=0,l=re},lagSmoothing:function(e,r){t=e||1/0,n=Math.min(r||33,t)},fps:function(e){a=1e3/(e||240),o=d.time*1e3+a},add:function(e,t,n){var r=t?function(t,n,i,a){e(t,n,i,a),d.remove(r)}:e;return d.remove(e),s[n?`unshift`:`push`](r),mr(),r},remove:function(e,t){~(t=s.indexOf(e))&&s.splice(t,1)&&p>=t&&p--},_listeners:s}}(),mr=function(){return!fr&&pr.wake()},hr={},gr=/^[\d.\-M][\d.\-,\s]/,_r=/["']/g,vr=function(e){for(var t={},n=e.substr(1,e.length-3).split(`:`),r=n[0],i=1,a=n.length,o,s,c;i<a;i++)s=n[i],o=i===a-1?s.length:s.lastIndexOf(`,`),c=s.substr(0,o),t[r]=isNaN(c)?c.replace(_r,``).trim():+c,r=s.substr(o+1).trim();return t},yr=function(e){var t=e.indexOf(`(`)+1,n=e.indexOf(`)`),r=e.indexOf(`(`,t);return e.substring(t,~r&&r<n?e.indexOf(`)`,n+1):n)},br=function(e){var t=(e+``).split(`(`),n=hr[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf(`{`)?[vr(t[1])]:yr(e).split(`,`).map(xe)):hr._CE&&gr.test(e)?hr._CE(``,e):n},xr=function(e){return function(t){return 1-e(1-t)}},Sr=function(e,t){return e&&(h(e)?e:hr[e]||br(e))||t},Cr=function(e,t,n,r){n===void 0&&(n=function(e){return 1-t(1-e)}),r===void 0&&(r=function(e){return e<.5?t(e*2)/2:1-t((1-e)*2)/2});var i={easeIn:t,easeOut:n,easeInOut:r},a;return ve(e,function(e){for(var t in hr[e]=L[e]=i,hr[a=e.toLowerCase()]=n,i)hr[a+(t===`easeIn`?`.in`:t===`easeOut`?`.out`:`.inOut`)]=hr[e+`.`+t]=i[t]}),i},wr=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},Tr=function e(t,n,r){var i=n>=1?n:1,a=(r||(t?.3:.45))/(n<1?n:1),o=a/c*(Math.asin(1/i)||0),s=function(e){return e===1?1:i*2**(-10*e)*p((e-o)*a)+1},l=t===`out`?s:t===`in`?function(e){return 1-s(1-e)}:wr(s);return a=c/a,l.config=function(n,r){return e(t,n,r)},l},Er=function e(t,n){n===void 0&&(n=1.70158);var r=function(e){return e?--e*e*((n+1)*e+n)+1:0},i=t===`out`?r:t===`in`?function(e){return 1-r(1-e)}:wr(r);return i.config=function(n){return e(t,n)},i};ve(`Linear,Quad,Cubic,Quart,Quint,Strong`,function(e,t){var n=t<5?t+1:t;Cr(e+`,Power`+(n-1),t?function(e){return e**+n}:function(e){return e},function(e){return 1-(1-e)**n},function(e){return e<.5?(e*2)**n/2:1-((1-e)*2)**n/2})}),hr.Linear.easeNone=hr.none=hr.Linear.easeIn,Cr(`Elastic`,Tr(`in`),Tr(`out`),Tr()),(function(e,t){var n=1/t,r=2*n,i=2.5*n,a=function(a){return a<n?e*a*a:a<r?e*(a-1.5/t)**2+.75:a<i?e*(a-=2.25/t)*a+.9375:e*(a-2.625/t)**2+.984375};Cr(`Bounce`,function(e){return 1-a(1-e)},a)})(7.5625,2.75),Cr(`Expo`,function(e){return 2**(10*(e-1))*e+e*e*e*e*e*e*(1-e)}),Cr(`Circ`,function(e){return-(d(1-e*e)-1)}),Cr(`Sine`,function(e){return e===1?1:-f(e*l)+1}),Cr(`Back`,Er(`in`),Er(`out`),Er()),hr.SteppedEase=hr.steps=L.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,r=e+ +!t,i=+!!t,a=1-s;return function(e){return((r*tn(0,a,e)|0)+i)*n}}},gn.ease=hr[`quad.out`],ve(`onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt`,function(e){return he+=e+`,`+e+`Params,`});var ei=function(e,t){this.id=u++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:V,this.set=t?t.getSetter:xi},ti=/*#__PURE__*/ function(){function e(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,St(this,+e.duration,1,1),this.data=e.data,o&&(this._ctx=o,o.data.push(this)),fr||pr.wake()}var t=e.prototype;return t.delay=function(e){return e||e===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+e-this._delay),this._delay=e,this):this._delay},t.duration=function(e){return arguments.length?this.totalDuration(this._repeat>0?e+(e+this._rDelay)*this._repeat:e):this.totalDuration()&&this._dur},t.totalDuration=function(e){return arguments.length?(this._dirty=0,St(this,this._repeat<0?e:(e-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(e,t){if(mr(),!arguments.length)return this._tTime;var n=this._dp;if(n&&n.smoothChildTiming&&this._ts){for(pt(this,e),!n._dp||n.parent||mt(n,this);n&&n.parent;)n.parent._time!==n._start+(n._ts>=0?n._tTime/n._ts:(n.totalDuration()-n._tTime)/-n._ts)&&n.totalTime(n._tTime,!0),n=n.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&e<this._tDur||this._ts<0&&e>0||!this._tDur&&!e)&&ht(this._dp,this,this._start-this._delay)}return(this._tTime!==e||!this._dur&&!t||this._initted&&Math.abs(this._zTime)===s||!this._initted&&this._dur&&e||!e&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=e),be(this,e,t)),this},t.time=function(e,t){return arguments.length?this.totalTime(Math.min(this.totalDuration(),e+lt(this))%(this._dur+this._rDelay)||(e?this._dur:0),t):this._time},t.totalProgress=function(e,t){return arguments.length?this.totalTime(this.totalDuration()*e,t):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(e,t){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-e:e)+lt(this),t):this.duration()?Math.min(1,this._time/this._dur):+(this.rawTime()>0)},t.iteration=function(e,t){var n=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(e-1)*n,t):this._repeat?ut(this._tTime,n)+1:1},t.timeScale=function(e,t){if(!arguments.length)return this._rts===-s?0:this._rts;if(this._rts===e)return this;var n=this.parent&&this._ts?dt(this.parent._time,this):this._tTime,r=this._rts<0;this._rts=+e||0,this._ts=this._ps||e===-s?0:this._rts;var i=this.totalDuration();return(r!==this._rts<0||n>0&&n<i)&&this.totalTime(tn(-Math.abs(this._delay),i,n),t!==!1),ft(this),ot(this)},t.paused=function(e){if(!arguments.length)return this._ps;if(this._ps!==e){if(this._ps=e,e)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{mr(),this._ts=this._rts;var t=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,n=this.progress()===1&&Math.abs(this._zTime)!==s,r;if(n)for(this._tTime-=s,r=this._first;r;){if(!r._dur&&r._zTime<0&&r._ts&&r._start<=t+s){n=!1;break}r=r._next}this.totalTime(t,n)}}return this},t.startTime=function(e){if(arguments.length){this._start=U(e);var t=this.parent||this._dp;return t&&(t._sort||!this.parent)&&ht(t,this,this._start-this._delay),this}return this._start},t.endTime=function(e){return this._start+(y(e)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(e){var t=this.parent||this._dp;return t?e&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?dt(t.rawTime(e),this):this._tTime:this._tTime},t.revert=function(e){e===void 0&&(e=oe);var t=a;return a=e,K(this)&&(this.timeline&&this.timeline.revert(e),this.totalTime(-.01,e.suppressEvents)),this.data!==`nested`&&e.kill!==!1&&this.kill(),a=t,this},t.globalTime=function(e){for(var t=this,n=arguments.length?e:t.rawTime();t;)n=t._start+n/(Math.abs(t._ts)||1),t=t._dp;return!this.parent&&this._sat?this._sat.globalTime(e):n},t.repeat=function(e){return arguments.length?(this._repeat=e===1/0?-2:e,Ct(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(e){if(arguments.length){var t=this._time;return this._rDelay=e,Ct(this),t?this.time(t):this}return this._rDelay},t.yoyo=function(e){return arguments.length?(this._yoyo=e,this):this._yoyo},t.seek=function(e,t){return this.totalTime(Tt(this,e),y(t))},t.restart=function(e,t){return this.play().totalTime(e?-this._delay:0,y(t)),this._dur||(this._zTime=-s),this},t.play=function(e,t){return e!=null&&this.seek(e,t),this.reversed(!1).paused(!1)},t.reverse=function(e,t){return e!=null&&this.seek(e||this.totalDuration(),t),this.reversed(!0).paused(!1)},t.pause=function(e,t){return e!=null&&this.seek(e,t),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(e){return arguments.length?(!!e!==this.reversed()&&this.timeScale(-this._rts||(e?-s:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-s,this},t.isActive=function(){var e=this.parent||this._dp,t=this._start,n;return!!(!e||this._ts&&this._initted&&e.isActive()&&(n=e.rawTime(!0))>=t&&n<this.endTime(!0)-s)},t.eventCallback=function(e,t,n){var r=this.vars;return arguments.length>1?(t?(r[e]=t,n&&(r[e+`Params`]=n),e===`onUpdate`&&(this._onUpdate=t)):delete r[e],this):r[e]},t.then=function(e){var t=this,n=t._prom;return new Promise(function(r){var i=h(e)?e:Se,a=function(){var e=t.then;t.then=null,n&&n(),h(i)&&(i=i(t))&&(i.then||i===t)&&(t.then=e),r(i),t.then=e};t._initted&&t.totalProgress()===1&&t._ts>=0||!t._tTime&&t._ts<0?a():t._prom=a})},t.kill=function(){En(this)},e}();Ce(ti.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-s,_prom:0,_ps:!1,_rts:1});var ni=/*#__PURE__*/ function(e){pn(t,e);function t(t,n){var r;return t===void 0&&(t={}),r=e.call(this,t)||this,r.labels={},r.smoothChildTiming=!!t.smoothChildTiming,r.autoRemoveChildren=!!t.autoRemoveChildren,r._sort=y(t.sortChildren),N&&ht(t.parent||N,rn(r),n),t.reversed&&r.reverse(),t.paused&&r.paused(!0),t.scrollTrigger&&gt(rn(r),t.scrollTrigger),r}var n=t.prototype;return n.to=function(e,t,n){return Et(0,arguments,this),this},n.from=function(e,t,n){return Et(1,arguments,this),this},n.fromTo=function(e,t,n,r){return Et(2,arguments,this),this},n.set=function(e,t,n){return t.duration=0,t.parent=this,et(t).repeatDelay||(t.repeat=0),t.immediateRender=!!t.immediateRender,new gi(e,t,Tt(this,n),1),this},n.call=function(e,t,n){return ht(this,gi.delayedCall(0,e,t),n)},n.staggerTo=function(e,t,n,r,i,a,o){return n.duration=t,n.stagger=n.stagger||r,n.onComplete=a,n.onCompleteParams=o,n.parent=this,new gi(e,n,Tt(this,i)),this},n.staggerFrom=function(e,t,n,r,i,a,o){return n.runBackwards=1,et(n).immediateRender=y(n.immediateRender),this.staggerTo(e,t,n,r,i,a,o)},n.staggerFromTo=function(e,t,n,r,i,a,o,s){return r.startAt=n,et(r).immediateRender=y(r.immediateRender),this.staggerTo(e,t,r,i,a,o,s)},n.render=function(e,t,n){var r=this._time,i=this._dirty?this.totalDuration():this._tDur,o=this._dur,c=e<=0?0:U(e),l=this._zTime<0!=e<0&&(this._initted||!o),u,d,f,p,m,h,g,_,v,y,b,x;if(this!==N&&c>i&&e>=0&&(c=i),c!==this._tTime||n||l){if(r!==this._time&&o&&(c+=this._time-r,e+=this._time-r),u=c,v=this._start,_=this._ts,h=!_,l&&(o||(r=this._zTime),e||!t)&&(this._zTime=e),this._repeat){if(b=this._yoyo,m=o+this._rDelay,this._repeat<-1&&e<0)return this.totalTime(m*100+e,t,n);if(u=U(c%m),c===i?(p=this._repeat,u=o):(y=U(c/m),(p=~~y)&&p===y&&(u=o,p--),u>o&&(u=o)),y=ut(this._tTime,m),!r&&this._tTime&&y!==p&&this._tTime-y*m-this._dur<=0&&(y=p),b&&p&1&&(u=o-u,x=1),p!==y&&!this._lock){var S=b&&y&1,C=S===(b&&p&1);if(p<y&&(S=!S),r=S?0:c%o?o:c,this._lock=1,this.render(r||(x?0:U(p*m)),t,!o)._lock=0,this._tTime=c,!t&&this.parent&&Tn(this,`onRepeat`),this.vars.repeatRefresh&&!x&&(this.invalidate()._lock=1,y=p),r&&r!==this._time||h!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act||(o=this._dur,i=this._tDur,C&&(this._lock=2,r=S?o:-1e-4,this.render(r,!0),this.vars.repeatRefresh&&!x&&this.invalidate()),this._lock=0,!this._ts&&!h))return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(g=xt(this,U(r),U(u)))&&(c-=u-(u=g._start)),this._tTime=c,this._time=u,this._act=!!_,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=e,r=0),!r&&c&&o&&!t&&!y&&(Tn(this,`onStart`),this._tTime!==c))return this;if(u>=r&&e>=0)for(d=this._first;d;){if(f=d._next,(d._act||u>=d._start)&&d._ts&&g!==d){if(d.parent!==this)return this.render(e,t,n);if(d.render(d._ts>0?(u-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(u-d._start)*d._ts,t,n),u!==this._time||!this._ts&&!h){g=0,f&&(c+=this._zTime=-s);break}}d=f}else{d=this._last;for(var w=e<0?e:u;d;){if(f=d._prev,(d._act||w<=d._end)&&d._ts&&g!==d){if(d.parent!==this)return this.render(e,t,n);if(d.render(d._ts>0?(w-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(w-d._start)*d._ts,t,n||a&&K(d)),u!==this._time||!this._ts&&!h){g=0,f&&(c+=this._zTime=w?-s:s);break}}d=f}}if(g&&!t&&(this.pause(),g.render(u>=r?0:-s)._zTime=u>=r?1:-1,this._ts))return this._start=v,ft(this),this.render(e,t,n);this._onUpdate&&!t&&Tn(this,`onUpdate`,!0),(c===i&&this._tTime>=this.totalDuration()||!c&&r)&&(v!==this._start&&Math.abs(_)===Math.abs(this._ts)||this._lock||((e||!o)&&(c===i&&this._ts>0||!c&&this._ts<0)&&it(this,1),t||e<0&&!r||!c&&!r&&i||(Tn(this,c===i&&e>=0?`onComplete`:`onReverseComplete`,!0),this._prom&&!(c<i&&this.timeScale()>0)&&this._prom())))}return this},n.add=function(e,t){var n=this;if(g(t)||(t=Tt(this,t,e)),!(e instanceof ti)){if(C(e))return e.forEach(function(e){return n.add(e,t)}),this;if(m(e))return this.addLabel(e,t);if(h(e))e=gi.delayedCall(0,e);else return this}return this===e?this:ht(this,e,t)},n.getChildren=function(e,t,n,r){e===void 0&&(e=!0),t===void 0&&(t=!0),n===void 0&&(n=!0),r===void 0&&(r=-1e8);for(var i=[],a=this._first;a;)a._start>=r&&(a instanceof gi?t&&i.push(a):(n&&i.push(a),e&&i.push.apply(i,a.getChildren(!0,t,n)))),a=a._next;return i},n.getById=function(e){for(var t=this.getChildren(1,1,1),n=t.length;n--;)if(t[n].vars.id===e)return t[n]},n.remove=function(e){return m(e)?this.removeLabel(e):h(e)?this.killTweensOf(e):(e.parent===this&&rt(this,e),e===this._recent&&(this._recent=this._last),at(this))},n.totalTime=function(t,n){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=U(pr.time-(this._ts>0?t/this._ts:(this.totalDuration()-t)/-this._ts))),e.prototype.totalTime.call(this,t,n),this._forcing=0,this):this._tTime},n.addLabel=function(e,t){return this.labels[e]=Tt(this,t),this},n.removeLabel=function(e){return delete this.labels[e],this},n.addPause=function(e,t,n){var r=gi.delayedCall(0,t||re,n);return r.data=`isPause`,this._hasPause=1,ht(this,r,Tt(this,e))},n.removePause=function(e){var t=this._first;for(e=Tt(this,e);t;)t._start===e&&t.data===`isPause`&&it(t),t=t._next},n.killTweensOf=function(e,t,n){for(var r=this.getTweensOf(e,n),i=r.length;i--;)si!==r[i]&&r[i].kill(e,t);return this},n.getTweensOf=function(e,t){for(var n=[],r=cn(e),i=this._first,a=g(t),o;i;)i instanceof gi?ye(i._targets,r)&&(a?(!si||i._initted&&i._ts)&&i.globalTime(0)<=t&&i.globalTime(i.totalDuration())>t:!t||i.isActive())&&n.push(i):(o=i.getTweensOf(r,t)).length&&n.push.apply(n,o),i=i._next;return n},n.tweenTo=function(e,t){t||={};var n=this,r=Tt(n,e),i=t,a=i.startAt,o=i.onStart,c=i.onStartParams,l=i.immediateRender,u,d=gi.to(n,Ce({ease:t.ease||`none`,lazy:!1,immediateRender:!1,time:r,overwrite:`auto`,duration:t.duration||Math.abs((r-(a&&`time`in a?a.time:n._time))/n.timeScale())||s,onStart:function(){if(n.pause(),!u){var e=t.duration||Math.abs((r-(a&&`time`in a?a.time:n._time))/n.timeScale());d._dur!==e&&St(d,e,0,1).render(d._time,!0,!0),u=1}o&&o.apply(d,c||[])}},t));return l?d.render(0):d},n.tweenFromTo=function(e,t,n){return this.tweenTo(t,Ce({startAt:{time:Tt(this,e)}},n))},n.recent=function(){return this._recent},n.nextLabel=function(e){return e===void 0&&(e=this._time),wn(this,Tt(this,e))},n.previousLabel=function(e){return e===void 0&&(e=this._time),wn(this,Tt(this,e),1)},n.currentLabel=function(e){return arguments.length?this.seek(e,!0):this.previousLabel(this._time+s)},n.shiftChildren=function(e,t,n){n===void 0&&(n=0);var r=this._first,i=this.labels,a;for(e=U(e);r;)r._start>=n&&(r._start+=e,r._end+=e),r=r._next;if(t)for(a in i)i[a]>=n&&(i[a]+=e);return at(this)},n.invalidate=function(t){var n=this._first;for(this._lock=0;n;)n.invalidate(t),n=n._next;return e.prototype.invalidate.call(this,t)},n.clear=function(e){e===void 0&&(e=!0);for(var t=this._first,n;t;)n=t._next,this.remove(t),t=n;return this._dp&&(this._time=this._tTime=this._pTime=0),e&&(this.labels={}),at(this)},n.totalDuration=function(e){var t=0,n=this,r=n._last,i=1e8,a,o,s;if(arguments.length)return n.timeScale((n._repeat<0?n.duration():n.totalDuration())/(n.reversed()?-e:e));if(n._dirty){for(s=n.parent;r;)a=r._prev,r._dirty&&r.totalDuration(),(o=r._start)>i&&n._sort&&r._ts&&!n._lock?(n._lock=1,ht(n,r,o-r._delay,1)._lock=0):i=o,o<0&&r._ts&&(t-=o,(!s&&!n._dp||s&&s.smoothChildTiming)&&(n._start+=U(o/n._ts),n._time-=o,n._tTime-=o),n.shiftChildren(-o,!1,-1/0),i=0),r._end>t&&r._ts&&(t=r._end),r=a;St(n,n===N&&n._time>t?n._time:t,1,1),n._dirty=0}return n._tDur},t.updateRoot=function(e){if(N._ts&&(be(N,dt(e,N)),ue=pr.frame),pr.frame>=pe){pe+=hn.autoSleep||120;var t=N._first;if((!t||!t._ts)&&hn.autoSleep&&pr._listeners.length<2){for(;t&&!t._ts;)t=t._next;t||pr.sleep()}}},t}(ti);Ce(ni.prototype,{_lock:0,_hasPause:0,_forcing:0});var ri=function(e,t,n,r,i,a,o){var s=new ra(this._pt,e,t,0,1,wi,null,i),c=0,l=0,u,d,f,p,m,h,g,_;for(s.b=n,s.e=r,n+=``,r+=``,(g=~r.indexOf(`random(`))&&(r=xn(r)),a&&(_=[n,r],a(_,e,t),n=_[0],r=_[1]),d=n.match(k)||[];u=k.exec(r);)p=u[0],m=r.substring(c,u.index),f?f=(f+1)%5:m.substr(-5)===`rgba(`&&(f=1),p!==d[l++]&&(h=parseFloat(d[l-1])||0,s._pt={_next:s._pt,p:m||l===1?m:`,`,s:h,c:p.charAt(1)===`=`?W(h,p)-h:parseFloat(p)-h,m:f&&f<4?Math.round:0},c=k.lastIndex);return s.c=c<r.length?r.substring(c,r.length):``,s.fp=o,(A.test(r)||g)&&(s.e=0),this._pt=s,s},ii=function(e,t,n,r,i,a,o,s,c,l){h(r)&&(r=r(i||0,e,a));var u=e[t],d=n===`get`?h(u)?c?e[t.indexOf(`set`)||!h(e[`get`+t.substr(3)])?t:`get`+t.substr(3)](c):e[t]():u:n,f=h(u)?c?yi:vi:_i,p;if(m(r)&&(~r.indexOf(`random(`)&&(r=xn(r)),r.charAt(1)===`=`&&((p=W(d,r)+(nn(d)||0))||p===0)&&(r=p)),!l||d!==r||ci)return!isNaN(d*r)&&r!==``?(p=new ra(this._pt,e,t,+d||0,r-(d||0),typeof u==`boolean`?Ci:Si,0,f),c&&(p.fp=c),o&&p.modifier(o,this,e),this._pt=p):(!u&&!(t in e)&&z(t,r),ri.call(this,e,t,d,r,f,s||hn.stringFilter,c))},ai=function(e,t,n,r,i){if(h(e)&&(e=pi(e,i,t,n,r)),!v(e)||e.style&&e.nodeType||C(e)||S(e))return m(e)?pi(e,i,t,n,r):e;var a={},o;for(o in e)a[o]=pi(e[o],i,t,n,r);return a},oi=function(e,t,n,r,i,a){var o,s,c,l;if(de[e]&&(o=new de[e]).init(i,o.rawVars?t[e]:ai(t[e],r,i,a,n),n,r,a)!==!1&&(n._pt=s=new ra(n._pt,i,e,0,1,o.render,o,0,o.priority),n!==er))for(c=n._ptLookup[n._targets.indexOf(i)],l=o._props.length;l--;)c[o._props[l]]=s;return o},si,ci,li=function e(t,n,r){var o=t.vars,c=o.ease,l=o.startAt,u=o.immediateRender,d=o.lazy,f=o.onUpdate,p=o.runBackwards,m=o.yoyoEase,h=o.keyframes,g=o.autoRevert,_=t._dur,v=t._startAt,b=t._targets,x=t.parent,S=x&&x.data===`nested`?x.vars.targets:b,C=t._overwrite===`auto`&&!i,w=t.timeline,T=o.easeReverse||m,E,D,O,k,A,j,M,P,F,I,L,R,ee;if(!w||h&&c||(c=`none`),t._ease=Sr(c,gn.ease),t._rEase=T&&(Sr(T)||t._ease),t._from=!w&&!!o.runBackwards,t._from&&(t.ratio=1),!w||h&&!o.stagger){if(P=b[0]?_e(b[0]).harness:0,R=P&&o[P.prop],E=Ee(o,se),v&&(v._zTime<0&&v.progress(1),n<0&&p&&u&&!g?v.render(-1,!0):v.revert(p&&_?ae:ie),v._lazy=0),l){if(it(t._startAt=gi.set(b,Ce({data:`isStart`,overwrite:!1,parent:x,immediateRender:!0,lazy:!v&&y(d),startAt:null,delay:0,onUpdate:f&&function(){return Tn(t,`onUpdate`)},stagger:0},l))),t._startAt._dp=0,t._startAt._sat=t,n<0&&(a||!u&&!g)&&t._startAt.revert(ae),u&&_&&n<=0&&r<=0){n&&(t._zTime=n);return}}else if(p&&_&&!v){if(n&&(u=!1),O=Ce({overwrite:!1,data:`isFromStart`,lazy:u&&!v&&y(d),immediateRender:u,stagger:0,parent:x},E),R&&(O[P.prop]=R),it(t._startAt=gi.set(b,O)),t._startAt._dp=0,t._startAt._sat=t,n<0&&(a?t._startAt.revert(ae):t._startAt.render(-1,!0)),t._zTime=n,!u)e(t._startAt,s,s);else if(!n)return}for(t._pt=t._ptCache=0,d=_&&y(d)||d&&!_,D=0;D<b.length;D++){if(A=b[D],M=A._gsap||ge(b)[D]._gsap,t._ptLookup[D]=I={},le[M.id]&&ce.length&&G(),L=S===b?D:S.indexOf(A),P&&(F=new P).init(A,R||E,t,L,S)!==!1&&(t._pt=k=new ra(t._pt,A,F.name,0,1,F.render,F,0,F.priority),F._props.forEach(function(e){I[e]=k}),F.priority&&(j=1)),!P||R)for(O in E)de[O]&&(F=oi(O,E,t,L,A,S))?F.priority&&(j=1):I[O]=k=ii.call(t,A,O,`get`,E[O],L,S,0,o.stringFilter);t._op&&t._op[D]&&t.kill(A,t._op[D]),C&&t._pt&&(si=t,N.killTweensOf(A,I,t.globalTime(n)),ee=!t.parent,si=0),t._pt&&d&&(le[M.id]=1)}j&&na(t),t._onInit&&t._onInit(t)}t._onUpdate=f,t._initted=(!t._op||t._pt)&&!ee,h&&n<=0&&w.render(1e8,!0,!0)},ui=function(e,t,n,r,i,a,o,s){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],l,u,d,f;if(!c)for(c=e._ptCache[t]=[],d=e._ptLookup,f=e._targets.length;f--;){if((l=d[f][t])&&l.d&&l.d._pt)for(l=l.d._pt;l&&l.p!==t&&l.fp!==t;)l=l._next;if(!l)return ci=1,e.vars[t]=`+=0`,li(e,o),ci=0,s?B(t+` not eligible for reset. Try splitting into individual properties`):1;c.push(l)}for(f=c.length;f--;)u=c[f],l=u._pt||u,l.s=(r||r===0)&&!i?r:l.s+(r||0)+a*l.c,l.c=n-l.s,u.e&&(u.e=H(n)+nn(u.e)),u.b&&(u.b=l.s+nn(u.b))},di=function(e,t){var n=e[0]?_e(e[0]).harness:0,r=n&&n.aliases,i,a,o,s;if(!r)return t;for(a in i=Te({},t),r)if(a in i)for(s=r[a].split(`,`),o=s.length;o--;)i[s[o]]=i[a];return i},fi=function(e,t,n,r){var i=t.ease||r||`power1.inOut`,a,o;if(C(t))o=n[e]||(n[e]=[]),t.forEach(function(e,n){return o.push({t:n/(t.length-1)*100,v:e,e:i})});else for(a in t)o=n[a]||(n[a]=[]),a===`ease`||o.push({t:parseFloat(e),v:t[a],e:i})},pi=function(e,t,n,r,i){return h(e)?e.call(t,n,r,i):m(e)&&~e.indexOf(`random(`)?xn(e):e},mi=he+`repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert`,hi={};ve(mi+`,id,stagger,delay,duration,paused,scrollTrigger`,function(e){return hi[e]=1}),mi=mi.split(`,`);var gi=/*#__PURE__*/ function(e){pn(t,e);function t(t,n,r,a){var o;typeof n==`number`&&(r.duration=n,n=r,r=null),o=e.call(this,a?n:et(n))||this;var c=o.vars,l=c.duration,u=c.delay,d=c.immediateRender,f=c.stagger,p=c.overwrite,m=c.keyframes,h=c.defaults,_=c.scrollTrigger,b=n.parent||N,w=(C(t)||S(t)?g(t[0]):`length`in n)?[t]:cn(t),T,E,D,O,k,A,j,M;if(o._targets=w.length?ge(w):B(`GSAP target `+t+` not found. https://gsap.com`,!hn.nullTargetWarn)||[],o._ptLookup=[],o._overwrite=p,m||f||x(l)||x(u)){n=o.vars;var P=n.easeReverse||n.yoyoEase;if((T=o.timeline=new ni({data:`nested`,defaults:h||{},targets:b&&b.data===`nested`?b.vars.targets:w})).kill(),T.parent=T._dp=rn(o),T._start=0,f||x(l)||x(u)){if(O=w.length,j=f&&dn(f),v(f))for(k in f)~mi.indexOf(k)&&(M||={},M[k]=f[k]);for(E=0;E<O;E++)D=Ee(n,hi),D.stagger=0,P&&(D.easeReverse=P),M&&Te(D,M),A=w[E],D.duration=+pi(l,rn(o),E,A,w),D.delay=(+pi(u,rn(o),E,A,w)||0)-o._delay,!f&&O===1&&D.delay&&(o._delay=u=D.delay,o._start+=u,D.delay=0),T.to(A,D,j?j(E,A,w):0),T._ease=hr.none;T.duration()?l=u=0:o.timeline=0}else if(m){et(Ce(T.vars.defaults,{ease:`none`})),T._ease=Sr(m.ease||n.ease||`none`);var F=0,I,L,R;if(C(m))m.forEach(function(e){return T.to(w,e,`>`)}),T.duration();else{for(k in D={},m)k===`ease`||k===`easeEach`||fi(k,m[k],D,m.easeEach);for(k in D)for(I=D[k].sort(function(e,t){return e.t-t.t}),E=F=0;E<I.length;E++)L=I[E],R={ease:L.e,duration:(L.t-(E?I[E-1].t:0))/100*l},R[k]=L.v,T.to(w,R,F),F+=R.duration;T.duration()<l&&T.to({},{duration:l-T.duration()})}}l||o.duration(l=T.duration())}else o.timeline=0;return p===!0&&!i&&(si=rn(o),N.killTweensOf(w),si=0),ht(b,rn(o),r),n.reversed&&o.reverse(),n.paused&&o.paused(!0),(d||!l&&!m&&o._start===U(b._time)&&y(d)&&ct(rn(o))&&b.data!==`nested`)&&(o._tTime=-s,o.render(Math.max(0,-u)||0)),_&&gt(rn(o),_),o}var n=t.prototype;return n.render=function(e,t,n){var r=this._time,i=this._tDur,a=this._dur,o=e<0,c=e>i-s&&!o?i:e<s?0:e,l,u,d,f,p,m,h,g;if(!a)bt(this,e,t,n);else if(c!==this._tTime||!e||n||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==o||this._lazy){if(l=c,g=this.timeline,this._repeat){if(f=a+this._rDelay,this._repeat<-1&&o)return this.totalTime(f*100+e,t,n);if(l=U(c%f),c===i?(d=this._repeat,l=a):(p=U(c/f),(d=~~p)&&d===p?(l=a,d--):l>a&&(l=a)),(m=this._yoyo&&d&1)&&(l=a-l),p=ut(this._tTime,f),l===r&&!n&&this._initted&&d===p)return this._tTime=c,this;d!==p&&this.vars.repeatRefresh&&!m&&!this._lock&&l!==f&&this._initted&&(this._lock=n=1,this.render(U(f*d),!0).invalidate()._lock=0)}if(!this._initted){if(_t(this,o?e:l,n,t,c))return this._tTime=0,this;if(r!==this._time&&!(n&&this.vars.repeatRefresh&&d!==p))return this;if(a!==this._dur)return this.render(e,t,n)}if(this._rEase){var _=l<r;if(_!==this._inv){var v=_?r:a-r;this._inv=_,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=r,this._invRecip=v?(_?-1:1)/v:0,this._invScale=_?-this.ratio:1-this.ratio,this._invEase=_?this._rEase:this._ease}this.ratio=h=this._invRatio+this._invScale*this._invEase((l-this._invTime)*this._invRecip)}else this.ratio=h=this._ease(l/a);if(this._from&&(this.ratio=h=1-h),this._tTime=c,this._time=l,!this._act&&this._ts&&(this._act=1,this._lazy=0),!r&&c&&!t&&!p&&(Tn(this,`onStart`),this._tTime!==c))return this;for(u=this._pt;u;)u.r(h,u.d),u=u._next;g&&g.render(e<0?e:g._dur*g._ease(l/this._dur),t,n)||this._startAt&&(this._zTime=e),this._onUpdate&&!t&&(o&&st(this,e,t,n),Tn(this,`onUpdate`)),this._repeat&&d!==p&&this.vars.onRepeat&&!t&&this.parent&&Tn(this,`onRepeat`),c!==this._tDur&&c||this._tTime!==c||(o&&!this._onUpdate&&st(this,e,!0,!0),(e||!a)&&(c===this._tDur&&this._ts>0||!c&&this._ts<0)&&it(this,1),!t&&(!o||r)&&(c||r||m)&&(Tn(this,c===i?`onComplete`:`onReverseComplete`,!0),this._prom&&!(c<i&&this.timeScale()>0)&&this._prom()))}return this},n.targets=function(){return this._targets},n.invalidate=function(t){return t&&this.vars.runBackwards||(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(t),e.prototype.invalidate.call(this,t)},n.resetTo=function(e,t,n,r,i){fr||pr.wake(),this._ts||this.play();var a=Math.min(this._dur,(this._dp._time-this._start)*this._ts),o;return this._initted||li(this,a),o=this._ease(a/this._dur),ui(this,e,t,n,r,o,a,i)?this.resetTo(e,t,n,r,1):(pt(this,0),this.parent||nt(this._dp,this,`_first`,`_last`,this._dp._sort?`_start`:0),this.render(0))},n.kill=function(e,t){if(t===void 0&&(t=`all`),!e&&(!t||t===`all`))return this._lazy=this._pt=0,this.parent?En(this):this.scrollTrigger&&this.scrollTrigger.kill(!!a),this;if(this.timeline){var n=this.timeline.totalDuration();return this.timeline.killTweensOf(e,t,si&&si.vars.overwrite!==!0)._first||En(this),this.parent&&n!==this.timeline.totalDuration()&&St(this,this._dur*this.timeline._tDur/n,0,1),this}var r=this._targets,i=e?cn(e):r,o=this._ptLookup,s=this._pt,c,l,u,d,f,p,h;if((!t||t===`all`)&&tt(r,i))return t===`all`&&(this._pt=0),En(this);for(c=this._op=this._op||[],t!==`all`&&(m(t)&&(f={},ve(t,function(e){return f[e]=1}),t=f),t=di(r,t)),h=r.length;h--;)if(~i.indexOf(r[h]))for(f in l=o[h],t===`all`?(c[h]=t,d=l,u={}):(u=c[h]=c[h]||{},d=t),d)(p=l&&l[f])&&(`kill`in p.d&&p.d.kill(f)!==!0||rt(this,p,`_pt`),delete l[f]),u!==`all`&&(u[f]=1);return this._initted&&!this._pt&&s&&En(this),this},t.to=function(e,n){return new t(e,n,arguments[2])},t.from=function(e,t){return Et(1,arguments)},t.delayedCall=function(e,n,r,i){return new t(n,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:e,onComplete:n,onReverseComplete:n,onCompleteParams:r,onReverseCompleteParams:r,callbackScope:i})},t.fromTo=function(e,t,n){return Et(2,arguments)},t.set=function(e,n){return n.duration=0,n.repeatDelay||(n.repeat=0),new t(e,n)},t.killTweensOf=function(e,t,n){return N.killTweensOf(e,t,n)},t}(ti);Ce(gi.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0}),ve(`staggerTo,staggerFrom,staggerFromTo`,function(e){gi[e]=function(){var t=new ni,n=an.call(arguments,0);return n.splice(e===`staggerFromTo`?5:4,0,0),t[e].apply(t,n)}});var _i=function(e,t,n){return e[t]=n},vi=function(e,t,n){return e[t](n)},yi=function(e,t,n,r){return e[t](r.fp,n)},bi=function(e,t,n){return e.setAttribute(t,n)},xi=function(e,t){return h(e[t])?vi:_(e[t])&&e.setAttribute?bi:_i},Si=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},Ci=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},wi=function(e,t){var n=t._pt,r=``;if(!e&&t.b)r=t.b;else if(e===1&&t.e)r=t.e;else{for(;n;)r=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+r,n=n._next;r+=t.c}t.set(t.t,t.p,r,t)},Ti=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},Ei=function(e,t,n,r){for(var i=this._pt,a;i;)a=i._next,i.p===r&&i.modifier(e,t,n),i=a},ea=function(e){for(var t=this._pt,n,r;t;)r=t._next,t.p===e&&!t.op||t.op===e?rt(this,t,`_pt`):t.dep||(n=1),t=r;return!n},ta=function(e,t,n,r){r.mSet(e,t,r.m.call(r.tween,n,r.mt),r)},na=function(e){for(var t=e._pt,n,r,i,a;t;){for(n=t._next,r=i;r&&r.pr>t.pr;)r=r._next;(t._prev=r?r._prev:a)?t._prev._next=t:i=t,(t._next=r)?r._prev=t:a=t,t=n}e._pt=i},ra=/*#__PURE__*/ function(){function e(e,t,n,r,i,a,o,s,c){this.t=t,this.s=r,this.c=i,this.p=n,this.r=a||Si,this.d=o||this,this.set=s||_i,this.pr=c||0,this._next=e,e&&(e._prev=this)}var t=e.prototype;return t.modifier=function(e,t,n){this.mSet=this.mSet||this.set,this.set=ta,this.m=e,this.mt=n,this.tween=t},e}();ve(he+`parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse`,function(e){return se[e]=1}),L.TweenMax=L.TweenLite=gi,L.TimelineLite=L.TimelineMax=ni,N=new ni({sortChildren:!1,defaults:gn,autoRemoveChildren:!0,id:`root`,smoothChildTiming:!0}),hn.stringFilter=dr;var ia=[],aa={},oa=[],sa=0,ca=0,la=function(e){return(aa[e]||oa).map(function(e){return e()})},ua=function(){var e=Date.now(),t=[];e-sa>2&&(la(`matchMediaInit`),ia.forEach(function(e){var n=e.queries,r=e.conditions,i,a,o,s;for(a in n)(i=P.matchMedia(n[a]).matches)&&(o=1),i!==r[a]&&(r[a]=i,s=1);s&&(e.revert(),o&&t.push(e))}),la(`matchMediaRevert`),t.forEach(function(e){return e.onMatch(e,function(t){return e.add(null,t)})}),sa=e,la(`matchMedia`))},da=/*#__PURE__*/ function(){function e(e,t){this.selector=t&&ln(t),this.data=[],this._r=[],this.isReverted=!1,this.id=ca++,e&&this.add(e)}var t=e.prototype;return t.add=function(e,t,n){h(e)&&(n=t,t=e,e=h);var r=this,i=function(){var e=o,i=r.selector,a;return e&&e!==r&&e.data.push(r),n&&(r.selector=ln(n)),o=r,a=t.apply(r,arguments),h(a)&&r._r.push(a),o=e,r.selector=i,r.isReverted=!1,a};return r.last=i,e===h?i(r,function(e){return r.add(null,e)}):e?r[e]=i:i},t.ignore=function(e){var t=o;o=null,e(this),o=t},t.getTweens=function(){var t=[];return this.data.forEach(function(n){return n instanceof e?t.push.apply(t,n.getTweens()):n instanceof gi&&!(n.parent&&n.parent.data===`nested`)&&t.push(n)}),t},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(e,t){var n=this;if(e?(function(){for(var t=n.getTweens(),r=n.data.length,i;r--;)(i=n.data[r]).data===`isFlip`&&(i.revert(),i.getChildren(!0,!0,!1).forEach(function(e){return t.splice(t.indexOf(e),1)}));for(t.map(function(e){return{g:e._dur||e._delay||e._sat&&!e._sat.vars.immediateRender?e.globalTime(0):-1/0,t:e}}).sort(function(e,t){return t.g-e.g||-1/0}).forEach(function(t){return t.t.revert(e)}),r=n.data.length;r--;)(i=n.data[r])instanceof ni?i.data!==`nested`&&(i.scrollTrigger&&i.scrollTrigger.revert(),i.kill()):!(i instanceof gi)&&i.revert&&i.revert(e);n._r.forEach(function(t){return t(e,n)}),n.isReverted=!0})():this.data.forEach(function(e){return e.kill&&e.kill()}),this.clear(),t){for(var r=ia.length;r--;)ia[r].id===this.id&&ia.splice(r,1);this._mqs&&this._mqs.forEach(function(e){return e.removeListener?e.removeListener(ua):e.removeEventListener(`change`,ua)}),this._mqs=null}},t.revert=function(e){this.kill(e||{})},e}(),fa=/*#__PURE__*/ function(){function e(e){this.contexts=[],this.scope=e,o&&o.data.push(this)}var t=e.prototype;return t.add=function(e,t,n){v(e)||(e={matches:e});var r=new da(0,n||this.scope),i=r.conditions={},a,s,c;for(s in o&&!r.selector&&(r.selector=o.selector),this.contexts.push(r),t=r.add(`onMatch`,t),r.queries=e,e)s===`all`?c=1:(a=P.matchMedia(e[s]))&&(ia.indexOf(r)<0&&ia.push(r),(i[s]=a.matches)&&(c=1),a.addListener?a.addListener(ua):a.addEventListener(`change`,ua),(r._mqs||=[]).push(a));return c&&t(r,function(e){return r.add(null,e)}),this},t.revert=function(e){this.kill(e||{})},t.kill=function(e){this.contexts.forEach(function(t){return t.kill(e,!0)})},e}(),pa={registerPlugin:function(){for(var e=arguments.length,t=Array(e),n=0;n<e;n++)t[n]=arguments[n];t.forEach(function(e){return nr(e)})},timeline:function(e){return new ni(e)},getTweensOf:function(e,t){return N.getTweensOf(e,t)},getProperty:function(e,t,n,r){m(e)&&(e=cn(e)[0]);var i=_e(e||{}).get,a=n?Se:xe;return n===`native`&&(n=``),e&&(t?a((de[t]&&de[t].get||i)(e,t,n,r)):function(t,n,r){return a((de[t]&&de[t].get||i)(e,t,n,r))})},quickSetter:function(e,t,n){if((e=cn(e)).length>1){var r=e.map(function(e){return _a.quickSetter(e,t,n)}),i=r.length;return function(e){for(var t=i;t--;)r[t](e)}}e=e[0]||{};var a=de[t],o=_e(e),s=o.harness&&(o.harness.aliases||{})[t]||t,c=a?function(t){var r=new a;er._pt=0,r.init(e,n?t+n:t,er,0,[e]),r.render(1,r),er._pt&&Ti(1,er)}:o.set(e,s);return a?c:function(t){return c(e,s,n?t+n:t,o,1)}},quickTo:function(e,t,n){var r,i=_a.to(e,Ce((r={},r[t]=`+=0.1`,r.paused=!0,r.stagger=0,r),n||{})),a=function(e,n,r){return i.resetTo(t,e,n,r)};return a.tween=i,a},isTweening:function(e){return N.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=Sr(e.ease,gn.ease)),q(gn,e||{})},config:function(e){return q(hn,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,r=e.plugins,i=e.defaults,a=e.extendTimeline;(r||``).split(`,`).forEach(function(e){return e&&!de[e]&&!L[e]&&B(t+` effect requires `+e+` plugin.`)}),fe[t]=function(e,t,r){return n(cn(e),Ce(t||{},i),r)},a&&(ni.prototype[t]=function(e,n,r){return this.add(fe[t](e,v(n)?n:(r=n)&&{},this),r)})},registerEase:function(e,t){hr[e]=Sr(t)},parseEase:function(e,t){return arguments.length?Sr(e,t):hr},getById:function(e){return N.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new ni(e),r,i;for(n.smoothChildTiming=y(e.smoothChildTiming),N.remove(n),n._dp=0,n._time=n._tTime=N._time,r=N._first;r;)i=r._next,(t||!(!r._dur&&r instanceof gi&&r.vars.onComplete===r._targets[0]))&&ht(n,r,r._start-r._delay),r=i;return ht(N,n,0),n},context:function(e,t){return e?new da(e,t):o},matchMedia:function(e){return new fa(e)},matchMediaRefresh:function(){return ia.forEach(function(e){var t=e.conditions,n,r;for(r in t)t[r]&&(t[r]=!1,n=1);n&&e.revert()})||ua()},addEventListener:function(e,t){var n=aa[e]||(aa[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=aa[e],r=n&&n.indexOf(t);r>=0&&n.splice(r,1)},utils:{wrap:yn,wrapYoyo:bn,distribute:dn,random:mn,snap:t,normalize:_n,getUnit:nn,clamp:e,splitColor:or,toArray:cn,selector:ln,mapRange:Sn,pipe:n,unitize:r,interpolate:Cn,shuffle:un},install:te,effects:fe,ticker:pr,updateRoot:ni.updateRoot,plugins:de,globalTimeline:N,core:{PropTween:ra,globals:ne,Tween:gi,Timeline:ni,Animation:ti,getCache:_e,_removeLinkedListItem:rt,reverting:function(){return a},context:function(e){return e&&o&&(o.data.push(e),e._ctx=o),o},suppressOverwrites:function(e){return i=e}}};ve(`to,from,fromTo,delayedCall,set,killTweensOf`,function(e){return pa[e]=gi[e]}),pr.add(ni.updateRoot),er=pa.to({},{duration:0});var ma=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},ha=function(e,t){var n=e._targets,r,i,a;for(r in t)for(i=n.length;i--;)a=e._ptLookup[i][r],(a&&=a.d)&&(a._pt&&(a=ma(a,r)),a&&a.modifier&&a.modifier(t[r],e,n[i],r))},ga=function(e,t){return{name:e,headless:1,rawVars:1,init:function(e,n,r){r._onInit=function(e){var r,i;if(m(n)&&(r={},ve(n,function(e){return r[e]=1}),n=r),t){for(i in r={},n)r[i]=t(n[i]);n=r}ha(e,n)}}}},_a=pa.registerPlugin({name:`attr`,init:function(e,t,n,r,i){var a,o,s;for(a in this.tween=n,t)s=e.getAttribute(a)||``,o=this.add(e,`setAttribute`,(s||0)+``,t[a],r,i,0,0,a),o.op=a,o.b=s,this._props.push(a)},render:function(e,t){for(var n=t._pt;n;)a?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:`endArray`,headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},ga(`roundProps`,fn),ga(`modifiers`),ga(`snap`,t))||pa;gi.version=ni.version=_a.version=`3.15.1`,ee=1,b()&&mr(),hr.Power0,hr.Power1,hr.Power2,hr.Power3,hr.Power4,hr.Linear,hr.Quad,hr.Cubic,hr.Quart,hr.Quint,hr.Strong,hr.Elastic,hr.Back,hr.SteppedEase,hr.Bounce,hr.Sine,hr.Expo,hr.Circ;
/*!
* CSSPlugin 3.15.1
* https://gsap.com
*
* Copyright 2008-2026, GreenSock. All rights reserved.
* Subject to the terms at https://gsap.com/standard-license
* @author: Jack Doyle, jack@greensock.com
*/
var va,ya,ba,xa,Sa,Ca,wa,Ta=function(){return typeof window<`u`},Ea={},eo=180/Math.PI,to=Math.PI/180,no=Math.atan2,ro=1e8,io=/([A-Z])/g,ao=/(left|right|width|margin|padding|x)/i,oo=/[\s,\(]\S/,so={autoAlpha:`opacity,visibility`,scale:`scaleX,scaleY`,alpha:`opacity`},co=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},lo=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},uo=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},fo=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},po=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},mo=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},ho=function(e,t){return t.set(t.t,t.p,e===1?t.e:t.b,t)},go=function(e,t,n){return e.style[t]=n},_o=function(e,t,n){return e.style.setProperty(t,n)},vo=function(e,t,n){return e._gsap[t]=n},yo=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},bo=function(e,t,n,r,i){var a=e._gsap;a.scaleX=a.scaleY=n,a.renderTransform(i,a)},xo=function(e,t,n,r,i){var a=e._gsap;a[t]=n,a.renderTransform(i,a)},So=`transform`,Co=So+`Origin`,wo=function e(t,n){var r=this,i=this.target,a=i.style,o=i._gsap;if(t in Ea&&a){if(this.tfm=this.tfm||{},t!==`transform`)~(t=so[t]||t).indexOf(`,`)?t.split(`,`).forEach(function(e){return r.tfm[e]=gs(i,e)}):this.tfm[t]=o.x?o[t]:gs(i,t),t===Co&&(this.tfm.zOrigin=o.zOrigin);else return so.transform.split(`,`).forEach(function(t){return e.call(r,t,n)});if(this.props.indexOf(So)>=0)return;o.svg&&(this.svgo=i.getAttribute(`data-svg-origin`),this.props.push(Co,n,``)),t=So}(a||n)&&this.props.push(t,n,a[t])},To=function(e){e.translate&&(e.removeProperty(`translate`),e.removeProperty(`scale`),e.removeProperty(`rotate`))},Eo=function(){for(var e=this.props,t=this.target,n=t.style,r=t._gsap,i=0,a;i<e.length;i+=3)e[i+1]?e[i+1]===2?t[e[i]](e[i+2]):t[e[i]]=e[i+2]:e[i+2]?n[e[i]]=e[i+2]:n.removeProperty(e[i].substr(0,2)===`--`?e[i]:e[i].replace(io,`-$1`).toLowerCase());if(this.tfm){for(a in this.tfm)r[a]=this.tfm[a];r.svg&&(r.renderTransform(),t.setAttribute(`data-svg-origin`,this.svgo||``)),(i=wa())&&i.isStart||n[So]||(To(n),r.zOrigin&&n[Co]&&(n[Co]+=` `+r.zOrigin+`px`,r.zOrigin=0,r.renderTransform()),r.uncache=1)}},es=function(e,t){var n={target:e,props:[],revert:Eo,save:wo};return e._gsap||_a.core.getCache(e),t&&e.style&&e.nodeType&&t.split(`,`).forEach(function(e){return n.save(e)}),n},ts,ns=function(e,t){var n=ya.createElementNS?ya.createElementNS((t||`http://www.w3.org/1999/xhtml`).replace(/^https/,`http`),e):ya.createElement(e);return n&&n.style?n:ya.createElement(e)},rs=function e(t,n,r){var i=getComputedStyle(t);return i[n]||i.getPropertyValue(n.replace(io,`-$1`).toLowerCase())||i.getPropertyValue(n)||!r&&e(t,as(n)||n,1)||``},is=`O,Moz,ms,Ms,Webkit`.split(`,`),as=function(e,t,n){var r=(t||Sa).style,i=5;if(e in r&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);i--&&!(is[i]+e in r););return i<0?null:(i===3?`ms`:i>=0?is[i]:``)+e},os=function(){Ta()&&window.document&&(va=window,ya=va.document,ba=ya.documentElement,Sa=ns(`div`)||{style:{}},ns(`div`),So=as(So),Co=So+`Origin`,Sa.style.cssText=`border-width:0;line-height:0;position:absolute;padding:0`,ts=!!as(`perspective`),wa=_a.core.reverting,xa=1)},ss=function(e){var t=e.ownerSVGElement,n=ns(`svg`,t&&t.getAttribute(`xmlns`)||`http://www.w3.org/2000/svg`),r=e.cloneNode(!0),i;r.style.display=`block`,n.appendChild(r),ba.appendChild(n);try{i=r.getBBox()}catch{}return n.removeChild(r),ba.removeChild(n),i},cs=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},ls=function(e){var t,n;try{t=e.getBBox()}catch{t=ss(e),n=1}return t&&(t.width||t.height)||n||(t=ss(e)),t&&!t.width&&!t.x&&!t.y?{x:+cs(e,[`x`,`cx`,`x1`])||0,y:+cs(e,[`y`,`cy`,`y1`])||0,width:0,height:0}:t},us=function(e){return!(!e.getCTM||e.parentNode&&!e.ownerSVGElement||!ls(e))},ds=function(e,t){if(t){var n=e.style,r;t in Ea&&t!==Co&&(t=So),n.removeProperty?(((r=t.substr(0,2))===`ms`||t.substr(0,6)===`webkit`)&&(t=`-`+t),n.removeProperty(r===`--`?t:t.replace(io,`-$1`).toLowerCase())):n.removeAttribute(t)}},fs=function(e,t,n,r,i,a){var o=new ra(e._pt,t,n,0,1,a?ho:mo);return e._pt=o,o.b=r,o.e=i,e._props.push(n),o},ps={deg:1,rad:1,turn:1},ms={grid:1,flex:1},hs=function e(t,n,r,i){var a=parseFloat(r)||0,o=(r+``).trim().substr((a+``).length)||`px`,s=Sa.style,c=ao.test(n),l=t.tagName.toLowerCase()===`svg`,u=(l?`client`:`offset`)+(c?`Width`:`Height`),d=i===`px`,f=i===`%`,p,m,h,g;if(i===o||!a||ps[i]||ps[o])return a;if(o!==`px`&&!d&&(a=e(t,n,r,`px`)),g=t.getCTM&&us(t),(f||o===`%`)&&(Ea[n]||~n.indexOf(`adius`)))return p=g?t.getBBox()[c?`width`:`height`]:t[u],H(f?a/p*100:a/100*p);if(s[c?`width`:`height`]=100+(d?o:i),m=i!==`rem`&&~n.indexOf(`adius`)||i===`em`&&t.appendChild&&!l?t:t.parentNode,g&&(m=(t.ownerSVGElement||{}).parentNode),m&&m!==ya&&m.appendChild||(m=ya.body),(h=m._gsap)&&f&&h.width&&c&&h.time===pr.time&&!h.uncache)return H(a/h.width*100);if(f&&(n===`height`||n===`width`)){var _=t.style[n];t.style[n]=100+i,p=t[u],_?t.style[n]=_:ds(t,n)}else(f||o===`%`)&&!ms[rs(m,`display`)]&&(s.position=rs(t,`position`)),m===t&&(s.position=`static`),m.appendChild(Sa),p=Sa[u],m.removeChild(Sa),s.position=`absolute`;return c&&f&&(h=_e(m),h.time=pr.time,h.width=m[u]),H(d?p*a/100:p&&a?100/p*a:0)},gs=function(e,t,n,r){var i;return xa||os(),t in so&&t!==`transform`&&~(t=so[t]).indexOf(`,`)&&(t=t.split(`,`)[0]),Ea[t]&&t!==`transform`?(i=tc(e,r),i=t===`transformOrigin`?i.svg?i.origin:nc(rs(e,Co))+` `+i.zOrigin+`px`:i[t]):(!(i=e.style[t])||i===`auto`||r||~(i+``).indexOf(`calc(`))&&(i=xs[t]&&xs[t](e,t,n)||rs(e,t)||V(e,t)||+(t===`opacity`)),n&&!~(i+``).trim().indexOf(` `)?hs(e,t,i,n)+n:i},_s=function(e,t,n,r){if(!n||n===`none`){var i=as(t,e,1),a=i&&rs(e,i,1);a&&a!==n?(t=i,n=a):t===`borderColor`&&(n=rs(e,`borderTopColor`))}var o=new ra(this._pt,e.style,t,0,1,wi),s=0,c=0,l,u,d,f,p,m,h,g,_,v,y;if(o.b=n,o.e=r,n+=``,(r+=``).substring(0,6)===`var(--`&&(r=rs(e,r.substring(4,r.indexOf(`)`)))),r===`auto`&&(m=e.style[t],e.style[t]=r,r=rs(e,t)||r,m?e.style[t]=m:ds(e,t)),l=[n,r],dr(l),n=l[0],r=l[1],d=n.match(O)||[],(r.match(O)||[]).length){for(;u=O.exec(r);)h=u[0],_=r.substring(s,u.index),p?p=(p+1)%5:(_.substr(-5)===`rgba(`||_.substr(-5)===`hsla(`)&&(p=1),h!==(m=d[c++]||``)&&(f=parseFloat(m)||0,y=m.substr((f+``).length),h.charAt(1)===`=`&&(h=W(f,h)+y),g=parseFloat(h),v=h.substr((g+``).length),s=O.lastIndex-v.length,v||(v=v||hn.units[t]||y,s===r.length&&(r+=v,o.e+=v)),y!==v&&(f=hs(e,t,m,v)||0),o._pt={_next:o._pt,p:_||c===1?_:`,`,s:f,c:g-f,m:p&&p<4||t===`zIndex`?Math.round:0});o.c=s<r.length?r.substring(s,r.length):``}else o.r=t===`display`&&r===`none`?ho:mo;return A.test(r)&&(o.e=0),this._pt=o,o},vs={top:`0%`,bottom:`100%`,left:`0%`,right:`100%`,center:`50%`},ys=function(e){var t=e.split(` `),n=t[0],r=t[1]||`50%`;return(n===`top`||n===`bottom`||r===`left`||r===`right`)&&(e=n,n=r,r=e),t[0]=vs[n]||n,t[1]=vs[r]||r,t.join(` `)},bs=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,r=n.style,i=t.u,a=n._gsap,o,s,c;if(i===`all`||i===!0)r.cssText=``,s=1;else for(i=i.split(`,`),c=i.length;--c>-1;)o=i[c],Ea[o]&&(s=1,o=o===`transformOrigin`?Co:So),ds(n,o);s&&(ds(n,So),a&&(a.svg&&n.removeAttribute(`transform`),r.scale=r.rotate=r.translate=`none`,tc(n,1),a.uncache=1,To(r)))}},xs={clearProps:function(e,t,n,r,i){if(i.data!==`isFromStart`){var a=e._pt=new ra(e._pt,t,n,0,0,bs);return a.u=r,a.pr=-10,a.tween=i,e._props.push(n),1}}},Ss=[1,0,0,1,0,0],Cs={},ws=function(e){return e===`matrix(1, 0, 0, 1, 0, 0)`||e===`none`||!e},Ts=function(e){var t=rs(e,So);return ws(t)?Ss:t.substr(7).match(D).map(H)},Es=function(e,t){var n=e._gsap||_e(e),r=e.style,i=Ts(e),a,o,s,c;return n.svg&&e.getAttribute(`transform`)?(s=e.transform.baseVal.consolidate().matrix,(i=[s.a,s.b,s.c,s.d,s.e,s.f]).join(`,`)===`1,0,0,1,0,0`?Ss:i):(i===Ss&&!e.offsetParent&&e!==ba&&!n.svg&&(s=r.display,r.display=`block`,(a=e.parentNode)&&(e.offsetParent||e.getBoundingClientRect().width)||(c=1,o=e.nextElementSibling,ba.appendChild(e)),i=Ts(e),s?r.display=s:ds(e,`display`),c&&(o?a.insertBefore(e,o):a?a.appendChild(e):ba.removeChild(e))),t&&i.length>6?[i[0],i[1],i[4],i[5],i[12],i[13]]:i)},ec=function(e,t,n,r,i,a){var o=e._gsap,s=i||Es(e,!0),c=o.xOrigin||0,l=o.yOrigin||0,u=o.xOffset||0,d=o.yOffset||0,f=s[0],p=s[1],m=s[2],h=s[3],g=s[4],_=s[5],v=t.split(` `),y=parseFloat(v[0])||0,b=parseFloat(v[1])||0,x,S,C,w;n?s!==Ss&&(S=f*h-p*m)&&(C=h/S*y+b*(-m/S)+(m*_-h*g)/S,w=y*(-p/S)+f/S*b-(f*_-p*g)/S,y=C,b=w):(x=ls(e),y=x.x+(~v[0].indexOf(`%`)?y/100*x.width:y),b=x.y+(~(v[1]||v[0]).indexOf(`%`)?b/100*x.height:b)),r||r!==!1&&o.smooth?(g=y-c,_=b-l,o.xOffset=u+(g*f+_*m)-g,o.yOffset=d+(g*p+_*h)-_):o.xOffset=o.yOffset=0,o.xOrigin=y,o.yOrigin=b,o.smooth=!!r,o.origin=t,o.originIsAbsolute=!!n,e.style[Co]=`0px 0px`,a&&(fs(a,o,`xOrigin`,c,y),fs(a,o,`yOrigin`,l,b),fs(a,o,`xOffset`,u,o.xOffset),fs(a,o,`yOffset`,d,o.yOffset)),e.setAttribute(`data-svg-origin`,y+` `+b)},tc=function(e,t){var n=e._gsap||new ei(e);if(`x`in n&&!t&&!n.uncache)return n;var r=e.style,i=n.scaleX<0,a=getComputedStyle(e),o=rs(e,Co)||`0`,s=c=l=f=p=m=h=g=_=0,c,l,u=d=1,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R;return n.svg=!!(e.getCTM&&us(e)),a.translate&&((a.translate!==`none`||a.scale!==`none`||a.rotate!==`none`)&&(r[So]=(a.translate===`none`?``:`translate3d(`+(a.translate+` 0 0`).split(` `).slice(0,3).join(`, `)+`) `)+(a.rotate===`none`?``:`rotate(`+a.rotate+`) `)+(a.scale===`none`?``:`scale(`+a.scale.split(` `).join(`,`)+`) `)+(a[So]===`none`?``:a[So])),r.scale=r.rotate=r.translate=`none`),b=Es(e,n.svg),n.svg&&(n.uncache?(j=e.getBBox(),o=n.xOrigin-j.x+`px `+(n.yOrigin-j.y)+`px`,A=``):A=!t&&e.getAttribute(`data-svg-origin`),ec(e,A||o,!!A||n.originIsAbsolute,n.smooth!==!1,b)),v=n.xOrigin||0,y=n.yOrigin||0,b!==Ss&&(w=b[0],T=b[1],E=b[2],D=b[3],s=O=b[4],c=k=b[5],b.length===6?(u=Math.sqrt(w*w+T*T),d=Math.sqrt(D*D+E*E),f=w||T?no(T,w)*eo:0,(h=E||D?no(E,D)*eo+f:0)&&(d*=Math.abs(Math.cos(h*to))),n.svg&&(s-=v-(v*w+y*E),c-=y-(v*T+y*D))):(R=b[6],I=b[7],N=b[8],P=b[9],F=b[10],L=b[11],s=b[12],c=b[13],l=b[14],x=no(R,F),p=x*eo,x&&(S=Math.cos(-x),C=Math.sin(-x),A=O*S+N*C,j=k*S+P*C,M=R*S+F*C,N=O*-C+N*S,P=k*-C+P*S,F=R*-C+F*S,L=I*-C+L*S,O=A,k=j,R=M),x=no(-E,F),m=x*eo,x&&(S=Math.cos(-x),C=Math.sin(-x),A=w*S-N*C,j=T*S-P*C,M=E*S-F*C,L=D*C+L*S,w=A,T=j,E=M),x=no(T,w),f=x*eo,x&&(S=Math.cos(x),C=Math.sin(x),A=w*S+T*C,j=O*S+k*C,T=T*S-w*C,k=k*S-O*C,w=A,O=j),p&&Math.abs(p)+Math.abs(f)>359.9&&(p=f=0,m=180-m),u=H(Math.sqrt(w*w+T*T+E*E)),d=H(Math.sqrt(k*k+R*R)),x=no(O,k),h=Math.abs(x)>2e-4?x*eo:0,_=L?1/(L<0?-L:L):0),n.svg&&(A=e.getAttribute(`transform`),n.forceCSS=e.setAttribute(`transform`,``)||!ws(rs(e,So)),A&&e.setAttribute(`transform`,A))),Math.abs(h)>90&&Math.abs(h)<270&&(i?(u*=-1,h+=f<=0?180:-180,f+=f<=0?180:-180):(d*=-1,h+=h<=0?180:-180)),t||=n.uncache,n.x=s-((n.xPercent=s&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-s)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+`px`,n.y=c-((n.yPercent=c&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-c)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+`px`,n.z=l+`px`,n.scaleX=H(u),n.scaleY=H(d),n.rotation=H(f)+`deg`,n.rotationX=H(p)+`deg`,n.rotationY=H(m)+`deg`,n.skewX=h+`deg`,n.skewY=g+`deg`,n.transformPerspective=_+`px`,(n.zOrigin=parseFloat(o.split(` `)[2])||!t&&n.zOrigin||0)&&(r[Co]=nc(o)),n.xOffset=n.yOffset=0,n.force3D=hn.force3D,n.renderTransform=n.svg?lc:ts?cc:ic,n.uncache=0,n},nc=function(e){return(e=e.split(` `))[0]+` `+e[1]},rc=function(e,t,n){var r=nn(t);return H(parseFloat(t)+parseFloat(hs(e,`x`,n+`px`,r)))+r},ic=function(e,t){t.z=`0px`,t.rotationY=t.rotationX=`0deg`,t.force3D=0,cc(e,t)},ac=`0deg`,oc=`0px`,sc=`) `,cc=function(e,t){var n=t||this,r=n.xPercent,i=n.yPercent,a=n.x,o=n.y,s=n.z,c=n.rotation,l=n.rotationY,u=n.rotationX,d=n.skewX,f=n.skewY,p=n.scaleX,m=n.scaleY,h=n.transformPerspective,g=n.force3D,_=n.target,v=n.zOrigin,y=``,b=g===`auto`&&e&&e!==1||g===!0;if(v&&(u!==ac||l!==ac)){var x=parseFloat(l)*to,S=Math.sin(x),C=Math.cos(x),w;x=parseFloat(u)*to,w=Math.cos(x),a=rc(_,a,S*w*-v),o=rc(_,o,-Math.sin(x)*-v),s=rc(_,s,C*w*-v+v)}h!==oc&&(y+=`perspective(`+h+sc),(r||i)&&(y+=`translate(`+r+`%, `+i+`%) `),(b||a!==oc||o!==oc||s!==oc)&&(y+=s!==oc||b?`translate3d(`+a+`, `+o+`, `+s+`) `:`translate(`+a+`, `+o+sc),c!==ac&&(y+=`rotate(`+c+sc),l!==ac&&(y+=`rotateY(`+l+sc),u!==ac&&(y+=`rotateX(`+u+sc),(d!==ac||f!==ac)&&(y+=`skew(`+d+`, `+f+sc),(p!==1||m!==1)&&(y+=`scale(`+p+`, `+m+sc),_.style[So]=y||`translate(0, 0)`},lc=function(e,t){var n=t||this,r=n.xPercent,i=n.yPercent,a=n.x,o=n.y,s=n.rotation,c=n.skewX,l=n.skewY,u=n.scaleX,d=n.scaleY,f=n.target,p=n.xOrigin,m=n.yOrigin,h=n.xOffset,g=n.yOffset,_=n.forceCSS,v=parseFloat(a),y=parseFloat(o),b,x,S,C,w;s=parseFloat(s),c=parseFloat(c),(l=parseFloat(l))&&(l=parseFloat(l),c+=l,s+=l),s||c?(s*=to,c*=to,b=Math.cos(s)*u,x=Math.sin(s)*u,S=Math.sin(s-c)*-d,C=Math.cos(s-c)*d,c&&(l*=to,w=Math.tan(c-l),w=Math.sqrt(1+w*w),S*=w,C*=w,l&&(w=Math.tan(l),w=Math.sqrt(1+w*w),b*=w,x*=w)),b=H(b),x=H(x),S=H(S),C=H(C)):(b=u,C=d,x=S=0),(v&&!~(a+``).indexOf(`px`)||y&&!~(o+``).indexOf(`px`))&&(v=hs(f,`x`,a,`px`),y=hs(f,`y`,o,`px`)),(p||m||h||g)&&(v=H(v+p-(p*b+m*S)+h),y=H(y+m-(p*x+m*C)+g)),(r||i)&&(w=f.getBBox(),v=H(v+r/100*w.width),y=H(y+i/100*w.height)),w=`matrix(`+b+`,`+x+`,`+S+`,`+C+`,`+v+`,`+y+`)`,f.setAttribute(`transform`,w),_&&(f.style[So]=w)},uc=function(e,t,n,r,i){var a=m(i),o=parseFloat(i)*(a&&~i.indexOf(`rad`)?eo:1)-r,s=r+o+`deg`,c,l;return a&&((c=i.split(`_`)[1])===`short`&&(o%=360)!=o%180&&(o+=o<0?360:-360),c===`cw`&&o<0?o=(o+360*ro)%360-~~(o/360)*360:c===`ccw`&&o>0&&(o=(o-360*ro)%360-~~(o/360)*360)),e._pt=l=new ra(e._pt,t,n,r,o,lo),l.e=s,l.u=`deg`,e._props.push(n),l},dc=function(e,t){for(var n in t)e[n]=t[n];return e},fc=function(e,t,n){var r=dc({},n._gsap),i=n.style,a,o,s,c,l,u,d,f;for(o in r.svg?(s=n.getAttribute(`transform`),n.setAttribute(`transform`,``),i[So]=t,a=tc(n,1),ds(n,So),n.setAttribute(`transform`,s)):(s=getComputedStyle(n)[So],i[So]=t,a=tc(n,1),i[So]=s),Ea)s=r[o],c=a[o],s!==c&&`perspective,force3D,transformOrigin,svgOrigin`.indexOf(o)<0&&(d=nn(s),f=nn(c),l=d===f?parseFloat(s):hs(n,o,s,f),u=parseFloat(c),e._pt=new ra(e._pt,a,o,l,u-l,co),e._pt.u=f||0,e._props.push(o));dc(a,r)};ve(`padding,margin,Width,Radius`,function(e,t){var n=`Right`,r=`Bottom`,i=`Left`,a=(t<3?[`Top`,n,r,i]:[`Top`+i,`Top`+n,r+n,r+i]).map(function(n){return t<2?e+n:`border`+n+e});xs[t>1?`border`+e:e]=function(e,t,n,r,i){var o,s;if(arguments.length<4)return o=a.map(function(t){return gs(e,t,n)}),(s=o.join(` `)).split(o[0]).length===5?o[0]:s;o=(r+``).split(` `),s={},a.forEach(function(e,t){return s[e]=o[t]=o[t]||o[(t-1)/2|0]}),e.init(t,s,i)}});var pc={name:`css`,register:os,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,r,i){var a=this._props,o=e.style,s=n.vars.startAt,c,l,u,d,f,p,h,g,_,v,y,b,x,S,C,w,T;for(h in xa||os(),this.styles=this.styles||es(e),w=this.styles.props,this.tween=n,t)if(h!==`autoRound`&&(l=t[h],!(de[h]&&oi(h,t,n,r,e,i)))){if(f=typeof l,p=xs[h],f===`function`&&(l=l.call(n,r,e,i),f=typeof l),f===`string`&&~l.indexOf(`random(`)&&(l=xn(l)),p)p(this,e,h,l,n)&&(C=1);else if(h.substr(0,2)===`--`)c=(getComputedStyle(e).getPropertyValue(h)+``).trim(),l+=``,lr.lastIndex=0,lr.test(c)||(g=nn(c),(_=nn(l))?g!==_&&(c=hs(e,h,c,_)+_):g&&(l+=g)),this.add(o,`setProperty`,c,l,r,i,0,0,h),a.push(h),w.push(h,0,o[h]);else if(f!==`undefined`){if(s&&h in s?(c=typeof s[h]==`function`?s[h].call(n,r,e,i):s[h],m(c)&&~c.indexOf(`random(`)&&(c=xn(c)),nn(c+``)||c===`auto`||(c+=hn.units[h]||nn(gs(e,h))||``),(c+``).charAt(1)===`=`&&(c=gs(e,h))):c=gs(e,h),d=parseFloat(c),(v=f===`string`&&l.charAt(1)===`=`&&l.substr(0,2))&&(l=l.substr(2)),u=parseFloat(l),h in so&&(h===`autoAlpha`&&(d===1&&gs(e,`visibility`)===`hidden`&&u&&(d=0),w.push(`visibility`,0,o.visibility),fs(this,o,`visibility`,d?`inherit`:`hidden`,u?`inherit`:`hidden`,!u)),h!==`scale`&&h!==`transform`&&~(h=so[h]).indexOf(`,`)&&(h=h.split(`,`)[0])),y=h in Ea){if(this.styles.save(h),T=l,f===`string`&&l.substring(0,6)===`var(--`){if((l=rs(e,l.substring(4,l.indexOf(`)`)))).substring(0,5)===`calc(`){var E=e.style.perspective;e.style.perspective=l,l=rs(e,`perspective`),E?e.style.perspective=E:ds(e,`perspective`)}u=parseFloat(l)}if(b||((x=e._gsap).renderTransform&&!t.parseTransform||tc(e,t.parseTransform),S=t.smoothOrigin!==!1&&x.smooth,b=this._pt=new ra(this._pt,o,So,0,1,x.renderTransform,x,0,-1),b.dep=1),h===`scale`)this._pt=new ra(this._pt,x,`scaleY`,x.scaleY,(v?W(x.scaleY,v+u):u)-x.scaleY||0,co),this._pt.u=0,a.push(`scaleY`,h),h+=`X`;else if(h===`transformOrigin`){w.push(Co,0,o[Co]),l=ys(l),x.svg?ec(e,l,0,S,0,this):((_=parseFloat(l.split(` `)[2])||0)!==x.zOrigin&&fs(this,x,`zOrigin`,x.zOrigin,_),fs(this,o,h,nc(c),nc(l)));continue}else if(h===`svgOrigin`){ec(e,l,1,S,0,this);continue}else if(h in Cs){uc(this,x,h,d,v?W(d,v+l):l);continue}else if(h===`smoothOrigin`){fs(this,x,`smooth`,x.smooth,l);continue}else if(h===`force3D`){x[h]=l;continue}else if(h===`transform`){fc(this,l,e);continue}}else h in o||(h=as(h)||h);if(y||(u||u===0)&&(d||d===0)&&!oo.test(l)&&h in o)g=(c+``).substr((d+``).length),u||=0,_=nn(l)||(h in hn.units?hn.units[h]:g),g!==_&&(d=hs(e,h,c,_)),this._pt=new ra(this._pt,y?x:o,h,d,(v?W(d,v+u):u)-d,!y&&(_===`px`||h===`zIndex`)&&t.autoRound!==!1?po:co),this._pt.u=_||0,y&&T!==l?(this._pt.b=c,this._pt.e=T,this._pt.r=fo):g!==_&&_!==`%`&&(this._pt.b=c,this._pt.r=uo);else if(h in o)_s.call(this,e,h,c,v?v+l:l);else if(h in e)this.add(e,h,c||e[h],v?v+l:l,r,i);else if(h!==`parseTransform`){z(h,l);continue}y||(h in o?w.push(h,0,o[h]):typeof e[h]==`function`?w.push(h,2,e[h]()):w.push(h,1,c||e[h])),a.push(h)}}C&&na(this)},render:function(e,t){if(t.tween._time||!wa())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:gs,aliases:so,getSetter:function(e,t,n){var r=so[t];return r&&r.indexOf(`,`)<0&&(t=r),t in Ea&&t!==Co&&(e._gsap.x||gs(e,`x`))?n&&Ca===n?t===`scale`?yo:vo:(Ca=n||{})&&(t===`scale`?bo:xo):e.style&&!_(e.style[t])?go:~t.indexOf(`-`)?_o:xi(e,t)},core:{_removeProperty:ds,_getMatrix:Es}};_a.utils.checkPrefix=as,_a.core.getStyleSaver=es,(function(e,t,n,r){var i=ve(e+`,`+t+`,`+n,function(e){Ea[e]=1});ve(t,function(e){hn.units[e]=`deg`,Cs[e]=1}),so[i[13]]=e+`,`+t,ve(r,function(e){var t=e.split(`:`);so[t[1]]=i[t[0]]})})(`x,y,z,scale,scaleX,scaleY,xPercent,yPercent`,`rotation,rotationX,rotationY,skewX,skewY`,`transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective`,`0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY`),ve(`x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective`,function(e){hn.units[e]=`px`}),_a.registerPlugin(pc);var mc=_a.registerPlugin(pc)||_a;mc.core.Tween;let hc=[``,`2`,``,`5`,`3`,``,`1`,``,`6`,`4`,``],gc=(e,t,n)=>{let r=document.createElementNS(`http://www.w3.org/2000/svg`,e);for(let e in t)r.setAttribute(e,t[e]);return n.append(r),r};function _c(e){let t=document.documentElement,n=t.clientWidth,r=innerHeight,i=n<=860,a=document.createElement(`i`);a.style.cssText=`position:absolute;visibility:hidden;width:var(--edge)`,document.body.append(a);let o=a.offsetWidth;a.remove();let s=i?34:r/Math.round(r/Math.min(r/14,o*.46,70)),c=i?s/2+7:o-Math.min(o/2,s*1.15),l=s*.3;t.style.setProperty(`--D`,s.toFixed(2)+`px`),t.style.setProperty(`--m`,c.toFixed(1)+`px`);let u=[],d=[],f=0,p=e.map(e=>{let[t,r]=e.dataset.lane.split(` `),i=e.offsetHeight,a=Math.max(3,Math.round(i/s));return{p:e,h:i,row:!!r,right:t===`r`,d:i/a,count:a,a:t===`r`?n-c:c}});return p.forEach((e,t)=>{let r=e.p.querySelector(`.leaf`)||e.p,{h:i,d:a,a:o}=e;r.querySelector(`:scope > .track`)?.remove();let m=gc(`svg`,{class:`track`,viewBox:`0 0 ${n} ${i}`,"aria-hidden":`true`},document.createDocumentFragment());r.prepend(m);let h=i-l-a/2,g=[];p[t+1];for(let n=e.count-(t?1:2);n>=+!!e.row;n--)g.push([o,h-n*a]);let _=g.length,v=0;if(e.row){v=Math.max(2,Math.round((n-2*c)/s));for(let e=0;e<=v;e++)g.push([o+(n-2*o)*e/v,h])}let y=u.length;if(g.forEach(([t,n],r)=>{let i=gc(`circle`,{cx:t,cy:n,r:s/2-1.5},m),a=u.length?hc[f++%hc.length]:``;a&&(gc(`text`,{x:t,y:n+s*.02},m).textContent=a);let o=r-_;if(o>=0&&o%3==1&&r<g.length-1){let e=(t+g[r+1][0])/2,n=h-s*.5,i=s*.26;gc(`path`,{d:`M${e} ${n-i}Q${e} ${n} ${e+i} ${n}Q${e} ${n} ${e} ${n+i}Q${e} ${n} ${e-i} ${n}Q${e} ${n} ${e} ${n-i}Z`},m)}u.push({els:[i],p:e.p,x:t,y:n})}),t){let e=u[y],n=p[t-1],r=n.p.querySelector(`.track`);e.els.push(gc(`circle`,{cx:e.x,cy:n.h+e.y,r:s/2-1.5},r))}d.push({p:e.p,h:i,i0:y,cols:_,cross:e.row?v+1:0,right:e.right})}),{circles:u,lanes:d,D:s,phone:i}}function vc({lanes:e,circles:t},n,r){let i=e[0];for(let t of e)t.p.offsetTop<=n&&(i=t);let a=Math.min(i.h,Math.max(0,n-i.p.offsetTop)),o=i.cross?Math.min(r,i.h)*.3:0,s=i.h-o,c=a<s||!o?Math.min(i.cols-1,Math.floor(a/s*i.cols)):i.cols+Math.min(i.cross-1,Math.floor((a-s)/o*i.cross));return Math.min(t.length-1,i.i0+c)}
/**
* @license
* Copyright 2010-2026 Three.js Authors
* SPDX-License-Identifier: MIT
*/
let yc=1001,bc=1003,xc=1006,Sc=1008,Cc=1009,wc=1014,Tc=1015,Ec=1016,el=1023,tl=1026,nl=1027,rl=1030,il=2300,al=`srgb`,ol=`srgb-linear`,sl=`linear`,cl=`srgb`;function ll(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function ul(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function dl(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function fl(){let e=dl(`canvas`);return e.style.display=`block`,e}let pl={};function ml(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function hl(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function J(...e){e=hl(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function Y(...e){e=hl(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function gl(...e){let t=e.join(` `);t in pl||(pl[t]=!0,J(...e))}function _l(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}let vl={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3};var yl=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}};let bl=/* @__PURE__ */ `00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),xl=Math.PI/180,Sl=180/Math.PI;function Cl(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(bl[e&255]+bl[e>>8&255]+bl[e>>16&255]+bl[e>>24&255]+`-`+bl[t&255]+bl[t>>8&255]+`-`+bl[t>>16&15|64]+bl[t>>24&255]+`-`+bl[n&63|128]+bl[n>>8&255]+`-`+bl[n>>16&255]+bl[n>>24&255]+bl[r&255]+bl[r>>8&255]+bl[r>>16&255]+bl[r>>24&255]).toLowerCase()}function wl(e,t,n){return Math.max(t,Math.min(n,e))}function Tl(e,t){return(e%t+t)%t}function El(e,t,n){return(1-n)*e+n*t}function eu(e){return 2**Math.floor(Math.log2(e))}function tu(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function nu(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=tu(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function ru(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=tu(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var X=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=wl(this.x,e.x,t.x),this.y=wl(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=wl(this.x,e,t),this.y=wl(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wl(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(wl(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},iu=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:J(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(wl(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Z=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ou.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ou.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=wl(this.x,e.x,t.x),this.y=wl(this.y,e.y,t.y),this.z=wl(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=wl(this.x,e,t),this.y=wl(this.y,e,t),this.z=wl(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wl(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return au.copy(this).projectOnVector(e),this.sub(au)}reflect(e){return this.sub(au.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(wl(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};let au=/*@__PURE__*/ new Z,ou=/*@__PURE__*/ new iu;var Q=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return gl(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(su.makeScale(e,t)),this}rotate(e){return gl(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(su.makeRotation(-e)),this}translate(e,t){return gl(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(su.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};let su=/*@__PURE__*/ new Q,cu=/*@__PURE__*/ new Q().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lu=/*@__PURE__*/ new Q().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),uu=/*@__PURE__*/ function(){let e={enabled:!0,workingColorSpace:ol,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=du(e.r),e.g=du(e.g),e.b=du(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=fu(e.r),e.g=fu(e.g),e.b=fu(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?sl:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[ol]:{primaries:t,whitePoint:r,transfer:sl,toXYZ:cu,fromXYZ:lu,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:al},outputColorSpaceConfig:{drawingBufferColorSpace:al}},[al]:{primaries:t,whitePoint:r,transfer:cl,toXYZ:cu,fromXYZ:lu,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:al}}}),e}();function du(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function fu(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}let pu;var mu=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{pu===void 0&&(pu=dl(`canvas`)),pu.width=e.width,pu.height=e.height;let t=pu.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=pu}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=dl(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=du(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(du(t[e]/255)*255):t[e]=du(t[e]);return{data:t,width:e.width,height:e.height}}return J(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}};let hu=0;var gu=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:hu++}),this.uuid=Cl(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(_u(r[t].image)):e.push(_u(r[t]))}else e=_u(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function _u(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?mu.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(J(`Texture: Unable to serialize Texture.`),{})}let vu=0,yu=/*@__PURE__*/ new Z;var bu=class e extends yl{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=yc,i=yc,a=xc,o=Sc,s=el,c=Cc,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vu++}),this.uuid=Cl(),this.name=``,this.source=new gu(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new X(0,0),this.repeat=new X(1,1),this.center=new X(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Q,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(yu).x}get height(){return this.source.getSize(yu).y}get depth(){return this.source.getSize(yu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){J(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?J(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x-=Math.floor(e.x);break;case yc:e.x=e.x<0?0:1;break;case 1002:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y-=Math.floor(e.y);break;case yc:e.y=e.y<0?0:1;break;case 1002:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};bu.DEFAULT_IMAGE=null,bu.DEFAULT_MAPPING=300,bu.DEFAULT_ANISOTROPY=1;var xu=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=wl(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=wl(this.x,e.x,t.x),this.y=wl(this.y,e.y,t.y),this.z=wl(this.z,e.z,t.z),this.w=wl(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=wl(this.x,e,t),this.y=wl(this.y,e,t),this.z=wl(this.z,e,t),this.w=wl(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wl(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Su=class extends yl{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xc,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new xu(0,0,e,t),this.scissorTest=!1,this.viewport=new xu(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new bu({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:xc,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new gu(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Cu=class extends Su{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},wu=class extends bu{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=bc,this.minFilter=bc,this.wrapR=yc,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=/* @__PURE__ */ new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Tu=class extends bu{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=bc,this.minFilter=bc,this.wrapR=yc,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Eu=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ed.setFromMatrixColumn(e,0).length(),i=1/ed.setFromMatrixColumn(e,1).length(),a=1/ed.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(nd,e,rd)}lookAt(e,t,n){let r=this.elements;return od.subVectors(e,t),od.lengthSq()===0&&(od.z=1),od.normalize(),id.crossVectors(n,od),id.lengthSq()===0&&(Math.abs(n.z)===1?od.x+=1e-4:od.z+=1e-4,od.normalize(),id.crossVectors(n,od)),id.normalize(),ad.crossVectors(od,id),r[0]=id.x,r[4]=ad.x,r[8]=od.x,r[1]=id.y,r[5]=ad.y,r[9]=od.y,r[2]=id.z,r[6]=ad.z,r[10]=od.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],I=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*I,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*I,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*I,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=ed.set(r[0],r[1],r[2]).length(),o=ed.set(r[4],r[5],r[6]).length(),s=ed.set(r[8],r[9],r[10]).length();i<0&&(a=-a),td.copy(this);let c=1/a,l=1/o,u=1/s;return td.elements[0]*=c,td.elements[1]*=c,td.elements[2]*=c,td.elements[4]*=l,td.elements[5]*=l,td.elements[6]*=l,td.elements[8]*=u,td.elements[9]*=u,td.elements[10]*=u,t.setFromRotationMatrix(td),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=2e3,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=2e3,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};let ed=/*@__PURE__*/ new Z,td=/*@__PURE__*/ new Eu,nd=/*@__PURE__*/ new Z(0,0,0),rd=/*@__PURE__*/ new Z(1,1,1),id=/*@__PURE__*/ new Z,ad=/*@__PURE__*/ new Z,od=/*@__PURE__*/ new Z,sd=/*@__PURE__*/ new Eu,cd=/*@__PURE__*/ new iu;var ld=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(wl(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-wl(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(wl(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-wl(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(wl(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-wl(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:J(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return sd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(sd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return cd.setFromEuler(this),this.setFromQuaternion(cd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ld.DEFAULT_ORDER=`XYZ`;var ud=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}};let dd=0,fd=/*@__PURE__*/ new Z,pd=/*@__PURE__*/ new iu,md=/*@__PURE__*/ new Eu,hd=/*@__PURE__*/ new Z,gd=/*@__PURE__*/ new Z,_d=/*@__PURE__*/ new Z,vd=/*@__PURE__*/ new iu,yd=/*@__PURE__*/ new Z(1,0,0),bd=/*@__PURE__*/ new Z(0,1,0),xd=/*@__PURE__*/ new Z(0,0,1),Sd={type:`added`},Cd={type:`removed`},wd={type:`childadded`,child:null},Td={type:`childremoved`,child:null},Ed=!0,ef=!0;var tf=class e extends yl{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=Cl(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new Z,n=new ld,r=new iu,i=new Z(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Eu},normalMatrix:{value:new Q}}),this.matrix=new Eu,this.matrixWorld=new Eu,this.matrixAutoUpdate=Ed,this.matrixWorldAutoUpdate=ef,this.matrixWorldNeedsUpdate=!1,this.layers=new ud,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return pd.setFromAxisAngle(e,t),this.quaternion.multiply(pd),this}rotateOnWorldAxis(e,t){return pd.setFromAxisAngle(e,t),this.quaternion.premultiply(pd),this}rotateX(e){return this.rotateOnAxis(yd,e)}rotateY(e){return this.rotateOnAxis(bd,e)}rotateZ(e){return this.rotateOnAxis(xd,e)}translateOnAxis(e,t){return fd.copy(e).applyQuaternion(this.quaternion),this.position.add(fd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(yd,e)}translateY(e){return this.translateOnAxis(bd,e)}translateZ(e){return this.translateOnAxis(xd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(md.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?hd.copy(e):hd.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),gd.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?md.lookAt(gd,hd,this.up):md.lookAt(hd,gd,this.up),this.quaternion.setFromRotationMatrix(md),r&&(md.extractRotation(r.matrixWorld),pd.setFromRotationMatrix(md),this.quaternion.premultiply(pd.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?Y(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Sd),wd.child=e,this.dispatchEvent(wd),wd.child=null):Y(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Cd),Td.child=e,this.dispatchEvent(Td),Td.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),md.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),md.multiply(e.parent.matrixWorld)),e.applyMatrix4(md),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Sd),wd.child=e,this.dispatchEvent(wd),wd.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gd,e,_d),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gd,vd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return gl(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),Ed}static set DEFAULT_MATRIX_AUTO_UPDATE(e){gl(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),Ed=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return gl(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ef}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){gl(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ef=e}};tf.DEFAULT_UP=/*@__PURE__*/ new Z(0,1,0);var nf=class extends tf{constructor(){super(),this.isGroup=!0,this.type=`Group`}};let rf={type:`move`};var af=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nf,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nf,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nf,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(rf)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new nf;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};let of={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},sf={h:0,s:0,l:0},cf={h:0,s:0,l:0};function lf(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var uf=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=al){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,uu.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=uu.workingColorSpace){return this.r=e,this.g=t,this.b=n,uu.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=uu.workingColorSpace){if(e=Tl(e,1),t=wl(t,0,1),n=wl(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=lf(i,r,e+1/3),this.g=lf(i,r,e),this.b=lf(i,r,e-1/3)}return uu.colorSpaceToWorking(this,r),this}setStyle(e,t=al){function n(t){t!==void 0&&parseFloat(t)<1&&J(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:J(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);J(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=al){let n=of[e.toLowerCase()];return n===void 0?J(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=du(e.r),this.g=du(e.g),this.b=du(e.b),this}copyLinearToSRGB(e){return this.r=fu(e.r),this.g=fu(e.g),this.b=fu(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=al){return uu.workingToColorSpace(df.copy(this),e),Math.round(wl(df.r*255,0,255))*65536+Math.round(wl(df.g*255,0,255))*256+Math.round(wl(df.b*255,0,255))}getHexString(e=al){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=uu.workingColorSpace){uu.workingToColorSpace(df.copy(this),t);let n=df.r,r=df.g,i=df.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=uu.workingColorSpace){return uu.workingToColorSpace(df.copy(this),t),e.r=df.r,e.g=df.g,e.b=df.b,e}getStyle(e=al){uu.workingToColorSpace(df.copy(this),e);let t=df.r,n=df.g,r=df.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(sf),this.setHSL(sf.h+e,sf.s+t,sf.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(sf),e.getHSL(cf),sf.s===0&&(sf.h=cf.h),cf.s===0&&(cf.h=sf.h);let n=El(sf.h,cf.h,t),r=El(sf.s,cf.s,t),i=El(sf.l,cf.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}};let df=/*@__PURE__*/ new uf;uf.NAMES=of;var ff=class extends tf{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ld,this.environmentIntensity=1,this.environmentRotation=new ld,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}};let pf=/*@__PURE__*/ new Z,mf=/*@__PURE__*/ new Z,hf=/*@__PURE__*/ new Z,gf=/*@__PURE__*/ new Z,_f=/*@__PURE__*/ new Z,vf=/*@__PURE__*/ new Z,yf=/*@__PURE__*/ new Z,bf=/*@__PURE__*/ new Z,xf=/*@__PURE__*/ new Z,Sf=/*@__PURE__*/ new Z,Cf=/*@__PURE__*/ new xu,wf=/*@__PURE__*/ new xu,Tf=/*@__PURE__*/ new xu;var Ef=class e{constructor(e=new Z,t=new Z,n=new Z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),pf.subVectors(e,t),r.cross(pf);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){pf.subVectors(r,t),mf.subVectors(n,t),hf.subVectors(e,t);let a=pf.dot(pf),o=pf.dot(mf),s=pf.dot(hf),c=mf.dot(mf),l=mf.dot(hf),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,gf)!==null&&gf.x>=0&&gf.y>=0&&gf.x+gf.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,gf)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,gf.x),s.addScaledVector(a,gf.y),s.addScaledVector(o,gf.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Cf.setScalar(0),wf.setScalar(0),Tf.setScalar(0),Cf.fromBufferAttribute(e,t),wf.fromBufferAttribute(e,n),Tf.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Cf,i.x),a.addScaledVector(wf,i.y),a.addScaledVector(Tf,i.z),a}static isFrontFacing(e,t,n,r){return pf.subVectors(n,t),mf.subVectors(e,t),pf.cross(mf).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pf.subVectors(this.c,this.b),mf.subVectors(this.a,this.b),pf.cross(mf).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;_f.subVectors(r,n),vf.subVectors(i,n),bf.subVectors(e,n);let s=_f.dot(bf),c=vf.dot(bf);if(s<=0&&c<=0)return t.copy(n);xf.subVectors(e,r);let l=_f.dot(xf),u=vf.dot(xf);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(_f,a);Sf.subVectors(e,i);let f=_f.dot(Sf),p=vf.dot(Sf);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(vf,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return yf.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(yf,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(_f,a).addScaledVector(vf,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ep=class{constructor(e=new Z(1/0,1/0,1/0),t=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(np.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(np.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=np.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,np):np.fromBufferAttribute(r,t),np.applyMatrix4(e.matrixWorld),this.expandByPoint(np);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),rp.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),rp.copy(e.boundingBox)),rp.applyMatrix4(e.matrixWorld),this.union(rp)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,np),np.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(up),dp.subVectors(this.max,up),ip.subVectors(e.a,up),ap.subVectors(e.b,up),op.subVectors(e.c,up),!hp(mp,ip,ap,op,dp)))return!1;sp.subVectors(ap,ip),cp.subVectors(op,ap),lp.subVectors(ip,op);let t=[0,-sp.z,sp.y,0,-cp.z,cp.y,0,-lp.z,lp.y,sp.z,0,-sp.x,cp.z,0,-cp.x,lp.z,0,-lp.x,-sp.y,sp.x,0,-cp.y,cp.x,0,-lp.y,lp.x,0];return hp(t,ip,ap,op,dp)?(fp.crossVectors(sp,cp),t=[fp.x,fp.y,fp.z],hp(t,ip,ap,op,dp)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,np).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(np).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(tp[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),tp[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),tp[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),tp[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),tp[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),tp[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),tp[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),tp[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(tp)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}};let tp=[/*@__PURE__*/ new Z,/*@__PURE__*/ new Z,/*@__PURE__*/ new Z,/*@__PURE__*/ new Z,/*@__PURE__*/ new Z,/*@__PURE__*/ new Z,/*@__PURE__*/ new Z,/*@__PURE__*/ new Z],np=/*@__PURE__*/ new Z,rp=/*@__PURE__*/ new ep,ip=/*@__PURE__*/ new Z,ap=/*@__PURE__*/ new Z,op=/*@__PURE__*/ new Z,sp=/*@__PURE__*/ new Z,cp=/*@__PURE__*/ new Z,lp=/*@__PURE__*/ new Z,up=/*@__PURE__*/ new Z,dp=/*@__PURE__*/ new Z,fp=/*@__PURE__*/ new Z,pp=/*@__PURE__*/ new Z,mp=[1,0,0,0,1,0,0,0,1];function hp(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){pp.fromArray(e,a);let o=i.x*Math.abs(pp.x)+i.y*Math.abs(pp.y)+i.z*Math.abs(pp.z),s=t.dot(pp),c=n.dot(pp),l=r.dot(pp);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}let gp=/*@__PURE__*/ new Z,_p=/*@__PURE__*/ new X,vp=0;var yp=class extends yl{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vp++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=Tc,this.version=0,this._normalizationScale=e===void 0?void 0:tu(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)_p.fromBufferAttribute(this,t),_p.applyMatrix3(e),this.setXY(t,_p.x,_p.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)gp.fromBufferAttribute(this,t),gp.applyMatrix3(e),this.setXYZ(t,gp.x,gp.y,gp.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)gp.fromBufferAttribute(this,t),gp.applyMatrix4(e),this.setXYZ(t,gp.x,gp.y,gp.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)gp.fromBufferAttribute(this,t),gp.applyNormalMatrix(e),this.setXYZ(t,gp.x,gp.y,gp.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)gp.fromBufferAttribute(this,t),gp.transformDirection(e),this.setXYZ(t,gp.x,gp.y,gp.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?nu(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?ru(e,this.array):Math.round(e*t)}},bp=class extends yp{constructor(e,t,n){super(new Uint16Array(e),t,n)}},xp=class extends yp{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Sp=class extends yp{constructor(e,t,n){super(new Float32Array(e),t,n)}};let Cp=/*@__PURE__*/ new ep,wp=/*@__PURE__*/ new Z,Tp=/*@__PURE__*/ new Z;var Ep=class{constructor(e=new Z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Cp.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wp.subVectors(e,this.center);let t=wp.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(wp,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Tp.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wp.copy(e.center).add(Tp)),this.expandByPoint(wp.copy(e.center).sub(Tp)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}};let em=0,tm=/*@__PURE__*/ new Eu,nm=/*@__PURE__*/ new tf,rm=/*@__PURE__*/ new Z,im=/*@__PURE__*/ new ep,am=/*@__PURE__*/ new ep,om=/*@__PURE__*/ new Z,sm=/*@__PURE__*/ new Z,cm=/*@__PURE__*/ new Z;var lm=class e extends yl{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=Cl(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(ll(e)?xp:bp)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new Q().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return tm.makeRotationFromQuaternion(e),this.applyMatrix4(tm),this}rotateX(e){return tm.makeRotationX(e),this.applyMatrix4(tm),this}rotateY(e){return tm.makeRotationY(e),this.applyMatrix4(tm),this}rotateZ(e){return tm.makeRotationZ(e),this.applyMatrix4(tm),this}translate(e,t,n){return tm.makeTranslation(e,t,n),this.applyMatrix4(tm),this}scale(e,t,n){return tm.makeScale(e,t,n),this.applyMatrix4(tm),this}lookAt(e){return nm.lookAt(e),nm.updateMatrix(),this.applyMatrix4(nm.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rm).negate(),this.translate(rm.x,rm.y,rm.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Sp(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&J(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ep);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)Y(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];im.setFromBufferAttribute(n),this.morphTargetsRelative?(sm.addVectors(this.boundingBox.min,im.min),cm.addVectors(this.boundingBox.max,im.max),this.boundingBox.expandByPoint(sm),this.boundingBox.expandByPoint(cm)):(this.boundingBox.expandByPoint(im.min),this.boundingBox.expandByPoint(im.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Y(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ep);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)Y(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new Z,1/0);else if(e){let n=this.boundingSphere.center;if(im.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];am.setFromBufferAttribute(n),this.morphTargetsRelative?(sm.addVectors(im.min,am.min),cm.addVectors(im.max,am.max),im.expandByPoint(sm),im.expandByPoint(cm)):(im.expandByPoint(am.min),im.expandByPoint(am.max))}im.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)om.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(om));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)om.fromBufferAttribute(a,t),o&&(rm.fromBufferAttribute(e,t),om.add(rm)),r=Math.max(r,n.distanceToSquared(om))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Y(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Y(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new yp(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new Z,s[e]=new Z;let l=new Z,u=new Z,d=new Z,f=new X,p=new X,m=new X,h=new Z,g=new Z;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new Z,b=new Z,x=new Z,S=new Z;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new yp(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new Z,i=new Z,a=new Z,o=new Z,s=new Z,c=new Z,l=new Z,u=new Z;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)om.fromBufferAttribute(e,t),om.normalize(),e.setXYZ(t,om.x,om.y,om.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new yp(a,r,i)}if(this.index===null)return J(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}};let um=/*@__PURE__*/ new Z,dm=/*@__PURE__*/ new Z,fm=/*@__PURE__*/ new Q;var pm=class{constructor(e=new Z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=um.subVectors(n,t).cross(dm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(um),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||fm.getNormalMatrix(e),r=this.coplanarPoint(um).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}};let mm=0;var hm=class extends yl{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=Cl(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new uf(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){J(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?J(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new uf().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new pm().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new X().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new X().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}};let gm=/*@__PURE__*/ new Z,_m=/*@__PURE__*/ new Z,vm=/*@__PURE__*/ new Z,ym=/*@__PURE__*/ new Z;var bm=class{constructor(e=new Z,t=new Z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gm)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=gm.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gm.copy(this.origin).addScaledVector(this.direction,t),gm.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){_m.copy(e).add(t).multiplyScalar(.5),vm.copy(t).sub(e).normalize(),ym.copy(this.origin).sub(_m);let i=e.distanceTo(t)*.5,a=-this.direction.dot(vm),o=ym.dot(this.direction),s=-ym.dot(vm),c=ym.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(_m).addScaledVector(vm,d),f}intersectSphere(e,t){if(e.radius<0)return null;gm.subVectors(e.center,this.origin);let n=gm.dot(this.direction),r=gm.dot(gm)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,gm)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,I=1/w,L=T-P*D,R=E-F*D,ee=O-P*A,te=k-F*A,z=j-P*N,B=M-F*N,ne=z*te-B*ee,re=L*B-R*z,ie=ee*R-te*L;if(r){if(ne<0||re<0||ie<0)return null}else if((ne<0||re<0||ie<0)&&(ne>0||re>0||ie>0))return null;let ae=ne+re+ie;if(ae===0)return null;let oe=I*(ne*D+re*A+ie*N);return(ae>0?oe<0:oe>0)?null:this.at(oe/ae,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xm=class extends hm{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new uf(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ld,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};let Sm=/*@__PURE__*/ new Eu,Cm=/*@__PURE__*/ new bm,wm=/*@__PURE__*/ new Ep,Tm=/*@__PURE__*/ new Z,Em=/*@__PURE__*/ new Z,eh=/*@__PURE__*/ new Z,th=/*@__PURE__*/ new Z,nh=/*@__PURE__*/ new Z,rh=/*@__PURE__*/ new Z,ih=/*@__PURE__*/ new Z,ah=/*@__PURE__*/ new X,oh=/*@__PURE__*/ new X,sh=/*@__PURE__*/ new X,ch=/*@__PURE__*/ new xu,lh=/*@__PURE__*/ new xu,uh=/*@__PURE__*/ new Z,dh=/*@__PURE__*/ new Z;var fh=class extends tf{constructor(e=new lm,t=new xm){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){lh.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(ch.fromBufferAttribute(a[e],t),o?lh.addScaledVector(ch,r):lh.addScaledVector(ch.sub(n),r))}n.add(lh)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wm.copy(n.boundingSphere),wm.applyMatrix4(i),Cm.copy(e.ray).recast(e.near),wm.containsPoint(Cm.origin)===!1&&(Cm.intersectSphere(wm,Tm)===null||Cm.origin.distanceToSquared(Tm)>(e.far-e.near)**2)||(Sm.copy(i).invert(),Cm.copy(e.ray).applyMatrix4(Sm),(n.boundingBox===null||Cm.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Cm)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=mh(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=mh(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=mh(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=mh(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ph(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;dh.copy(s),dh.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(dh);return c<n.near||c>n.far?null:{distance:c,point:dh.clone(),object:e}}function mh(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,Em),e.getVertexAttribute(`position`,c,eh),e.getVertexAttribute(`position`,l,th);let u=ph(e,t,n,r,Em,eh,th,uh);if(u){let t=new Z;Ef.getBarycoord(uh,Em,eh,th,t),i&&(e.getVertexAttribute(`uv`,s,ah),e.getVertexAttribute(`uv`,c,oh),e.getVertexAttribute(`uv`,l,sh),u.uv=new X().addScaledVector(ah,t.x).addScaledVector(oh,t.y).addScaledVector(sh,t.z)),a&&(e.getVertexAttribute(`uv1`,s,ah),e.getVertexAttribute(`uv1`,c,oh),e.getVertexAttribute(`uv1`,l,sh),u.uv1=new X().addScaledVector(ah,t.x).addScaledVector(oh,t.y).addScaledVector(sh,t.z)),o&&(e.getVertexAttribute(`normal`,s,nh),e.getVertexAttribute(`normal`,c,rh),e.getVertexAttribute(`normal`,l,ih),u.normal=new Z().addScaledVector(nh,t.x).addScaledVector(rh,t.y).addScaledVector(ih,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new Z,materialIndex:0};Ef.getNormal(Em,eh,th,n.normal),u.face=n,u.barycoord=t}return u}var hh=class extends bu{constructor(e=null,t=1,n=1,r,i,a,o,s,c=bc,l=bc,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},gh=class extends yp{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};let _h=/*@__PURE__*/ new Eu,vh=/*@__PURE__*/ new Eu,yh=[],bh=/*@__PURE__*/ new ep,xh=/*@__PURE__*/ new Eu,Sh=/*@__PURE__*/ new fh,Ch=/*@__PURE__*/ new Ep;var wh=class extends fh{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new gh(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,xh)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ep),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_h),bh.copy(e.boundingBox).applyMatrix4(_h),this.boundingBox.union(bh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ep),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_h),Ch.copy(e.boundingSphere).applyMatrix4(_h),this.boundingSphere.union(Ch)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Sh.geometry=this.geometry,Sh.material=this.material,Sh.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ch.copy(this.boundingSphere),Ch.applyMatrix4(n),e.ray.intersectsSphere(Ch)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,_h),vh.multiplyMatrices(n,_h),Sh.matrixWorld=vh,Sh.raycast(e,yh);for(let e=0,n=yh.length;e<n;e++){let n=yh[e];n.instanceId=i,n.object=this,t.push(n)}yh.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new gh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new hh(new Float32Array(r*this.count),r,this.count,1028,Tc));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}};let Th=/*@__PURE__*/ new Ep,Eh=/*@__PURE__*/ new X(.5,.5),eg=/*@__PURE__*/ new Z;var tg=class{constructor(e=new pm,t=new pm,n=new pm,r=new pm,i=new pm,a=new pm){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Th.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Th.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Th)}intersectsSprite(e){Th.center.set(0,0,0);let t=Eh.distanceTo(e.center);return Th.radius=.7071067811865476+t,Th.applyMatrix4(e.matrixWorld),this.intersectsSphere(Th)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(eg.x=r.normal.x>0?e.max.x:e.min.x,eg.y=r.normal.y>0?e.max.y:e.min.y,eg.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(eg)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};let ng=/*@__PURE__*/ new Eu;var rg=class e{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];ng.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new tg),n[e].setFromProjectionMatrix(ng,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new tg),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},ig=class extends bu{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ag=class extends bu{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},og=class extends bu{constructor(e,t,n=wc,r,i,a,o=bc,s=bc,c,l=tl,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new gu(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},sg=class extends og{constructor(e,t=wc,n=301,r,i,a=bc,o=bc,s,c=tl){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},cg=class extends bu{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},lg=class e extends lm{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Sp(c,3)),this.setAttribute(`normal`,new Sp(l,3)),this.setAttribute(`uv`,new Sp(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new Z;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ug=class e extends lm{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new Z,l=new X;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new Sp(a,3)),this.setAttribute(`normal`,new Sp(o,3)),this.setAttribute(`uv`,new Sp(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},dg=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){J(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new X:new Z);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new Z,r=[],i=[],a=[],o=new Z,s=new Eu;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new Z)}i[0]=new Z,a[0]=new Z;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(wl(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(wl(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},fg=class extends dg{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new X){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},pg=class extends fg{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function mg(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}let hg=/*@__PURE__*/ new Z,gg=/*@__PURE__*/ new Z,_g=/*@__PURE__*/ new mg,vg=/*@__PURE__*/ new mg,yg=/*@__PURE__*/ new mg;var bg=class extends dg{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new Z){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(gg.subVectors(n[0],n[1]).add(n[0]),s=gg);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(hg.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=hg),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),_g.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),vg.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),yg.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(_g.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),vg.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),yg.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(_g.calc(o),vg.calc(o),yg.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new Z().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function xg(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function Sg(e,t){let n=1-e;return n*n*t}function Cg(e,t){return 2*(1-e)*e*t}function wg(e,t){return e*e*t}function Tg(e,t,n,r){return Sg(e,t)+Cg(e,n)+wg(e,r)}function Eg(e,t){let n=1-e;return n*n*n*t}function e_(e,t){let n=1-e;return 3*n*n*e*t}function t_(e,t){return 3*(1-e)*e*e*t}function n_(e,t){return e*e*e*t}function r_(e,t,n,r,i){return Eg(e,t)+e_(e,n)+t_(e,r)+n_(e,i)}var i_=class extends dg{constructor(e=new X,t=new X,n=new X,r=new X){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new X){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(r_(e,n.x,r.x,i.x,a.x),r_(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},a_=class extends dg{constructor(e=new Z,t=new Z,n=new Z,r=new Z){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Z){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(r_(e,n.x,r.x,i.x,a.x),r_(e,n.y,r.y,i.y,a.y),r_(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},o_=class extends dg{constructor(e=new X,t=new X){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new X){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new X){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},s_=class extends dg{constructor(e=new Z,t=new Z){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new Z){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},c_=class extends dg{constructor(e=new X,t=new X,n=new X){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new X){let n=this.v0,r=this.v1,i=this.v2;return t.set(Tg(e,n.x,r.x,i.x),Tg(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},l_=class extends dg{constructor(e=new Z,t=new Z,n=new Z){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Z){let n=this.v0,r=this.v1,i=this.v2;return t.set(Tg(e,n.x,r.x,i.x),Tg(e,n.y,r.y,i.y),Tg(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},u_=class extends dg{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new X){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(xg(a,o.x,s.x,c.x,l.x),xg(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new X().fromArray(n))}return this}},d_=/*#__PURE__*/ Object.freeze({__proto__:null,ArcCurve:pg,CatmullRomCurve3:bg,CubicBezierCurve:i_,CubicBezierCurve3:a_,EllipseCurve:fg,LineCurve:o_,LineCurve3:s_,QuadraticBezierCurve:c_,QuadraticBezierCurve3:l_,SplineCurve:u_}),f_=class extends dg{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new d_[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new d_[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},p_=class extends f_{constructor(e){super(),this.type=`Path`,this.currentPoint=new X,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new o_(this.currentPoint.clone(),new X(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new c_(this.currentPoint.clone(),new X(e,t),new X(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new i_(this.currentPoint.clone(),new X(e,t),new X(n,r),new X(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new u_([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new fg(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},m_=class extends p_{constructor(e){super(e),this.uuid=Cl(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new p_().fromJSON(n))}return this}};function h_(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=g_(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=C_(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return v_(a,o,n,s,c,l,0),o}function g_(e,t,n,r,i){let a;if(i===b1(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=_1(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=_1(i/r|0,e[i],e[i+1],a);return a&&l1(a,a.next)&&(v1(a),a=a.next),a}function __(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(l1(n,n.next)||c1(n.prev,n,n.next)===0)){if(v1(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function v_(e,t,n,r,i,a,o){if(!e)return;!o&&a&&t1(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?b_(e,r,i,a):y_(e))t.push(c.i,e.i,l.i),v1(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=x_(__(e),t),v_(e,t,n,r,i,a,2)):o===2&&S_(e,t,n,r,i,a):v_(__(e),t,n,r,i,a,1);break}}}function y_(e){let t=e.prev,n=e,r=e.next;if(c1(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&o1(i,s,a,c,o,l,m.x,m.y)&&c1(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function b_(e,t,n,r){let i=e.prev,a=e,o=e.next;if(c1(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=r1(p,m,t,n,r),v=r1(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&o1(s,u,c,d,l,f,y.x,y.y)&&c1(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&o1(s,u,c,d,l,f,b.x,b.y)&&c1(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&o1(s,u,c,d,l,f,y.x,y.y)&&c1(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&o1(s,u,c,d,l,f,b.x,b.y)&&c1(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function x_(e,t){let n=e;do{let r=n.prev,i=n.next.next;!l1(r,i)&&u1(r,n,n.next,i)&&m1(r,i)&&m1(i,r)&&(t.push(r.i,n.i,i.i),v1(n),v1(n.next),n=e=i),n=n.next}while(n!==e);return __(n)}function S_(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&s1(o,e)){let s=g1(o,e);o=__(o,o.next),s=__(s,s.next),v_(o,t,n,r,i,a,0),v_(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function C_(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=g_(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(i1(o))}i.sort(w_);for(let e=0;e<i.length;e++)n=T_(i[e],n);return n}function w_(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function T_(e,t){let n=E_(e,t);if(!n)return t;let r=g1(n,e);return __(r,r.next),__(n,n.next)}function E_(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(l1(e,n))return n;do{if(l1(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&a1(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);m1(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&e1(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function e1(e,t){return c1(e.prev,e,t.prev)<0&&c1(t.next,e,e.next)<0}function t1(e,t,n,r){let i=e;do i.z===0&&(i.z=r1(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,n1(i)}function n1(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function r1(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function i1(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function a1(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function o1(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&a1(e,t,n,r,i,a,o,s)}function s1(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!p1(e,t)&&(m1(e,t)&&m1(t,e)&&h1(e,t)&&(c1(e.prev,e,t.prev)||c1(e,t.prev,t))||l1(e,t)&&c1(e.prev,e,e.next)>0&&c1(t.prev,t,t.next)>0)}function c1(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function l1(e,t){return e.x===t.x&&e.y===t.y}function u1(e,t,n,r){let i=f1(c1(e,t,n)),a=f1(c1(e,t,r)),o=f1(c1(n,r,e)),s=f1(c1(n,r,t));return!!(i!==a&&o!==s||i===0&&d1(e,n,t)||a===0&&d1(e,r,t)||o===0&&d1(n,e,r)||s===0&&d1(n,t,r))}function d1(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function f1(e){return e>0?1:e<0?-1:0}function p1(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&u1(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function m1(e,t){return c1(e.prev,e,e.next)<0?c1(e,t,e.next)>=0&&c1(e,e.prev,t)>=0:c1(e,t,e.prev)<0||c1(e,e.next,t)<0}function h1(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function g1(e,t){let n=y1(e.i,e.x,e.y),r=y1(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function _1(e,t,n,r){let i=y1(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function v1(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function y1(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function b1(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var x1=class{static triangulate(e,t,n=2){return h_(e,t,n)}},S1=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];C1(e),w1(n,e);let a=e.length;t.forEach(C1);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,w1(n,t[e]);let o=x1.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function C1(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function w1(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var T1=class e extends lm{constructor(e=new m_([new X(.5,.5),new X(-.5,.5),new X(-.5,-.5),new X(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new Sp(r,3)),this.setAttribute(`uv`,new Sp(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?E1:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new Z,b=new Z,x=new Z}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;S1.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];S1.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||Y(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new X(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new X(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let M=[],N,P=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];N=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),N[e]=A(t[e],t[r],t[i]);M.push(N),P=P.concat(N)}let F;if(p===0)F=S1.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);ee(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];N=M[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],N[e],a);ee(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}F=S1.triangulateShape(e,t)}let I=F.length,L=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],P[e],L):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),ee(x.x,x.y,x.z)):ee(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],P[t],L):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),ee(x.x,x.y,x.z)):ee(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);ee(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],N[e],r);_?ee(i.x,i.y+g[s-1].y,g[s-1].x+n):ee(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<I;e++){let n=F[e];te(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<I;e++){let n=F[e];te(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<I;e++){let t=F[e];te(t[2],t[1],t[0])}for(let e=0;e<I;e++){let t=F[e];te(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;R(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];R(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function R(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);z(t+r+n,t+i+n,t+i+a,t+r+a)}}}function ee(e,t,n){a.push(e),a.push(t),a.push(n)}function te(e,t,i){B(e),B(t),B(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);ne(o[0]),ne(o[1]),ne(o[2])}function z(e,t,i,a){B(e),B(t),B(a),B(t),B(i),B(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);ne(s[0]),ne(s[1]),ne(s[3]),ne(s[1]),ne(s[2]),ne(s[3])}function B(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function ne(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e0(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new d_[i.type]().fromJSON(i)),new e(r,t.options)}};let E1={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new X(a,o),new X(s,c),new X(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new X(o,1-c),new X(l,1-d),new X(f,1-m),new X(h,1-_)]:[new X(s,1-c),new X(u,1-d),new X(p,1-m),new X(g,1-_)]}};function e0(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var t0=class e extends lm{constructor(e=[new X(0,-.5),new X(.5,0),new X(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=wl(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new Z,d=new X,f=new Z,p=new Z,m=new Z,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new Sp(a,3)),this.setAttribute(`uv`,new Sp(o,2)),this.setAttribute(`normal`,new Sp(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},n0=class e extends lm{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Sp(p,3)),this.setAttribute(`normal`,new Sp(m,3)),this.setAttribute(`uv`,new Sp(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},r0=class e extends lm{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new Z,d=new Z,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Sp(p,3)),this.setAttribute(`normal`,new Sp(m,3)),this.setAttribute(`uv`,new Sp(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},i0=class extends hm{constructor(e){super(),this.isShadowMaterial=!0,this.type=`ShadowMaterial`,this.color=new uf(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function a0(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(s0(i))i.isRenderTargetTexture?(J(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(s0(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function o0(e){let t={};for(let n=0;n<e.length;n++){let r=a0(e[n]);for(let e in r)t[e]=r[e]}return t}function s0(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function c0(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function l0(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:uu.workingColorSpace}let u0={clone:a0,merge:o0};var d0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,f0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,p0=class extends hm{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=d0,this.fragmentShader=f0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=a0(e.uniforms),this.uniformsGroups=c0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new uf().setHex(r.value);break;case`v2`:this.uniforms[n].value=new X().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new Z().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new xu().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new Q().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Eu().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},m0=class extends p0{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},h0=class extends hm{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new uf(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new uf(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new X(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ld,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},g0=class extends h0{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new X(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new uf(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new uf(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new uf(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return wl(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return gl(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){gl(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},_0=class extends hm{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new uf(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new uf(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new X(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ld,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},v0=class extends hm{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},y0=class extends hm{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function b0(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function x0(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var S0=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},C0=class extends S0{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case 2401:i=e,o=2*t-n;break;case 2402:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case 2401:a=e,s=2*n-t;break;case 2402:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},w0=class extends S0{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},T0=class extends S0{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},E0=class extends S0{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=nv(n,t,g,y,r);i[p]=ev(x,o,_,b,m)}return i}};function ev(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function tv(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function nv(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=ev(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=tv(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var rv=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=b0(t,this.TimeBufferType),this.values=b0(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:b0(e.times,Array),values:b0(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),x0(e.settings)&&(n.settings={inTangents:b0(e.settings.inTangents,Array),outTangents:b0(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new T0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new w0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new C0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new E0(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case il:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return J(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return il;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;x0(this.settings)&&(iv(this.settings.inTangents,e),iv(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;x0(this.settings)&&(av(this.settings.inTangents,e),av(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Y(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(Y(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){Y(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){Y(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ul(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){Y(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===2302,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,x0(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function iv(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function av(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}rv.prototype.ValueTypeName=``,rv.prototype.TimeBufferType=Float32Array,rv.prototype.ValueBufferType=Float32Array,rv.prototype.DefaultInterpolation=2301;var ov=class extends rv{constructor(e,t,n){super(e,t,n)}};ov.prototype.ValueTypeName=`bool`,ov.prototype.ValueBufferType=Array,ov.prototype.DefaultInterpolation=il,ov.prototype.InterpolantFactoryMethodLinear=void 0,ov.prototype.InterpolantFactoryMethodSmooth=void 0;var sv=class extends rv{constructor(e,t,n,r){super(e,t,n,r)}};sv.prototype.ValueTypeName=`color`;var cv=class extends rv{constructor(e,t,n,r){super(e,t,n,r)}};cv.prototype.ValueTypeName=`number`;var lv=class extends S0{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)iu.slerpFlat(i,0,a,c-o,a,c,s);return i}},uv=class extends rv{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new lv(this.times,this.values,this.getValueSize(),e)}};uv.prototype.ValueTypeName=`quaternion`,uv.prototype.InterpolantFactoryMethodSmooth=void 0;var dv=class extends rv{constructor(e,t,n){super(e,t,n)}};dv.prototype.ValueTypeName=`string`,dv.prototype.ValueBufferType=Array,dv.prototype.DefaultInterpolation=il,dv.prototype.InterpolantFactoryMethodLinear=void 0,dv.prototype.InterpolantFactoryMethodSmooth=void 0;var fv=class extends rv{constructor(e,t,n,r){super(e,t,n,r)}};fv.prototype.ValueTypeName=`vector`;let pv={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(mv(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!mv(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function mv(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}let hv=/*@__PURE__*/ new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}};var gv=class{constructor(e){this.manager=e===void 0?hv:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};gv.DEFAULT_MATERIAL_NAME=`__DEFAULT`;let _v=/* @__PURE__ */ new WeakMap;var vv=class extends gv{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=pv.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=_v.get(a);e===void 0&&(e=[],_v.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=dl(`img`);function s(){l(),t&&t(this);let n=_v.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}_v.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),pv.remove(`image:${e}`);let n=_v.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}_v.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),pv.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},yv=class extends gv{constructor(e){super(e)}load(e,t,n,r){let i=new bu,a=new vv(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},bv=class extends tf{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new uf(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};let xv=/*@__PURE__*/ new Eu,Sv=/*@__PURE__*/ new Z,Cv=/*@__PURE__*/ new Z;var wv=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new X(512,512),this.mapType=Cc,this.map=null,this.mapPass=null,this.matrix=new Eu,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new tg,this._frameExtents=new X(1,1),this._viewportCount=1,this._viewports=[new xu(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Sv.setFromMatrixPosition(e.matrixWorld),t.position.copy(Sv),Cv.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Cv),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){xv.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(xv,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(xv)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};let Tv=/*@__PURE__*/ new Z,Ev=/*@__PURE__*/ new iu,ey=/*@__PURE__*/ new Z;var ty=class extends tf{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Eu,this.projectionMatrix=new Eu,this.projectionMatrixInverse=new Eu,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Tv,Ev,ey),ey.x===1&&ey.y===1&&ey.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tv,Ev,ey.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Tv,Ev,ey),ey.x===1&&ey.y===1&&ey.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tv,Ev,ey.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}};let ny=/*@__PURE__*/ new Z,ry=/*@__PURE__*/ new X,iy=/*@__PURE__*/ new X;var ay=class extends ty{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Sl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(xl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Sl*2*Math.atan(Math.tan(xl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ny.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ny.x,ny.y).multiplyScalar(-e/ny.z),ny.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ny.x,ny.y).multiplyScalar(-e/ny.z)}getViewSize(e,t){return this.getViewBounds(e,ry,iy),t.subVectors(iy,ry)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(xl*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},oy=class extends wv{constructor(){super(new ay(90,1,.5,500)),this.isPointLightShadow=!0}},sy=class extends bv{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new oy}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},cy=class extends ty{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ly=class extends wv{constructor(){super(new cy(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},uy=class extends bv{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(tf.DEFAULT_UP),this.updateMatrix(),this.target=new tf,this.shadow=new ly}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},dy=class extends tf{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ay(-90,1,e,t);r.layers=this.layers,this.add(r);let i=new ay(-90,1,e,t);i.layers=this.layers,this.add(i);let a=new ay(-90,1,e,t);a.layers=this.layers,this.add(a);let o=new ay(-90,1,e,t);o.layers=this.layers,this.add(o);let s=new ay(-90,1,e,t);s.layers=this.layers,this.add(s);let c=new ay(-90,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},fy=class extends ay{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};let py=/* @__PURE__ */ RegExp(`[\\[\\]\\.:\\/]`,`g`),my=/* @__PURE__ */ RegExp(`^((?:[^\\[\\]\\.:\\/]+[\\/:])*)([^\\[\\]:\\/]+)?(?:\\.([^\\[\\]\\.:\\/]+)(?:\\[(.+)\\])?)?\\.([^\\[\\]\\.:\\/]+)(?:\\[(.+)\\])?$`),hy=[`material`,`materials`,`bones`,`map`],gy=[`__proto__`,`constructor`,`prototype`];var _y=class{constructor(e,t,n){let r=n||vy.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},vy=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(py,``)}static parseTrackName(e){let t=my.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);hy.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){J(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(gy.includes(r)||gy.includes(n.objectIndex)||gy.includes(i)||gy.includes(a)){Y(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){Y(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){Y(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){Y(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){Y(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){Y(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){Y(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){Y(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){Y(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){Y(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){Y(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){Y(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function yy(e,t,n,r){let i=by(r);switch(n){case 1021:return e*t;case 1028:case 1029:return e*t/i.components*i.byteLength;case rl:case 1031:return e*t*2/i.components*i.byteLength;case 1022:return e*t*3/i.components*i.byteLength;case el:case 1033:return e*t*4/i.components*i.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function by(e){switch(e){case Cc:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case Ec:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case wc:case 1013:case Tc:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}vy.Composite=_y,vy.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},vy.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},vy.prototype.GetterByBindingType=[vy.prototype._getValue_direct,vy.prototype._getValue_array,vy.prototype._getValue_arrayElement,vy.prototype._getValue_toArray],vy.prototype.SetterByBindingTypeAndVersioning=[[vy.prototype._setValue_direct,vy.prototype._setValue_direct_setNeedsUpdate,vy.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vy.prototype._setValue_array,vy.prototype._setValue_array_setNeedsUpdate,vy.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vy.prototype._setValue_arrayElement,vy.prototype._setValue_arrayElement_setNeedsUpdate,vy.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vy.prototype._setValue_fromArray,vy.prototype._setValue_fromArray_setNeedsUpdate,vy.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?J(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);
/**
* @license
* Copyright 2010-2026 Three.js Authors
* SPDX-License-Identifier: MIT
*/
function xy(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Sy(e){let t=/* @__PURE__ */ new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}let Cy={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`};var wy=class extends Cu{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ig(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new lg(5,5,5),i=new p0({name:`CubemapFromEquirect`,uniforms:a0(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new fh(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=xc),new dy(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Ty=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new dy(1,10,null),this._boxMesh=new fh(new lg(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=n2(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=t2(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=n2(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=t2(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ey(e,t,n){return new wy(e,{minFilter:Sc,generateMipmaps:t,type:Ec,colorSpace:ol,depthBuffer:n})}function e2(e,t,n){return new p0({name:e,uniforms:t,vertexShader:Cy.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function t2(e){return e2(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function n2(e){return e2(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var r2=class{constructor(e){this._cubeMapGenerator=new Ty(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(eu(6/i),16),256),o=Math.min(2*a,256),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Ey(a,!1,!1),n.texture.minFilter=xc);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=i2());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(eu(n),256),512);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ey(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function i2(){return e2(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}let $={common:{diffuse:{value:/*@__PURE__*/ new uf(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:/*@__PURE__*/ new Q},alphaMap:{value:null},alphaMapTransform:{value:/*@__PURE__*/ new Q},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:/*@__PURE__*/ new Q}},envmap:{envMap:{value:null},envMapRotation:{value:/*@__PURE__*/ new Q},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:/*@__PURE__*/ new Q}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:/*@__PURE__*/ new Q}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:/*@__PURE__*/ new Q},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:/*@__PURE__*/ new Q},normalScale:{value:/*@__PURE__*/ new X(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:/*@__PURE__*/ new Q},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:/*@__PURE__*/ new Q}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:/*@__PURE__*/ new Q}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:/*@__PURE__*/ new Q}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:/*@__PURE__*/ new uf(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:/*@__PURE__*/ new uf(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:/*@__PURE__*/ new Q},alphaTest:{value:0},uvTransform:{value:/*@__PURE__*/ new Q}},sprite:{diffuse:{value:/*@__PURE__*/ new uf(0xffffff)},opacity:{value:1},center:{value:/*@__PURE__*/ new X(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:/*@__PURE__*/ new Q},alphaMap:{value:null},alphaMapTransform:{value:/*@__PURE__*/ new Q},alphaTest:{value:0}}},a2={basic:{uniforms:/*@__PURE__*/ o0([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.fog]),vertexShader:Cy.meshbasic_vert,fragmentShader:Cy.meshbasic_frag},lambert:{uniforms:/*@__PURE__*/ o0([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:/*@__PURE__*/ new uf(0)},envMapIntensity:{value:1}}]),vertexShader:Cy.meshlambert_vert,fragmentShader:Cy.meshlambert_frag},phong:{uniforms:/*@__PURE__*/ o0([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:/*@__PURE__*/ new uf(0)},specular:{value:/*@__PURE__*/ new uf(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Cy.meshphong_vert,fragmentShader:Cy.meshphong_frag},standard:{uniforms:/*@__PURE__*/ o0([$.common,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.roughnessmap,$.metalnessmap,$.fog,$.lights,{emissive:{value:/*@__PURE__*/ new uf(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Cy.meshphysical_vert,fragmentShader:Cy.meshphysical_frag},toon:{uniforms:/*@__PURE__*/ o0([$.common,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.gradientmap,$.fog,$.lights,{emissive:{value:/*@__PURE__*/ new uf(0)}}]),vertexShader:Cy.meshtoon_vert,fragmentShader:Cy.meshtoon_frag},matcap:{uniforms:/*@__PURE__*/ o0([$.common,$.bumpmap,$.normalmap,$.displacementmap,$.fog,{matcap:{value:null}}]),vertexShader:Cy.meshmatcap_vert,fragmentShader:Cy.meshmatcap_frag},points:{uniforms:/*@__PURE__*/ o0([$.points,$.fog]),vertexShader:Cy.points_vert,fragmentShader:Cy.points_frag},dashed:{uniforms:/*@__PURE__*/ o0([$.common,$.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Cy.linedashed_vert,fragmentShader:Cy.linedashed_frag},depth:{uniforms:/*@__PURE__*/ o0([$.common,$.displacementmap]),vertexShader:Cy.depth_vert,fragmentShader:Cy.depth_frag},normal:{uniforms:/*@__PURE__*/ o0([$.common,$.bumpmap,$.normalmap,$.displacementmap,{opacity:{value:1}}]),vertexShader:Cy.meshnormal_vert,fragmentShader:Cy.meshnormal_frag},sprite:{uniforms:/*@__PURE__*/ o0([$.sprite,$.fog]),vertexShader:Cy.sprite_vert,fragmentShader:Cy.sprite_frag},background:{uniforms:{uvTransform:{value:/*@__PURE__*/ new Q},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Cy.background_vert,fragmentShader:Cy.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:/*@__PURE__*/ new Q}},vertexShader:Cy.backgroundCube_vert,fragmentShader:Cy.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Cy.cube_vert,fragmentShader:Cy.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Cy.equirect_vert,fragmentShader:Cy.equirect_frag},distance:{uniforms:/*@__PURE__*/ o0([$.common,$.displacementmap,{referencePosition:{value:/*@__PURE__*/ new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Cy.distance_vert,fragmentShader:Cy.distance_frag},shadow:{uniforms:/*@__PURE__*/ o0([$.lights,$.fog,{color:{value:/*@__PURE__*/ new uf(0)},opacity:{value:1}}]),vertexShader:Cy.shadow_vert,fragmentShader:Cy.shadow_frag}};a2.physical={uniforms:/*@__PURE__*/ o0([a2.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:/*@__PURE__*/ new Q},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:/*@__PURE__*/ new Q},clearcoatNormalScale:{value:/*@__PURE__*/ new X(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:/*@__PURE__*/ new Q},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:/*@__PURE__*/ new Q},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:/*@__PURE__*/ new Q},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:/*@__PURE__*/ new Q},sheen:{value:0},sheenColor:{value:/*@__PURE__*/ new uf(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:/*@__PURE__*/ new Q},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:/*@__PURE__*/ new Q},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:/*@__PURE__*/ new Q},transmissionSamplerSize:{value:/*@__PURE__*/ new X},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:/*@__PURE__*/ new Q},attenuationDistance:{value:0},attenuationColor:{value:/*@__PURE__*/ new uf(0)},specularColor:{value:/*@__PURE__*/ new uf(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:/*@__PURE__*/ new Q},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:/*@__PURE__*/ new Q},anisotropyVector:{value:/*@__PURE__*/ new X},anisotropyMap:{value:null},anisotropyMapTransform:{value:/*@__PURE__*/ new Q}}]),vertexShader:Cy.meshphysical_vert,fragmentShader:Cy.meshphysical_frag};let o2={r:0,b:0,g:0},s2=/*@__PURE__*/ new Eu,c2=/*@__PURE__*/ new Q;c2.set(-1,0,0,0,1,0,0,0,1);function l2(e,t,n,r,i,a){let o=new uf(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=/* @__PURE__ */ new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new r2(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(o2,l0(e)),n.buffers.color.setClear(o2.r,o2.g,o2.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new fh(new lg(1,1,1),new p0({name:`BackgroundCubeMaterial`,uniforms:a0(a2.backgroundCube.uniforms),vertexShader:a2.backgroundCube.vertexShader,fragmentShader:a2.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(s2.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(c2),l.material.toneMapped=uu.getTransfer(i.colorSpace)!==cl,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new fh(new n0(2,2),new p0({name:`BackgroundMaterial`,uniforms:a0(a2.background.uniforms),vertexShader:a2.background.vertexShader,fragmentShader:a2.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=uu.getTransfer(i.colorSpace)!==cl,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=/* @__PURE__ */ new WeakMap,m!==null&&(m.dispose(),m=null)}}}function u2(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=d(null),a=i,o=!1;function s(){return e.createVertexArray()}function c(t){return e.bindVertexArray(t)}function l(t){return e.deleteVertexArray(t)}function u(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let c=e.isInstancedMesh===!0?e.id:0,l=o[c];l===void 0&&(l={},o[c]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let f=u[a];return f===void 0&&(f=d(s()),u[a]=f),f}function d(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function f(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function p(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function m(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function h(e){g(e,0)}function g(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function _(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function v(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function y(n,r,i,a){m();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)g(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)h(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)v(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)g(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)h(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)v(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}_()}function b(){x(),o=!0,a!==i&&(a=i,c(a.object))}function x(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,s,l){let d=!1,m=u(n,s,i,r);a!==m&&(a=m,c(a.object)),(d=f(n,s,i,l))&&p(n,s,i,l),l!==null&&t.update(l,e.ELEMENT_ARRAY_BUFFER),(d||o)&&(o=!1,y(n,r,i,s),l!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(l).buffer))},reset:b,resetDefaultState:x,dispose:function(){b();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)l(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)l(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)l(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)l(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:m,enableAttribute:h,disableUnusedAttributes:_}}function d2(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function f2(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(J(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&J(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&J(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function p2(e){let t=this,n=null,r=0,i=!1,a=!1,o=new pm,s=new Q,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}let m2=/*@__PURE__*/ new Z,h2=/*@__PURE__*/ new uf;var g2=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ty(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=m2}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(h2));let h=new dy(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(256,eu(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?256:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ey(e,!1,!1),n=Math.log2(e)-3;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ey(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=_2(),this._integrationMaterial=v2());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/16);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-3)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(256*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=y2());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function _2(){return e2(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES 256u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function v2(){return e2(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:16}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function y2(){return e2(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES 20
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function b2(e){let t=/* @__PURE__ */ new WeakMap,n=/* @__PURE__ */ new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new wy(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new g2(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new g2(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=/* @__PURE__ */ new WeakMap,n=/* @__PURE__ */ new WeakMap,r!==null&&(r.dispose(),r=null)}}}function x2(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&gl(`WebGLRenderer: `+e+` extension not supported.`),t}}}function S2(e,t,n,r){let i={},a=/* @__PURE__ */ new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?xp:bp)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function C2(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function w2(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:Y(`WebGLInfo: Unknown draw mode:`,r)}}}}function T2(e,t,n){let r=/* @__PURE__ */ new WeakMap,i=new xu;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],p=0;e===!0&&(p=1),n===!0&&(p=2),a===!0&&(p=3);let m=o.attributes.position.count*p,h=1;m>t.maxTextureSize&&(h=Math.ceil(m/t.maxTextureSize),m=t.maxTextureSize);let g=new Float32Array(m*h*4*u),_=new wu(g,m,h,u);_.type=Tc,_.needsUpdate=!0;let v=p*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=m*h*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new X(m,h)},r.set(o,d);function f(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,f)}o.addEventListener(`dispose`,f)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function E2(e,t,n,r,i){let a=/* @__PURE__ */ new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=/* @__PURE__ */ new WeakMap}}}let e4={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function t4(e,t,n,r,i,a){let o=new Cu(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new lm;u.setAttribute(`position`,new Sp([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Sp([0,2,0,0,2,0],2));let d=new m0({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new fh(u,d),p=new cy(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new Cu(t,n,{type:Ec,depthBuffer:!1,stencilBuffer:!1}),c=new Cu(t,n,{type:Ec,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new og(t,n),a===!0&&(l.format=nl,l.type=1020)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},uu.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=e4[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}let n4=/*@__PURE__*/ new bu,r4=/*@__PURE__*/ new og(1,1),i4=/*@__PURE__*/ new sg(1),a4=/*@__PURE__*/ new wu,o4=/*@__PURE__*/ new Tu,s4=/*@__PURE__*/ new ig,c4=[],l4=[],u4=/* @__PURE__ */ new Float32Array(16),d4=/* @__PURE__ */ new Float32Array(9),f4=/* @__PURE__ */ new Float32Array(4);function p4(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=c4[i];if(a===void 0&&(a=new Float32Array(i),c4[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function m4(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function h4(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function g4(e,t){let n=l4[t];n===void 0&&(n=new Int32Array(t),l4[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function _4(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function v4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(m4(n,t))return;e.uniform2fv(this.addr,t),h4(n,t)}}function y4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(m4(n,t))return;e.uniform3fv(this.addr,t),h4(n,t)}}function b4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(m4(n,t))return;e.uniform4fv(this.addr,t),h4(n,t)}}function x4(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(m4(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),h4(n,t)}else{if(m4(n,r))return;f4.set(r),e.uniformMatrix2fv(this.addr,!1,f4),h4(n,r)}}function S4(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(m4(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),h4(n,t)}else{if(m4(n,r))return;d4.set(r),e.uniformMatrix3fv(this.addr,!1,d4),h4(n,r)}}function C4(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(m4(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),h4(n,t)}else{if(m4(n,r))return;u4.set(r),e.uniformMatrix4fv(this.addr,!1,u4),h4(n,r)}}function w4(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function T4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(m4(n,t))return;e.uniform2iv(this.addr,t),h4(n,t)}}function E4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(m4(n,t))return;e.uniform3iv(this.addr,t),h4(n,t)}}function e3(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(m4(n,t))return;e.uniform4iv(this.addr,t),h4(n,t)}}function t3(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function n3(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(m4(n,t))return;e.uniform2uiv(this.addr,t),h4(n,t)}}function r3(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(m4(n,t))return;e.uniform3uiv(this.addr,t),h4(n,t)}}function i3(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(m4(n,t))return;e.uniform4uiv(this.addr,t),h4(n,t)}}function a3(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function o3(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?a3(r4):n4,n.setTexture2D(t||a,i)}function s3(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||o4,i)}function c3(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?a3(i4):s4,n.setTextureCube(t||a,i)}function l3(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||a4,i)}function u3(e){switch(e){case 5126:return _4;case 35664:return v4;case 35665:return y4;case 35666:return b4;case 35674:return x4;case 35675:return S4;case 35676:return C4;case 5124:case 35670:return w4;case 35667:case 35671:return T4;case 35668:case 35672:return E4;case 35669:case 35673:return e3;case 5125:return t3;case 36294:return n3;case 36295:return r3;case 36296:return i3;case 35678:case 36198:case 36298:case 36306:case 35682:return o3;case 35679:case 36299:case 36307:return s3;case 35680:case 36300:case 36308:case 36293:return c3;case 36289:case 36303:case 36311:case 36292:return l3}}function d3(e,t){e.uniform1fv(this.addr,t)}function f3(e,t){let n=p4(t,this.size,2);e.uniform2fv(this.addr,n)}function p3(e,t){let n=p4(t,this.size,3);e.uniform3fv(this.addr,n)}function m3(e,t){let n=p4(t,this.size,4);e.uniform4fv(this.addr,n)}function h3(e,t){let n=p4(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function g3(e,t){let n=p4(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function _3(e,t){let n=p4(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function v3(e,t){e.uniform1iv(this.addr,t)}function y3(e,t){e.uniform2iv(this.addr,t)}function b3(e,t){e.uniform3iv(this.addr,t)}function x3(e,t){e.uniform4iv(this.addr,t)}function S3(e,t){e.uniform1uiv(this.addr,t)}function C3(e,t){e.uniform2uiv(this.addr,t)}function w3(e,t){e.uniform3uiv(this.addr,t)}function T3(e,t){e.uniform4uiv(this.addr,t)}function E3(e,t,n){let r=this.cache,i=t.length,a=g4(n,i),o;m4(r,a)||(e.uniform1iv(this.addr,a),h4(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?a3(r4):n4;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function e6(e,t,n){let r=this.cache,i=t.length,a=g4(n,i);m4(r,a)||(e.uniform1iv(this.addr,a),h4(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||o4,a[e])}function t6(e,t,n){let r=this.cache,i=t.length,a=g4(n,i),o;m4(r,a)||(e.uniform1iv(this.addr,a),h4(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?a3(i4):s4;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function n6(e,t,n){let r=this.cache,i=t.length,a=g4(n,i);m4(r,a)||(e.uniform1iv(this.addr,a),h4(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||a4,a[e])}function r6(e){switch(e){case 5126:return d3;case 35664:return f3;case 35665:return p3;case 35666:return m3;case 35674:return h3;case 35675:return g3;case 35676:return _3;case 5124:case 35670:return v3;case 35667:case 35671:return y3;case 35668:case 35672:return b3;case 35669:case 35673:return x3;case 5125:return S3;case 36294:return C3;case 36295:return w3;case 36296:return T3;case 35678:case 36198:case 36298:case 36306:case 35682:return E3;case 35679:case 36299:case 36307:return e6;case 35680:case 36300:case 36308:case 36293:return t6;case 36289:case 36303:case 36311:case 36292:return n6}}var i6=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=u3(t.type)}},a6=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=r6(t.type)}},o6=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}};let s6=/(\w+)(\])?(\[|\.)?/g;function c6(e,t){e.seq.push(t),e.map[t.id]=t}function l6(e,t,n){let r=e.name,i=r.length;for(s6.lastIndex=0;;){let a=s6.exec(r),o=s6.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){c6(n,l===void 0?new i6(s,e,t):new a6(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new o6(s),c6(n,e)),n=e}}}var u6=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);l6(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function d6(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}let f6=0;function p6(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}let m6=/*@__PURE__*/ new Q;function h6(e){uu._getMatrix(m6,uu.workingColorSpace,e);let t=`mat3( ${m6.elements.map(e=>e.toFixed(4))} )`;switch(uu.getTransfer(e)){case sl:return[t,`LinearTransferOETF`];case cl:return[t,`sRGBTransferOETF`];default:return J(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function g6(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+p6(e.getShaderSource(t),r)}return i}function _6(e,t){let n=h6(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}let v6={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function y6(e,t){let n=v6[t];return n===void 0?(J(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}let b6=/*@__PURE__*/ new Z;function x6(){return uu.getLuminanceCoefficients(b6),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${b6.x.toFixed(4)}, ${b6.y.toFixed(4)}, ${b6.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function S6(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(T6).join(`
`)}function C6(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function w6(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function T6(e){return e!==``}function E6(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function eb(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}let tb=/^[ \t]*#include +<([\w\d./]+)>/gm;function nb(e){return e.replace(tb,rb)}function rb(e,t){let n=Cy[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return nb(n)}let ib=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ab(e){return e.replace(ib,ob)}function ob(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function sb(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}let cb={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function lb(e){return cb[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}let ub={302:`ENVMAP_MODE_REFRACTION`};function db(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:ub[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}let fb={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function pb(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:fb[e.combine]||`ENVMAP_BLENDING_NONE`}function mb(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=lb(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=db(n),d=pb(n),f=S6(n),p=C6(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(T6).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(T6).join(`
`)).length>0&&(g+=`
`)):(h=[sb(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(T6).join(`
`),g=[sb(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Cy.tonemapping_pars_fragment,n.toneMapping===0?``:y6(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Cy.colorspace_pars_fragment,_6(`linearToOutputTexel`,n.outputColorSpace),x6(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(T6).join(`
`)),o=nb(o),o=E6(o,n),o=eb(o,n),s=nb(s),s=E6(s,n),s=eb(s,n),o=ab(o),s=ab(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=d6(i,i.VERTEX_SHADER,v),x=d6(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=g6(i,b,`vertex`),n=g6(i,x,`fragment`);Y(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):J(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new u6(i,m),w=w6(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,37297)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=f6++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}let hb=0;var gb=class{constructor(){this.shaderCache=/* @__PURE__ */ new Map,this.materialCache=/* @__PURE__ */ new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=/* @__PURE__ */ new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new _b(e),t.set(e,n)),n}},_b=class{constructor(e){this.id=hb++,this.code=e,this.usedTimes=0}};function vb(e){return e===1030||e===37490||e===36285}function yb(e,t,n,r,i,a){let o=new ud,s=new gb,c=/* @__PURE__ */ new Set,l=[],u=/* @__PURE__ */ new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision))!==i.precision&&J(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`);let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0,E,D,O,k;if(_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3),x){let e=a2[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,F=!!i.matcap,I=!!b,L=I&&b.isPMREMTexture===!0,R=!!i.aoMap,ee=!!i.lightMap,te=!!i.bumpMap&&i.wireframe===!1,z=!!i.normalMap,B=!!i.displacementMap,ne=!!i.emissiveMap,re=!!i.metalnessMap,ie=!!i.roughnessMap,ae=i.anisotropy>0,oe=i.clearcoat>0,se=i.diffuseRoughness>0,ce=i.dispersion>0,le=i.retroreflectivity>0,ue=i.iridescence>0,de=i.sheen>0,fe=i.transmission>0,pe=ae&&!!i.anisotropyMap,me=oe&&!!i.clearcoatMap,he=oe&&!!i.clearcoatNormalMap,ge=oe&&!!i.clearcoatRoughnessMap,_e=se&&!!i.diffuseRoughnessMap,V=ue&&!!i.iridescenceMap,ve=ue&&!!i.iridescenceThicknessMap,H=de&&!!i.sheenColorMap,U=de&&!!i.sheenRoughnessMap,W=!!i.specularMap,ye=!!i.specularColorMap,G=!!i.specularIntensityMap,K=fe&&!!i.transmissionMap,be=fe&&!!i.thicknessMap,xe=!!i.gradientMap,Se=!!i.alphaMap,Ce=i.alphaTest>0,we=!!i.alphaHash,Te=!!i.extensions,q=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(q=e.toneMapping);let Ee=L?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,et={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:uu.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:F,envMap:I,envMapMode:I&&b.mapping,envMapPMREM:L,envMapMaxLod:L?Ee.length-1:null,envMapSize:L?Ee[0].width:null,aoMap:R,lightMap:ee,bumpMap:te,normalMap:z,displacementMap:B,emissiveMap:ne,normalMapObjectSpace:z&&i.normalMapType===1,normalMapTangentSpace:z&&i.normalMapType===0,packedNormalMap:z&&i.normalMapType===0&&vb(i.normalMap.format),metalnessMap:re,roughnessMap:ie,anisotropy:ae,anisotropyMap:pe,clearcoat:oe,clearcoatMap:me,clearcoatNormalMap:he,clearcoatRoughnessMap:ge,diffuseRoughness:se,diffuseRoughnessMap:_e,dispersion:ce,retroreflection:le,iridescence:ue,iridescenceMap:V,iridescenceThicknessMap:ve,sheen:de,sheenColorMap:H,sheenRoughnessMap:U,specularMap:W,specularColorMap:ye,specularIntensityMap:G,transmission:fe,transmissionMap:K,thicknessMap:be,gradientMap:xe,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Se,alphaTest:Ce,alphaHash:we,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:R&&p(i.aoMap.channel),lightMapUv:ee&&p(i.lightMap.channel),bumpMapUv:te&&p(i.bumpMap.channel),normalMapUv:z&&p(i.normalMap.channel),displacementMapUv:B&&p(i.displacementMap.channel),emissiveMapUv:ne&&p(i.emissiveMap.channel),metalnessMapUv:re&&p(i.metalnessMap.channel),roughnessMapUv:ie&&p(i.roughnessMap.channel),anisotropyMapUv:pe&&p(i.anisotropyMap.channel),clearcoatMapUv:me&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:he&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ge&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:_e&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:V&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:H&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:U&&p(i.sheenRoughnessMap.channel),specularMapUv:W&&p(i.specularMap.channel),specularColorMapUv:ye&&p(i.specularColorMap.channel),specularIntensityMapUv:G&&p(i.specularIntensityMap.channel),transmissionMapUv:K&&p(i.transmissionMap.channel),thicknessMapUv:be&&p(i.thicknessMap.channel),alphaMapUv:Se&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(z||ae),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(P||Se),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&z===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:q,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&uu.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ne&&i.emissiveMap.isVideoTexture===!0&&uu.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Te&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Te&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return et.vertexUv1s=c.has(1),et.vertexUv2s=c.has(2),et.vertexUv3s=c.has(3),c.clear(),et},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=a2[t];n=u0.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new mb(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function bb(){let e=/* @__PURE__ */ new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=/* @__PURE__ */ new WeakMap}}}function xb(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Sb(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Cb(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||xb),r.length>1&&r.sort(t||Sb),i.length>1&&i.sort(t||Sb)}}}function wb(){let e=/* @__PURE__ */ new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new Cb,e.set(t,[i])):n>=r.length?(i=new Cb,r.push(i)):i=r[n],i},dispose:function(){e=/* @__PURE__ */ new WeakMap}}}function Tb(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new Z,color:new uf};break;case`SpotLight`:n={position:new Z,direction:new Z,color:new uf,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new Z,color:new uf,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new Z,skyColor:new uf,groundColor:new uf};break;case`RectAreaLight`:n={color:new uf,position:new Z,halfWidth:new Z,halfHeight:new Z}}return e[t.id]=n,n}}}function Eb(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new X};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new X,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}let e8=0;function t8(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function n8(e){let t=new Tb,n=Eb(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new Z,a=new Eu,o=new Eu;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(t8);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=$.LTC_FLOAT_1,r.rectAreaLTC2=$.LTC_FLOAT_2):(r.rectAreaLTC1=$.LTC_HALF_1,r.rectAreaLTC2=$.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=e8++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function r8(e){let t=new n8(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function i8(e){let t=/* @__PURE__ */ new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new r8(e),t.set(n,[a])):r>=i.length?(a=new r8(e),i.push(a)):a=i[r],a},dispose:function(){t=/* @__PURE__ */ new WeakMap}}}let a8=[/*@__PURE__*/ new Z(1,0,0),/*@__PURE__*/ new Z(-1,0,0),/*@__PURE__*/ new Z(0,1,0),/*@__PURE__*/ new Z(0,-1,0),/*@__PURE__*/ new Z(0,0,1),/*@__PURE__*/ new Z(0,0,-1)],o8=[/*@__PURE__*/ new Z(0,-1,0),/*@__PURE__*/ new Z(0,-1,0),/*@__PURE__*/ new Z(0,0,1),/*@__PURE__*/ new Z(0,0,-1),/*@__PURE__*/ new Z(0,-1,0),/*@__PURE__*/ new Z(0,-1,0)],s8=/*@__PURE__*/ new Eu,c8=/*@__PURE__*/ new Z,l8=/*@__PURE__*/ new Z;function u8(e,t,n){let r=new tg,i=new X,a=new X,o=new xu,s=new v0,c=new y0,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new p0({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new X},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new lm;m.setAttribute(`position`,new yp(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new fh(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(J(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){J(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){J(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new Cu(i.x,i.y,{format:rl,type:Ec,minFilter:xc,magFilter:xc,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new og(i.x,i.y,Tc),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=tl,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=bc,d.map.depthTexture.magFilter=bc}else l.isPointLight?(d.map=new wy(i.x),d.map.depthTexture=new sg(i.x,wc)):(d.map=new Cu(i.x,i.y),d.map.depthTexture=new og(i.x,i.y,wc)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=tl,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=xc,d.map.depthTexture.magFilter=xc):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=bc,d.map.depthTexture.magFilter=bc);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),c8.setFromMatrixPosition(l.matrixWorld),e.position.copy(c8),l8.copy(e.position),l8.add(a8[t]),e.up.copy(o8[t]),e.lookAt(l8),e.updateMatrixWorld(),n.makeTranslation(-c8.x,-c8.y,-c8.z),s8.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(s8,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new Cu(i.x,i.y,{format:rl,type:Ec}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function d8(e,t){let n=new function(){let t=!1,n=new xu,r=null,i=new xu(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?z(e.DEPTH_TEST):B(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=vl[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?z(e.STENCIL_TEST):B(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=/* @__PURE__ */ new WeakMap,s={},c={},l={},u=/* @__PURE__ */ new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new uf(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},F=e.getParameter(e.SCISSOR_BOX),I=e.getParameter(e.VIEWPORT),L=new xu().fromArray(F),R=new xu().fromArray(I);function ee(t,n,r,i){let a=/* @__PURE__ */ new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let te={};te[e.TEXTURE_2D]=ee(e.TEXTURE_2D,e.TEXTURE_2D,1),te[e.TEXTURE_CUBE_MAP]=ee(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),te[e.TEXTURE_2D_ARRAY]=ee(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),te[e.TEXTURE_3D]=ee(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),z(e.DEPTH_TEST),r.setFunc(3),ae(!1),oe(1),z(e.CULL_FACE),ie(0);function z(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function B(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ne={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ne[103]=e.MIN,ne[104]=e.MAX;let re={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ie(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(B(e.BLEND),p=!1);else if(p===!1&&(z(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Y(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:Y(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:Y(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:Y(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ne[n],ne[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(re[r],re[i],re[o],re[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ae(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function oe(t){t===0?B(e.CULL_FACE):(z(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function se(t,n,i){t?(z(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):B(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:z,disable:B,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ie,setMaterial:function(t,a){t.side===2?B(e.CULL_FACE):z(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ae(o),t.blending===1&&t.transparent===!1?ie(0):ie(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),se(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?z(e.SAMPLE_ALPHA_TO_COVERAGE):B(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ae,setCullFace:oe,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:se,setScissorTest:function(t){t?z(e.SCISSOR_TEST):B(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||te[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){Y(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){Y(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){Y(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){Y(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=/* @__PURE__ */ new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){Y(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){Y(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){Y(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){Y(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){Y(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){Y(`WebGLState:`,e)}},scissor:function(t){L.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),L.copy(t))},viewport:function(t){R.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),R.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=/* @__PURE__ */ new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new uf(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,L.set(0,0,e.canvas.width,e.canvas.height),R.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function f8(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new X,u=/* @__PURE__ */ new WeakMap,d=/* @__PURE__ */ new Set,f,p=/* @__PURE__ */ new WeakMap,m=/* @__PURE__ */ new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):dl(`canvas`)}function v(e,t,n){let r=1,i=he(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),J(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&J(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];J(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||J(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?sl:uu.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,J(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),N(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&M(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function M(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function N(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let P=0;function F(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function I(t,i){let a=r.get(t);if(t.isVideoTexture&&pe(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)J(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)J(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ie(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function L(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?ae(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let R={1e3:e.REPEAT,[yc]:e.CLAMP_TO_EDGE,1002:e.MIRRORED_REPEAT},ee={[bc]:e.NEAREST,1004:e.NEAREST_MIPMAP_NEAREST,1005:e.NEAREST_MIPMAP_LINEAR,[xc]:e.LINEAR,1007:e.LINEAR_MIPMAP_NEAREST,[Sc]:e.LINEAR_MIPMAP_LINEAR},te={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function z(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&gl(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=bc,s=s!==1003&&s!==1006&&a.mipmaps.length>0?1004:bc),e.texParameteri(n,e.TEXTURE_WRAP_S,R[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,R[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,R[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ee[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ee[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,te[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function B(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=F(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&M(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ne(e,t,n){return Math.floor(Math.floor(e/n)/t)}function re(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ne(n.start,r.width,4),c=ne(t.start,r.width,4);n.start<=i+1&&a===c&&ne(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function ie(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=B(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=uu.getPrimaries(uu.workingColorSpace),r=o.colorSpace===``?null:uu.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=me(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);z(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===nl,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&re(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=yy(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else J(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?J(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=yy(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=he(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=he(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ae(t,o,s){if(o.image.length!==6)return;let c=B(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=uu.getPrimaries(uu.workingColorSpace),r=o.colorSpace===``?null:uu.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=me(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(z(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===nl,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?J(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=he(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function oe(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),fe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,de(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function se(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;fe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,de(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,de(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);fe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,de(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,de(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ce(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?L(i.depthTexture,0):I(i.depthTexture,0);let u=c.__webglTexture,d=de(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)fe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)fe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function le(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ce(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ce(i.__webglFramebuffer[0],t,0):ce(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),se(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),se(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ue=[];function de(e){return Math.min(i.maxSamples,e.samples)}function fe(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function pe(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function me(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(uu.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&J(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):Y(`WebGLTextures: Unsupported texture color space:`,n)),t}function he(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=P;return e>=i.maxTextures&&J(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),P+=1,e},this.resetTextureUnits=function(){P=0},this.getTextureUnits=function(){return P},this.setTextureUnits=function(e){P=e},this.setTexture2D=I,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ie(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ie(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=L,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&oe(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&le(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&fe(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=de(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),se(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),z(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)oe(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else oe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),z(c,a),oe(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),z(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)oe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else oe(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&le(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(fe(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(ue.length=0,ue.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ue.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ue))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=fe,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function p8(e,t){return{convert:function(n,r=``){let i,a=uu.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var m8=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new cg(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new p0({vertexShader:`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fragmentShader:`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new fh(new n0(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},h8=class extends yl{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new m8,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new X,C=null,w=null,T=new ay;T.viewport=new xu;let E=new ay;E.viewport=new xu;let D=[T,E],O=new fy,k=null,A=null;function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,I.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function P(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new af,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new af,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new af,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&J(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&J(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?nl:tl,a=_.stencil?1020:wc);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Cu(d.textureWidth,d.textureHeight,{format:el,type:Cc,depthTexture:new og(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Cu(f.framebufferWidth,f.framebufferHeight,{format:el,type:Cc,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),I.setContext(r),I.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;P(O,i);for(let e=0;e<a.length;e++)P(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Sl*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,O,i)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let F=null,I=new xy;I.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new ay,o.layers.enable(n),o.viewport=new xu,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new cg,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}F&&F(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){F=e},this.dispose=function(){}}};let g8=/*@__PURE__*/ new Eu,_8=/*@__PURE__*/ new Q;_8.set(-1,0,0,0,1,0,0,0,1);function v8(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(g8.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(_8),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function a(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function o(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function s(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function c(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function l(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function u(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function d(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function f(e,t){t.matcap&&(e.matcap.value=t.matcap)}function p(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,l0(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,t,n,m,h){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?r(e,t):t.isMeshLambertMaterial?(r(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(r(e,t),l(e,t)):t.isMeshPhongMaterial?(r(e,t),c(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(r(e,t),u(e,t),t.isMeshPhysicalMaterial&&d(e,t,h)):t.isMeshMatcapMaterial?(r(e,t),f(e,t)):t.isMeshDepthMaterial?r(e,t):t.isMeshDistanceMaterial?(r(e,t),p(e,t)):t.isMeshNormalMaterial?r(e,t):t.isLineBasicMaterial?(i(e,t),t.isLineDashedMaterial&&a(e,t)):t.isPointsMaterial?o(e,t,n,m):t.isSpriteMaterial?s(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}}}function y8(e,t,n,r){let i={},a={};function o(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function s(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)c(t[n],e,n,a);else c(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function c(t,n,r,i){if(u(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=p(i,!0);l(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else l(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function l(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function u(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)d(i[n],e,n)===!0&&(t=!0);return t}return d(i,r,a)}function d(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function f(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=p(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function p(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?J(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):J(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function m(t){let n=t.target;n.removeEventListener(`dispose`,m),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(e,n){let c=i[e.id];c===void 0&&(f(e),c=o(e),i[e.id]=c,e.addEventListener(`dispose`,m));let l=n.program;r.updateUBOMapping(e,l);let u=t.render.frame;a[e.id]!==u&&(s(e),a[e.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}let b8=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),x8=null;function S8(){return x8===null&&(x8=new hh(b8,16,16,rl,Ec),x8.name=`DFG_LUT`,x8.minFilter=xc,x8.magFilter=xc,x8.wrapS=yc,x8.wrapT=yc,x8.generateMipmaps=!1,x8.needsUpdate=!0),x8}var C8=class{constructor(e={}){let{canvas:t=fl(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Cc}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=/* @__PURE__ */ new Set([1033,1031,1029]),g=/* @__PURE__ */ new Set([Cc,wc,1012,1020,1017,1018]),_=/* @__PURE__ */ new Uint32Array(4),v=/* @__PURE__ */ new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=al;let j=0,M=0,N=null,P=-1,F=null,I=new xu,L=new xu,R=null,ee=new uf(0),te=0,z=t.width,B=t.height,ne=1,re=null,ie=null,ae=new xu(0,0,z,B),oe=new xu(0,0,z,B),se=!1,ce=new tg,le=new rg,ue=!1,de=!1,fe=new Eu,pe=new Z,me=new xu,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ge=!1;function _e(){return N===null?ne:1}let V=n;function ve(e,n){return t.getContext(e,n)}let H,U,W,ye,G,K,be,xe,Se,Ce,we,Te,q,Ee,et,tt,nt,rt,it,at,ot,st,ct;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,dt,!1),t.addEventListener(`webglcontextrestored`,ft,!1),t.addEventListener(`webglcontextcreationerror`,pt,!1),V===null){let t=`webgl2`;if((V=ve(t,e))===null)throw ve(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}lt()}catch(e){throw t.removeEventListener(`webglcontextlost`,dt,!1),t.removeEventListener(`webglcontextrestored`,ft,!1),t.removeEventListener(`webglcontextcreationerror`,pt,!1),Y(`WebGLRenderer: `+e.message),e}function lt(){H=new x2(V),H.init(),ot=new p8(V,H),U=new f2(V,H,e,ot),W=new d8(V,H),U.reversedDepthBuffer&&d&&W.buffers.depth.setReversed(!0),O=V.createFramebuffer(),k=V.createFramebuffer(),A=V.createFramebuffer(),ye=new w2(V),G=new bb,K=new f8(V,H,W,G,U,ot,ye),be=new b2(T),xe=new Sy(V),st=new u2(V,xe),Se=new S2(V,xe,ye,st),Ce=new E2(V,Se,xe,st,ye),rt=new T2(V,U,K),et=new p2(G),we=new yb(T,be,H,U,st,et),Te=new v8(T,G),q=new wb,Ee=new i8(H),nt=new l2(T,be,W,Ce,p,s),tt=new u8(T,Ce,U),ct=new y8(V,ye,U,W),it=new d2(V,H,ye),at=new C2(V,H,ye),ye.programs=we.programs,T.capabilities=U,T.extensions=H,T.properties=G,T.renderLists=q,T.shadowMap=tt,T.state=W,T.info=ye}m!==1009&&(w=new t4(m,t.width,t.height,o,r,i));let ut=new h8(T,V);function dt(e){e.preventDefault(),ml(`WebGLRenderer: Context Lost.`),E=!0}function ft(){ml(`WebGLRenderer: Context Restored.`),E=!1;let e=ye.autoReset,t=tt.enabled,n=tt.autoUpdate,r=tt.needsUpdate,i=tt.type;lt(),ye.autoReset=e,tt.enabled=t,tt.autoUpdate=n,tt.needsUpdate=r,tt.type=i}function pt(e){Y(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function mt(e){let t=e.target;t.removeEventListener(`dispose`,mt),function(e){(function(e){let t=G.get(e).programs;t!==void 0&&(t.forEach(function(e){we.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&we.releaseShaderCache(e)})(e),G.remove(e)}(t)}function ht(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),ue===!0&&et.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Et(e,t,r),e.side=0,e.needsUpdate=!0,Et(e,t,r),e.side=2):Et(e,t,r)}this.xr=ut,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let e=H.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=H.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ne},this.setPixelRatio=function(e){e!==void 0&&e!==ne&&(ne=e,this.setSize(z,B,!1))},this.getSize=function(e){return e.set(z,B)},this.setSize=function(e,n,r=!0){ut.isPresenting?J(`WebGLRenderer: Can't change size while VR device is presenting.`):(z=e,B=n,t.width=Math.floor(e*ne),t.height=Math.floor(n*ne),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(z*ne,B*ne).floor()},this.setDrawingBufferSize=function(e,n,r){z=e,B=n,ne=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)Y(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){J(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(I)},this.getViewport=function(e){return e.copy(ae)},this.setViewport=function(e,t,n,r){e.isVector4?ae.set(e.x,e.y,e.z,e.w):ae.set(e,t,n,r),W.viewport(I.copy(ae).multiplyScalar(_e()).round())},this.getScissor=function(e){return e.copy(oe)},this.setScissor=function(e,t,n,r){e.isVector4?oe.set(e.x,e.y,e.z,e.w):oe.set(e,t,n,r),W.scissor(L.copy(oe).multiplyScalar(_e()).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(e){W.setScissorTest(se=e)},this.setOpaqueSort=function(e){re=e},this.setTransparentSort=function(e){ie=e},this.getClearColor=function(e){return e.copy(nt.getClearColor())},this.setClearColor=function(){nt.setClearColor(...arguments)},this.getClearAlpha=function(){return nt.getClearAlpha()},this.setClearAlpha=function(){nt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=nt.getClearColor(),r=nt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,V.clearBufferuiv(V.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,V.clearBufferiv(V.COLOR,0,v))}else r|=V.COLOR_BUFFER_BIT}t&&(r|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&V.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,dt,!1),t.removeEventListener(`webglcontextrestored`,ft,!1),t.removeEventListener(`webglcontextcreationerror`,pt,!1),w!==null&&w.dispose(),nt.dispose(),q.dispose(),Ee.dispose(),K.dispose(),G.dispose(),be.dispose(),Ce.dispose(),Se.dispose(),st.dispose(),ct.dispose(),we.dispose(),ut.dispose(),ut.removeEventListener(`sessionstart`,_t),ut.removeEventListener(`sessionend`,vt),yt.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=he);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=he),K.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:uu.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=be.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=G.get(r),b=x.state.lights;if(ue===!0&&(de===!0||e!==F)){let t=e===F&&r.id===P;et.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==et.numPlanes||v.numIntersection!==et.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Tt(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=G.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Et(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):Et(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(W.useProgram(w.program)&&(k=O=E=!0),r.id!==P&&(P=r.id,O=!0),E||F!==e){W.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(V,`projectionMatrix`,e.projectionMatrix),A.setValue(V,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(V,pe.setFromMatrixPosition(e.matrixWorld)),U.logarithmicDepthBuffer&&A.setValue(V,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(V,`isOrthographic`,e.isOrthographicCamera===!0),F!==e&&(F=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(V,`sunShadowMap`,b.state.sunShadowMap,K),b.state.directionalShadowMap.length>0&&A.setValue(V,`directionalShadowMap`,b.state.directionalShadowMap,K),b.state.spotShadowMap.length>0&&A.setValue(V,`spotShadowMap`,b.state.spotShadowMap,K),b.state.pointShadowMap.length>0&&A.setValue(V,`pointShadowMap`,b.state.pointShadowMap,K)),i.isSkinnedMesh){A.setOptional(V,i,`bindMatrix`),A.setOptional(V,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(V,`boneTexture`,e.boneTexture,K))}i.isBatchedMesh&&(A.setOptional(V,i,`batchingTexture`),A.setValue(V,`batchingTexture`,i._matricesTexture,K),A.setOptional(V,i,`batchingIdTexture`),A.setValue(V,`batchingIdTexture`,i._indirectTexture,K),A.setOptional(V,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(V,`batchingColorTexture`,i._colorsTexture,K));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&rt.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(V,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=S8()),O){if(A.setValue(V,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,k),a&&r.fog===!0&&Te.refreshFogUniforms(j,a),Te.refreshMaterialUniforms(j,r,ne,B,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}u6.upload(V,en(v),j,K)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(u6.upload(V,en(v),j,K),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(V,`center`,i.center),A.setValue(V,`modelViewMatrix`,i.modelViewMatrix),A.setValue(V,`normalMatrix`,i.normalMatrix),A.setValue(V,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ct.update(n,w),ct.bind(n,w)}}return w}(e,t,n,r,i);W.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=Se.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;st.setup(i,r,s,n,c);let h,g=it;if(c!==null&&(h=xe.get(c),(g=at).setIndex(h)),i.isMesh)r.wireframe===!0?(W.setLineWidth(r.wireframeLinewidth*_e()),g.setMode(V.LINES)):g.setMode(V.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),W.setLineWidth(e*_e()),i.isLineSegments?g.setMode(V.LINES):i.isLineLoop?g.setMode(V.LINE_LOOP):g.setMode(V.LINE_STRIP)}else i.isPoints?g.setMode(V.POINTS):i.isSprite&&g.setMode(V.TRIANGLES);if(i.isBatchedMesh){if(H.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?xe.get(c).bytesPerElement:1,o=G.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(V,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=Ee.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),de=this.localClippingEnabled,(ue=et.init(this.clippingPlanes,de))===!0&&et.setGlobalState(this.clippingPlanes,t),D!==null&&tt.render(x.state.shadowsArray,n,t);let r=/* @__PURE__ */ new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];ht(o,n,t,e),r.add(o)}else ht(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=G.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}H.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let gt=null;function _t(){yt.stop()}function vt(){yt.start()}let yt=new xy;function bt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?le:ce;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&me.setFromMatrixPosition(e.matrixWorld).applyMatrix4(fe);let i=Ce.update(e),a=e.material;a.visible&&b.push(e,i,a,n,me.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?le:ce;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ce.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),me.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),me.copy(e.boundingSphere.center)),me.applyMatrix4(e.matrixWorld).applyMatrix4(fe)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,me.z,s,t)}}else a.visible&&b.push(e,i,a,n,me.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)bt(i[e],t,n,r)}function xt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),ue===!0&&et.setGlobalState(T.clippingPlanes,n),r&&W.viewport(I.copy(r)),i.length>0&&Ct(i,t,n),a.length>0&&Ct(a,t,n),o.length>0&&Ct(o,t,n),W.buffers.depth.setTest(!0),W.buffers.depth.setMask(!0),W.buffers.color.setMask(!0),W.setPolygonOffset(!1)}function St(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=H.has(`EXT_color_buffer_half_float`)||H.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new Cu(1,1,{generateMipmaps:!0,type:e?Ec:Cc,minFilter:Sc,samples:Math.max(4,U.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:uu.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||I;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ee),(te=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),ge&&nt.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),ue===!0&&et.setGlobalState(T.clippingPlanes,r),Ct(e,n,r),K.updateMultisampleRenderTarget(a),K.updateRenderTargetMipmap(a),H.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,wt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(K.updateMultisampleRenderTarget(a),K.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ee,te),d!==void 0&&(r.viewport=d),T.toneMapping=u}function Ct(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&wt(o,t,n,s,l,c)}}function wt(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function Tt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Et(e,t,n){t.isScene!==!0&&(t=he);let r=G.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=we.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=we.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=be.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,mt),l=/* @__PURE__ */ new Map,r.programs=l,r.programVariants=/* @__PURE__ */ new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return tn(e,s),d}else s.uniforms=we.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=we.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=et.uniform),tn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Tt(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function en(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=u6.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function tn(e,t){let n=G.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function nn(e){let t=G.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=U.textureFormatReadable(e.format),t.__typeReadable=U.textureTypeReadable(e.type)),t}yt.setAnimationLoop(function(e){gt&&gt(e)}),typeof self<`u`&&yt.setContext(self),this.setAnimationLoop=function(e){gt=e,ut.setAnimationLoop(e),e===null?yt.stop():yt.start()},ut.addEventListener(`sessionstart`,_t),ut.addEventListener(`sessionend`,vt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){Y(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=ut.enabled===!0&&ut.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(t),t=ut.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=Ee.get(e,C.length),x.init(t),x.state.textureUnits=K.getTextureUnits(),C.push(x),fe.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?le.setFromArrayCamera(t):ce.setFromProjectionMatrix(fe,2e3,t.reversedDepth),de=this.localClippingEnabled,ue=et.init(this.clippingPlanes,de),b=q.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,ut.enabled===!0&&ut.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&bt(e,t,-1/0,T.sortObjects)}bt(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(re,ie),(ge=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1)&&nt.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),ue===!0&&et.beginShadows();let i=x.state.shadowsArray;if(tt.render(i,e,t),ue===!0&&et.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)St(n,r,e,i[t]);ge&&nt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];xt(b,e,n,n.viewport)}}else r.length>0&&St(n,r,e,t),ge&&nt.render(e),xt(b,e,t)}N!==null&&M===0&&(K.updateMultisampleRenderTarget(N),K.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),st.resetDefaultState(),P=-1,F=null,C.pop(),C.length>0?(x=C[C.length-1],K.setTextureUnits(x.state.textureUnits),ue===!0&&et.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()},this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=G.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),G.get(e.texture).__webglTexture=t,G.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=G.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=G.get(e);if(o.__useDefaultFramebuffer!==void 0){W.bindFramebuffer(V.FRAMEBUFFER,o.__webglFramebuffer),I.copy(e.viewport),L.copy(e.scissor),R=e.scissorTest,W.viewport(I),W.scissor(L),W.setScissorTest(R),P=-1;return}if(o.__webglFramebuffer===void 0)K.setupRenderTarget(e);else if(o.__hasExternalTextures)K.rebindTextures(e,G.get(e.texture).__webglTexture,G.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&G.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);K.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=G.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&K.useMultisampledRTT(e)===!1?G.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,I.copy(e.viewport),L.copy(e.scissor),R=e.scissorTest}else I.copy(ae).multiplyScalar(ne).round(),L.copy(oe).multiplyScalar(ne).round(),R=se;if(n!==0&&(r=O),W.bindFramebuffer(V.FRAMEBUFFER,r)&&W.drawBuffers(e,r),W.viewport(I),W.scissor(L),W.setScissorTest(R),i){let r=G.get(e.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=G.get(e.textures[r]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=G.get(e.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,t.__webglTexture,n)}P=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){Y(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=G.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=W.getBoundFramebuffer(V.READ_FRAMEBUFFER);W.bindFramebuffer(V.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+s);let u=nn(o);if(u.__formatReadable===!1){Y(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){Y(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&V.readPixels(t,n,r,i,ot.convert(c),ot.convert(l),a)}finally{W.bindFramebuffer(V.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=G.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=W.getBoundFramebuffer(V.READ_FRAMEBUFFER);W.bindFramebuffer(V.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+s);let f=nn(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,p),V.bufferData(V.PIXEL_PACK_BUFFER,a.byteLength,V.STREAM_READ),V.readPixels(t,n,r,i,ot.convert(u),ot.convert(d),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),W.bindFramebuffer(V.READ_FRAMEBUFFER,o);let m=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await _l(V,m,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,p),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,a),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(p),V.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;K.setTexture2D(e,0),W.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,n,0,0,o,s,i,a),W.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=ot.convert(t.format),_=ot.convert(t.type),v;t.isData3DTexture?(K.setTexture3D(t,0),v=V.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(K.setTexture2DArray(t,0),v=V.TEXTURE_2D_ARRAY):(K.setTexture2D(t,0),v=V.TEXTURE_2D),W.activeTexture(V.TEXTURE0),W.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,t.flipY),W.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),W.pixelStorei(V.UNPACK_ALIGNMENT,t.unpackAlignment);let y=W.getParameter(V.UNPACK_ROW_LENGTH),b=W.getParameter(V.UNPACK_IMAGE_HEIGHT),x=W.getParameter(V.UNPACK_SKIP_PIXELS),S=W.getParameter(V.UNPACK_SKIP_ROWS),C=W.getParameter(V.UNPACK_SKIP_IMAGES);W.pixelStorei(V.UNPACK_ROW_LENGTH,h.width),W.pixelStorei(V.UNPACK_IMAGE_HEIGHT,h.height),W.pixelStorei(V.UNPACK_SKIP_PIXELS,l),W.pixelStorei(V.UNPACK_SKIP_ROWS,u),W.pixelStorei(V.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=G.get(e),r=G.get(t),h=G.get(n.__renderTarget),g=G.get(r.__renderTarget);W.bindFramebuffer(V.READ_FRAMEBUFFER,h.__webglFramebuffer),W.bindFramebuffer(V.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,G.get(e).__webglTexture,i,d+n),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,G.get(t).__webglTexture,a,m+n)),V.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,V.DEPTH_BUFFER_BIT,V.NEAREST);W.bindFramebuffer(V.READ_FRAMEBUFFER,null),W.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||G.has(e)){let n=G.get(e),r=G.get(t);W.bindFramebuffer(V.READ_FRAMEBUFFER,k),W.bindFramebuffer(V.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,n.__webglTexture,i),T?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,r.__webglTexture,a),i===0?T?V.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):V.copyTexSubImage2D(v,a,f,p,l,u,o,s):V.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,V.COLOR_BUFFER_BIT,V.NEAREST);W.bindFramebuffer(V.READ_FRAMEBUFFER,null),W.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?V.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?V.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):V.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):V.texSubImage2D(V.TEXTURE_2D,a,f,p,o,s,g,_,h);W.pixelStorei(V.UNPACK_ROW_LENGTH,y),W.pixelStorei(V.UNPACK_IMAGE_HEIGHT,b),W.pixelStorei(V.UNPACK_SKIP_PIXELS,x),W.pixelStorei(V.UNPACK_SKIP_ROWS,S),W.pixelStorei(V.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&V.generateMipmap(v),W.unbindTexture()},this.initRenderTarget=function(e){G.get(e).__webglFramebuffer===void 0&&K.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?K.setTextureCube(e,0):e.isData3DTexture?K.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?K.setTexture2DArray(e,0):K.setTexture2D(e,0),W.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,W.reset(),st.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return 2e3}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=uu._getDrawingBufferColorSpace(e),t.unpackColorSpace=uu._getUnpackColorSpace()}},w8=class extends ff{constructor(){super(),this.name=`RoomEnvironment`,this.position.y=-3.5;let e=new lg;e.deleteAttribute(`uv`);let t=new h0({side:1}),n=new h0,r=new sy(0xffffff,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let i=new fh(e,t);i.position.set(-.757,13.219,.717),i.scale.set(31.713,28.305,28.591),this.add(i);let a=new wh(e,n,6),o=new tf;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let s=new fh(e,T8(50));s.position.set(-16.116,14.37,8.208),s.scale.set(.1,2.428,2.739),this.add(s);let c=new fh(e,T8(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let l=new fh(e,T8(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);let u=new fh(e,T8(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new fh(e,T8(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new fh(e,T8(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let e=/* @__PURE__ */ new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function T8(e){return new _0({color:0,emissive:0xffffff,emissiveIntensity:e})}let E8=new Z;function ex(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;E8.copy(t),E8[r]=0,E8.normalize();let l=.5*o/(o+s),u=1-E8.angleTo(e)/c;return Math.sign(E8[n])===1?u*l:s/(o+s)+l+l*(1-u)}var tx=class e extends lg{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new Z,c=new Z,l=new Z(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new Z,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=ex(m,c,`z`,`y`,i,n),f[a+1]=1-ex(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-ex(m,c,`z`,`y`,i,n),f[a+1]=1-ex(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-ex(m,c,`x`,`z`,i,e),f[a+1]=ex(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-ex(m,c,`x`,`z`,i,e),f[a+1]=1-ex(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-ex(m,c,`x`,`y`,i,e),f[a+1]=1-ex(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=ex(m,c,`x`,`y`,i,e),f[a+1]=1-ex(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}};new Int32Array((/* @__PURE__ */ new Float64Array(1)).buffer);function nx(e,t=Math.PI/3,n=1e-4){n=Math.max(n,2**-52);let r=e.index?e.toNonIndexed():e,i=r.attributes.position,a=i.count,o;if(i.isBufferAttribute===!0&&i.itemSize===3&&i.normalized===!1)o=i.array;else{o=new Float64Array(a*3);for(let e=0;e<a;e++)o[3*e+0]=i.getX(e),o[3*e+1]=i.getY(e),o[3*e+2]=i.getZ(e)}let s=Math.cos(t),c=(1+1e-10)/n,l=a/3,u=new Float64Array(l*3);for(let e=0;e<l;e++){let t=9*e,n=o[t+0],r=o[t+1],i=o[t+2],a=o[t+3],s=o[t+4],c=o[t+5],l=o[t+6],d=o[t+7],f=o[t+8],p=l-a,m=d-s,h=f-c,g=n-a,_=r-s,v=i-c,y=m*v-h*_,b=h*g-p*v,x=p*_-m*g,S=1/(Math.sqrt(y*y+b*b+x*x)||1);u[3*e+0]=y*S,u[3*e+1]=b*S,u[3*e+2]=x*S}let d=new Int32Array(a),f=new Float64Array(a*3),p=1;for(;p<a*2;)p<<=1;let m=p-1,h=new Int32Array(p),g=0;for(let e=0;e<a;e++){let t=3*e,n=Math.trunc(o[t+0]*c),r=Math.trunc(o[t+1]*c),i=Math.trunc(o[t+2]*c),a=(Math.imul(n,73856093)^Math.imul(r,19349663)^Math.imul(i,83492791))&m;for(;;){let t=h[a];if(t===0){let t=3*g;f[t+0]=n,f[t+1]=r,f[t+2]=i,h[a]=g+1,d[e]=g++;break}let o=3*(t-1);if(f[o+0]===n&&f[o+1]===r&&f[o+2]===i){d[e]=t-1;break}a=a+1&m}}let _=new Int32Array(g+1);for(let e=0;e<a;e++)_[d[e]+1]++;for(let e=0;e<g;e++)_[e+1]+=_[e];let v=new Int32Array(a),y=_.slice(0,g);for(let e=0;e<l;e++){let t=3*e;v[y[d[t+0]]++]=e,v[y[d[t+1]]++]=e,v[y[d[t+2]]++]=e}let b=new Float32Array(a*3);for(let e=0;e<l;e++){let t=3*e,n=u[t+0],r=u[t+1],i=u[t+2];for(let e=0;e<3;e++){let a=t+e,o=d[a],c=0,l=0,f=0;for(let e=_[o],t=_[o+1];e<t;e++){let t=3*v[e],a=u[t+0],o=u[t+1],d=u[t+2];n*a+r*o+i*d>s&&(c+=a,l+=o,f+=d)}let p=1/(Math.sqrt(c*c+l*l+f*f)||1);b[3*a+0]=c*p,b[3*a+1]=l*p,b[3*a+2]=f*p}}return r.setAttribute(`normal`,new yp(b,3,!1)),r}function rx(e,t){let n=e.length,r=[];for(let t=0;t<n;t++){let[i,a]=e[(t+n-1)%n],[o,s,c=0]=e[t],[l,u]=e[(t+1)%n];if(!c){r.push([`p`,o,s]);continue}let d=Math.hypot(i-o,a-s),f=Math.hypot(l-o,u-s),p=Math.min(c,d/2+.01,f/2+.01);r.push([`c`,o+(i-o)/d*p,s+(a-s)/d*p,o,s,o+(l-o)/f*p,s+(u-s)/f*p])}return r}let ix=.5523;function ax(e,t,n=0,r=0,i=1,a=1){let o=e=>(e+n)*i,s=e=>(e+r)*i*a;t.forEach((t,n)=>{if(t[0]===`p`)e[n?`lineTo`:`moveTo`](o(t[1]),s(t[2]));else{let[,r,i,a,c,l,u]=t;e[n?`lineTo`:`moveTo`](o(r),s(i)),e.bezierCurveTo(o(r+(a-r)*ix),s(i+(c-i)*ix),o(l+(a-l)*ix),s(u+(c-u)*ix),o(l),s(u))}}),e.closePath()}let ox={Z:[rx([[0,0],[486,0],[486,122],[145,611],[366,611],[366,490],[486,490],[486,730],[0,730],[0,611],[340,122],[118,122],[118,243],[0,243]])],A:[rx([[0,0,110],[486,0,110],[486,730,26],[367,730,26],[367,411,26],[118,411,26],[118,730,26],[0,730,26]]),rx([[118,122,26],[367,122,26],[367,292,26],[118,292,26]])],Y:[rx([[0,0,36],[118,0,36],[118,367,58],[367,367,58],[367,0,36],[486,0,36],[486,487,145],[302,487],[302,730,32],[184,730,32],[184,487],[0,487,145]])],a:[rx([[0,0,243],[486,0,243],[486,730,59],[367,730,59],[367,411,32],[118,411,32],[118,730,59],[0,730,59]]),rx([[118,122,124],[367,122,124],[367,292,26],[118,292,26]])]},sx={Z:[rx([[0,527],[336,527],[336,692,14],[186,988],[470,988],[470,1158],[0,1158],[0,986,14],[150,695],[0,695]])],A:[rx([[436,4,68],[867,4,68],[867,1158,25],[697,1158,25],[697,538],[606,538],[606,1158,25],[436,1158,25]]),rx([[606,174,16],[696,174,16],[696,368],[606,368]])],Y:[rx([[698,770,34],[867,770,34],[869,1221,26],[960,1221,26],[961,770,34],[1131,770,34],[1131,1391,148],[999,1391],[999,1598,46],[830,1598,46],[830,1391],[698,1391,148]])],a:[rx([[962,156,215],[1394,156,215],[1394,984,85],[1222,984,85],[1222,709],[1132,709],[1132,984,85],[962,984,85]]),rx([[1132,326,45],[1222,326,45],[1222,539],[1132,539]])]};function cx(e,{ox:t,oy:n,s:r,depth:i,bevel:a=.05}){let o=new m_;ax(o,e[0],t,n,r,-1);for(let i of e.slice(1)){let e=new p_;ax(e,i,t,n,r,-1),o.holes.push(e)}let s=new T1(o,{depth:i-a*2,bevelEnabled:!0,bevelThickness:a,bevelSize:a*.8,bevelOffset:-a*.8,bevelSegments:5,curveSegments:14});s.translate(0,0,-(i/2-a));let c=nx(s,.6),l=c.attributes.normal,u=c.attributes.position,d=s.groups[0];for(let e=d.start;e<d.start+d.count;e++)l.setXYZ(e,0,0,u.getZ(e)>0?1:-1);return c}function lx(e,t,n,r,i){let a=r/1600;e.fillStyle=i;for(let r in sx){e.beginPath();for(let i of sx[r])ax(e,i,t/a,n/a,a);e.fill(`evenodd`)}return a*1394}let ux=[rx([[0,527],[336,527],[336,692,14],[186,988],[436,988,18],[436,4,68],[867,4,68],[869,1221,26],[960,1221,26],[962,156,215],[1394,156,215],[1394,984,85],[1222,984,85],[1222,709],[1132,709],[1131,1391,148],[999,1391],[999,1598,46],[830,1598,46],[830,1391],[698,1391,148],[697,538],[606,538],[606,1158,25],[0,1158],[0,986,14],[150,695],[0,695]]),sx.A[1],sx.a[1]],dx={yellow:`#ffc40c`,navy:`#1a3764`,cream:`#fff3d0`,mist:`#d0d7e1`,coral:`#ff6350`,red:`#d8392b`,green:`#1f7a45`,ink:`#16202e`},fx=1.36,px=1.78,mx=.035,hx=(e,t,n)=>{let r=document.createElement(`canvas`);r.width=e,r.height=t,n(r.getContext(`2d`),e,t);let i=new ag(r);return i.colorSpace=al,i.anisotropy=8,i},gx=(e,t)=>new h0({color:e,roughness:.72,...t});function _x(e,t,n,r){e.beginPath(),e.moveTo(t,n-r),e.quadraticCurveTo(t,n,t+r,n),e.quadraticCurveTo(t,n,t,n+r),e.quadraticCurveTo(t,n,t-r,n),e.quadraticCurveTo(t,n,t,n-r),e.fill()}let vx=[[`START`,`1`,``],[`3`,``,`6`],[``,`4`,`2`],[`1`,``,`3`],[`5`,`2`,``],[``,`3`,`1`],[`4`,``,`2`],[`2`,`6`,``],[``,`1`,`4`],[`3`,``,`5`],[`2`,`4`,``],[``,`1`,`3`],[`5`,``,`2`],[`1`,`3`,``],[``,``,``],[``,``,``]],yx=(e,t)=>({x:(-1+t)*fx*.31,z:e*px/4+px/8});function bx(e){return hx(1024,1340,(t,n,r)=>{t.fillStyle=dx.yellow,t.fillRect(0,0,n,r);let i=n/fx,a=fx*.155*i;t.lineWidth=9,t.strokeStyle=`#fff`,t.textAlign=`center`,t.textBaseline=`middle`;for(let n=0;n<4;n++)for(let r=0;r<3;r++){let o=yx(n,r),s=(o.x+fx/2)*i,c=o.z*i,l=vx[e*4+n][r];e===3&&n>1||(t.beginPath(),t.arc(s,c,a*.985,0,7),t.stroke(),t.fillStyle=`#fff`,t.font=`800 ${l===`START`?52:128}px Unbounded, sans-serif`,t.fillText(l,s,c+6))}t.fillStyle=dx.navy;for(let[n,r]of[[0,0],[1,1],[2,0],[0,1]].slice(0,e===3?1:4)){if((e+n+r)%2)continue;let o=yx(n,r);_x(t,(o.x+fx*.155+fx/2)*i,(o.z+px/8)*i,a*.5)}})}function xx(e){return hx(512,720,(t,n,r)=>{if(t.fillStyle=e?dx.navy:dx.yellow,t.fillRect(0,0,n,r),e){t.strokeStyle=`rgba(255,196,12,.7)`,t.lineWidth=4,t.beginPath(),[[60,200],[250,90],[450,260],[400,560],[120,640],[60,200],[400,560]].forEach((e,n)=>t[n?`lineTo`:`moveTo`](...e)),t.stroke(),t.fillStyle=dx.yellow;for(let e of[[60,200],[250,90],[450,260],[400,560],[120,640]])t.beginPath(),t.arc(...e,11,0,7),t.fill();t.font=`900 420px Unbounded, sans-serif`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillText(`?`,n/2,r/2+16)}})}function Sx(){return hx(1024,320,(e,t,n)=>{e.fillStyle=dx.navy,e.fillRect(0,0,t,n);let r=70+lx(e,70,66,190,dx.yellow);e.fillStyle=dx.yellow,e.textBaseline=`middle`,e.font=`700 46px Outfit, Figtree, sans-serif`,e.fillText(`Board game developer based on`,r+40,138),e.fillText(`Iranian traditional street games`,r+40,196)})}function Cx(e){let t=new nf,n=new g0({color:e,roughness:.32,clearcoat:.6,clearcoatRoughness:.3}),r=new fh(new t0(new u_([[0,0],[.2,0],[.235,.02],[.24,.06],[.2,.12],[.15,.22],[.105,.36],[.075,.5],[.07,.56],[.1,.585],[.1,.61],[.06,.635],[0,.64]].map(e=>new X(...e))).getPoints(60),48),n),i=new fh(new tx(.25,.25,.25,5,.055),n);return i.position.y=.735,i.rotation.y=.5,t.add(r,i),t.traverse(e=>{e.castShadow=!0}),t.userData.head=i,t}function wx(){let e={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,-1],[-1,1],[1,1]],5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],6:[[-1,-1],[-1,0],[-1,1],[1,-1],[1,0],[1,1]]},t=new nf;t.add(new fh(new tx(1,1,1,7,.17),new g0({color:dx.navy,roughness:.3,clearcoat:.7,clearcoatRoughness:.25})));let n=new h0({color:dx.yellow,roughness:.5}),r=new r0(.098,24,12);r.scale(1,1,.22);let i={1:[0,0],6:[0,Math.PI],2:[0,Math.PI/2],5:[0,-Math.PI/2],3:[-Math.PI/2,0],4:[Math.PI/2,0]};for(let a in i){let o=new nf;o.rotation.set(i[a][0],i[a][1],0);for(let[t,i]of e[a]){let e=new fh(r,n);e.position.set(t*.245,i*.245,.497),o.add(e)}t.add(o)}return t.userData.show={1:[0,0],6:[0,Math.PI],2:[0,-Math.PI/2],5:[0,Math.PI/2],3:[Math.PI/2,0],4:[-Math.PI/2,0]},t}async function Tx(){let e=new yv,t=await Promise.all([`data:image/webp;base64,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`,`data:image/webp;base64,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`,`data:image/webp;base64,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`,`data:image/webp;base64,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`].map(t=>e.loadAsync(t)));t.forEach(e=>{e.colorSpace=al,e.anisotropy=8});let n=new nf,r=gx(dx.yellow),i=gx(`#e9ab00`),a=e=>(e.castShadow=e.receiveShadow=!0,e),o=e=>new h0({map:t[e],roughness:.68}),s=(e,t=fx)=>{let n=new fh(new lg(t,px,mx),[r,r,r,r,e,i]);return n.position.y=px/2,a(n)},c=(e,t,r,i)=>{let a=new nf;a.add(s(o(e),e===2?fx:fx-mx*2.02)),a.rotation.y=t,a.position.set(r,0,i),n.add(a)};c(1,Math.PI/2,fx/2-mx/2,0),c(2,Math.PI,0,-.6625000000000001),c(3,-Math.PI/2,-.6625000000000001,0);let l=a(new fh(new lg(1.34,mx,1.34),r));l.position.y=mx/2,n.add(l);let u=new nf,d=gx(dx.coral),f=1.2000000000000002;for(let e=0;e<4;e++){let t=a(new fh(new lg(f,.5,.03),d)),n=e*Math.PI/2;t.position.set(Math.sin(n)*(f/2-.015),0,Math.cos(n)*(f/2-.015)),t.rotation.y=n,u.add(t)}u.position.y=1.7,n.add(u);let p=new nf,m=1.4500000000000002,h=gx(dx.navy,{roughness:.6}),g=new h0({map:Sx(),roughness:.6}),_=a(new fh(new tx(m,.09,m,3,.018),h));_.position.y=.395,p.add(_);for(let e=0;e<4;e++){let t=e*Math.PI/2,n=a(new fh(new tx(m,.44,.05,3,.015),h));n.position.set(Math.sin(t)*(m/2-.025),.22,Math.cos(t)*(m/2-.025)),n.rotation.y=t,p.add(n);let r=new fh(new n0(1.4000000000000001,.43750000000000006),g);r.position.set(Math.sin(t)*.7265,.22,Math.cos(t)*.7265),r.rotation.y=t,p.add(r)}n.add(p);let v=[],y=n,b=new h0({roughness:.7,map:hx(512,670,(e,t,n)=>{e.fillStyle=dx.yellow,e.fillRect(0,0,t,n),lx(e,104,140,350,dx.navy)})});for(let e=0;e<4;e++){let t=new nf;t.position.set(0,e?px:0,e?0:fx/2-mx/2);let n=bx(e);n.wrapS=n.wrapT=1e3,n.repeat.set(-1,-1);let i=new h0({map:n,roughness:.7}),s=a(new fh(new lg(e?1.348:fx,px,mx),[r,r,r,r,e?b:o(0),i]));s.position.set(0,px/2,e?-0:0),t.add(s),y.add(t),v.push(t),y=t}let x=e=>e*e*(3-2*e),S=(e,t,n)=>Math.min(1,Math.max(0,(n-e)/(t-e)));function C(e,t=0){let n=x(S(0,.22,e)),r=Math.cos(t),i=Math.sin(t),a=-n*2.2,o=-n*.5;p.position.set(a*r-o*i,1.83*(1-n)+Math.sin(n*Math.PI)*1.15,a*i+o*r),p.rotation.set(0,n*.55-t*Math.min(1,n*3),Math.sin(n*Math.PI)*.5);let s=S(.2,.4,e),c=s<.82?(s/.82)**2.2:1-Math.sin((s-.82)/.18*Math.PI)*.045;v[0].rotation.x=c*Math.PI/2,[[.4,.6],[.56,.78],[.74,1]].forEach(([t,n],r)=>{let i=x(S(t,n,e));v[r+1].rotation.x=-Math.PI*.998*(1-i),v[r+1].position.z=-.004-.03900000000000001*(3-r)*(1-i)})}return C(0),{root:n,lid:p,hinges:v,open:C,hold:function(e){C(0),p.position.set(.16*e,1.83+.66*e,0),p.rotation.set(0,0,-.24*e)},neck:u}}function Ex(e){let t=()=>new g0({color:e,roughness:.46,clearcoat:.22,clearcoatRoughness:.3,envMapIntensity:.8,specularIntensity:.4});return[`Z`,`A`,`Y`,`a`].map(e=>{let n=new nf,r=new fh(cx(ox[e],{ox:-243,oy:-730,s:.0030821917808219177,depth:.56,bevel:.045}),t());return r.castShadow=r.receiveShadow=!0,n.add(r),n})}function e5(e){let t=3/1600,n={Z:235,A:651,Y:914,a:1178},r={Z:842,A:581,Y:1184,a:570};return[`Z`,`A`,`Y`,`a`].map((i,a)=>{let o=new fh(cx(sx[i],{ox:-n[i],oy:-r[i],s:t,depth:.5,bevel:.035}),new g0({color:e[a],roughness:.46,clearcoat:.22,clearcoatRoughness:.3,envMapIntensity:.8,specularIntensity:.4}));return o.castShadow=o.receiveShadow=!0,o.userData.home=new Z((n[i]-697)*t,(800-r[i])*t,a*.003),o})}function t5(){let e=new fh(cx(ux,{ox:-697,oy:-800,s:3/1600,depth:.5,bevel:.035}),new g0({color:dx.navy,roughness:.46,clearcoat:.22,clearcoatRoughness:.3,envMapIntensity:.8,specularIntensity:.4}));return e.castShadow=e.receiveShadow=!0,e}let{clamp:n5}=mc.utils,r5=(e,t,n)=>n5(0,1,(n-e)/(t-e)),i5=e=>e*e*(3-2*e),a5=(...e)=>new Z(...e),o5={ArrowDown:1,PageDown:1,ArrowUp:-1,PageUp:-1,Home:-1e3,End:1e3},s5={logo:[57,53,295,89],menu:[953,61,902,80],"chip-darood":[440,285,142,81.5],"chip-konnichiwa":[626.5,251.5,221,83.5],"chip-barev":[886,256,159,65],"chip-merhaba":[1070,269,190,65],"chip-bonjour":[1259,306,208,79],"chip-annyeong":[1362,434,220,65],"chip-gutentag":[1336.5,539.5,207,86],"chip-marhaba":[386,534,164.5,86.5],"chip-pryvit":[374,414,166.5,70.5],hello:[566,397.5,783.5,192],welcome:[338.5,714.5,1210.5,183.5],weare:[461,241,997,675.5],dev1:[1014,340.5,723.5,126.5],dev2:[1018.5,536.5,813.5,128],dev3:[1018.5,722,520.5,55],dev4:[1015.5,813,346.5,55],street1:[127.5,258,1667,139],street2:[185.5,437,1526.5,136.5],street3:[274,616,1378,137.5],street4:[665.5,841.5,590,55.5],products:[823,19.5,348.5,83],"run-word":[772.5,490,395.5,152],"run-players":[775.5,711.5,378.5,64.5],"run-arrow":[1454,825.5,91,91],"hit-word":[840.5,439,308,150],"hit-players":[772.5,660.5,378.5,64.5],"hit-arrow":[390,774.5,91,91],"run-pill":[774,814,656,113],"hit-pill":[496,763,656,113],box:[241,217,494,748],"run-solid":[188,272,114.5,639],"run-line":[240,272,62.5,639],"hit-solid":[1626.5,251.5,106.5,621.5],"hit-line":[1626.5,251.5,106.5,621.5],explore:[0,152,1920,810],g0:[47,38,551,406],read:[407,475,191,54],t0:[53.5,473,540,253.5],g1:[47,37,549,407],read1:[405,475,191,52],t1:[47.5,473.5,540.5,262],g2:[44,30,549,411],read2:[402,475,191,54],t2:[44.5,473,520.5,254.5],g3:[47,35,547,411],read3:[403,478,191,53],t3:[44.5,478,563.5,250],g4:[47,37,548,413],read4:[406,478,189,50],t4:[46,476.5,513.5,236.5],s1:[38,392.5,365.5,182],s2:[38,391.5,379.5,179],s3:[37.5,386,431.5,182],s4:[39,392,428,178],iran1:[438,196,995,125],iran2:[359.5,357.5,1185,96],games:[647,535,493,114],arrow:[1158,543,103.5,98],notiran:[790.5,803,360,42],chevron:[888,862,164,46.5],join1:[155.5,464.5,1580.5,128],join2:[204.5,643.5,1508.5,128],"foot-zaya":[0,1475,882,347],"foot-year":[961.5,1716,213.5,34],n0:[47,54,287,58.5],n1:[47,54,182.5,45.5],n2:[47,54,305,46],n3:[47,54,231.5,106],n4:[47,54,321,45.5]};var c5=`data:image/webp;base64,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`;let l5={hello:0,weare:1080,develop:2160,streetgames:3240,run:4320,hit:5400,band:6320,explore:6981,iranian:8113,join:8763,end:9527},u5={...l5,join:8773},d5=Object.values(u5),f5=Object.keys(l5),p5=[[`darood`,`درود`,`fa`],[`konnichiwa`,`こんにちは`,`ja`],[`barev`,`Barev`,`hy`],[`merhaba`,`Merhaba`,`tr`],[`bonjour`,`Bonjour`,`fr`],[`annyeong`,`안녕하세요`,`ko`],[`gutentag`,`Guten tag`,`de`],[`marhaba`,`مرحبًا`,`ar`],[`pryvit`,`привіт`,`uk`]],m5=[[`Haft Sang`,`Haft Sang is a native Iranian game that starts with seven smooth and flat stones.`,`A boy behind a tower of flat stones, with a ball flying toward it`,[`One team throws a ball to knock down a tower of seven stones.`,`Then the same team tries to build the tower again.`,`The other team tries to stop them by hitting them with the ball.`]],[`Vasati`,`It is an old Iranian game in which the team in the middle dodges the ball.`,`People play with a ball on a paved square`,[`One team stands in the middle, the other team on both sides.`,`The team on the sides tries to hit the others with a ball.`,`A player who is hit is out. Catching the ball in the air brings a teammate back.`]],[`Gol Ya Poch`,`The game has deep roots in the childhood of different Iranian generations.`,`Players sit on the floor; one shows a small white piece in an open hand`,[`One team hides a small object, the gol, in one hand.`,`They all hold out closed fists. An empty hand is called poch.`,`The other team guesses where the gol is. If they find it, they hide it next.`]],[`Ye Ghol Do Ghol`,`Ye Ghol Do Ghol is one of the nostalgic games of most Iranian children.`,`A hand with small stones on it above the grass`,[`Each player uses five small stones on the ground.`,`The player throws one up,<br> picks up another,<br> and catches the first<br> with the same hand.`,`In later rounds, the player picks up two, three, and then four stones at once.`]],[`Alak Dolak`,`It is common in various regions of Iran and is played with different names and rules by children.`,`A player with a stick bends over two blocks while others watch`,[`The dolak, a short stick, lies on two stones or bricks.`,`A player lifts it with the alak, a long stick, and hits it far away.`,`If the other team catches it in the air, the player is out.`]]],h5=[[`hello`,3.2],[`weare`,1.3],[`develop`,2.2],[`streetgames`,2.2],[`run`,3.3],[`hit`,2.8],[`band`,1.2],[`explore`,1.7],[`game 1`,1.3],[`read`,3.6],[`game 2`,1.3],[`game 3`,1.3],[`game 4`,1.6],[`iranian`,2.4],[`join`,2.1],[`end`,1.5]],g5=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),_5=(e,t,n)=>e+(t-e)*n,v5=e=>e*e*(3-2*e),y5=e=>document.querySelector(e),b5=e=>[...document.querySelectorAll(e)],x5=document.documentElement,{clamp:S5}=mc.utils,C5=(e,t,n)=>S5(0,1,(n-e)/(t-e)),w5=matchMedia(`(prefers-reduced-motion: reduce)`).matches;if(function(){let e=document.createElement(`dialog`);e.className=`lb`,e.innerHTML=`<div class="lb-bar"><button type="button" data-a="zoom" aria-pressed="false">Actual size</button><button type="button" data-a="close">Close</button></div><div class="lb-view" tabindex="0" aria-label="Enlarged image"><img alt=""></div>`,document.body.append(e);let t=e.querySelector(`.lb-view`),n=t.firstChild,r=e.querySelector(`[data-a=zoom]`),i=(e,i=.5,a=.5)=>{t.classList.toggle(`big`,e),r.setAttribute(`aria-pressed`,e),r.textContent=e?`Fit to screen`:`Zoom in`,e&&(t.scrollLeft=n.offsetWidth*i-t.clientWidth/2,t.scrollTop=n.offsetHeight*a-t.clientHeight/2)},a;document.addEventListener(`click`,t=>{let r=t.target.closest(`.open`);if(!r)return;a=r;let o=r.querySelector(`img`);n.src=r.dataset.full||o.currentSrc||o.src,n.alt=o.alt,i(!1),e.showModal()}),r.onclick=()=>i(!t.classList.contains(`big`)),e.querySelector(`[data-a=close]`).onclick=()=>e.close(),e.addEventListener(`close`,()=>{n.removeAttribute(`src`),a?.focus({preventScroll:!0})});let o=null,s=0;t.addEventListener(`pointerdown`,e=>{e.pointerType!==`touch`&&(o=[e.clientX,e.clientY,t.scrollLeft,t.scrollTop],s=0,t.setPointerCapture(e.pointerId))}),t.addEventListener(`pointermove`,e=>{o&&(s=Math.max(s,Math.hypot(e.clientX-o[0],e.clientY-o[1])),t.scrollLeft=o[2]-e.clientX+o[0],t.scrollTop=o[3]-e.clientY+o[1])}),t.addEventListener(`pointerup`,()=>{o=null}),t.addEventListener(`click`,r=>{if(s>5)return;let a=n.getBoundingClientRect(),o=t.classList.contains(`big`);if(!(r.clientX>a.left&&r.clientX<a.right&&r.clientY>a.top&&r.clientY<a.bottom)&&!o)return e.close();i(!o,(r.clientX-a.left)/a.width,(r.clientY-a.top)/a.height)})}(),function(e){let t=new IntersectionObserver(t=>t.forEach(t=>{t.isIntersecting&&!e?t.target.play().catch(()=>{}):t.target.pause()}),{threshold:.3});document.querySelectorAll(`video`).forEach(n=>{e&&(n.controls=!0),t.observe(n)})}(w5),w5){let e=y5(`.m1 video`),t=document.createElement(`button`),n=()=>{t.classList.toggle(`on`,!e.paused),t.setAttribute(`aria-label`,e.paused?`Play the logo animation`:`Stop the logo animation`)};e.controls=e.loop=!1,t.type=`button`,t.className=`play`,e.after(t),n(),t.addEventListener(`click`,()=>{e.paused?e.play():e.pause()});for(let t of[`play`,`pause`,`ended`])e.addEventListener(t,n)}let T5=b5(`[data-fold]`),E5=b5(`[data-lane]`),e7=b5(`main > section`),t7={yellow:`#ffc40c`,mist:`#d0d7e1`,cream:`#fff3d0`,navy:`#1a3764`},n7=e=>t7[Object.keys(t7).find(t=>e?.classList.contains(t))]||(e?.classList.contains(`unbox`)?`#ffc40c`:`#d0d7e1`);T5.forEach(e=>e.style.setProperty(`--under`,n7(e.previousElementSibling)));let r7=(e,t)=>{w5||(e.classList.add(`flip`),clearTimeout(e.ft),e.ft=setTimeout(()=>e.classList.remove(`flip`),560)),e.classList.toggle(`down`,t),e.querySelector(`.over`)?.setAttribute(`aria-pressed`,t),e.querySelector(`.a`).toggleAttribute(`inert`,!1)};b5(`.card:has(.over)`).forEach(e=>{e.querySelector(`.over`).addEventListener(`click`,()=>r7(e,!e.classList.contains(`down`))),e.querySelector(`.turn`).addEventListener(`click`,()=>{String(getSelection())||r7(e,!e.classList.contains(`down`))})});let i7,a7=y5(`.ball`),o7=()=>mc.timeline().fromTo(a7,{left:`58%`,opacity:0},{left:`35.5%`,duration:.8,ease:`none`},0).to(a7,{opacity:1,duration:.1},0).fromTo(a7,{top:`32%`},{top:`-2%`,duration:.36,ease:`power2.out`},0).to(a7,{top:`47%`,duration:.44,ease:`power2.in`},.36).fromTo(a7,{rotation:0},{rotation:-430,duration:.8,ease:`none`},0).to(a7,{top:`44%`,duration:.12,yoyo:!0,repeat:1},.8);if(!w5&&`IntersectionObserver`in window){let e=new IntersectionObserver(t=>t.forEach(t=>{if(!t.isIntersecting)return;e.unobserve(t.target);let n=[...t.target.children];mc.fromTo(n,{x:-innerWidth*.5,y:160,rotation:-28},{x:0,y:0,rotation:0,duration:.75,stagger:.14,ease:`power3.out`,clearProps:`transform`});let r=t.target.closest(`.learned`);n.forEach((e,t)=>mc.delayedCall(r?.55+t*.2:.8+t*.3,()=>r7(e,!1))),r&&(mc.delayedCall(1.15,o7),mc.delayedCall(1.5,()=>i7?.gather()))}),{threshold:.15});b5(`.cards`).forEach(t=>{t.getBoundingClientRect().top>innerHeight*.8&&([...t.children].forEach(e=>r7(e,!0)),e.observe(t),t.closest(`.learned`)&&mc.set(a7,{opacity:0}))})}let s7={circles:[],lanes:[]},c7=()=>{s7=_c(E5)};c7(),document.fonts.ready.then(c7),new ResizeObserver(c7).observe(y5(`main`));let l7=T5.map(e=>({p:e,leaf:e.querySelector(`.leaf`),a:-1}));function u7(){if(!w5)for(let e of l7){let t=e.p.offsetTop-scrollY,n=t>innerHeight*1.05?1:1-C5(+innerHeight,innerHeight*.5,t),r=Math.round(n*n*1e3)/1e3;r!==e.a&&(e.a=r,e.leaf.style.transform=r>.001&&r<1?`perspective(${innerHeight*1.5}px) rotateX(${-r*52}deg)`:``,e.leaf.style.setProperty(`--shade`,(r*.4).toFixed(3)))}}let d7=y5(`#site`),f7=y5(`.desk`),p7=y5(`.tour`),m7=y5(`.larger`),h7=matchMedia(`(max-width:860px)`),g7=function(e,{reduced:t=!1,img:n=`./site-img/`,onTour:r=()=>{},onActive:i=()=>{}}={}){let a=(e,t,n,r)=>`--x:${e};--y:${t};--w:${n};--h:${r}`,o=(e,t=``,r={})=>{let[i,o,s,c]=s5[e];return`<img class="zs-i ${r.c||``}" data-src="${n}${e}.webp" alt="${t}" ${r.lang?`lang="${r.lang}"`:``} draggable="false" decoding="async" style="${a(i+(r.dx||0),o+(r.dy||0),s,c)}">`},s=(e,[t,n,r,i],o,s=``,c=``)=>`<button type="button" class="zs-i zs-b ${o}" aria-label="${e}" style="${a(t,n,r,i)}" ${c}>${s}</button>`,c=(e,t,[n,r,i,o],s=``,c=``)=>`<span class="zs-i zs-soon ${s}" role="${e}" aria-disabled="true" aria-label="${t}" style="${a(n,r,i,o)}">${c}</span>`,l=()=>`<div class="zs-i zs-head" style="${a(0,0,1920,150)}">${s(`Zaya Boardgame, home`,[47,44,315,106],`zs-home`,o(`logo`,``,{dx:-47,dy:-44}))}${o(`menu`)}`+[[`Add games`,990,162],[`Products`,1188,126],[`Contact`,1348,118],[`About`,1498,88],[`Account`,1620,120]].map(([e,t,n])=>e===`Products`?s(e,[t-10,62,n+20,58],`zs-products`):c(`link`,e,[t-10,62,n+20,58])).join(``)+`</div>`,u=(e,t,n=1080)=>`<div class="zs-i zs-s zs-${e}" data-zs="${e}" style="${a(0,l5[e],1920,n)}">${t}</div>`,d=(e,[t,n])=>e.map(([e,r,i=0,a=0])=>o(e,``,{c:r,dx:i-t,dy:a-n})).join(``),f=(e,t,r)=>{let i=[t,e===`run`?217:166,r,748],[,,o,s]=s5.box,c=e===`run`?241:1187,l=i[1],u=s5[`${e}-line`];return`<div class="zs-i zs-goods zs-g-${e}" role="img" aria-label="${e.toUpperCase()}, 2-4 Players, 2.5 K purchases" style="${a(...i)}">`+d([[`${e}-solid`,`zs-solid`]],i)+`<span class="zs-i zs-photo" style="${a(c-i[0],0,o,s)}"><img class="zs-i" data-src="${n}box.webp" alt="" draggable="false" decoding="async" style="${a(0,0,o,s)}"><span class="zs-i zs-over" style="${a(0,0,o,s)}"><img class="zs-i zs-line" data-src="${n}${e}-line.webp" alt="" draggable="false" style="${a(u[0]-c,u[1]-l,u[2],u[3])}"></span></span>`+d([[`${e}-word`,`zs-t`],[`${e}-players`,`zs-t`],[`${e}-pill`,`zs-t`],[`${e}-arrow`,`zs-t`]],i)+`</div>`},p=(e,t,n)=>{let r=[642+t,530+n,626,124];return s(`Explore Games`,r,`zs-explore-btn ${e}`,d([[`games`,``,t,n],[`arrow`,`zs-arr`,t,n]],r))},m=(e,[t,r,i,c])=>`<div class="zs-i zs-card" style="${a(0,0,640,776)}">`+(e?`<div class="zs-i zs-small" style="${a(0,0,512,620)}"><img class="zs-i zs-ph" data-src="${n}g${e}.webp" alt="" draggable="false" style="${a(38,30,440,336)}">${o(`s${e}`)}</div>`:``)+`<div class="zs-i zs-big" style="${a(0,0,640,776)}"><div class="zs-face zs-front">${o(`g${e}`,i,{c:`zs-ph`})}${o(`t${e}`,`${t}. ${r}`)}${s(`read more: how ${t} is played`,s5[e?`read${e}`:`read`],`zs-read`,`<img class="zs-i" data-src="${n}read.webp" alt="" draggable="false" style="${a(0,0,s5.read[2],s5.read[3])}">`)}</div><div class="zs-face zs-rear" role="group" aria-label="How ${t} is played" inert>${o(`n${e}`)}${s(`back to the front of ${t}`,[458,50,140,54],`zs-turn`,`back`,`aria-describedby="zs-how${e}"`)}<ol class="zs-i zs-how" role="list" id="zs-how${e}" style="${a(47,200,551,530)}">${c.map(e=>`<li>${e}</li>`).join(``)}</ol></div></div></div>`,h=(e,t)=>s(e>0?`Next street game`:`Previous street game`,[t,976,84,84],`zs-step ${e>0?`zs-next`:`zs-prev`}`,`<img class="zs-i zs-arr" data-src="${n}${e>0?`run`:`hit`}-arrow.webp" alt="" draggable="false" style="${a(14,14,56,56)}">`),g=(e,t,n,r)=>`<svg class="zs-i zs-arc" viewBox="0 0 1920 ${r}" preserveAspectRatio="none" aria-hidden="true" style="${a(-3,e,1926,r)}"><path fill="${n}" d="${t}"/></svg>`,_=`<canvas class="zs-i zs-bg" width="120" height="275" aria-hidden="true" style="${a(0,0,1920,4400)}"></canvas>`+u(`hello`,l()+p5.map(([e,t,r])=>{let[i,o,s,c]=s5[`chip-${e}`];return`<span class="zs-i zs-chip" style="${a(i,o,s,c)}"><img class="zs-i" data-src="${n}chip-${e}.webp" alt="${t}" lang="${r}" draggable="false" style="${a(0,0,s,c)}"></span>`}).join(``)+o(`hello`,`HELLO`,{c:`zs-hi`})+o(`welcome`,`Welcome to the new generation of board games`,{c:`zs-wel`}))+`<div class="zs-i zs-s zs-both" style="${a(0,l5.weare,1920,2160)}"><div class="zs-pin"><div class="zs-logo">${o(`weare`,`We are ZAYA زایا company`)}</div>${o(`dev1`,`We develop`,{c:`zs-dev`})}${o(`dev2`,`board games`,{c:`zs-dev`})}${o(`dev3`,`But with a small`,{c:`zs-dev`})}${o(`dev4`,`difference`,{c:`zs-dev`})}</div></div>`+u(`streetgames`,o(`street1`,`Our board games are the`,{c:`zs-l`})+o(`street2`,`manipulated version of`,{c:`zs-l`})+o(`street3`,`Iranian street games`,{c:`zs-l`})+s(`Scroll to see more`,[640,820,640,100],`zs-more zs-l`,d([[`street4`,``]],[640,820])))+g(l5.run+6,`M0 104 A4504 4504 0 0 1 1920 104 V2125 A4504 4504 0 0 1 0 2125 Z`,`#ffc40e`,2230).replace(`zs-arc`,`zs-arc zs-arcA`)+u(`run`,o(`products`,`products`,{c:`zs-word`})+f(`run`,180,1380))+u(`hit`,f(`hit`,380,1360))+`<div class="zs-i zs-band" role="img" aria-label="ZAYA ZAYA ZAYA" style="${a(0,6528,1920,232)}"><i class="zs-i" style="${a(0,0,3488,232)}"></i></div>`+u(`explore`,o(`explore`,`Explore more Iranian street games`,{c:`zs-exp`})+`<div class="zs-i zs-deck" role="group" aria-label="Five Iranian street games" style="${a(640,60,1280,860)}">${m5.map((e,t)=>m(t,e)).join(``)}</div>`+h(-1,1716)+h(1,1816))+g(8870,`M0 188 A1550 876 0 0 1 1920 188 V1738 H0 Z`,`#ffc40e`,1738).replace(`zs-arc`,`zs-arc zs-arcB`)+u(`iranian`,o(`iran1`,`Are you Iranian?`,{c:`zs-l`})+o(`iran2`,`Let’s revive your memories`,{c:`zs-l`})+p(`zs-l`,0,0)+s(`I’m not Iranian`,[768,785,400,140],`zs-not`,d([[`notiran`,``],[`chevron`,`zs-chev`]],[768,785])),940)+g(9858,`M0 188 A1550 876 0 0 1 1920 188 V749 H0 Z`,`#1b3864`,749)+u(`join`,o(`join1`,`Join us in spreading Iran’s`,{c:`zs-l`})+o(`join2`,`culture across the globe!`,{c:`zs-l`})+p(`zs-l`,58,300)+s(`ZAYA, back to the top`,[0,1465,892,379],`zs-foot`,d([[`foot-zaya`,``]],[0,1465]))+o(`foot-year`,`ZAYA 2023`),1844);getComputedStyle(e).position===`static`&&(e.style.position=`relative`);let v=document.createElement(`div`);v.className=`zs`+(t?` zs-still`:``),v.innerHTML=`<div class="zs-in"><div class="zs-view" tabindex="0" role="group" aria-label="The Zaya website, home page"><div class="zs-page">${_}</div></div></div>`,e.append(v);let y=e=>v.querySelector(e),b=e=>[...v.querySelectorAll(e)],x=y(`.zs-view`),S=v.clientWidth/1920||.5,C=0,w=null,T=!1,E=!1,D=!1,O=!1,k=!1,A=!1,j=!1,M=()=>D&&!O&&!document.hidden,N=e=>{C=e,x.scrollTop=e>9526?1e6:e*S,oe()},P=null,F=()=>P||=(()=>{let e=b(`img[data-src]`),t=e.filter(e=>e.closest(`.zs-hello,.zs-both`));y(`.zs-band i`).style.backgroundImage=`url("${n}band.webp")`,I.load();let r=e=>(e.src=e.dataset.src,e.removeAttribute(`data-src`),e.decode().catch(()=>{}));return Promise.all(t.map(r)).then(()=>{k=!0,oe(),ot(),e.filter(e=>e.dataset.src).forEach(r)})})(),I=(()=>{let e=y(`.zs-bg`).getContext(`2d`),n=e.createImageData(120,275),r=n.data,i=[],a=0,o=0,s=0;for(let e=3;e<r.length;e+=4)r[e]=255;let c=(e,t,n,r)=>{t=g5(t,0,118.999),n=g5(n,0,273.999);let i=t|0,a=n|0,o=t-i,s=n-a,c=(a*120+i)*4,l=(1-o)*(1-s),u=o*(1-s),d=(1-o)*s,f=o*s;for(let t=0;t<3;t++)r[t]=e[c+t]*l+e[c+4+t]*u+e[c+480+t]*d+e[c+480+4+t]*f},l=[0,0,0],u=[0,0,0],d=()=>{let t=i.length;if(!t)return;let o=i[Math.floor(a/28)%t],s=i[(Math.floor(a/28)+1)%t],d=a/28%1*1.9-.45,f=Math.min(1,a/20);for(let e=0,n=0;e<275;e++)for(let i=0;i<120;i++,n+=4){let p=i+f*(9*Math.sin(e*.034+a*.1)+5*Math.sin(i*.05-a*.08)),m=e+f*(10*Math.sin(i*.042-a*.09)+5*Math.sin(e*.045+a*.07)),h=t<2?0:v5(g5((d-.5-.25*Math.sin(i*.04+e*.011+1.2)-.25*Math.sin(e*.03-i*.017))/.45+.5));h<1&&c(o,p,m,l),h>0&&c(s,p,m,u);for(let e=0;e<3;e++)r[n+e]=(h<=0?l[e]:h>=1?u[e]:l[e]+(u[e]-l[e])*h)+.5}e.putImageData(n,0,0)},f=e=>{o=requestAnimationFrame(f),e-s<80||(a+=s?Math.min(.12,(e-s)/1e3):0,s=e,d())};return{load:async()=>{for(let[e,n]of(t?[c5]:[c5,`data:image/webp;base64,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`,`data:image/webp;base64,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`,`data:image/webp;base64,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`]).entries()){let t=new Image;t.src=n,await t.decode();let r=document.createElement(`canvas`);r.width=120,r.height=275;let a=r.getContext(`2d`,{willReadFrequently:!0});a.drawImage(t,0,0,120,275),i[e]=a.getImageData(0,0,120,275).data,e||d()}},run(e){t||(e&&!o&&(s=0,o=requestAnimationFrame(f)),!e&&o&&(cancelAnimationFrame(o),o=0))}}})(),L=[],R=(e,n,r,i=430)=>{if(t)return;let a=mc.timeline({paused:!0}),o=r(a);o?.(),L.push({y:e,h:n,lead:i,tl:a,on:!1,after:o})},ee=(e,t,n=.1)=>e.fromTo(t,{yPercent:55,opacity:0},{yPercent:0,opacity:1,duration:.7,stagger:.12,ease:`power3.out`},n);R(0,1080,e=>{let t=[957,494];e.fromTo(b(`.zs-hi`),{scale:.7,opacity:0},{scale:1,opacity:1,duration:.7,ease:`back.out(1.7)`},.1).fromTo(b(`.zs-wel`),{yPercent:40,opacity:0},{yPercent:0,opacity:1,duration:.7,ease:`power3.out`},.45),b(`.zs-chip`).forEach((n,r)=>{let[i,a,o,s]=s5[`chip-${p5[r][0]}`];e.fromTo(n.firstChild,{xPercent:(t[0]-i-o/2)/o*55,yPercent:(t[1]-a-s/2)/s*55,scale:0,rotation:r%2?24:-24},{xPercent:0,yPercent:0,scale:1,rotation:0,duration:.75,ease:`back.out(1.8)`},.65+r*.1)})}),R(1080,2160,e=>{e.fromTo(b(`.zs-logo img`),{scale:.82,opacity:0},{scale:1,opacity:1,duration:.8,ease:`back.out(1.5)`},0)}),R(3240,1080,e=>{ee(e,b(`.zs-streetgames .zs-l`))});let te=(e,t)=>{let n=y(`.zs-g-${e}`),r=n.querySelector(`.zs-photo`),i=n.querySelector(`.zs-over`),a={x:t,y:1e3},o=()=>{r.style.visibility=a.y>990?`hidden`:``,r.style.transform=`translate(${a.x*S}px,${a.y*S}px)`,i.style.transform=`translate(${-a.x*S}px,${-a.y*S}px)`};return(e,r)=>(e.fromTo(n.querySelector(`.zs-solid`),{yPercent:14,opacity:0},{yPercent:0,opacity:1,duration:.6,ease:`power3.out`},r).fromTo(a,{x:t,y:1e3},{x:t,y:0,duration:.6,ease:`power3.out`,onUpdate:o},r+.05).to(a,{x:0,duration:.55,ease:`power2.inOut`,onUpdate:o},r+.5),e.fromTo(n.querySelectorAll(`.zs-t`),{yPercent:70,opacity:0},{yPercent:0,opacity:1,duration:.5,stagger:.08,ease:`power3.out`},r+.7),()=>{a.x=t,a.y=1e3,o()})};R(4320,1080,e=>(e.fromTo(b(`.zs-word`),{yPercent:616,scale:1.79,opacity:0},{opacity:1,duration:.25},0).to(b(`.zs-word`),{yPercent:0,scale:1,duration:.55,ease:`power3.inOut`},.3),te(`run`,150)(e,.45))),R(5400,1080,e=>te(`hit`,-150)(e,.1)),R(6981,1080,e=>{e.fromTo(b(`.zs-exp`),{xPercent:-6,opacity:0},{xPercent:0,opacity:1,duration:.8,ease:`power3.out`},0).fromTo(b(`.zs-deck`),{xPercent:45,opacity:0},{xPercent:0,opacity:1,duration:.9,ease:`power3.out`},.15).fromTo(b(`.zs-step`),{opacity:0},{opacity:1,duration:.4},.8)},700),R(8113,940,e=>{ee(e,b(`.zs-iranian .zs-l`)),e.fromTo(b(`.zs-not img:first-child`),{opacity:0},{opacity:1,duration:.5},.6).fromTo(b(`.zs-chev`),{yPercent:-80,opacity:0},{yPercent:0,opacity:1,duration:.5,ease:`back.out(2)`},1.1)}),R(8763,1080,e=>{ee(e,b(`.zs-join .zs-l`))}),R(9527,1080,e=>{e.fromTo(b(`.zs-foot img`),{yPercent:100},{yPercent:0,duration:.8,ease:`power3.out`},.1).fromTo(b(`.zs-join > img:last-child`),{opacity:0},{opacity:1,duration:.5},.5)});let z=y(`.zs-logo`),B=b(`.zs-dev`),ne=y(`.zs-arcA`),re=y(`.zs-arcB`),ie=y(`.zs-join .zs-l:nth-of-type(2)`),ae=(e,t=0)=>`translate3d(${e*S}px,${t*S}px,0)`;function oe(){j&&Math.abs(C-l5.explore)>900&&Ce(!1,`0s`);let e=g5((C-1080)/1080);if(z.style.transform=ae(-497*v5(e)),B.forEach((t,n)=>{let r=g5((e-.38-n*.07)/.4);t.style.transform=ae(300*(1-v5(r))),t.style.opacity=r}),ie.style.visibility=C>9519?`hidden`:``,t||(ne.style.transform=ae(0,190*(1-g5((C-3240)/1080))),re.style.transform=ae(0,130*(1-g5((C-7300)/813)))),k&&D)for(let e of L){let t=C-e.y;t>-e.lead&&t<e.h-330&&!e.on?(e.on=!0,e.tl.play()):e.on&&(t<-1070||t>e.h-10)&&(e.on=!1,e.tl.pause(0),e.after?.())}let n=M();v.classList.toggle(`zs-band-on`,n&&!t&&C>5300&&C<6900),I.run(n&&C<4400)}x.addEventListener(`scroll`,()=>{let e=x.scrollTop/S;!w&&Math.abs(e-C)*S>1.2&&(fe=e>C?1:-1),C=e,oe(),!w&&T&&_e(140)},{passive:!0});let se=0,ce=!1,le=0,ue=null,de=0,fe=0,pe=0,me=e=>d5.reduce((t,n,r)=>Math.abs(n-e)<Math.abs(d5[t]-e)?r:t,0),he=()=>me(ue??C),ge=(e,t)=>t>0?d5.find(t=>t>e):d5.findLast(t=>t<e),_e=e=>{clearTimeout(se),se=setTimeout(H,e)},V=()=>{w&&(w.kill(),w=null,pe=Math.abs(ue-C)<.4*Math.min(1080,Math.abs(ue-de))?Math.sign(ue-de):0)},ve=(e,n={})=>{let r=!!w;V(),clearTimeout(se),e=g5(e,0,9527),pe=0;let i=()=>{w=ue=null,le=e,fe=0,N(e),n.done?.()};if(t||n.now||Math.abs(e-C)<2)return i();ue=e,de=C;let a={y:C};w=mc.to(a,{y:e,duration:n.time||g5(.55+Math.abs(e-C)/2600,.5,1.7),ease:r?`power2.out`:`power2.inOut`,onUpdate:()=>N(a.y),onComplete:i})};function H(){if(ce||w||!T)return;let e=d5[me(C)],t=pe&&pe===fe;if(!t&&Math.abs(e-C)*S<3.5){ve(e,{now:!0});return}let n=t?ue:le,r=fe>0?d5.findLast(e=>e<=C):d5.find(e=>e>=C),i=fe>0?Math.max(C,t?ue+5:0):Math.min(C,t?ue-5:10607);ve((fe?Math.abs(r-C)<170&&(r-n)*fe>5?r:ge(i,fe):ue)??e)}let U=(e,t)=>{e in u5&&ve(u5[e],t)},W=b(`.zs-card`).map((e,t)=>({e,big:e.querySelector(`.zs-big`),small:e.querySelector(`.zs-small`),words:e.querySelector(`.zs-small img:last-child`),front:e.querySelector(`.zs-front`),rear:e.querySelector(`.zs-rear`),read:e.querySelector(`.zs-read`),back:e.querySelector(`.zs-turn`),i:t})),ye=y(`.zs-deck`),G={p:0},K=0,be=!1,xe=()=>{for(let e of W){let t=e.i-G.p,n=g5(t),r=_5(1,.8,n)*(t<0?1+t*.1:1),i=t<0?42+t*260:t>1?734+(t-1)*566:_5(42,734,n),a=_5(40,118,n)+(t<0?-t*40:0),o=t<0?g5(1+t*2.1):1;e.e.style.transform=`translate(${i*S}px,${a*S}px) scale(${r})`,e.e.style.opacity=o,e.e.style.visibility=o&&t<2||e.i===K?`visible`:`hidden`,e.e.style.zIndex=t<0?0:9-e.i,e.small&&(e.small.style.visibility=n>.28?`inherit`:`hidden`,e.words.style.opacity=g5((n-.6)/.3)),e.big.style.opacity=e.i?g5((.68-n)/.4):1,e.big.style.pointerEvents=n<.5?`auto`:`none`}},Se=e=>{document.activeElement?.closest(`.zs-card`)&&e.focus({preventScroll:!0})},Ce=(e,t=`.75s`)=>{if(e===j)return;j=e;let n=W[K],[r,i]=e?[n.rear,n.front]:[n.front,n.rear];n.big.style.setProperty(`--turn`,t),n.big.classList.toggle(`zs-turned`,e),r.inert=!1,Se(t===`0s`?x:e?n.back:n.read),i.inert=!0},we=(e,n)=>{e=g5(e,0,4),(n||e!==K)&&Ce(!1,n?`0s`:`.4s`),K=e,W.forEach(e=>{e.read.tabIndex=e.i===K?0:-1,e.big.setAttribute(`aria-hidden`,e.i!==K)}),y(`.zs-prev`).classList.toggle(`zs-off`,!K),y(`.zs-next`).classList.toggle(`zs-off`,K===4),mc.killTweensOf(G),(t||n)&&(G.p=K),xe(),Se(n?x:W[K].read),G.p!==K&&mc.to(G,{p:K,duration:.4+Math.min(.5,Math.abs(K-G.p)*.25),ease:`power2.inOut`,onUpdate:xe})},Te=null;ye.addEventListener(`pointerdown`,e=>{if(e.button)return;let t=v.getBoundingClientRect(),n=t.height>t.width?`clientY`:`clientX`;Te={way:n,x:e[n],p:G.p,id:e.pointerId,t:performance.now()},be=!1}),ye.addEventListener(`pointermove`,e=>{if(!Te||e.pointerId!==Te.id)return;let t=(e[Te.way]-Te.x)/S;if(!be){if(Math.abs(t)<14)return;if(A&&Te.way===`clientY`&&K===(t<0?4:0)){Te=null;return}be=!0,T||lt(),ye.setPointerCapture(e.pointerId),mc.killTweensOf(G),ye.classList.add(`zs-hold`)}let n=Te.p-t/692;n=n<0?n*.3:n>4?4+(n-4)*.3:n,G.p=n,xe()});let q=e=>{if(!Te)return;let t=Te;if(Te=null,ye.classList.remove(`zs-hold`),!be)return;let n=G.p-t.p,r=performance.now()-t.t<350;we(Math.abs(n)>(r?.06:.22)?Math.round(t.p)+Math.sign(n)*Math.max(1,Math.round(Math.abs(n))):Math.round(t.p)),setTimeout(()=>{be=!1},0)};ye.addEventListener(`pointerup`,q),ye.addEventListener(`pointercancel`,q);let Ee=null,et=()=>{if(!Ee)return;let e=Ee;if(Ee=null,!e.on)return;setTimeout(()=>{be=!1},0);let t=C-e.top,n=performance.now()-e.t<350?50:240;ve((t>n?ge(e.from+8,1):t<-n?ge(e.from-8,-1):null)??d5[he()])};v.addEventListener(`pointerdown`,e=>{if(!A||e.pointerType===`mouse`||!e.isPrimary)return;let t=v.getBoundingClientRect();Ee={x:e.clientX,y:e.clientY,side:t.height>t.width,top:C,from:ue??C,t:performance.now(),on:!1}}),v.addEventListener(`pointermove`,e=>{if(!Ee||!e.isPrimary||Te&&be)return;let t=e.clientX-Ee.x,n=e.clientY-Ee.y,r=Math.abs(t)>Math.abs(n);if(!Ee.on){if(Math.max(Math.abs(t),Math.abs(n))<8||(Ee.side?!r&&Te:r))return;Ee.on=!0,Ee.across=Ee.side&&r,Te=null,be=!0,V()}N(g5(Ee.top+(Ee.across?t:-n)/S,0,9527))}),v.addEventListener(`pointerup`,et),v.addEventListener(`pointercancel`,et);let tt=0,nt=null,rt=()=>{if(nt=null,!E||!M())return;let[e,t]=h5[tt],n=()=>{E&&(nt=mc.delayedCall(t,()=>{++tt<h5.length?rt():it()}))},[r,i]=e.split(` `);r===`game`?(we(+i),n()):r===`read`?(Ce(!0),n()):(r===`explore`&&we(0,!0),U(r,{time:g5(.9+Math.abs(u5[r]-C)/4e3,1,1.6),done:n}))},it=()=>{E&&(E=!1,nt?.kill(),nt=null,V(),v.classList.remove(`zs-touring`),le=d5[me(C)],r(!1))},at=()=>{if(!t){V(),nt?.kill(),nt=null,ct(),V(),ue=null,le=0,E=!0,tt=0,v.classList.add(`zs-touring`),r(!0);for(let e of L)e.on=!1,e.tl.pause(0),e.after?.();we(0,!0),N(0),M()&&k&&rt()}},ot=()=>{let e=M()&&k;v.classList.toggle(`zs-run`,e),oe(),e?E&&!nt&&!w&&rt():(nt?.kill(),nt=null,E&&V())},st=()=>{T||(T=!0,v.classList.add(`zs-active`),le=d5[me(C)],i(!0))};function ct(){T&&!A&&(T=!1,v.classList.remove(`zs-active`),clearTimeout(se),w||ve(d5[he()]),i(!1))}let lt=()=>{it(),V(),st(),fe=0};v.addEventListener(`pointerdown`,e=>{ce=!0,(e.pointerType===`mouse`||T)&&lt()},{capture:!0}),addEventListener(`pointerup`,()=>{ce&&(ce=!1,_e(220))}),addEventListener(`pointercancel`,()=>{ce=!1,_e(260)}),document.addEventListener(`pointerdown`,e=>{v.contains(e.target)||ct()}),x.addEventListener(`wheel`,e=>{!T||e.ctrlKey||!e.deltaY||Math.abs(e.deltaX)>Math.abs(e.deltaY)||w&&!e.deltaMode&&Math.abs(e.deltaY)<4||(V(),fe=Math.sign(e.deltaY),_e(180))},{passive:!0}),v.addEventListener(`click`,e=>{if(be){e.preventDefault();return}T||(lt(),_e(220));let t=e.target.closest(`button`),n=e.target.closest(`.zs-card`);if(t)t.matches(`.zs-home,.zs-foot`)?U(`hello`):t.matches(`.zs-products,.zs-more`)?U(`run`):t.matches(`.zs-explore-btn`)?U(`explore`):t.matches(`.zs-not`)?U(`join`):t.matches(`.zs-read,.zs-turn`)?Ce(!j):t.matches(`.zs-next`)?we(K+1):t.matches(`.zs-prev`)&&we(K-1);else if(n){let e=W.findIndex(e=>e.e===n);e!==K&&we(e)}}),v.addEventListener(`focusin`,e=>{if(!e.target.matches(`:focus-visible`)||ce)return;it(),st(),_e(220);let t=e.target.closest(`[data-zs]`);if(!t)return;let n=e.target.matches(`.zs-foot`)?`end`:t.dataset.zs;C=x.scrollTop/S,ve(u5[n])}),v.addEventListener(`focusout`,e=>{v.contains(e.relatedTarget)||ce||v.matches(`:hover`)||ct()});let ut=e=>{if(e.metaKey||e.ctrlKey||e.altKey)return;let t=e.key,n=e.target.closest?.(`button`),r=t===` `&&!n,i=t===`ArrowDown`||t===`PageDown`||r&&!e.shiftKey,a=t===`ArrowUp`||t===`PageUp`||r&&e.shiftKey,o=he(),s=!0;if(t===`Escape`)j?Ce(!1):(ct(),e.target.blur());else if((t===`ArrowRight`||t===`ArrowLeft`)&&f5[o]===`explore`)we(K+(t===`ArrowRight`?1:-1));else if(i||a){let t=d5[o+(i?1:-1)];t===void 0?s=!!w||A:e.repeat&&w||ve(t)}else t===`Home`?ve(0):t===`End`?ve(u5.end):s=!1;s&&(e.preventDefault(),e.stopPropagation(),it())};v.addEventListener(`keydown`,ut);let dt=()=>{let e=v.clientWidth;e&&(S=e/1920,N(C),xe(),L.forEach(e=>!e.on&&e.after?.()))};return new ResizeObserver(dt).observe(v),new IntersectionObserver(([e])=>{e.isIntersecting&&F()},{rootMargin:`130% 0px`}).observe(v),new IntersectionObserver(e=>{let t=e.at(-1);D=t.intersectionRatio>.45,t.intersectionRatio<.15&&!A&&(ct(),v.contains(document.activeElement)&&document.activeElement.blur()),ot()},{threshold:[0,.15,.45,.6]}).observe(v),document.addEventListener(`visibilitychange`,ot),we(0,!0),xe(),oe(),t||(E=!0,v.classList.add(`zs-touring`)),{play(){O=!1,ot()},pause(){O=!0,ot()},go(e){F(),it(),U(e)},tour(){F(),at()},key:ut,back(){let e=j;return Ce(!1),e},large(e){A=e,v.classList.toggle(`zs-alone`,e),e?(F(),lt(),dt(),x.focus({preventScroll:!0}),_e(220)):(V(),dt(),ve(d5[he()],{now:!0}),ct())}}}(d7,{reduced:w5,onTour:e=>p7.classList.toggle(`off`,e),onActive:e=>f7.classList.toggle(`inside`,e)}),_7=()=>{d7.inert=h7.matches};_7(),h7.addEventListener(`change`,_7);let v7=function({box:e,site:t,name:n,onClose:r}){let i=e.querySelector(`.zs`),a=document.createElement(`dialog`),o=null;a.className=`lb big`,a.setAttribute(`aria-label`,n),a.innerHTML=`<div class="lb-bar"><p class="turn-it">Turn your phone</p><button type="button">Close</button></div><div class="big-view"><div class="big-box"></div></div>`,document.body.append(a);let s=()=>{i.parentNode!==e&&(e.append(i),t.large(!1),o?.focus({preventScroll:!0}),r())},c=()=>{s(),a.close()};return a.querySelector(`button`).addEventListener(`click`,c),a.addEventListener(`close`,s),document.addEventListener(`keydown`,e=>{a.open&&(e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),t.back()||c()):e.target.closest?.(`.zs`)||t.key(e))},!0),a.addEventListener(`wheel`,e=>{e.target.closest(`.zs-view`)||e.preventDefault()},{passive:!1}),e=>{o=e,a.showModal(),a.querySelector(`.big-box`).append(i),t.large(!0)}}({box:d7,site:g7,name:`A larger view of the Zaya website`,onClose:()=>{h7.matches?f7.scrollIntoView({block:`nearest`,behavior:`instant`}):S7(y5(`#website`))}});p7.addEventListener(`click`,()=>g7.tour()),m7.addEventListener(`click`,()=>v7(m7)),y5(`.lid`).addEventListener(`click`,()=>{h7.matches&&v7(m7)});let y7=()=>{let e=0;return e7.forEach((t,n)=>{t.offsetTop<=scrollY+innerHeight*.5&&(e=n)}),e},b7=e=>(e.dataset.beats||`0`).split(`,`).map(t=>e.offsetTop+t*Math.max(0,e.offsetHeight-innerHeight)),x7=function({stops:e,when:t=`(min-width:861px) and (min-height:600px) and (hover:hover)`}){let n=document.documentElement,r=matchMedia(t),i=matchMedia(`(prefers-reduced-motion:reduce)`),a=()=>r.matches&&!i.matches,o=()=>n.scrollHeight-innerHeight,s=()=>document.querySelector(`dialog[open]`)||visualViewport?.scale>1.01,c=()=>e().map(e=>typeof e==`number`?{y:e}:e).map(e=>({pace:1,...e,y:Math.round(Math.min(Math.max(e.y,0),o()))})).sort((e,t)=>e.y-t.y).filter((e,t,n)=>!t||e.y-n[t-1].y>2),l=(e,t)=>e.reduce((n,r,i)=>Math.abs(r.y-t)<Math.abs(e[n].y-t)?i:n,0),u=0,d=null,f=1,p=0,m=0,h=0,g=0,_=0,v=-1e4,y=e=>scrollTo({top:e,behavior:`instant`});function b(e){if(Math.abs(scrollY-p)>3){if(e-_>500){u=0,d=null,I();return}p=scrollY}let t=Math.min(.034,Math.max(.001,(e-h)/1e3));h=e;let n=7.2*f;for(let e=t/4;t>1e-6;t-=e)m+=(n*n*(d-p)-2*n*m)*e,p+=m*e;Math.abs(d-p)<.5&&Math.abs(m)<12?(p=d,y(p),u=0,d=null,m=0,v=e):(y(p),p=Math.abs(scrollY-p)<2?p:scrollY,u=requestAnimationFrame(b))}function x(e,{pace:t=1}={}){if(e=Math.round(Math.min(Math.max(e,0),o())),g=l(c(),e),i.matches||Math.abs(e-scrollY)<1){cancelAnimationFrame(u),u=0,d=null,m=0,y(e);return}let n=e-scrollY,r=innerHeight*3.2;Math.abs(n)>r&&(cancelAnimationFrame(u),u=0,y(e-Math.sign(n)*innerHeight)),d=e,f=t,_=performance.now(),u||=(p=scrollY,m=0,h=performance.now(),requestAnimationFrame(b))}function S(e){let t=c(),n=d??scrollY,r=l(t,n),i=t[r].y-n,a=Math.min(Math.max(Math.abs(i)>3&&Math.sign(i)===Math.sign(e)?r:r+e,0),t.length-1);Math.abs(t[a].y-n)>1&&x(t[a].y,{pace:Math.min(t[a].pace,t[r].pace)})}let C=null,w=0,T=-1e4,E=0,D=(e,t)=>{for(let r=e.target;r&&r!==document.body&&r!==n;r=r.parentElement)if(r.scrollHeight>r.clientHeight+1&&/auto|scroll/.test(getComputedStyle(r).overflowY)&&(t>0?r.scrollTop<r.scrollHeight-r.clientHeight-1:r.scrollTop>0))return!0;return!1},O=(e,t)=>({n:t,sum:0,done:!1,inner:D(e,t),peak:0,speed:0,low:1/0,up:0,top:0}),k=e=>{let t=performance.now();C={n:e,sum:0,done:!0,inner:!1,peak:0,speed:0,low:1/0,up:0,top:0},T=t,E=e,w=t+700},A=(e,t)=>{C.done=!0,T=e,E=t,S(t)};addEventListener(`wheel`,e=>{if(!a()||e.defaultPrevented||e.ctrlKey||s()||Math.abs(e.deltaX)>Math.abs(e.deltaY)||!e.deltaY)return;let t=e.timeStamp,n=t-w,r=e.deltaY*(e.deltaMode===1?30:e.deltaMode===2?innerHeight:1),i=Math.sign(r);if(w=t,(!C||n>130||i!==C.n)&&(C=O(e,i)),C.inner){!D(e,i)&&e.cancelable&&e.preventDefault();return}if(e.cancelable&&e.preventDefault(),e.deltaMode!==0||Math.abs(e.wheelDeltaY)>=120&&e.wheelDeltaY%120==0&&Math.abs(e.wheelDeltaY)!==Math.abs(3*e.deltaY)){(i!==E||t-T>420)&&A(t,i);return}let o=Math.abs(r)/Math.min(50,Math.max(7,n));if(C.speed=C.speed?C.speed*.6+o*.4:o,C.sum+=Math.abs(r),C.top=Math.max(C.top,C.speed),!C.done){let e=t-T<650;C.sum>(e?110:36)&&(!e||C.top>1)&&A(t,i)}else C.peak>=0?(C.peak=Math.max(C.peak,C.speed),C.speed<C.peak*.55&&(C.peak=-1,C.low=C.speed)):(C.low=Math.min(C.low,C.speed),C.up=C.speed>C.low*2+.4?C.up+1:0,C.up>2&&t-T>380&&(C=O(e,i),C.speed=o,A(t,i)))},{passive:!1});let j=-1e4,M=-1e4;addEventListener(`keydown`,e=>{if(e.key===`Tab`&&(M=performance.now()),!a()||e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||s())return;let t=e.target.closest?e.target:document.body;if(t.closest(`input,textarea,select,[contenteditable],[role=slider],[role=tab],[role=listbox],[role=application]`))return;let n=e.key===` `?t.closest(`button,a,summary,video`)?0:e.shiftKey?-1:1:o5[e.key];!n||Math.abs(n)===1&&D(e,n)||(e.preventDefault(),e.repeat&&performance.now()-j<420)||(j=performance.now(),Math.abs(n)>1?x(n>0?o():0):S(n))});let N=e=>{let t=e.getBoundingClientRect(),n=c(),r=t.top+scrollY+Math.min(t.height,innerHeight)/2;return n.findLast(e=>e.y<=r)??n[0]};addEventListener(`focusin`,e=>{if(a()&&performance.now()-M<300&&!s()&&!e.target.closest(`.f-bar,[data-fixed]`)){let t=N(e.target);setTimeout(()=>x(t.y))}}),addEventListener(`click`,e=>{let t=e.target.closest?.(`a[href^="#"]`);if(!a()||!t||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey)return;let r=t.getAttribute(`href`).slice(1),i=r?document.getElementById(r):n;if(!i)return;e.preventDefault();let o=c();x(o[l(o,i===n?0:i.getBoundingClientRect().top+scrollY)].y),history.replaceState(null,``,`#`+r)});let P=0,F=!1;function I(){clearTimeout(P),P=setTimeout(()=>{if(!a()||u||F||s())return;let e=c(),t=e[l(e,scrollY)];Math.abs(t.y-scrollY)>1?x(t.y):g=e.indexOf(t)},180)}addEventListener(`scroll`,()=>{u||I()},{passive:!0}),addEventListener(`pointerdown`,e=>{F=e.pointerType===`touch`||e.target===n},{passive:!0});for(let e of[`pointerup`,`pointercancel`,`touchend`,`touchcancel`,`blur`])addEventListener(e,()=>{F&&(F=!1,I())},{passive:!0});addEventListener(`pointermove`,e=>{F&&!e.buttons&&(F=!1,I())},{passive:!0}),addEventListener(`resize`,()=>{if(!a())return;cancelAnimationFrame(u),u=0,d=null;let e=c();y(e[Math.min(g,e.length-1)].y)});let L=()=>n.classList.toggle(`paged`,a());return L(),r.addEventListener(`change`,L),i.addEventListener(`change`,L),I(),window.__scroll={to:x,step:S,index:()=>l(c(),d??scrollY),list:c,on:a,take:k,moving:()=>d!==null||performance.now()-v<150}}({stops:()=>[...e7,y5(`.f-foot`)].flatMap(b7)}),S7=(e,t)=>x7.to(e===e7[0]?0:b7(e).at(-1),t),C7=scrollY;addEventListener(`scroll`,()=>{Math.abs(scrollY-C7)<6||(x5.classList.toggle(`bar-up`,scrollY>C7&&scrollY>innerHeight*.5),C7=scrollY)},{passive:!0}),y5(`.again`).addEventListener(`focus`,()=>setTimeout(()=>S7(y5(`#finish`)),30)),async function({$:e,reduced:t,track:n}){await Promise.all([`800 60px Unbounded`,`900 60px Unbounded`].map(e=>document.fonts.load(e,`123?START`)));let r=new C8({canvas:e(`#gl`),antialias:!0,alpha:!0});r.toneMapping=0,r.shadowMap.enabled=!0,r.shadowMap.type=1,r.autoClear=!1,r.setScissorTest(!0);let i=new g2(r).fromScene(new w8,.04).texture,a=(e,t,n,r,a=1.7)=>{let o=new ff;o.environment=i,o.environmentIntensity=.42;let s=new uy(0xfff4e0,a);return s.position.set(e,t,n),s.castShadow=!0,s.shadow.mapSize.set(2048,2048),s.shadow.bias=-5e-4,s.shadow.normalBias=.02,s.shadow.radius=6,Object.assign(s.shadow.camera,{left:-r,right:r,top:r,bottom:-r,near:.5,far:40}),o.add(s,s.target),o.userData.sun=s,o},o=(e,t=60)=>new fh(new n0(t,t),new i0({color:992071,opacity:e})),s=a(-5,9,7,9),c=new ay(30,1,.1,80),l=await Tx();s.add(l.root);let u=o(.3);u.rotation.x=-Math.PI/2,u.receiveShadow=!0,s.add(u);let d=Ex(`#0f2a5c`);d.forEach(e=>s.add(e));let f=[[dx.red,0,0],[dx.green,1,2],[dx.navy,3,1],[dx.ink,6,0]].map(([e,t,n],r)=>{let i=Cx(e);i.scale.setScalar(.62),s.add(i);let a=yx(t,n);return i.userData.to=a5(a.x,.02,fx/2+a.z),i.userData.at=[.5,.56,.64,.82][r],i}),p=[[1.42,2.1,-.25],[1.5,3.15,.18],[-1.5,4.6,.3]].map(([e,t,n],r)=>{let i=new lg(.78,.02,1.1),a=gx(dx.navy),o=new fh(i,[a,a,new h0({map:xx(!0),roughness:.6}),a,a,a]);return o.castShadow=o.receiveShadow=!0,o.userData={x:e,z:t,r:n,at:.48+r*.1},s.add(o),o}),m=a(-4,6,9,4.5),h=new ay(28,1,.1,60),g=new nf,_=e5([dx.yellow,dx.coral,`#ffffff`,dx.navy]);_.forEach(e=>g.add(e));let v=t5();g.add(v),m.add(g);let y=o(.26);y.position.z=-.75,y.receiveShadow=!0,m.add(y);let b=[[-2.7,-.55,.4,-.4,.5,.45],[-.95,.3,.7,.35,-.55,-.3],[1,-.6,.7,-.4,.5,.38],[2.6,.3,.4,.45,.6,-.42]],x=_.map(e=>e.material.color.clone()),S=new uf(`#0f2a5c`),C=new ff;C.environment=i,C.environmentIntensity=.7;let w=new uy(0xffffff,2.2);w.position.set(-3,5,6),C.add(w);let T=new cy(0,1,0,-1,-2e3,2e3),E=Cx(dx.red),D=new nf;D.rotation.x=.72,D.add(E),C.add(D);let O=new fh(new ug(1,40),new xm({color:727606,transparent:!0,opacity:.28,toneMapped:!1}));C.add(O);let k=wx(),A=new nf;A.rotation.set(.52,-.62,.08),A.add(k),C.add(A);let j=0,M=e(`.start`),N=[[dx.navy,-.42,0],[dx.green,.02,-.3],[dx.ink,.44,.04]].map(([e,n,r])=>{let i=new nf,a=new fh(O.geometry,O.material.clone());return i.rotation.x=.72,i.add(Cx(e)),C.add(i,a),{t:i,s:a,x:n,y:r,v:+!!t}}),P=()=>N.forEach((e,t)=>mc.to(e,{v:1,duration:.75,delay:t*.15,ease:`bounce.out`})),F=()=>{let e=M.getBoundingClientRect(),t=e.width/2,n=e.bottom>0&&e.top<L;for(let{t:r,s:i,x:a,y:o,v:s}of N){r.visible=i.visible=n&&s>0;let c=e.left+t+a*t,l=e.top+t+o*t;r.position.set(c,-l+(1-s)*L*.4,300+o*200),r.scale.setScalar(t*1.05),i.position.set(c+t*.13,-l-t*.03,0),i.scale.set(t*.28,t*.16,1),i.material.opacity=.3*n5(0,1,s)}},I=1,L=1,R=!1,ee=e(`.unbox`),te=ee.querySelector(`.stick`),z=e(`.lock`),B=e(`.mark-slot`),ne=z.querySelector(`.stick`),re=e(`.pack`),ie=re.querySelector(`.stick`),ae=re.querySelector(`.done`),oe=e(`.box-slot`),se=e(`.cube`),ce=e(`.intro`),le=e(`.dice`),ue=e(`#overview`);function de(){I=document.documentElement.clientWidth,L=e(`#gl`).clientHeight||innerHeight,r.setPixelRatio(Math.min(2,devicePixelRatio)),r.setSize(I,L,!1),T.right=I,T.bottom=-L,T.updateProjectionMatrix()}de(),addEventListener(`resize`,de);let fe=e=>{let t=e.getBoundingClientRect();return n5(0,1,-t.top/Math.max(1,t.height-L))},pe=e=>{let t=e.getBoundingClientRect();return t.bottom>0&&t.top<L},me=/* @__PURE__ */ new Map,he=(e,n,r)=>{let i=t?1:fe(e),a=me.get(e)??i,o=pe(e)&&document.documentElement.classList.contains(`paged`)?a+n5(-r/n,r/n,i-a):i;return me.set(e,o),o};function ge(e,t,n,i=0,a=0,o=L){let s=n.getBoundingClientRect();if(s.bottom<2||s.top>L-2||s.width<2)return!1;let c=s.width,l=s.height;r.setViewport(s.left,L-s.bottom,c,l);let u=Math.max(0,L-s.bottom,L-o),d=Math.min(L,L-s.top);return d<=u?!1:(r.setScissor(s.left,u,c,d-u),t.aspect=c/l,t.updateProjectionMatrix(),t.projectionMatrix.elements[8]=-i*2,t.projectionMatrix.elements[9]=-a*2,t.projectionMatrixInverse.copy(t.projectionMatrix).invert(),r.clearDepth(),r.render(e,t),!0)}let _e=(e,t)=>{let n={v:0,a:0,base:t,on:!1},r=0;e.addEventListener(`pointerdown`,t=>{n.on=!0,r=t.clientX,e.setPointerCapture(t.pointerId)}),e.addEventListener(`pointermove`,e=>{n.on&&(n.v=(e.clientX-r)*.011,n.a+=n.v,r=e.clientX)});for(let t of[`pointerup`,`pointercancel`,`lostpointercapture`])e.addEventListener(t,()=>{n.on=!1});return n.tick=e=>{n.on||(n.a+=n.v,n.v*=.94**(e*60))},n},V=_e(e(`.turn-area`),-.52),ve=_e(oe,-.6),H=_e(B,0),U={l:[0,0,0,0],b:0};t?(U.l.fill(1),U.b=1):(mc.to(U,{b:1,duration:.7,delay:.1,ease:`bounce.out`}),U.l.forEach((e,t)=>mc.to(U.l,{[t]:1,duration:.85,delay:.35+[1,0,2,3][t]*.13,ease:`bounce.out`})));let W=(e,t)=>{let n=0;for(;n<e.length-2&&t>e[n+1][0];)n++;let r=e[n],i=e[n+1],a=i5(r5(r[0],i[0],t));return[r[1].clone().lerp(i[1],a),r[2].clone().lerp(i[2],a)]},ye=(e,[t,n])=>{e.position.copy(t),e.up.set(0,1,0),e.lookAt(n)};function G(e,t){let n=[-3.52,-1.83,1.83,3.52];d.forEach((r,i)=>{r.visible=t;let a=i5(r5(.02+i*.012,.2+i*.012,e)),o=U.l[i];R?(r.scale.setScalar(.5),r.position.set([-1.27,-.42,.42,1.27][i]*1.02,2.75+[0,.12,-.05,.1][i]+(1-o)*5+a*7,.2),r.rotation.set(0,[.2,-.12,.16,-.2][i],[.07,-.05,.06,-.07][i]+a*(i%2?1:-1))):(r.scale.setScalar(1),r.position.set(n[i]+Math.sign(n[i])*a*1.5,(1-o)*7+a*7,0),r.rotation.set(0,+[.26,.13,-.13,-.26][i],a*(i%2?1.2:-1.2)))})}let K=[0,1,0,1,2,1,2,1,0,1,2,1,0,1];function be(e,t){let n=Math.min(12,Math.floor(t)),r=r5(.12,.88,t-n),i=yx(n,K[n]),a=yx(n+1,K[n+1]),o=Math.sin(r*Math.PI);e.position.set(i.x+(a.x-i.x)*r,.02+o*.42,fx/2+i.z+(a.z-i.z)*r),e.rotation.set(o*.22,5+t*.8,0)}let xe=[[1.4,2],[1.95,1],[1.75,2.9],[1,3.2]];function Se(e){f.forEach((t,n)=>{let r=r5(.1+n*.07,.3+n*.07,e),[i,a]=xe[n];t.visible=r<1,t.position.set(i*(1-r),.02+Math.sin(r*Math.PI)*2.3+r*.7,a*(1-r)),t.rotation.set(0,r*6,Math.sin(r*Math.PI)*.6)}),p.forEach((t,n)=>{let r=r5(.06+n*.06,.26+n*.06,e);t.visible=r<1,t.position.set([-1.45,-2.35,-1.25][n]*(1-r),.015+Math.sin(r*Math.PI)*(R?1.7:2.3)+r*.7,[1.5,2.3,3][n]*(1-r)),t.rotation.set(Math.sin(r*Math.PI)*.9,t.userData.r+r*4,0)})}function Ce(e,t){f.forEach((n,r)=>{let i=r5(n.userData.at,n.userData.at+.13,e);if(n.visible=t&&i>0,!n.visible)return;let a=i,o=n.userData.to;n.position.set(o.x*a,.4+(o.y-.4)*a+Math.sin(a*Math.PI)*1.9,.2+(o.z-.2)*a),n.rotation.set(0,a*5,Math.sin(a*Math.PI)*.5),r===0&&e>.64&&be(n,r5(.64,.95,e)*13)}),p.forEach(n=>{let r=1-(1-r5(n.userData.at,n.userData.at+.16,e))**3;n.visible=t&&r>0,n.position.set(n.userData.x*r,.015+Math.sin(r*Math.PI)*1.3+(1-r)*.7,n.userData.z*r),n.rotation.set(0,n.userData.r+(1-r)*3,0)})}let we=()=>ce.offsetWidth||I,Te=()=>R?Math.max(1.28,.86/(I/L)*.82):Math.max(1,1.53/(we()/L)),q={i:0,from:0,to:0,t:1,dur:.25,land:0};function Ee(e){let{circles:r,D:i}=n();if(!r.length)return;q.i=Math.min(q.i,r.length-1),q.to=Math.min(q.to,r.length-1),q.from=Math.min(q.from,r.length-1);let a=vc(n(),scrollY+L*.5,L),o=e=>[e.x,e.p.offsetTop+e.y-scrollY];if(q.t>=1&&a!==q.i){let e=a-q.i,n=Math.abs(o(r[q.i])[1]-L/2)>L*1.2;q.from=q.i,q.to=n||t?a:q.i+Math.sign(e)*Math.ceil(Math.abs(e)*.6),q.t=+!!t,q.dur=n5(.1,.27,.3-Math.abs(e)*.025),t&&(q.i=a,tt(r))}q.t<1&&(q.t=Math.min(1,q.t+e/q.dur),q.t===1&&(q.i=q.to,q.land=1,tt(r))),q.land=Math.max(0,q.land-e*6);let s=o(r[q.from]),c=o(r[q.t<1?q.to:q.i]),l=q.t,u=l<1?s[0]+(c[0]-s[0])*l:c[0],d=l<1?s[1]+(c[1]-s[1])*l:c[1],f=Math.sin(l*Math.PI)*i*.62*(l<1),p=i*(I>860?1.12:1.5);D.position.set(u,-(d+i*.16)+f,200),D.scale.setScalar(p),E.scale.set(1+q.land*.16,1-q.land*.2,1+q.land*.16),E.rotation.y=u*.01,E.rotation.z=l<1?n5(-.3,.3,(s[0]-c[0])*.004):0;let m=f/i;O.position.set(u+i*(.12+m*.3),-(d+i*(.2+m*.1)),0),O.scale.set(i*.3,i*.17,1),O.material.opacity=.3-m*.15;let h=d>-i&&d<L+i&&ue.getBoundingClientRect().top<L*.35;D.visible=O.visible=h}let et=-1,tt=e=>{et===q.i&&e[0]?.els[0].classList.contains(`was`)||(et=q.i,e.forEach((e,t)=>e.els.forEach(e=>e.classList.toggle(`was`,t<=q.i))))},nt={v:0},rt=0,it=``,at=0,ot=s.userData.sun,st=!1;k.rotation.set(...k.userData.show[5],0);for(let[e,t]of[[m,h],[C,T]])r.compileAsync(e,t).catch(()=>{});return{frame:function(e){rt+=e,R=I/L<.95,[V,ve,H].forEach(t=>t.tick(e));let i=se.getBoundingClientRect(),a=Math.sin(rt*1.3)*.04,o=t?0:he(ee,2.6,e),d=he(z,1.6,e),f=he(re,1.8,e),p=[scrollY,I,L,q.t<1,q.land>0,j,k.rotation.x,k.rotation.y,V.a,ve.a,H.a,U.b,...U.l,nt.v,q.i,o,f,...N.map(e=>e.v)].join();Ee(e);let y=p!==it||pe(B)&&!t;if(it=p,(at=y?0:at+1)>3)return;r.setViewport(0,0,I,L),r.setScissor(0,0,I,L),r.setClearColor(0,0),r.clear(),ce.style.opacity=1-r5(.03,.1,o),ce.style.visibility=o>.1?`hidden`:``;let w=n(),E=scrollY+L*(w.phone?.92:.6),D=w.lanes.findLast(e=>e.p.offsetTop<=E),O=ue.getBoundingClientRect().top,M=w.phone&&(D?.p===z||E>=re.offsetTop);if(le.classList.toggle(`left`,!!D&&!M&&D.right!==w.phone),le.classList.toggle(`on`,O<L*.35),o<1&&pe(te)){let e=o,t=Te();l.open(r5(.05,.79,e)),l.root.position.set(0,(1-U.b)*5,0);let n=1-i5(r5(0,.16,e));V.a=e>.16?0:V.a,l.root.rotation.y=(V.base+V.a)*n,G(e,!0),Ce(e,!0),u.material.opacity=.3;let r=R?.75+1.9*r5(.5,.9,I/L):1.02,i=W([[0,a5(0,2.1,10.6*t),a5(0,r,0)],[.2,a5(1.3,3.3,8.6*t),a5(0,.9,.6)],[.42,a5(1.8,4.9,7.4*t),a5(0,.1,1.35)],[.7,a5(1.7,4.3,7.4+1.6*(t-1)),a5(0,0,2.9)],[.86,a5(1,2.9,8.7),a5(0,.1,5.3)],[1,a5(.1,2,8.5),a5(0,.1,6.75)]],e);ot.position.set(-5,9,7+e*5),ot.target.position.z=e*5,ye(c,i),ge(s,c,te,0,-(R?0:.025*(1-r5(0,.3,e))),O)}if(pe(oe)){let e=i5(nt.v);l.hold(e),l.root.position.set(0,0,0),l.root.rotation.y=ve.base+ve.a,G(0,!1),Ce(0,!1),ot.position.set(-5,9,7),ot.target.position.z=0,u.material.opacity=.22;let t=oe.getBoundingClientRect(),n=Math.max(1,1.15/(t.width/t.height));ye(c,[a5(0,2.7+e*.3,(6.5+e*.9)*n),a5(0,1.12+e*.28,0)]),ge(s,c,oe)}if(ae.classList.toggle(`shown`,f>.84),pe(ie)){let e=f,t=i5(r5(.02,.86,e));l.open(.62*(1-t)),l.root.position.set(0,0,0),l.root.rotation.y=-.55*i5(r5(.72,1,e)),G(0,!1),Se(e),u.material.opacity=.3,ot.position.set(-5,9,7),ot.target.position.z=1;let n=R?1.45:Math.max(1,1.62/(I/L));ye(c,W([[0,a5(1.6,5.6,9.6*n),a5(0,.3,1.6)],[1,a5(0,2.6,8.4*n),a5(0,1.1,0)]],t)),ge(s,c,ie,R?0:.21,R?-.17:0)}if(pe(B)){let n=d,r=i5(r5(.76,.86,n));_.forEach((e,i)=>{let a=b[i],o=r5(.08+i*.13,.34+i*.13,n),s=1-(t?1:mc.parseEase(`back.inOut(1.3)`)(o)),c=R?.42:1,l=e.userData.home,u=Math.sin(rt*1.1+i*1.7)*.05*(1-o);e.position.set(l.x*(1-s)+a[0]*c*s,l.y*(1-s)+((R?[-1,.2,-1.7,1.2][i]:a[1])+u)*s,l.z+a[2]*s+(o>0&&o<1?Math.sin(o*Math.PI)*.5:0)),e.rotation.set(a[3]*s,a[4]*s,a[5]*s),e.scale.setScalar(R?1-s*.3:1),e.material.color.copy(x[i]).lerp(S,r)}),v.visible=r>.5,z.classList.toggle(`locked`,r>.5),_.forEach(e=>{e.visible=r<=.5}),v.material.color.copy(S),H.on||(H.a*=.965**(e*60)),g.rotation.y=H.a+Math.sin(rt*.6)*.1*r-.18*r,g.rotation.x=.04*r;let i=Math.sin(r5(.8,.88,n)*Math.PI)*.07;g.scale.setScalar(1+i),h.position.set(0,0,R?Math.max(9.5,7.2/(B.offsetWidth/B.offsetHeight)):Math.max(9.6,13.4/(B.offsetWidth/B.offsetHeight))),h.lookAt(0,0,0);let a=B.getBoundingClientRect();ge(m,h,ne,(a.left+a.width/2)/I-.5,R?0:-.01)}F(),A.visible=le.classList.contains(`on`),A.position.set(i.left+i.width/2,-(i.top+i.height/2)+j*i.height*.8,700),A.scale.setScalar(i.width*.72),A.rotation.z=.08+a*0,r.setViewport(0,0,I,L),r.setScissor(0,0,I,L),r.clearDepth(),r.render(C,T)},resize:de,roll:function(e){let[n,r]=k.userData.show[e];if(t)return k.rotation.set(n,r,0),Promise.resolve();st=!0;let i={h:0},a=Math.PI*2,o=(e,t,n)=>e+a*(Math.ceil((t-e)/a)+n);return new Promise(e=>mc.timeline({onComplete:()=>{st=!1,e()}}).to(k.rotation,{x:o(n,k.rotation.x,2),y:o(r,k.rotation.y,1),duration:1.05,ease:`power2.out`},0).to(i,{h:1,duration:.32,ease:`power2.out`,onUpdate:()=>{j=i.h}},0).to(i,{h:0,duration:.62,ease:`bounce.out`,onUpdate:()=>{j=i.h}},.32))},gather:P,lift:e=>mc.to(nt,{v:+!!e,duration:t?0:.8,ease:`none`}),get rolling(){return st},R:r,A:s,camA:c,B:l}}({$:y5,$$:b5,reduced:w5,track:()=>s7,seg:C5}).then(e=>{i7=e,x5.classList.add(`gl`),c7(),e.resize(),location.search===`?debug`&&(window.S=e);let t=y5(`.said`),n;y5(`.roll`).addEventListener(`click`,()=>{if(e.rolling)return;let r=1+Math.floor(Math.random()*6),i=y7(),a=e7.length-1,o=i===a?r-1:Math.min(i+r,a);e.roll(r).then(()=>{t.textContent=`${r}. ${e7[o].dataset.name}`,t.classList.add(`on`),clearTimeout(n),n=setTimeout(()=>t.classList.remove(`on`),4200),S7(e7[o],{pace:.6})})}),y5(`.openit`).addEventListener(`click`,()=>x7.to(b7(e7[0])[1],{pace:.4})),y5(`.again`).addEventListener(`click`,()=>S7(e7[0]));let r=y5(`.lidbtn`);r.addEventListener(`click`,()=>{let t=r.getAttribute(`aria-pressed`)!==`true`;r.setAttribute(`aria-pressed`,t),r.textContent=t?`Put the lid back`:`Lift the lid`,e.lift(t)}),mc.ticker.add((t,n)=>{document.hidden||(u7(),e.frame(Math.min(.05,n/1e3)))})}).catch(e=>{console.warn(`3D scene unavailable:`,e.message),x5.classList.add(`no-gl`,`flat`),c7(),mc.ticker.add(u7),y5(`.again`).addEventListener(`click`,()=>S7(e7[0]))})})();