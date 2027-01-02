(function(){function un(e){if(e===void 0)throw ReferenceError(`this hasn't been initialised - super() hasn't been called`);return e}function yn(e,t){e.prototype=Object.create(t.prototype),e.prototype.constructor=e,e.__proto__=t}
/*!
* GSAP 3.15.1
* https://gsap.com
*
* @license Copyright 2008-2026, GreenSock. All rights reserved.
* Subject to the terms at https://gsap.com/standard-license
* @author: Jack Doyle, jack@greensock.com
*/
var xn={autoSleep:120,force3D:`auto`,nullTargetWarn:1,units:{lineHeight:``}},Sn={duration:.5,overwrite:!1,delay:0},i,a,o,s=1e-8,c=Math.PI*2,l=c/4,u=0,d=Math.sqrt,f=Math.cos,p=Math.sin,m=function(e){return typeof e==`string`},h=function(e){return typeof e==`function`},g=function(e){return typeof e==`number`},_=function(e){return e===void 0},v=function(e){return typeof e==`object`},y=function(e){return e!==!1},b=function(){return typeof window<`u`},x=function(e){return h(e)||m(e)},S=typeof ArrayBuffer==`function`&&ArrayBuffer.isView||function(){},C=Array.isArray,w=/random\([^)]+\)/g,T=/,\s*/g,E=/(?:-?\.?\d|\.)+/gi,D=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,O=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,k=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,A=/[+-]=-?[.\d]+/,j=/[^,'"\[\]\s]+/gi,M=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,N,P,F,I,L={},ee={},R,te=function(e){return(ee=rt(e,L))&&Ca},ne=function(e,t){return console.warn(`Invalid property`,e,`set to`,t,`Missing plugin? gsap.registerPlugin()`)},re=function(e,t){return!t&&console.warn(e)},ie=function(e,t){return e&&(L[e]=t)&&ee&&(ee[e]=t)||L},ae=function(){return 0},oe={suppressEvents:!0,isStart:!0,kill:!1},se={suppressEvents:!0,kill:!1},ce={suppressEvents:!0},le={},ue=[],de={},fe,pe={},me={},he=30,ge=[],_e=``,ve=function(e){var t=e[0],n,r;if(v(t)||h(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(r=ge.length;r--&&!ge[r].targetTest(t););n=ge[r]}for(r=e.length;r--;)e[r]&&(e[r]._gsap||(e[r]._gsap=new oi(e[r],n)))||e.splice(r,1);return e},ye=function(e){return e._gsap||ve(mn(e))[0]._gsap},z=function(e,t,n){return(n=e[t])&&h(n)?e[t]():_(n)&&e.getAttribute&&e.getAttribute(t)||n},be=function(e,t){return(e=e.split(`,`)).forEach(t)||e},B=function(e){return Math.round(e*1e5)/1e5||0},xe=function(e){return Math.round(e*1e7)/1e7||0},V=function(e,t){var n=t.charAt(0),r=parseFloat(t.substr(2));return e=parseFloat(e),n===`+`?e+r:n===`-`?e-r:n===`*`?e*r:e/r},Se=function(e,t){for(var n=t.length,r=0;e.indexOf(t[r])<0&&++r<n;);return r<n},Ce=function(){var e=ue.length,t=ue.slice(0),n,r;for(de={},ue.length=0,n=0;n<e;n++)(r=t[n])&&r._lazy&&(r.render(r._lazy[0],r._lazy[1],!0)._lazy=0)},we=function(e){return!!(e._initted||e._startAt||e.add)},Te=function(e,t,n,r){ue.length&&!a&&Ce(),e.render(t,n,r||!!(a&&t<0&&we(e))),ue.length&&!a&&Ce()},Ee=function(e){var t=parseFloat(e);return(t||t===0)&&(e+``).match(j).length<2?t:m(e)?e.trim():e},et=function(e){return e},tt=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},nt=function(e){return function(t,n){for(var r in n)r in t||r===`duration`&&e||r===`ease`||(t[r]=n[r])}},rt=function(e,t){for(var n in t)e[n]=t[n];return e},it=function e(t,n){for(var r in n)r!==`__proto__`&&r!==`constructor`&&r!==`prototype`&&(t[r]=v(n[r])?e(t[r]||(t[r]={}),n[r]):n[r]);return t},at=function(e,t){var n={},r;for(r in e)r in t||(n[r]=e[r]);return n},ot=function(e){var t=e.parent||N,n=e.keyframes?nt(C(e.keyframes)):tt;if(y(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},st=function(e,t){for(var n=e.length,r=n===t.length;r&&n--&&e[n]===t[n];);return n<0},ct=function(e,t,n,r,i){n===void 0&&(n=`_first`),r===void 0&&(r=`_last`);var a=e[r],o;if(i)for(o=t[i];a&&a[i]>o;)a=a._prev;return a?(t._next=a._next,a._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[r]=t,t._prev=a,t.parent=t._dp=e,t},lt=function(e,t,n,r){n===void 0&&(n=`_first`),r===void 0&&(r=`_last`);var i=t._prev,a=t._next;i?i._next=a:e[n]===t&&(e[n]=a),a?a._prev=i:e[r]===t&&(e[r]=i),t._next=t._prev=t.parent=null},ut=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},dt=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},ft=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},pt=function(e,t,n,r){return e._startAt&&(a?e._startAt.revert(se):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,r))},mt=function e(t){return!t||t._ts&&e(t.parent)},ht=function(e){return e._repeat?gt(e._tTime,e=e.duration()+e._rDelay)*e:0},gt=function(e,t){var n=Math.floor(e=xe(e/t));return e&&n===e?n-1:n},_t=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},vt=function(e){return e._end=xe(e._start+(e._tDur/Math.abs(e._ts||e._rts||s)||0))},yt=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=xe(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),vt(e),n._dirty||dt(n,e)),e},bt=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=_t(e.rawTime(),t),!t._dur||cn(0,t.totalDuration(),n)-t._tTime>s)&&t.render(n,!0),dt(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-s}},xt=function(e,t,n,r){return t.parent&&ut(t),t._start=xe((g(n)?n:!n&&Tt(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:n||e!==N?an(e,n,t):e._time)+t._delay),t._end=xe(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),ct(e,t,`_first`,`_last`,e._sort?`_start`:0),Tt(t)||(e._recent=t),r||bt(e,t),e._ts<0&&yt(e,e._tTime),e},St=function(e,t){return(L.ScrollTrigger||ne(`scrollTrigger`,t))&&L.ScrollTrigger.create(t,e)},Ct=function(e,t,n,r,i){if(hi(e,t,i),!e._initted)return 1;if(!n&&e._pt&&!a&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&fe!==yr.frame)return ue.push(e),e._lazy=[i,r],1},wt=function e(t){var n=t.parent;return n&&n._ts&&n._initted&&!n._lock&&(n.rawTime()<0||e(n))},Tt=function(e){var t=e.data;return t===`isFromStart`||t===`isStart`},Et=function(e,t,n,r){var i=e.ratio,o=t<0||!t&&(!e._start&&wt(e)&&(e._initted||!Tt(e))||(e._ts<0||e._dp._ts<0)&&!Tt(e))?0:1,c=e._rDelay,l=0,u,d,f;if(c&&e._repeat&&(l=cn(0,e._tDur,t),d=gt(l,c),e._yoyo&&d&1&&(o=1-o),d!==gt(e._tTime,c)&&(i=1-o,e.vars.repeatRefresh&&e._initted&&e.invalidate())),o!==i||a||r||e._zTime===s||!t&&e._zTime){if(!e._initted&&Ct(e,t,r,n,l))return;for(f=e._zTime,e._zTime=t||(n?s:0),n||=t&&!f,e.ratio=o,e._from&&(o=1-o),e._time=0,e._tTime=l,u=e._pt;u;)u.r(o,u.d),u=u._next;t<0&&pt(e,t,n,!0),e._onUpdate&&!n&&ir(e,`onUpdate`),l&&e._repeat&&!n&&e.parent&&ir(e,`onRepeat`),(t>=e._tDur||t<0)&&e.ratio===o&&(o&&ut(e,1),!n&&!a&&(ir(e,o?`onComplete`:`onReverseComplete`,!0),e._prom&&e._prom()))}else e._zTime||=t},en=function(e,t,n){var r;if(n>t)for(r=e._first;r&&r._start<=n;){if(r.data===`isPause`&&r._start>t)return r;r=r._next}else for(r=e._last;r&&r._start>=n;){if(r.data===`isPause`&&r._start<t)return r;r=r._prev}},tn=function(e,t,n,r){var i=e._repeat,a=xe(t)||0,o=e._tTime/e._tDur;return o&&!r&&(e._time*=a/e._dur),e._dur=a,e._tDur=i?i<0?1e10:xe(a*(i+1)+e._rDelay*i):a,o>0&&!r&&yt(e,e._tTime=e._tDur*o),e.parent&&vt(e),n||dt(e.parent,e),e},nn=function(e){return e instanceof ci?dt(e):tn(e,e._dur)},rn={_start:0,endTime:ae,totalDuration:ae},an=function e(t,n,r){var i=t.labels,a=t._recent||rn,o=t.duration()>=1e8?a.endTime(!1):t._dur,s,c,l;return m(n)&&(isNaN(n)||n in i)?(c=n.charAt(0),l=n.substr(-1)===`%`,s=n.indexOf(`=`),c===`<`||c===`>`?(s>=0&&(n=n.replace(/=/,``)),(c===`<`?a._start:a.endTime(a._repeat>=0))+(parseFloat(n.substr(1))||0)*(l?(s<0?a:r).totalDuration()/100:1)):s<0?(n in i||(i[n]=o),i[n]):(c=parseFloat(n.charAt(s-1)+n.substr(s+1)),l&&r&&(c=c/100*(C(r)?r[0]:r).totalDuration()),s>1?e(t,n.substr(0,s-1),r)+c:o+c)):n==null?o:+n},on=function(e,t,n){var r=g(t[1]),i=(r?2:1)+(e<2?0:1),a=t[i],o,s;if(r&&(a.duration=t[1]),a.parent=n,e){for(o=a,s=n;s&&!(`immediateRender`in o);)o=s.vars.defaults||{},s=y(s.vars.inherit)&&s.parent;a.immediateRender=y(o.immediateRender),e<2?a.runBackwards=1:a.startAt=t[i-1]}return new Si(t[0],a,t[i+1])},sn=function(e,t){return e||e===0?t(e):t},cn=function(e,t,n){return n<e?e:n>t?t:n},ln=function(e,t){return!m(e)||!(t=M.exec(e))?``:t[1]},e=function(e,t,n){return sn(n,function(n){return cn(e,t,n)})},dn=[].slice,fn=function(e,t){return e&&v(e)&&`length`in e&&(!t&&!e.length||e.length-1 in e&&v(e[0]))&&!e.nodeType&&e!==P},pn=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(e){var r;return m(e)&&!t||fn(e,1)?(r=n).push.apply(r,mn(e)):n.push(e)})||n},mn=function(e,t,n){return o&&!t&&o.selector?o.selector(e):m(e)&&!n&&(F||!br())?dn.call((t||I).querySelectorAll(e),0):C(e)?pn(e,n):fn(e)?dn.call(e,0):e?[e]:[]},hn=function(e){return e=mn(e)[0]||re(`Invalid scope`)||{},function(t){var n=e.current||e.nativeElement||e;return mn(t,n.querySelectorAll?n:n===e?re(`Invalid scope`)||I.createElement(`div`):e)}},gn=function(e){return e.sort(function(){return .5-Math.random()})},_n=function(e){if(h(e))return e;var t=v(e)?e:{each:e},n=ti(t.ease),r=t.from||0,i=parseFloat(t.base)||0,a={},o=r>0&&r<1,s=isNaN(r)||o,c=t.axis,l=r,u=r;return m(r)?l=u={center:.5,edges:.5,end:1}[r]||0:!o&&s&&(l=r[0],u=r[1]),function(e,o,f){var p=(f||t).length,m=a[p],h,g,_,v,y,b,x,S,C;if(!m){if(!(C=t.grid===`auto`?0:(t.grid||[1,1e8])[1])){for(x=-1e8;x<(x=f[C++].getBoundingClientRect().left)&&C<p;);C<p&&C--}for(m=a[p]=[],h=s?Math.min(C,p)*l-.5:r%C,g=C===1e8?0:s?p*u/C-.5:r/C|0,x=0,S=1e8,b=0;b<p;b++)_=b%C-h,v=g-(b/C|0),m[b]=y=c?Math.abs(c===`y`?v:_):d(_*_+v*v),y>x&&(x=y),y<S&&(S=y);r===`random`&&gn(m),m.max=x-S,m.min=S,m.v=p=(parseFloat(t.amount)||parseFloat(t.each)*(C>p?p-1:c?c===`y`?p/C:C:Math.max(C,p/C))||0)*(r===`edges`?-1:1),m.b=p<0?i-p:i,m.u=ln(t.amount||t.each)||0,n=n&&p<0?ei(n):n}return p=(m[e]-m.min)/m.max||0,xe(m.b+(n?n(p):p)*m.v)+m.u}},vn=function(e){var t=10**((e+``).split(`.`)[1]||``).length;return function(n){var r=xe(Math.round(parseFloat(n)/e)*e*t);return(r-r%1)/t+(g(n)?0:ln(n))}},t=function(e,t){var n=C(e),r,i;return!n&&v(e)&&(r=n=e.radius||1e8,e.values?(e=mn(e.values),(i=!g(e[0]))&&(r*=r)):e=vn(e.increment)),sn(t,n?h(e)?function(t){return i=e(t),Math.abs(i-t)<=r?i:t}:function(t){for(var n=parseFloat(i?t.x:t),a=parseFloat(i?t.y:0),o=1e8,s=0,c=e.length,l,u;c--;)i?(l=e[c].x-n,u=e[c].y-a,l=l*l+u*u):l=Math.abs(e[c]-n),l<o&&(o=l,s=c);return s=!r||o<=r?e[s]:t,i||s===t||g(t)?s:s+ln(t)}:vn(e))},bn=function(e,t,n,r){return sn(C(e)?!t:n===!0?!!(n=0):!r,function(){return C(e)?e[~~(Math.random()*e.length)]:(n||=1e-5)&&(r=n<1?10**((n+``).length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*r)/r})},n=function(){for(var e=arguments.length,t=Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(e){return t.reduce(function(e,t){return t(e)},e)}},r=function(e,t){return function(n){return e(parseFloat(n))+(t||ln(n))}},Cn=function(e,t,n){return tr(e,t,0,1,n)},wn=function(e,t,n){return sn(n,function(n){return e[~~t(n)]})},Tn=function e(t,n,r){var i=n-t;return C(t)?wn(t,e(0,t.length),n):sn(r,function(e){return(i+(e-t)%i)%i+t})},En=function e(t,n,r){var i=n-t,a=i*2;return C(t)?wn(t,e(0,t.length-1),n):sn(r,function(e){return e=(a+(e-t)%a)%a||0,t+(e>i?a-e:e)})},er=function(e){return e.replace(w,function(e){var t=e.indexOf(`[`)+1,n=e.substring(t||7,t?e.indexOf(`]`):e.length-1).split(T);return bn(t?n:+n[0],t?0:+n[1],+n[2]||1e-5)})},tr=function(e,t,n,r,i){var a=t-e,o=r-n;return sn(i,function(t){return n+((t-e)/a*o||0)})},nr=function e(t,n,r,i){var a=isNaN(t+n)?0:function(e){return(1-e)*t+e*n};if(!a){var o=m(t),s={},c,l,u,d,f;if(r===!0&&(i=1)&&(r=null),o)t={p:t},n={p:n};else if(C(t)&&!C(n)){for(u=[],d=t.length,f=d-2,l=1;l<d;l++)u.push(e(t[l-1],t[l]));d--,a=function(e){e*=d;var t=Math.min(f,~~e);return u[t](e-t)},r=n}else i||(t=rt(C(t)?[]:{},t));if(!u){for(c in n)ui.call(s,t,c,`get`,n[c]);a=function(e){return ia(e,s)||(o?t.p:t)}}}return sn(r,a)},rr=function(e,t,n){var r=e.labels,i=1e8,a,o,s;for(a in r)(o=r[a]-t)<0==!!n&&o&&i>(o=Math.abs(o))&&(s=a,i=o);return s},ir=function(e,t,n){var r=e.vars,i=r[t],a=o,s=e._ctx,c,l,u;if(i)return c=r[t+`Params`],l=r.callbackScope||e,n&&ue.length&&Ce(),s&&(o=s),u=c?i.apply(l,c):i.call(l),o=a,u},ar=function(e){return ut(e),e.scrollTrigger&&e.scrollTrigger.kill(!!a),e.progress()<1&&ir(e,`onInterrupt`),e},or,sr=[],cr=function(e){if(e){if(e=!e.name&&e.default||e,b()||e.headless){var t=e.name,n=h(e),r=t&&!n&&e.init?function(){this._props=[]}:e,i={init:ae,render:ia,add:ui,kill:oa,modifier:aa,rawVars:0},a={targetTest:0,get:0,getSetter:ea,aliases:{},register:0};if(br(),e!==r){if(pe[t])return;tt(r,tt(at(e,i),a)),rt(r.prototype,rt(i,at(e,a))),pe[r.prop=t]=r,e.targetTest&&(ge.push(r),le[t]=1),t=(t===`css`?`CSS`:t.charAt(0).toUpperCase()+t.substr(1))+`Plugin`}ie(t,r),e.register&&e.register(Ca,r,la)}else sr.push(e)}},lr=255,ur={aqua:[0,lr,lr],lime:[0,lr,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,lr],navy:[0,0,128],white:[lr,lr,lr],olive:[128,128,0],yellow:[lr,lr,0],orange:[lr,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[lr,0,0],pink:[lr,192,203],cyan:[0,lr,lr],transparent:[lr,lr,lr,0]},dr=function(e,t,n){return((e+=e<0?1:e>1?-1:0)*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*lr+.5|0},fr=function(e,t,n){var r=e?g(e)?[e>>16,e>>8&lr,e&lr]:0:ur.black,i,a,o,s,c,l,u,d,f,p;if(!r){if(e.substr(-1)===`,`&&(e=e.substr(0,e.length-1)),ur[e])r=ur[e];else if(e.charAt(0)===`#`){if(e.length<6&&(i=e.charAt(1),a=e.charAt(2),o=e.charAt(3),e=`#`+i+i+a+a+o+o+(e.length===5?e.charAt(4)+e.charAt(4):``)),e.length===9)return r=parseInt(e.substr(1,6),16),[r>>16,r>>8&lr,r&lr,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),r=[e>>16,e>>8&lr,e&lr]}else if(e.substr(0,3)===`hsl`){if(r=p=e.match(E),!t)s=r[0]%360/360,c=r[1]/100,l=r[2]/100,a=l<=.5?l*(c+1):l+c-l*c,i=l*2-a,r.length>3&&(r[3]*=1),r[0]=dr(s+1/3,i,a),r[1]=dr(s,i,a),r[2]=dr(s-1/3,i,a);else if(~e.indexOf(`=`))return r=e.match(D),n&&r.length<4&&(r[3]=1),r}else r=e.match(E)||ur.transparent;r=r.map(Number)}return t&&!p&&(i=r[0]/lr,a=r[1]/lr,o=r[2]/lr,u=Math.max(i,a,o),d=Math.min(i,a,o),l=(u+d)/2,u===d?s=c=0:(f=u-d,c=l>.5?f/(2-u-d):f/(u+d),s=u===i?(a-o)/f+(a<o?6:0):u===a?(o-i)/f+2:(i-a)/f+4,s*=60),r[0]=~~(s+.5),r[1]=~~(c*100+.5),r[2]=~~(l*100+.5)),n&&r.length<4&&(r[3]=1),r},pr=function(e){var t=[],n=[],r=-1;return e.split(hr).forEach(function(e){var i=e.match(O)||[];t.push.apply(t,i),n.push(r+=i.length+1)}),t.c=n,t},mr=function(e,t,n){var r=``,i=(e+r).match(hr),a=t?`hsla(`:`rgba(`,o=0,s,c,l,u;if(!i)return e;if(i=i.map(function(e){return(e=fr(e,t,1))&&a+(t?e[0]+`,`+e[1]+`%,`+e[2]+`%,`+e[3]:e.join(`,`))+`)`}),n&&(l=pr(e),(s=n.c).join(r)!==l.c.join(r)))for(c=e.replace(hr,`1`).split(O),u=c.length-1;o<u;o++)r+=c[o]+(~s.indexOf(o)?i.shift()||a+`0,0,0,0)`:(l.length?l:i.length?i:n).shift());if(!c)for(c=e.split(hr),u=c.length-1;o<u;o++)r+=c[o]+i[o];return r+c[u]},hr=function(){var e=`(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b`,t;for(t in ur)e+=`|`+t+`\\b`;return RegExp(e+`)`,`gi`)}(),gr=/hsl[a]?\(/,_r=function(e){var t=e.join(` `),n;if(hr.lastIndex=0,hr.test(t))return n=gr.test(t),e[1]=mr(e[1],n),e[0]=mr(e[0],n,pr(e[1])),!0},vr,yr=function(){var e=Date.now,t=500,n=33,r=e(),i=r,a=1e3/240,o=a,s=[],c,l,u,d,f,p,m=function u(m){var h=e()-i,g=m===!0,_,v,y,b;if((h>t||h<0)&&(r+=h-n),i+=h,y=i-r,((_=y-o)>0||g)&&(b=++d.frame,f=y-d.time*1e3,d.time=y/=1e3,o+=_+(_>=a?0:a-_),v=1),g||(c=l(u)),v)for(p=0;p<s.length;p++)s[p](y,f,b,m)};return d={time:0,frame:0,tick:function(){m(!0)},deltaRatio:function(e){return f/(1e3/(e||60))},wake:function(){R&&(!F&&b()&&(P=F=window,I=P.document||{},L.gsap=Ca,(P.gsapVersions||(P.gsapVersions=[])).push(Ca.version),te(ee||P.GreenSockGlobals||!P.gsap&&P||{}),sr.forEach(cr)),u=typeof requestAnimationFrame<`u`&&requestAnimationFrame,c&&d.sleep(),l=u||function(e){return setTimeout(e,o-d.time*1e3+1|0)},vr=1,m(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(c),vr=0,l=ae},lagSmoothing:function(e,r){t=e||1/0,n=Math.min(r||33,t)},fps:function(e){a=1e3/(e||240),o=d.time*1e3+a},add:function(e,t,n){var r=t?function(t,n,i,a){e(t,n,i,a),d.remove(r)}:e;return d.remove(e),s[n?`unshift`:`push`](r),br(),r},remove:function(e,t){~(t=s.indexOf(e))&&s.splice(t,1)&&p>=t&&p--},_listeners:s}}(),br=function(){return!vr&&yr.wake()},xr={},Sr=/^[\d.\-M][\d.\-,\s]/,Cr=/["']/g,wr=function(e){for(var t={},n=e.substr(1,e.length-3).split(`:`),r=n[0],i=1,a=n.length,o,s,c;i<a;i++)s=n[i],o=i===a-1?s.length:s.lastIndexOf(`,`),c=s.substr(0,o),t[r]=isNaN(c)?c.replace(Cr,``).trim():+c,r=s.substr(o+1).trim();return t},Tr=function(e){var t=e.indexOf(`(`)+1,n=e.indexOf(`)`),r=e.indexOf(`(`,t);return e.substring(t,~r&&r<n?e.indexOf(`)`,n+1):n)},Er=function(e){var t=(e+``).split(`(`),n=xr[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf(`{`)?[wr(t[1])]:Tr(e).split(`,`).map(Ee)):xr._CE&&Sr.test(e)?xr._CE(``,e):n},ei=function(e){return function(t){return 1-e(1-t)}},ti=function(e,t){return e&&(h(e)?e:xr[e]||Er(e))||t},ni=function(e,t,n,r){n===void 0&&(n=function(e){return 1-t(1-e)}),r===void 0&&(r=function(e){return e<.5?t(e*2)/2:1-t((1-e)*2)/2});var i={easeIn:t,easeOut:n,easeInOut:r},a;return be(e,function(e){for(var t in xr[e]=L[e]=i,xr[a=e.toLowerCase()]=n,i)xr[a+(t===`easeIn`?`.in`:t===`easeOut`?`.out`:`.inOut`)]=xr[e+`.`+t]=i[t]}),i},ri=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},ii=function e(t,n,r){var i=n>=1?n:1,a=(r||(t?.3:.45))/(n<1?n:1),o=a/c*(Math.asin(1/i)||0),s=function(e){return e===1?1:i*2**(-10*e)*p((e-o)*a)+1},l=t===`out`?s:t===`in`?function(e){return 1-s(1-e)}:ri(s);return a=c/a,l.config=function(n,r){return e(t,n,r)},l},ai=function e(t,n){n===void 0&&(n=1.70158);var r=function(e){return e?--e*e*((n+1)*e+n)+1:0},i=t===`out`?r:t===`in`?function(e){return 1-r(1-e)}:ri(r);return i.config=function(n){return e(t,n)},i};be(`Linear,Quad,Cubic,Quart,Quint,Strong`,function(e,t){var n=t<5?t+1:t;ni(e+`,Power`+(n-1),t?function(e){return e**+n}:function(e){return e},function(e){return 1-(1-e)**n},function(e){return e<.5?(e*2)**n/2:1-((1-e)*2)**n/2})}),xr.Linear.easeNone=xr.none=xr.Linear.easeIn,ni(`Elastic`,ii(`in`),ii(`out`),ii()),(function(e,t){var n=1/t,r=2*n,i=2.5*n,a=function(a){return a<n?e*a*a:a<r?e*(a-1.5/t)**2+.75:a<i?e*(a-=2.25/t)*a+.9375:e*(a-2.625/t)**2+.984375};ni(`Bounce`,function(e){return 1-a(1-e)},a)})(7.5625,2.75),ni(`Expo`,function(e){return 2**(10*(e-1))*e+e*e*e*e*e*e*(1-e)}),ni(`Circ`,function(e){return-(d(1-e*e)-1)}),ni(`Sine`,function(e){return e===1?1:-f(e*l)+1}),ni(`Back`,ai(`in`),ai(`out`),ai()),xr.SteppedEase=xr.steps=L.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,r=e+ +!t,i=+!!t,a=1-s;return function(e){return((r*cn(0,a,e)|0)+i)*n}}},Sn.ease=xr[`quad.out`],be(`onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt`,function(e){return _e+=e+`,`+e+`Params,`});var oi=function(e,t){this.id=u++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:z,this.set=t?t.getSetter:ea},si=/*#__PURE__*/ function(){function e(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,tn(this,+e.duration,1,1),this.data=e.data,o&&(this._ctx=o,o.data.push(this)),vr||yr.wake()}var t=e.prototype;return t.delay=function(e){return e||e===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+e-this._delay),this._delay=e,this):this._delay},t.duration=function(e){return arguments.length?this.totalDuration(this._repeat>0?e+(e+this._rDelay)*this._repeat:e):this.totalDuration()&&this._dur},t.totalDuration=function(e){return arguments.length?(this._dirty=0,tn(this,this._repeat<0?e:(e-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(e,t){if(br(),!arguments.length)return this._tTime;var n=this._dp;if(n&&n.smoothChildTiming&&this._ts){for(yt(this,e),!n._dp||n.parent||bt(n,this);n&&n.parent;)n.parent._time!==n._start+(n._ts>=0?n._tTime/n._ts:(n.totalDuration()-n._tTime)/-n._ts)&&n.totalTime(n._tTime,!0),n=n.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&e<this._tDur||this._ts<0&&e>0||!this._tDur&&!e)&&xt(this._dp,this,this._start-this._delay)}return(this._tTime!==e||!this._dur&&!t||this._initted&&Math.abs(this._zTime)===s||!this._initted&&this._dur&&e||!e&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=e),Te(this,e,t)),this},t.time=function(e,t){return arguments.length?this.totalTime(Math.min(this.totalDuration(),e+ht(this))%(this._dur+this._rDelay)||(e?this._dur:0),t):this._time},t.totalProgress=function(e,t){return arguments.length?this.totalTime(this.totalDuration()*e,t):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(e,t){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-e:e)+ht(this),t):this.duration()?Math.min(1,this._time/this._dur):+(this.rawTime()>0)},t.iteration=function(e,t){var n=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(e-1)*n,t):this._repeat?gt(this._tTime,n)+1:1},t.timeScale=function(e,t){if(!arguments.length)return this._rts===-s?0:this._rts;if(this._rts===e)return this;var n=this.parent&&this._ts?_t(this.parent._time,this):this._tTime,r=this._rts<0;this._rts=+e||0,this._ts=this._ps||e===-s?0:this._rts;var i=this.totalDuration();return(r!==this._rts<0||n>0&&n<i)&&this.totalTime(cn(-Math.abs(this._delay),i,n),t!==!1),vt(this),ft(this)},t.paused=function(e){if(!arguments.length)return this._ps;if(this._ps!==e){if(this._ps=e,e)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{br(),this._ts=this._rts;var t=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,n=this.progress()===1&&Math.abs(this._zTime)!==s,r;if(n)for(this._tTime-=s,r=this._first;r;){if(!r._dur&&r._zTime<0&&r._ts&&r._start<=t+s){n=!1;break}r=r._next}this.totalTime(t,n)}}return this},t.startTime=function(e){if(arguments.length){this._start=xe(e);var t=this.parent||this._dp;return t&&(t._sort||!this.parent)&&xt(t,this,this._start-this._delay),this}return this._start},t.endTime=function(e){return this._start+(y(e)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(e){var t=this.parent||this._dp;return t?e&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?_t(t.rawTime(e),this):this._tTime:this._tTime},t.revert=function(e){e===void 0&&(e=ce);var t=a;return a=e,we(this)&&(this.timeline&&this.timeline.revert(e),this.totalTime(-.01,e.suppressEvents)),this.data!==`nested`&&e.kill!==!1&&this.kill(),a=t,this},t.globalTime=function(e){for(var t=this,n=arguments.length?e:t.rawTime();t;)n=t._start+n/(Math.abs(t._ts)||1),t=t._dp;return!this.parent&&this._sat?this._sat.globalTime(e):n},t.repeat=function(e){return arguments.length?(this._repeat=e===1/0?-2:e,nn(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(e){if(arguments.length){var t=this._time;return this._rDelay=e,nn(this),t?this.time(t):this}return this._rDelay},t.yoyo=function(e){return arguments.length?(this._yoyo=e,this):this._yoyo},t.seek=function(e,t){return this.totalTime(an(this,e),y(t))},t.restart=function(e,t){return this.play().totalTime(e?-this._delay:0,y(t)),this._dur||(this._zTime=-s),this},t.play=function(e,t){return e!=null&&this.seek(e,t),this.reversed(!1).paused(!1)},t.reverse=function(e,t){return e!=null&&this.seek(e||this.totalDuration(),t),this.reversed(!0).paused(!1)},t.pause=function(e,t){return e!=null&&this.seek(e,t),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(e){return arguments.length?(!!e!==this.reversed()&&this.timeScale(-this._rts||(e?-s:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-s,this},t.isActive=function(){var e=this.parent||this._dp,t=this._start,n;return!!(!e||this._ts&&this._initted&&e.isActive()&&(n=e.rawTime(!0))>=t&&n<this.endTime(!0)-s)},t.eventCallback=function(e,t,n){var r=this.vars;return arguments.length>1?(t?(r[e]=t,n&&(r[e+`Params`]=n),e===`onUpdate`&&(this._onUpdate=t)):delete r[e],this):r[e]},t.then=function(e){var t=this,n=t._prom;return new Promise(function(r){var i=h(e)?e:et,a=function(){var e=t.then;t.then=null,n&&n(),h(i)&&(i=i(t))&&(i.then||i===t)&&(t.then=e),r(i),t.then=e};t._initted&&t.totalProgress()===1&&t._ts>=0||!t._tTime&&t._ts<0?a():t._prom=a})},t.kill=function(){ar(this)},e}();tt(si.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-s,_prom:0,_ps:!1,_rts:1});var ci=/*#__PURE__*/ function(e){yn(t,e);function t(t,n){var r;return t===void 0&&(t={}),r=e.call(this,t)||this,r.labels={},r.smoothChildTiming=!!t.smoothChildTiming,r.autoRemoveChildren=!!t.autoRemoveChildren,r._sort=y(t.sortChildren),N&&xt(t.parent||N,un(r),n),t.reversed&&r.reverse(),t.paused&&r.paused(!0),t.scrollTrigger&&St(un(r),t.scrollTrigger),r}var n=t.prototype;return n.to=function(e,t,n){return on(0,arguments,this),this},n.from=function(e,t,n){return on(1,arguments,this),this},n.fromTo=function(e,t,n,r){return on(2,arguments,this),this},n.set=function(e,t,n){return t.duration=0,t.parent=this,ot(t).repeatDelay||(t.repeat=0),t.immediateRender=!!t.immediateRender,new Si(e,t,an(this,n),1),this},n.call=function(e,t,n){return xt(this,Si.delayedCall(0,e,t),n)},n.staggerTo=function(e,t,n,r,i,a,o){return n.duration=t,n.stagger=n.stagger||r,n.onComplete=a,n.onCompleteParams=o,n.parent=this,new Si(e,n,an(this,i)),this},n.staggerFrom=function(e,t,n,r,i,a,o){return n.runBackwards=1,ot(n).immediateRender=y(n.immediateRender),this.staggerTo(e,t,n,r,i,a,o)},n.staggerFromTo=function(e,t,n,r,i,a,o,s){return r.startAt=n,ot(r).immediateRender=y(r.immediateRender),this.staggerTo(e,t,r,i,a,o,s)},n.render=function(e,t,n){var r=this._time,i=this._dirty?this.totalDuration():this._tDur,o=this._dur,c=e<=0?0:xe(e),l=this._zTime<0!=e<0&&(this._initted||!o),u,d,f,p,m,h,g,_,v,y,b,x;if(this!==N&&c>i&&e>=0&&(c=i),c!==this._tTime||n||l){if(r!==this._time&&o&&(c+=this._time-r,e+=this._time-r),u=c,v=this._start,_=this._ts,h=!_,l&&(o||(r=this._zTime),e||!t)&&(this._zTime=e),this._repeat){if(b=this._yoyo,m=o+this._rDelay,this._repeat<-1&&e<0)return this.totalTime(m*100+e,t,n);if(u=xe(c%m),c===i?(p=this._repeat,u=o):(y=xe(c/m),(p=~~y)&&p===y&&(u=o,p--),u>o&&(u=o)),y=gt(this._tTime,m),!r&&this._tTime&&y!==p&&this._tTime-y*m-this._dur<=0&&(y=p),b&&p&1&&(u=o-u,x=1),p!==y&&!this._lock){var S=b&&y&1,C=S===(b&&p&1);if(p<y&&(S=!S),r=S?0:c%o?o:c,this._lock=1,this.render(r||(x?0:xe(p*m)),t,!o)._lock=0,this._tTime=c,!t&&this.parent&&ir(this,`onRepeat`),this.vars.repeatRefresh&&!x&&(this.invalidate()._lock=1,y=p),r&&r!==this._time||h!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act||(o=this._dur,i=this._tDur,C&&(this._lock=2,r=S?o:-1e-4,this.render(r,!0),this.vars.repeatRefresh&&!x&&this.invalidate()),this._lock=0,!this._ts&&!h))return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(g=en(this,xe(r),xe(u)))&&(c-=u-(u=g._start)),this._tTime=c,this._time=u,this._act=!!_,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=e,r=0),!r&&c&&o&&!t&&!y&&(ir(this,`onStart`),this._tTime!==c))return this;if(u>=r&&e>=0)for(d=this._first;d;){if(f=d._next,(d._act||u>=d._start)&&d._ts&&g!==d){if(d.parent!==this)return this.render(e,t,n);if(d.render(d._ts>0?(u-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(u-d._start)*d._ts,t,n),u!==this._time||!this._ts&&!h){g=0,f&&(c+=this._zTime=-s);break}}d=f}else{d=this._last;for(var w=e<0?e:u;d;){if(f=d._prev,(d._act||w<=d._end)&&d._ts&&g!==d){if(d.parent!==this)return this.render(e,t,n);if(d.render(d._ts>0?(w-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(w-d._start)*d._ts,t,n||a&&we(d)),u!==this._time||!this._ts&&!h){g=0,f&&(c+=this._zTime=w?-s:s);break}}d=f}}if(g&&!t&&(this.pause(),g.render(u>=r?0:-s)._zTime=u>=r?1:-1,this._ts))return this._start=v,vt(this),this.render(e,t,n);this._onUpdate&&!t&&ir(this,`onUpdate`,!0),(c===i&&this._tTime>=this.totalDuration()||!c&&r)&&(v!==this._start&&Math.abs(_)===Math.abs(this._ts)||this._lock||((e||!o)&&(c===i&&this._ts>0||!c&&this._ts<0)&&ut(this,1),t||e<0&&!r||!c&&!r&&i||(ir(this,c===i&&e>=0?`onComplete`:`onReverseComplete`,!0),this._prom&&!(c<i&&this.timeScale()>0)&&this._prom())))}return this},n.add=function(e,t){var n=this;if(g(t)||(t=an(this,t,e)),!(e instanceof si)){if(C(e))return e.forEach(function(e){return n.add(e,t)}),this;if(m(e))return this.addLabel(e,t);if(h(e))e=Si.delayedCall(0,e);else return this}return this===e?this:xt(this,e,t)},n.getChildren=function(e,t,n,r){e===void 0&&(e=!0),t===void 0&&(t=!0),n===void 0&&(n=!0),r===void 0&&(r=-1e8);for(var i=[],a=this._first;a;)a._start>=r&&(a instanceof Si?t&&i.push(a):(n&&i.push(a),e&&i.push.apply(i,a.getChildren(!0,t,n)))),a=a._next;return i},n.getById=function(e){for(var t=this.getChildren(1,1,1),n=t.length;n--;)if(t[n].vars.id===e)return t[n]},n.remove=function(e){return m(e)?this.removeLabel(e):h(e)?this.killTweensOf(e):(e.parent===this&&lt(this,e),e===this._recent&&(this._recent=this._last),dt(this))},n.totalTime=function(t,n){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=xe(yr.time-(this._ts>0?t/this._ts:(this.totalDuration()-t)/-this._ts))),e.prototype.totalTime.call(this,t,n),this._forcing=0,this):this._tTime},n.addLabel=function(e,t){return this.labels[e]=an(this,t),this},n.removeLabel=function(e){return delete this.labels[e],this},n.addPause=function(e,t,n){var r=Si.delayedCall(0,t||ae,n);return r.data=`isPause`,this._hasPause=1,xt(this,r,an(this,e))},n.removePause=function(e){var t=this._first;for(e=an(this,e);t;)t._start===e&&t.data===`isPause`&&ut(t),t=t._next},n.killTweensOf=function(e,t,n){for(var r=this.getTweensOf(e,n),i=r.length;i--;)pi!==r[i]&&r[i].kill(e,t);return this},n.getTweensOf=function(e,t){for(var n=[],r=mn(e),i=this._first,a=g(t),o;i;)i instanceof Si?Se(i._targets,r)&&(a?(!pi||i._initted&&i._ts)&&i.globalTime(0)<=t&&i.globalTime(i.totalDuration())>t:!t||i.isActive())&&n.push(i):(o=i.getTweensOf(r,t)).length&&n.push.apply(n,o),i=i._next;return n},n.tweenTo=function(e,t){t||={};var n=this,r=an(n,e),i=t,a=i.startAt,o=i.onStart,c=i.onStartParams,l=i.immediateRender,u,d=Si.to(n,tt({ease:t.ease||`none`,lazy:!1,immediateRender:!1,time:r,overwrite:`auto`,duration:t.duration||Math.abs((r-(a&&`time`in a?a.time:n._time))/n.timeScale())||s,onStart:function(){if(n.pause(),!u){var e=t.duration||Math.abs((r-(a&&`time`in a?a.time:n._time))/n.timeScale());d._dur!==e&&tn(d,e,0,1).render(d._time,!0,!0),u=1}o&&o.apply(d,c||[])}},t));return l?d.render(0):d},n.tweenFromTo=function(e,t,n){return this.tweenTo(t,tt({startAt:{time:an(this,e)}},n))},n.recent=function(){return this._recent},n.nextLabel=function(e){return e===void 0&&(e=this._time),rr(this,an(this,e))},n.previousLabel=function(e){return e===void 0&&(e=this._time),rr(this,an(this,e),1)},n.currentLabel=function(e){return arguments.length?this.seek(e,!0):this.previousLabel(this._time+s)},n.shiftChildren=function(e,t,n){n===void 0&&(n=0);var r=this._first,i=this.labels,a;for(e=xe(e);r;)r._start>=n&&(r._start+=e,r._end+=e),r=r._next;if(t)for(a in i)i[a]>=n&&(i[a]+=e);return dt(this)},n.invalidate=function(t){var n=this._first;for(this._lock=0;n;)n.invalidate(t),n=n._next;return e.prototype.invalidate.call(this,t)},n.clear=function(e){e===void 0&&(e=!0);for(var t=this._first,n;t;)n=t._next,this.remove(t),t=n;return this._dp&&(this._time=this._tTime=this._pTime=0),e&&(this.labels={}),dt(this)},n.totalDuration=function(e){var t=0,n=this,r=n._last,i=1e8,a,o,s;if(arguments.length)return n.timeScale((n._repeat<0?n.duration():n.totalDuration())/(n.reversed()?-e:e));if(n._dirty){for(s=n.parent;r;)a=r._prev,r._dirty&&r.totalDuration(),(o=r._start)>i&&n._sort&&r._ts&&!n._lock?(n._lock=1,xt(n,r,o-r._delay,1)._lock=0):i=o,o<0&&r._ts&&(t-=o,(!s&&!n._dp||s&&s.smoothChildTiming)&&(n._start+=xe(o/n._ts),n._time-=o,n._tTime-=o),n.shiftChildren(-o,!1,-1/0),i=0),r._end>t&&r._ts&&(t=r._end),r=a;tn(n,n===N&&n._time>t?n._time:t,1,1),n._dirty=0}return n._tDur},t.updateRoot=function(e){if(N._ts&&(Te(N,_t(e,N)),fe=yr.frame),yr.frame>=he){he+=xn.autoSleep||120;var t=N._first;if((!t||!t._ts)&&xn.autoSleep&&yr._listeners.length<2){for(;t&&!t._ts;)t=t._next;t||yr.sleep()}}},t}(si);tt(ci.prototype,{_lock:0,_hasPause:0,_forcing:0});var li=function(e,t,n,r,i,a,o){var s=new la(this._pt,e,t,0,1,ra,null,i),c=0,l=0,u,d,f,p,m,h,g,_;for(s.b=n,s.e=r,n+=``,r+=``,(g=~r.indexOf(`random(`))&&(r=er(r)),a&&(_=[n,r],a(_,e,t),n=_[0],r=_[1]),d=n.match(k)||[];u=k.exec(r);)p=u[0],m=r.substring(c,u.index),f?f=(f+1)%5:m.substr(-5)===`rgba(`&&(f=1),p!==d[l++]&&(h=parseFloat(d[l-1])||0,s._pt={_next:s._pt,p:m||l===1?m:`,`,s:h,c:p.charAt(1)===`=`?V(h,p)-h:parseFloat(p)-h,m:f&&f<4?Math.round:0},c=k.lastIndex);return s.c=c<r.length?r.substring(c,r.length):``,s.fp=o,(A.test(r)||g)&&(s.e=0),this._pt=s,s},ui=function(e,t,n,r,i,a,o,s,c,l){h(r)&&(r=r(i||0,e,a));var u=e[t],d=n===`get`?h(u)?c?e[t.indexOf(`set`)||!h(e[`get`+t.substr(3)])?t:`get`+t.substr(3)](c):e[t]():u:n,f=h(u)?c?Ti:wi:Ci,p;if(m(r)&&(~r.indexOf(`random(`)&&(r=er(r)),r.charAt(1)===`=`&&((p=V(d,r)+(ln(d)||0))||p===0)&&(r=p)),!l||d!==r||mi)return!isNaN(d*r)&&r!==``?(p=new la(this._pt,e,t,+d||0,r-(d||0),typeof u==`boolean`?na:ta,0,f),c&&(p.fp=c),o&&p.modifier(o,this,e),this._pt=p):(!u&&!(t in e)&&ne(t,r),li.call(this,e,t,d,r,f,s||xn.stringFilter,c))},di=function(e,t,n,r,i){if(h(e)&&(e=yi(e,i,t,n,r)),!v(e)||e.style&&e.nodeType||C(e)||S(e))return m(e)?yi(e,i,t,n,r):e;var a={},o;for(o in e)a[o]=yi(e[o],i,t,n,r);return a},fi=function(e,t,n,r,i,a){var o,s,c,l;if(pe[e]&&(o=new pe[e]).init(i,o.rawVars?t[e]:di(t[e],r,i,a,n),n,r,a)!==!1&&(n._pt=s=new la(n._pt,i,e,0,1,o.render,o,0,o.priority),n!==or))for(c=n._ptLookup[n._targets.indexOf(i)],l=o._props.length;l--;)c[o._props[l]]=s;return o},pi,mi,hi=function e(t,n,r){var o=t.vars,c=o.ease,l=o.startAt,u=o.immediateRender,d=o.lazy,f=o.onUpdate,p=o.runBackwards,m=o.yoyoEase,h=o.keyframes,g=o.autoRevert,_=t._dur,v=t._startAt,b=t._targets,x=t.parent,S=x&&x.data===`nested`?x.vars.targets:b,C=t._overwrite===`auto`&&!i,w=t.timeline,T=o.easeReverse||m,E,D,O,k,A,j,M,P,F,I,L,ee,R;if(!w||h&&c||(c=`none`),t._ease=ti(c,Sn.ease),t._rEase=T&&(ti(T)||t._ease),t._from=!w&&!!o.runBackwards,t._from&&(t.ratio=1),!w||h&&!o.stagger){if(P=b[0]?ye(b[0]).harness:0,ee=P&&o[P.prop],E=at(o,le),v&&(v._zTime<0&&v.progress(1),n<0&&p&&u&&!g?v.render(-1,!0):v.revert(p&&_?se:oe),v._lazy=0),l){if(ut(t._startAt=Si.set(b,tt({data:`isStart`,overwrite:!1,parent:x,immediateRender:!0,lazy:!v&&y(d),startAt:null,delay:0,onUpdate:f&&function(){return ir(t,`onUpdate`)},stagger:0},l))),t._startAt._dp=0,t._startAt._sat=t,n<0&&(a||!u&&!g)&&t._startAt.revert(se),u&&_&&n<=0&&r<=0){n&&(t._zTime=n);return}}else if(p&&_&&!v){if(n&&(u=!1),O=tt({overwrite:!1,data:`isFromStart`,lazy:u&&!v&&y(d),immediateRender:u,stagger:0,parent:x},E),ee&&(O[P.prop]=ee),ut(t._startAt=Si.set(b,O)),t._startAt._dp=0,t._startAt._sat=t,n<0&&(a?t._startAt.revert(se):t._startAt.render(-1,!0)),t._zTime=n,!u)e(t._startAt,s,s);else if(!n)return}for(t._pt=t._ptCache=0,d=_&&y(d)||d&&!_,D=0;D<b.length;D++){if(A=b[D],M=A._gsap||ve(b)[D]._gsap,t._ptLookup[D]=I={},de[M.id]&&ue.length&&Ce(),L=S===b?D:S.indexOf(A),P&&(F=new P).init(A,ee||E,t,L,S)!==!1&&(t._pt=k=new la(t._pt,A,F.name,0,1,F.render,F,0,F.priority),F._props.forEach(function(e){I[e]=k}),F.priority&&(j=1)),!P||ee)for(O in E)pe[O]&&(F=fi(O,E,t,L,A,S))?F.priority&&(j=1):I[O]=k=ui.call(t,A,O,`get`,E[O],L,S,0,o.stringFilter);t._op&&t._op[D]&&t.kill(A,t._op[D]),C&&t._pt&&(pi=t,N.killTweensOf(A,I,t.globalTime(n)),R=!t.parent,pi=0),t._pt&&d&&(de[M.id]=1)}j&&ca(t),t._onInit&&t._onInit(t)}t._onUpdate=f,t._initted=(!t._op||t._pt)&&!R,h&&n<=0&&w.render(1e8,!0,!0)},gi=function(e,t,n,r,i,a,o,s){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],l,u,d,f;if(!c)for(c=e._ptCache[t]=[],d=e._ptLookup,f=e._targets.length;f--;){if((l=d[f][t])&&l.d&&l.d._pt)for(l=l.d._pt;l&&l.p!==t&&l.fp!==t;)l=l._next;if(!l)return mi=1,e.vars[t]=`+=0`,hi(e,o),mi=0,s?re(t+` not eligible for reset. Try splitting into individual properties`):1;c.push(l)}for(f=c.length;f--;)u=c[f],l=u._pt||u,l.s=(r||r===0)&&!i?r:l.s+(r||0)+a*l.c,l.c=n-l.s,u.e&&(u.e=B(n)+ln(u.e)),u.b&&(u.b=l.s+ln(u.b))},_i=function(e,t){var n=e[0]?ye(e[0]).harness:0,r=n&&n.aliases,i,a,o,s;if(!r)return t;for(a in i=rt({},t),r)if(a in i)for(s=r[a].split(`,`),o=s.length;o--;)i[s[o]]=i[a];return i},vi=function(e,t,n,r){var i=t.ease||r||`power1.inOut`,a,o;if(C(t))o=n[e]||(n[e]=[]),t.forEach(function(e,n){return o.push({t:n/(t.length-1)*100,v:e,e:i})});else for(a in t)o=n[a]||(n[a]=[]),a===`ease`||o.push({t:parseFloat(e),v:t[a],e:i})},yi=function(e,t,n,r,i){return h(e)?e.call(t,n,r,i):m(e)&&~e.indexOf(`random(`)?er(e):e},bi=_e+`repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert`,xi={};be(bi+`,id,stagger,delay,duration,paused,scrollTrigger`,function(e){return xi[e]=1}),bi=bi.split(`,`);var Si=/*#__PURE__*/ function(e){yn(t,e);function t(t,n,r,a){var o;typeof n==`number`&&(r.duration=n,n=r,r=null),o=e.call(this,a?n:ot(n))||this;var c=o.vars,l=c.duration,u=c.delay,d=c.immediateRender,f=c.stagger,p=c.overwrite,m=c.keyframes,h=c.defaults,_=c.scrollTrigger,b=n.parent||N,w=(C(t)||S(t)?g(t[0]):`length`in n)?[t]:mn(t),T,E,D,O,k,A,j,M;if(o._targets=w.length?ve(w):re(`GSAP target `+t+` not found. https://gsap.com`,!xn.nullTargetWarn)||[],o._ptLookup=[],o._overwrite=p,m||f||x(l)||x(u)){n=o.vars;var P=n.easeReverse||n.yoyoEase;if((T=o.timeline=new ci({data:`nested`,defaults:h||{},targets:b&&b.data===`nested`?b.vars.targets:w})).kill(),T.parent=T._dp=un(o),T._start=0,f||x(l)||x(u)){if(O=w.length,j=f&&_n(f),v(f))for(k in f)~bi.indexOf(k)&&(M||={},M[k]=f[k]);for(E=0;E<O;E++)D=at(n,xi),D.stagger=0,P&&(D.easeReverse=P),M&&rt(D,M),A=w[E],D.duration=+yi(l,un(o),E,A,w),D.delay=(+yi(u,un(o),E,A,w)||0)-o._delay,!f&&O===1&&D.delay&&(o._delay=u=D.delay,o._start+=u,D.delay=0),T.to(A,D,j?j(E,A,w):0),T._ease=xr.none;T.duration()?l=u=0:o.timeline=0}else if(m){ot(tt(T.vars.defaults,{ease:`none`})),T._ease=ti(m.ease||n.ease||`none`);var F=0,I,L,ee;if(C(m))m.forEach(function(e){return T.to(w,e,`>`)}),T.duration();else{for(k in D={},m)k===`ease`||k===`easeEach`||vi(k,m[k],D,m.easeEach);for(k in D)for(I=D[k].sort(function(e,t){return e.t-t.t}),E=F=0;E<I.length;E++)L=I[E],ee={ease:L.e,duration:(L.t-(E?I[E-1].t:0))/100*l},ee[k]=L.v,T.to(w,ee,F),F+=ee.duration;T.duration()<l&&T.to({},{duration:l-T.duration()})}}l||o.duration(l=T.duration())}else o.timeline=0;return p===!0&&!i&&(pi=un(o),N.killTweensOf(w),pi=0),xt(b,un(o),r),n.reversed&&o.reverse(),n.paused&&o.paused(!0),(d||!l&&!m&&o._start===xe(b._time)&&y(d)&&mt(un(o))&&b.data!==`nested`)&&(o._tTime=-s,o.render(Math.max(0,-u)||0)),_&&St(un(o),_),o}var n=t.prototype;return n.render=function(e,t,n){var r=this._time,i=this._tDur,a=this._dur,o=e<0,c=e>i-s&&!o?i:e<s?0:e,l,u,d,f,p,m,h,g;if(!a)Et(this,e,t,n);else if(c!==this._tTime||!e||n||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==o||this._lazy){if(l=c,g=this.timeline,this._repeat){if(f=a+this._rDelay,this._repeat<-1&&o)return this.totalTime(f*100+e,t,n);if(l=xe(c%f),c===i?(d=this._repeat,l=a):(p=xe(c/f),(d=~~p)&&d===p?(l=a,d--):l>a&&(l=a)),(m=this._yoyo&&d&1)&&(l=a-l),p=gt(this._tTime,f),l===r&&!n&&this._initted&&d===p)return this._tTime=c,this;d!==p&&this.vars.repeatRefresh&&!m&&!this._lock&&l!==f&&this._initted&&(this._lock=n=1,this.render(xe(f*d),!0).invalidate()._lock=0)}if(!this._initted){if(Ct(this,o?e:l,n,t,c))return this._tTime=0,this;if(r!==this._time&&!(n&&this.vars.repeatRefresh&&d!==p))return this;if(a!==this._dur)return this.render(e,t,n)}if(this._rEase){var _=l<r;if(_!==this._inv){var v=_?r:a-r;this._inv=_,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=r,this._invRecip=v?(_?-1:1)/v:0,this._invScale=_?-this.ratio:1-this.ratio,this._invEase=_?this._rEase:this._ease}this.ratio=h=this._invRatio+this._invScale*this._invEase((l-this._invTime)*this._invRecip)}else this.ratio=h=this._ease(l/a);if(this._from&&(this.ratio=h=1-h),this._tTime=c,this._time=l,!this._act&&this._ts&&(this._act=1,this._lazy=0),!r&&c&&!t&&!p&&(ir(this,`onStart`),this._tTime!==c))return this;for(u=this._pt;u;)u.r(h,u.d),u=u._next;g&&g.render(e<0?e:g._dur*g._ease(l/this._dur),t,n)||this._startAt&&(this._zTime=e),this._onUpdate&&!t&&(o&&pt(this,e,t,n),ir(this,`onUpdate`)),this._repeat&&d!==p&&this.vars.onRepeat&&!t&&this.parent&&ir(this,`onRepeat`),c!==this._tDur&&c||this._tTime!==c||(o&&!this._onUpdate&&pt(this,e,!0,!0),(e||!a)&&(c===this._tDur&&this._ts>0||!c&&this._ts<0)&&ut(this,1),!t&&(!o||r)&&(c||r||m)&&(ir(this,c===i?`onComplete`:`onReverseComplete`,!0),this._prom&&!(c<i&&this.timeScale()>0)&&this._prom()))}return this},n.targets=function(){return this._targets},n.invalidate=function(t){return t&&this.vars.runBackwards||(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(t),e.prototype.invalidate.call(this,t)},n.resetTo=function(e,t,n,r,i){vr||yr.wake(),this._ts||this.play();var a=Math.min(this._dur,(this._dp._time-this._start)*this._ts),o;return this._initted||hi(this,a),o=this._ease(a/this._dur),gi(this,e,t,n,r,o,a,i)?this.resetTo(e,t,n,r,1):(yt(this,0),this.parent||ct(this._dp,this,`_first`,`_last`,this._dp._sort?`_start`:0),this.render(0))},n.kill=function(e,t){if(t===void 0&&(t=`all`),!e&&(!t||t===`all`))return this._lazy=this._pt=0,this.parent?ar(this):this.scrollTrigger&&this.scrollTrigger.kill(!!a),this;if(this.timeline){var n=this.timeline.totalDuration();return this.timeline.killTweensOf(e,t,pi&&pi.vars.overwrite!==!0)._first||ar(this),this.parent&&n!==this.timeline.totalDuration()&&tn(this,this._dur*this.timeline._tDur/n,0,1),this}var r=this._targets,i=e?mn(e):r,o=this._ptLookup,s=this._pt,c,l,u,d,f,p,h;if((!t||t===`all`)&&st(r,i))return t===`all`&&(this._pt=0),ar(this);for(c=this._op=this._op||[],t!==`all`&&(m(t)&&(f={},be(t,function(e){return f[e]=1}),t=f),t=_i(r,t)),h=r.length;h--;)if(~i.indexOf(r[h]))for(f in l=o[h],t===`all`?(c[h]=t,d=l,u={}):(u=c[h]=c[h]||{},d=t),d)(p=l&&l[f])&&(`kill`in p.d&&p.d.kill(f)!==!0||lt(this,p,`_pt`),delete l[f]),u!==`all`&&(u[f]=1);return this._initted&&!this._pt&&s&&ar(this),this},t.to=function(e,n){return new t(e,n,arguments[2])},t.from=function(e,t){return on(1,arguments)},t.delayedCall=function(e,n,r,i){return new t(n,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:e,onComplete:n,onReverseComplete:n,onCompleteParams:r,onReverseCompleteParams:r,callbackScope:i})},t.fromTo=function(e,t,n){return on(2,arguments)},t.set=function(e,n){return n.duration=0,n.repeatDelay||(n.repeat=0),new t(e,n)},t.killTweensOf=function(e,t,n){return N.killTweensOf(e,t,n)},t}(si);tt(Si.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0}),be(`staggerTo,staggerFrom,staggerFromTo`,function(e){Si[e]=function(){var t=new ci,n=dn.call(arguments,0);return n.splice(e===`staggerFromTo`?5:4,0,0),t[e].apply(t,n)}});var Ci=function(e,t,n){return e[t]=n},wi=function(e,t,n){return e[t](n)},Ti=function(e,t,n,r){return e[t](r.fp,n)},Ei=function(e,t,n){return e.setAttribute(t,n)},ea=function(e,t){return h(e[t])?wi:_(e[t])&&e.setAttribute?Ei:Ci},ta=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},na=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},ra=function(e,t){var n=t._pt,r=``;if(!e&&t.b)r=t.b;else if(e===1&&t.e)r=t.e;else{for(;n;)r=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+r,n=n._next;r+=t.c}t.set(t.t,t.p,r,t)},ia=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},aa=function(e,t,n,r){for(var i=this._pt,a;i;)a=i._next,i.p===r&&i.modifier(e,t,n),i=a},oa=function(e){for(var t=this._pt,n,r;t;)r=t._next,t.p===e&&!t.op||t.op===e?lt(this,t,`_pt`):t.dep||(n=1),t=r;return!n},sa=function(e,t,n,r){r.mSet(e,t,r.m.call(r.tween,n,r.mt),r)},ca=function(e){for(var t=e._pt,n,r,i,a;t;){for(n=t._next,r=i;r&&r.pr>t.pr;)r=r._next;(t._prev=r?r._prev:a)?t._prev._next=t:i=t,(t._next=r)?r._prev=t:a=t,t=n}e._pt=i},la=/*#__PURE__*/ function(){function e(e,t,n,r,i,a,o,s,c){this.t=t,this.s=r,this.c=i,this.p=n,this.r=a||ta,this.d=o||this,this.set=s||Ci,this.pr=c||0,this._next=e,e&&(e._prev=this)}var t=e.prototype;return t.modifier=function(e,t,n){this.mSet=this.mSet||this.set,this.set=sa,this.m=e,this.mt=n,this.tween=t},e}();be(_e+`parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse`,function(e){return le[e]=1}),L.TweenMax=L.TweenLite=Si,L.TimelineLite=L.TimelineMax=ci,N=new ci({sortChildren:!1,defaults:Sn,autoRemoveChildren:!0,id:`root`,smoothChildTiming:!0}),xn.stringFilter=_r;var ua=[],da={},fa=[],pa=0,ma=0,ha=function(e){return(da[e]||fa).map(function(e){return e()})},ga=function(){var e=Date.now(),t=[];e-pa>2&&(ha(`matchMediaInit`),ua.forEach(function(e){var n=e.queries,r=e.conditions,i,a,o,s;for(a in n)(i=P.matchMedia(n[a]).matches)&&(o=1),i!==r[a]&&(r[a]=i,s=1);s&&(e.revert(),o&&t.push(e))}),ha(`matchMediaRevert`),t.forEach(function(e){return e.onMatch(e,function(t){return e.add(null,t)})}),pa=e,ha(`matchMedia`))},_a=/*#__PURE__*/ function(){function e(e,t){this.selector=t&&hn(t),this.data=[],this._r=[],this.isReverted=!1,this.id=ma++,e&&this.add(e)}var t=e.prototype;return t.add=function(e,t,n){h(e)&&(n=t,t=e,e=h);var r=this,i=function(){var e=o,i=r.selector,a;return e&&e!==r&&e.data.push(r),n&&(r.selector=hn(n)),o=r,a=t.apply(r,arguments),h(a)&&r._r.push(a),o=e,r.selector=i,r.isReverted=!1,a};return r.last=i,e===h?i(r,function(e){return r.add(null,e)}):e?r[e]=i:i},t.ignore=function(e){var t=o;o=null,e(this),o=t},t.getTweens=function(){var t=[];return this.data.forEach(function(n){return n instanceof e?t.push.apply(t,n.getTweens()):n instanceof Si&&!(n.parent&&n.parent.data===`nested`)&&t.push(n)}),t},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(e,t){var n=this;if(e?(function(){for(var t=n.getTweens(),r=n.data.length,i;r--;)(i=n.data[r]).data===`isFlip`&&(i.revert(),i.getChildren(!0,!0,!1).forEach(function(e){return t.splice(t.indexOf(e),1)}));for(t.map(function(e){return{g:e._dur||e._delay||e._sat&&!e._sat.vars.immediateRender?e.globalTime(0):-1/0,t:e}}).sort(function(e,t){return t.g-e.g||-1/0}).forEach(function(t){return t.t.revert(e)}),r=n.data.length;r--;)(i=n.data[r])instanceof ci?i.data!==`nested`&&(i.scrollTrigger&&i.scrollTrigger.revert(),i.kill()):!(i instanceof Si)&&i.revert&&i.revert(e);n._r.forEach(function(t){return t(e,n)}),n.isReverted=!0})():this.data.forEach(function(e){return e.kill&&e.kill()}),this.clear(),t){for(var r=ua.length;r--;)ua[r].id===this.id&&ua.splice(r,1);this._mqs&&this._mqs.forEach(function(e){return e.removeListener?e.removeListener(ga):e.removeEventListener(`change`,ga)}),this._mqs=null}},t.revert=function(e){this.kill(e||{})},e}(),va=/*#__PURE__*/ function(){function e(e){this.contexts=[],this.scope=e,o&&o.data.push(this)}var t=e.prototype;return t.add=function(e,t,n){v(e)||(e={matches:e});var r=new _a(0,n||this.scope),i=r.conditions={},a,s,c;for(s in o&&!r.selector&&(r.selector=o.selector),this.contexts.push(r),t=r.add(`onMatch`,t),r.queries=e,e)s===`all`?c=1:(a=P.matchMedia(e[s]))&&(ua.indexOf(r)<0&&ua.push(r),(i[s]=a.matches)&&(c=1),a.addListener?a.addListener(ga):a.addEventListener(`change`,ga),(r._mqs||=[]).push(a));return c&&t(r,function(e){return r.add(null,e)}),this},t.revert=function(e){this.kill(e||{})},t.kill=function(e){this.contexts.forEach(function(t){return t.kill(e,!0)})},e}(),ya={registerPlugin:function(){for(var e=arguments.length,t=Array(e),n=0;n<e;n++)t[n]=arguments[n];t.forEach(function(e){return cr(e)})},timeline:function(e){return new ci(e)},getTweensOf:function(e,t){return N.getTweensOf(e,t)},getProperty:function(e,t,n,r){m(e)&&(e=mn(e)[0]);var i=ye(e||{}).get,a=n?et:Ee;return n===`native`&&(n=``),e&&(t?a((pe[t]&&pe[t].get||i)(e,t,n,r)):function(t,n,r){return a((pe[t]&&pe[t].get||i)(e,t,n,r))})},quickSetter:function(e,t,n){if((e=mn(e)).length>1){var r=e.map(function(e){return Ca.quickSetter(e,t,n)}),i=r.length;return function(e){for(var t=i;t--;)r[t](e)}}e=e[0]||{};var a=pe[t],o=ye(e),s=o.harness&&(o.harness.aliases||{})[t]||t,c=a?function(t){var r=new a;or._pt=0,r.init(e,n?t+n:t,or,0,[e]),r.render(1,r),or._pt&&ia(1,or)}:o.set(e,s);return a?c:function(t){return c(e,s,n?t+n:t,o,1)}},quickTo:function(e,t,n){var r,i=Ca.to(e,tt((r={},r[t]=`+=0.1`,r.paused=!0,r.stagger=0,r),n||{})),a=function(e,n,r){return i.resetTo(t,e,n,r)};return a.tween=i,a},isTweening:function(e){return N.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=ti(e.ease,Sn.ease)),it(Sn,e||{})},config:function(e){return it(xn,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,r=e.plugins,i=e.defaults,a=e.extendTimeline;(r||``).split(`,`).forEach(function(e){return e&&!pe[e]&&!L[e]&&re(t+` effect requires `+e+` plugin.`)}),me[t]=function(e,t,r){return n(mn(e),tt(t||{},i),r)},a&&(ci.prototype[t]=function(e,n,r){return this.add(me[t](e,v(n)?n:(r=n)&&{},this),r)})},registerEase:function(e,t){xr[e]=ti(t)},parseEase:function(e,t){return arguments.length?ti(e,t):xr},getById:function(e){return N.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new ci(e),r,i;for(n.smoothChildTiming=y(e.smoothChildTiming),N.remove(n),n._dp=0,n._time=n._tTime=N._time,r=N._first;r;)i=r._next,(t||!(!r._dur&&r instanceof Si&&r.vars.onComplete===r._targets[0]))&&xt(n,r,r._start-r._delay),r=i;return xt(N,n,0),n},context:function(e,t){return e?new _a(e,t):o},matchMedia:function(e){return new va(e)},matchMediaRefresh:function(){return ua.forEach(function(e){var t=e.conditions,n,r;for(r in t)t[r]&&(t[r]=!1,n=1);n&&e.revert()})||ga()},addEventListener:function(e,t){var n=da[e]||(da[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=da[e],r=n&&n.indexOf(t);r>=0&&n.splice(r,1)},utils:{wrap:Tn,wrapYoyo:En,distribute:_n,random:bn,snap:t,normalize:Cn,getUnit:ln,clamp:e,splitColor:fr,toArray:mn,selector:hn,mapRange:tr,pipe:n,unitize:r,interpolate:nr,shuffle:gn},install:te,effects:me,ticker:yr,updateRoot:ci.updateRoot,plugins:pe,globalTimeline:N,core:{PropTween:la,globals:ie,Tween:Si,Timeline:ci,Animation:si,getCache:ye,_removeLinkedListItem:lt,reverting:function(){return a},context:function(e){return e&&o&&(o.data.push(e),e._ctx=o),o},suppressOverwrites:function(e){return i=e}}};be(`to,from,fromTo,delayedCall,set,killTweensOf`,function(e){return ya[e]=Si[e]}),yr.add(ci.updateRoot),or=ya.to({},{duration:0});var ba=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},xa=function(e,t){var n=e._targets,r,i,a;for(r in t)for(i=n.length;i--;)a=e._ptLookup[i][r],(a&&=a.d)&&(a._pt&&(a=ba(a,r)),a&&a.modifier&&a.modifier(t[r],e,n[i],r))},Sa=function(e,t){return{name:e,headless:1,rawVars:1,init:function(e,n,r){r._onInit=function(e){var r,i;if(m(n)&&(r={},be(n,function(e){return r[e]=1}),n=r),t){for(i in r={},n)r[i]=t(n[i]);n=r}xa(e,n)}}}},Ca=ya.registerPlugin({name:`attr`,init:function(e,t,n,r,i){var a,o,s;for(a in this.tween=n,t)s=e.getAttribute(a)||``,o=this.add(e,`setAttribute`,(s||0)+``,t[a],r,i,0,0,a),o.op=a,o.b=s,this._props.push(a)},render:function(e,t){for(var n=t._pt;n;)a?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:`endArray`,headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},Sa(`roundProps`,vn),Sa(`modifiers`),Sa(`snap`,t))||ya;Si.version=ci.version=Ca.version=`3.15.1`,R=1,b()&&br(),xr.Power0,xr.Power1,xr.Power2,xr.Power3,xr.Power4,xr.Linear,xr.Quad,xr.Cubic,xr.Quart,xr.Quint,xr.Strong,xr.Elastic,xr.Back,xr.SteppedEase,xr.Bounce,xr.Sine,xr.Expo,xr.Circ;
/*!
* CSSPlugin 3.15.1
* https://gsap.com
*
* Copyright 2008-2026, GreenSock. All rights reserved.
* Subject to the terms at https://gsap.com/standard-license
* @author: Jack Doyle, jack@greensock.com
*/
var wa,Ta,Ea,eo,to,no,ro,io=function(){return typeof window<`u`},ao={},oo=180/Math.PI,so=Math.PI/180,co=Math.atan2,lo=1e8,uo=/([A-Z])/g,fo=/(left|right|width|margin|padding|x)/i,po=/[\s,\(]\S/,mo={autoAlpha:`opacity,visibility`,scale:`scaleX,scaleY`,alpha:`opacity`},ho=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},go=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},_o=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},vo=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},yo=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},bo=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},xo=function(e,t){return t.set(t.t,t.p,e===1?t.e:t.b,t)},So=function(e,t,n){return e.style[t]=n},Co=function(e,t,n){return e.style.setProperty(t,n)},wo=function(e,t,n){return e._gsap[t]=n},To=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},Eo=function(e,t,n,r,i){var a=e._gsap;a.scaleX=a.scaleY=n,a.renderTransform(i,a)},es=function(e,t,n,r,i){var a=e._gsap;a[t]=n,a.renderTransform(i,a)},ts=`transform`,ns=ts+`Origin`,rs=function e(t,n){var r=this,i=this.target,a=i.style,o=i._gsap;if(t in ao&&a){if(this.tfm=this.tfm||{},t!==`transform`)~(t=mo[t]||t).indexOf(`,`)?t.split(`,`).forEach(function(e){return r.tfm[e]=Ss(i,e)}):this.tfm[t]=o.x?o[t]:Ss(i,t),t===ns&&(this.tfm.zOrigin=o.zOrigin);else return mo.transform.split(`,`).forEach(function(t){return e.call(r,t,n)});if(this.props.indexOf(ts)>=0)return;o.svg&&(this.svgo=i.getAttribute(`data-svg-origin`),this.props.push(ns,n,``)),t=ts}(a||n)&&this.props.push(t,n,a[t])},is=function(e){e.translate&&(e.removeProperty(`translate`),e.removeProperty(`scale`),e.removeProperty(`rotate`))},as=function(){for(var e=this.props,t=this.target,n=t.style,r=t._gsap,i=0,a;i<e.length;i+=3)e[i+1]?e[i+1]===2?t[e[i]](e[i+2]):t[e[i]]=e[i+2]:e[i+2]?n[e[i]]=e[i+2]:n.removeProperty(e[i].substr(0,2)===`--`?e[i]:e[i].replace(uo,`-$1`).toLowerCase());if(this.tfm){for(a in this.tfm)r[a]=this.tfm[a];r.svg&&(r.renderTransform(),t.setAttribute(`data-svg-origin`,this.svgo||``)),(i=ro())&&i.isStart||n[ts]||(is(n),r.zOrigin&&n[ns]&&(n[ns]+=` `+r.zOrigin+`px`,r.zOrigin=0,r.renderTransform()),r.uncache=1)}},os=function(e,t){var n={target:e,props:[],revert:as,save:rs};return e._gsap||Ca.core.getCache(e),t&&e.style&&e.nodeType&&t.split(`,`).forEach(function(e){return n.save(e)}),n},ss,cs=function(e,t){var n=Ta.createElementNS?Ta.createElementNS((t||`http://www.w3.org/1999/xhtml`).replace(/^https/,`http`),e):Ta.createElement(e);return n&&n.style?n:Ta.createElement(e)},ls=function e(t,n,r){var i=getComputedStyle(t);return i[n]||i.getPropertyValue(n.replace(uo,`-$1`).toLowerCase())||i.getPropertyValue(n)||!r&&e(t,ds(n)||n,1)||``},us=`O,Moz,ms,Ms,Webkit`.split(`,`),ds=function(e,t,n){var r=(t||to).style,i=5;if(e in r&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);i--&&!(us[i]+e in r););return i<0?null:(i===3?`ms`:i>=0?us[i]:``)+e},fs=function(){io()&&window.document&&(wa=window,Ta=wa.document,Ea=Ta.documentElement,to=cs(`div`)||{style:{}},cs(`div`),ts=ds(ts),ns=ts+`Origin`,to.style.cssText=`border-width:0;line-height:0;position:absolute;padding:0`,ss=!!ds(`perspective`),ro=Ca.core.reverting,eo=1)},ps=function(e){var t=e.ownerSVGElement,n=cs(`svg`,t&&t.getAttribute(`xmlns`)||`http://www.w3.org/2000/svg`),r=e.cloneNode(!0),i;r.style.display=`block`,n.appendChild(r),Ea.appendChild(n);try{i=r.getBBox()}catch{}return n.removeChild(r),Ea.removeChild(n),i},ms=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},hs=function(e){var t,n;try{t=e.getBBox()}catch{t=ps(e),n=1}return t&&(t.width||t.height)||n||(t=ps(e)),t&&!t.width&&!t.x&&!t.y?{x:+ms(e,[`x`,`cx`,`x1`])||0,y:+ms(e,[`y`,`cy`,`y1`])||0,width:0,height:0}:t},gs=function(e){return!(!e.getCTM||e.parentNode&&!e.ownerSVGElement||!hs(e))},_s=function(e,t){if(t){var n=e.style,r;t in ao&&t!==ns&&(t=ts),n.removeProperty?(((r=t.substr(0,2))===`ms`||t.substr(0,6)===`webkit`)&&(t=`-`+t),n.removeProperty(r===`--`?t:t.replace(uo,`-$1`).toLowerCase())):n.removeAttribute(t)}},vs=function(e,t,n,r,i,a){var o=new la(e._pt,t,n,0,1,a?xo:bo);return e._pt=o,o.b=r,o.e=i,e._props.push(n),o},ys={deg:1,rad:1,turn:1},bs={grid:1,flex:1},xs=function e(t,n,r,i){var a=parseFloat(r)||0,o=(r+``).trim().substr((a+``).length)||`px`,s=to.style,c=fo.test(n),l=t.tagName.toLowerCase()===`svg`,u=(l?`client`:`offset`)+(c?`Width`:`Height`),d=i===`px`,f=i===`%`,p,m,h,g;if(i===o||!a||ys[i]||ys[o])return a;if(o!==`px`&&!d&&(a=e(t,n,r,`px`)),g=t.getCTM&&gs(t),(f||o===`%`)&&(ao[n]||~n.indexOf(`adius`)))return p=g?t.getBBox()[c?`width`:`height`]:t[u],B(f?a/p*100:a/100*p);if(s[c?`width`:`height`]=100+(d?o:i),m=i!==`rem`&&~n.indexOf(`adius`)||i===`em`&&t.appendChild&&!l?t:t.parentNode,g&&(m=(t.ownerSVGElement||{}).parentNode),m&&m!==Ta&&m.appendChild||(m=Ta.body),(h=m._gsap)&&f&&h.width&&c&&h.time===yr.time&&!h.uncache)return B(a/h.width*100);if(f&&(n===`height`||n===`width`)){var _=t.style[n];t.style[n]=100+i,p=t[u],_?t.style[n]=_:_s(t,n)}else(f||o===`%`)&&!bs[ls(m,`display`)]&&(s.position=ls(t,`position`)),m===t&&(s.position=`static`),m.appendChild(to),p=to[u],m.removeChild(to),s.position=`absolute`;return c&&f&&(h=ye(m),h.time=yr.time,h.width=m[u]),B(d?p*a/100:p&&a?100/p*a:0)},Ss=function(e,t,n,r){var i;return eo||fs(),t in mo&&t!==`transform`&&~(t=mo[t]).indexOf(`,`)&&(t=t.split(`,`)[0]),ao[t]&&t!==`transform`?(i=sc(e,r),i=t===`transformOrigin`?i.svg?i.origin:cc(ls(e,ns))+` `+i.zOrigin+`px`:i[t]):(!(i=e.style[t])||i===`auto`||r||~(i+``).indexOf(`calc(`))&&(i=ec[t]&&ec[t](e,t,n)||ls(e,t)||z(e,t)||+(t===`opacity`)),n&&!~(i+``).trim().indexOf(` `)?xs(e,t,i,n)+n:i},Cs=function(e,t,n,r){if(!n||n===`none`){var i=ds(t,e,1),a=i&&ls(e,i,1);a&&a!==n?(t=i,n=a):t===`borderColor`&&(n=ls(e,`borderTopColor`))}var o=new la(this._pt,e.style,t,0,1,ra),s=0,c=0,l,u,d,f,p,m,h,g,_,v,y;if(o.b=n,o.e=r,n+=``,(r+=``).substring(0,6)===`var(--`&&(r=ls(e,r.substring(4,r.indexOf(`)`)))),r===`auto`&&(m=e.style[t],e.style[t]=r,r=ls(e,t)||r,m?e.style[t]=m:_s(e,t)),l=[n,r],_r(l),n=l[0],r=l[1],d=n.match(O)||[],(r.match(O)||[]).length){for(;u=O.exec(r);)h=u[0],_=r.substring(s,u.index),p?p=(p+1)%5:(_.substr(-5)===`rgba(`||_.substr(-5)===`hsla(`)&&(p=1),h!==(m=d[c++]||``)&&(f=parseFloat(m)||0,y=m.substr((f+``).length),h.charAt(1)===`=`&&(h=V(f,h)+y),g=parseFloat(h),v=h.substr((g+``).length),s=O.lastIndex-v.length,v||(v=v||xn.units[t]||y,s===r.length&&(r+=v,o.e+=v)),y!==v&&(f=xs(e,t,m,v)||0),o._pt={_next:o._pt,p:_||c===1?_:`,`,s:f,c:g-f,m:p&&p<4||t===`zIndex`?Math.round:0});o.c=s<r.length?r.substring(s,r.length):``}else o.r=t===`display`&&r===`none`?xo:bo;return A.test(r)&&(o.e=0),this._pt=o,o},ws={top:`0%`,bottom:`100%`,left:`0%`,right:`100%`,center:`50%`},Ts=function(e){var t=e.split(` `),n=t[0],r=t[1]||`50%`;return(n===`top`||n===`bottom`||r===`left`||r===`right`)&&(e=n,n=r,r=e),t[0]=ws[n]||n,t[1]=ws[r]||r,t.join(` `)},Es=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,r=n.style,i=t.u,a=n._gsap,o,s,c;if(i===`all`||i===!0)r.cssText=``,s=1;else for(i=i.split(`,`),c=i.length;--c>-1;)o=i[c],ao[o]&&(s=1,o=o===`transformOrigin`?ns:ts),_s(n,o);s&&(_s(n,ts),a&&(a.svg&&n.removeAttribute(`transform`),r.scale=r.rotate=r.translate=`none`,sc(n,1),a.uncache=1,is(r)))}},ec={clearProps:function(e,t,n,r,i){if(i.data!==`isFromStart`){var a=e._pt=new la(e._pt,t,n,0,0,Es);return a.u=r,a.pr=-10,a.tween=i,e._props.push(n),1}}},tc=[1,0,0,1,0,0],nc={},rc=function(e){return e===`matrix(1, 0, 0, 1, 0, 0)`||e===`none`||!e},ic=function(e){var t=ls(e,ts);return rc(t)?tc:t.substr(7).match(D).map(B)},ac=function(e,t){var n=e._gsap||ye(e),r=e.style,i=ic(e),a,o,s,c;return n.svg&&e.getAttribute(`transform`)?(s=e.transform.baseVal.consolidate().matrix,(i=[s.a,s.b,s.c,s.d,s.e,s.f]).join(`,`)===`1,0,0,1,0,0`?tc:i):(i===tc&&!e.offsetParent&&e!==Ea&&!n.svg&&(s=r.display,r.display=`block`,(a=e.parentNode)&&(e.offsetParent||e.getBoundingClientRect().width)||(c=1,o=e.nextElementSibling,Ea.appendChild(e)),i=ic(e),s?r.display=s:_s(e,`display`),c&&(o?a.insertBefore(e,o):a?a.appendChild(e):Ea.removeChild(e))),t&&i.length>6?[i[0],i[1],i[4],i[5],i[12],i[13]]:i)},oc=function(e,t,n,r,i,a){var o=e._gsap,s=i||ac(e,!0),c=o.xOrigin||0,l=o.yOrigin||0,u=o.xOffset||0,d=o.yOffset||0,f=s[0],p=s[1],m=s[2],h=s[3],g=s[4],_=s[5],v=t.split(` `),y=parseFloat(v[0])||0,b=parseFloat(v[1])||0,x,S,C,w;n?s!==tc&&(S=f*h-p*m)&&(C=h/S*y+b*(-m/S)+(m*_-h*g)/S,w=y*(-p/S)+f/S*b-(f*_-p*g)/S,y=C,b=w):(x=hs(e),y=x.x+(~v[0].indexOf(`%`)?y/100*x.width:y),b=x.y+(~(v[1]||v[0]).indexOf(`%`)?b/100*x.height:b)),r||r!==!1&&o.smooth?(g=y-c,_=b-l,o.xOffset=u+(g*f+_*m)-g,o.yOffset=d+(g*p+_*h)-_):o.xOffset=o.yOffset=0,o.xOrigin=y,o.yOrigin=b,o.smooth=!!r,o.origin=t,o.originIsAbsolute=!!n,e.style[ns]=`0px 0px`,a&&(vs(a,o,`xOrigin`,c,y),vs(a,o,`yOrigin`,l,b),vs(a,o,`xOffset`,u,o.xOffset),vs(a,o,`yOffset`,d,o.yOffset)),e.setAttribute(`data-svg-origin`,y+` `+b)},sc=function(e,t){var n=e._gsap||new oi(e);if(`x`in n&&!t&&!n.uncache)return n;var r=e.style,i=n.scaleX<0,a=getComputedStyle(e),o=ls(e,ns)||`0`,s=c=l=f=p=m=h=g=_=0,c,l,u=d=1,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,ee;return n.svg=!!(e.getCTM&&gs(e)),a.translate&&((a.translate!==`none`||a.scale!==`none`||a.rotate!==`none`)&&(r[ts]=(a.translate===`none`?``:`translate3d(`+(a.translate+` 0 0`).split(` `).slice(0,3).join(`, `)+`) `)+(a.rotate===`none`?``:`rotate(`+a.rotate+`) `)+(a.scale===`none`?``:`scale(`+a.scale.split(` `).join(`,`)+`) `)+(a[ts]===`none`?``:a[ts])),r.scale=r.rotate=r.translate=`none`),b=ac(e,n.svg),n.svg&&(n.uncache?(j=e.getBBox(),o=n.xOrigin-j.x+`px `+(n.yOrigin-j.y)+`px`,A=``):A=!t&&e.getAttribute(`data-svg-origin`),oc(e,A||o,!!A||n.originIsAbsolute,n.smooth!==!1,b)),v=n.xOrigin||0,y=n.yOrigin||0,b!==tc&&(w=b[0],T=b[1],E=b[2],D=b[3],s=O=b[4],c=k=b[5],b.length===6?(u=Math.sqrt(w*w+T*T),d=Math.sqrt(D*D+E*E),f=w||T?co(T,w)*oo:0,(h=E||D?co(E,D)*oo+f:0)&&(d*=Math.abs(Math.cos(h*so))),n.svg&&(s-=v-(v*w+y*E),c-=y-(v*T+y*D))):(ee=b[6],I=b[7],N=b[8],P=b[9],F=b[10],L=b[11],s=b[12],c=b[13],l=b[14],x=co(ee,F),p=x*oo,x&&(S=Math.cos(-x),C=Math.sin(-x),A=O*S+N*C,j=k*S+P*C,M=ee*S+F*C,N=O*-C+N*S,P=k*-C+P*S,F=ee*-C+F*S,L=I*-C+L*S,O=A,k=j,ee=M),x=co(-E,F),m=x*oo,x&&(S=Math.cos(-x),C=Math.sin(-x),A=w*S-N*C,j=T*S-P*C,M=E*S-F*C,L=D*C+L*S,w=A,T=j,E=M),x=co(T,w),f=x*oo,x&&(S=Math.cos(x),C=Math.sin(x),A=w*S+T*C,j=O*S+k*C,T=T*S-w*C,k=k*S-O*C,w=A,O=j),p&&Math.abs(p)+Math.abs(f)>359.9&&(p=f=0,m=180-m),u=B(Math.sqrt(w*w+T*T+E*E)),d=B(Math.sqrt(k*k+ee*ee)),x=co(O,k),h=Math.abs(x)>2e-4?x*oo:0,_=L?1/(L<0?-L:L):0),n.svg&&(A=e.getAttribute(`transform`),n.forceCSS=e.setAttribute(`transform`,``)||!rc(ls(e,ts)),A&&e.setAttribute(`transform`,A))),Math.abs(h)>90&&Math.abs(h)<270&&(i?(u*=-1,h+=f<=0?180:-180,f+=f<=0?180:-180):(d*=-1,h+=h<=0?180:-180)),t||=n.uncache,n.x=s-((n.xPercent=s&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-s)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+`px`,n.y=c-((n.yPercent=c&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-c)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+`px`,n.z=l+`px`,n.scaleX=B(u),n.scaleY=B(d),n.rotation=B(f)+`deg`,n.rotationX=B(p)+`deg`,n.rotationY=B(m)+`deg`,n.skewX=h+`deg`,n.skewY=g+`deg`,n.transformPerspective=_+`px`,(n.zOrigin=parseFloat(o.split(` `)[2])||!t&&n.zOrigin||0)&&(r[ns]=cc(o)),n.xOffset=n.yOffset=0,n.force3D=xn.force3D,n.renderTransform=n.svg?hc:ss?mc:uc,n.uncache=0,n},cc=function(e){return(e=e.split(` `))[0]+` `+e[1]},lc=function(e,t,n){var r=ln(t);return B(parseFloat(t)+parseFloat(xs(e,`x`,n+`px`,r)))+r},uc=function(e,t){t.z=`0px`,t.rotationY=t.rotationX=`0deg`,t.force3D=0,mc(e,t)},dc=`0deg`,fc=`0px`,pc=`) `,mc=function(e,t){var n=t||this,r=n.xPercent,i=n.yPercent,a=n.x,o=n.y,s=n.z,c=n.rotation,l=n.rotationY,u=n.rotationX,d=n.skewX,f=n.skewY,p=n.scaleX,m=n.scaleY,h=n.transformPerspective,g=n.force3D,_=n.target,v=n.zOrigin,y=``,b=g===`auto`&&e&&e!==1||g===!0;if(v&&(u!==dc||l!==dc)){var x=parseFloat(l)*so,S=Math.sin(x),C=Math.cos(x),w;x=parseFloat(u)*so,w=Math.cos(x),a=lc(_,a,S*w*-v),o=lc(_,o,-Math.sin(x)*-v),s=lc(_,s,C*w*-v+v)}h!==fc&&(y+=`perspective(`+h+pc),(r||i)&&(y+=`translate(`+r+`%, `+i+`%) `),(b||a!==fc||o!==fc||s!==fc)&&(y+=s!==fc||b?`translate3d(`+a+`, `+o+`, `+s+`) `:`translate(`+a+`, `+o+pc),c!==dc&&(y+=`rotate(`+c+pc),l!==dc&&(y+=`rotateY(`+l+pc),u!==dc&&(y+=`rotateX(`+u+pc),(d!==dc||f!==dc)&&(y+=`skew(`+d+`, `+f+pc),(p!==1||m!==1)&&(y+=`scale(`+p+`, `+m+pc),_.style[ts]=y||`translate(0, 0)`},hc=function(e,t){var n=t||this,r=n.xPercent,i=n.yPercent,a=n.x,o=n.y,s=n.rotation,c=n.skewX,l=n.skewY,u=n.scaleX,d=n.scaleY,f=n.target,p=n.xOrigin,m=n.yOrigin,h=n.xOffset,g=n.yOffset,_=n.forceCSS,v=parseFloat(a),y=parseFloat(o),b,x,S,C,w;s=parseFloat(s),c=parseFloat(c),(l=parseFloat(l))&&(l=parseFloat(l),c+=l,s+=l),s||c?(s*=so,c*=so,b=Math.cos(s)*u,x=Math.sin(s)*u,S=Math.sin(s-c)*-d,C=Math.cos(s-c)*d,c&&(l*=so,w=Math.tan(c-l),w=Math.sqrt(1+w*w),S*=w,C*=w,l&&(w=Math.tan(l),w=Math.sqrt(1+w*w),b*=w,x*=w)),b=B(b),x=B(x),S=B(S),C=B(C)):(b=u,C=d,x=S=0),(v&&!~(a+``).indexOf(`px`)||y&&!~(o+``).indexOf(`px`))&&(v=xs(f,`x`,a,`px`),y=xs(f,`y`,o,`px`)),(p||m||h||g)&&(v=B(v+p-(p*b+m*S)+h),y=B(y+m-(p*x+m*C)+g)),(r||i)&&(w=f.getBBox(),v=B(v+r/100*w.width),y=B(y+i/100*w.height)),w=`matrix(`+b+`,`+x+`,`+S+`,`+C+`,`+v+`,`+y+`)`,f.setAttribute(`transform`,w),_&&(f.style[ts]=w)},gc=function(e,t,n,r,i){var a=m(i),o=parseFloat(i)*(a&&~i.indexOf(`rad`)?oo:1)-r,s=r+o+`deg`,c,l;return a&&((c=i.split(`_`)[1])===`short`&&(o%=360)!=o%180&&(o+=o<0?360:-360),c===`cw`&&o<0?o=(o+360*lo)%360-~~(o/360)*360:c===`ccw`&&o>0&&(o=(o-360*lo)%360-~~(o/360)*360)),e._pt=l=new la(e._pt,t,n,r,o,go),l.e=s,l.u=`deg`,e._props.push(n),l},_c=function(e,t){for(var n in t)e[n]=t[n];return e},vc=function(e,t,n){var r=_c({},n._gsap),i=n.style,a,o,s,c,l,u,d,f;for(o in r.svg?(s=n.getAttribute(`transform`),n.setAttribute(`transform`,``),i[ts]=t,a=sc(n,1),_s(n,ts),n.setAttribute(`transform`,s)):(s=getComputedStyle(n)[ts],i[ts]=t,a=sc(n,1),i[ts]=s),ao)s=r[o],c=a[o],s!==c&&`perspective,force3D,transformOrigin,svgOrigin`.indexOf(o)<0&&(d=ln(s),f=ln(c),l=d===f?parseFloat(s):xs(n,o,s,f),u=parseFloat(c),e._pt=new la(e._pt,a,o,l,u-l,ho),e._pt.u=f||0,e._props.push(o));_c(a,r)};be(`padding,margin,Width,Radius`,function(e,t){var n=`Right`,r=`Bottom`,i=`Left`,a=(t<3?[`Top`,n,r,i]:[`Top`+i,`Top`+n,r+n,r+i]).map(function(n){return t<2?e+n:`border`+n+e});ec[t>1?`border`+e:e]=function(e,t,n,r,i){var o,s;if(arguments.length<4)return o=a.map(function(t){return Ss(e,t,n)}),(s=o.join(` `)).split(o[0]).length===5?o[0]:s;o=(r+``).split(` `),s={},a.forEach(function(e,t){return s[e]=o[t]=o[t]||o[(t-1)/2|0]}),e.init(t,s,i)}});var yc={name:`css`,register:fs,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,r,i){var a=this._props,o=e.style,s=n.vars.startAt,c,l,u,d,f,p,h,g,_,v,y,b,x,S,C,w,T;for(h in eo||fs(),this.styles=this.styles||os(e),w=this.styles.props,this.tween=n,t)if(h!==`autoRound`&&(l=t[h],!(pe[h]&&fi(h,t,n,r,e,i)))){if(f=typeof l,p=ec[h],f===`function`&&(l=l.call(n,r,e,i),f=typeof l),f===`string`&&~l.indexOf(`random(`)&&(l=er(l)),p)p(this,e,h,l,n)&&(C=1);else if(h.substr(0,2)===`--`)c=(getComputedStyle(e).getPropertyValue(h)+``).trim(),l+=``,hr.lastIndex=0,hr.test(c)||(g=ln(c),(_=ln(l))?g!==_&&(c=xs(e,h,c,_)+_):g&&(l+=g)),this.add(o,`setProperty`,c,l,r,i,0,0,h),a.push(h),w.push(h,0,o[h]);else if(f!==`undefined`){if(s&&h in s?(c=typeof s[h]==`function`?s[h].call(n,r,e,i):s[h],m(c)&&~c.indexOf(`random(`)&&(c=er(c)),ln(c+``)||c===`auto`||(c+=xn.units[h]||ln(Ss(e,h))||``),(c+``).charAt(1)===`=`&&(c=Ss(e,h))):c=Ss(e,h),d=parseFloat(c),(v=f===`string`&&l.charAt(1)===`=`&&l.substr(0,2))&&(l=l.substr(2)),u=parseFloat(l),h in mo&&(h===`autoAlpha`&&(d===1&&Ss(e,`visibility`)===`hidden`&&u&&(d=0),w.push(`visibility`,0,o.visibility),vs(this,o,`visibility`,d?`inherit`:`hidden`,u?`inherit`:`hidden`,!u)),h!==`scale`&&h!==`transform`&&~(h=mo[h]).indexOf(`,`)&&(h=h.split(`,`)[0])),y=h in ao){if(this.styles.save(h),T=l,f===`string`&&l.substring(0,6)===`var(--`){if((l=ls(e,l.substring(4,l.indexOf(`)`)))).substring(0,5)===`calc(`){var E=e.style.perspective;e.style.perspective=l,l=ls(e,`perspective`),E?e.style.perspective=E:_s(e,`perspective`)}u=parseFloat(l)}if(b||((x=e._gsap).renderTransform&&!t.parseTransform||sc(e,t.parseTransform),S=t.smoothOrigin!==!1&&x.smooth,b=this._pt=new la(this._pt,o,ts,0,1,x.renderTransform,x,0,-1),b.dep=1),h===`scale`)this._pt=new la(this._pt,x,`scaleY`,x.scaleY,(v?V(x.scaleY,v+u):u)-x.scaleY||0,ho),this._pt.u=0,a.push(`scaleY`,h),h+=`X`;else if(h===`transformOrigin`){w.push(ns,0,o[ns]),l=Ts(l),x.svg?oc(e,l,0,S,0,this):((_=parseFloat(l.split(` `)[2])||0)!==x.zOrigin&&vs(this,x,`zOrigin`,x.zOrigin,_),vs(this,o,h,cc(c),cc(l)));continue}else if(h===`svgOrigin`){oc(e,l,1,S,0,this);continue}else if(h in nc){gc(this,x,h,d,v?V(d,v+l):l);continue}else if(h===`smoothOrigin`){vs(this,x,`smooth`,x.smooth,l);continue}else if(h===`force3D`){x[h]=l;continue}else if(h===`transform`){vc(this,l,e);continue}}else h in o||(h=ds(h)||h);if(y||(u||u===0)&&(d||d===0)&&!po.test(l)&&h in o)g=(c+``).substr((d+``).length),u||=0,_=ln(l)||(h in xn.units?xn.units[h]:g),g!==_&&(d=xs(e,h,c,_)),this._pt=new la(this._pt,y?x:o,h,d,(v?V(d,v+u):u)-d,!y&&(_===`px`||h===`zIndex`)&&t.autoRound!==!1?yo:ho),this._pt.u=_||0,y&&T!==l?(this._pt.b=c,this._pt.e=T,this._pt.r=vo):g!==_&&_!==`%`&&(this._pt.b=c,this._pt.r=_o);else if(h in o)Cs.call(this,e,h,c,v?v+l:l);else if(h in e)this.add(e,h,c||e[h],v?v+l:l,r,i);else if(h!==`parseTransform`){ne(h,l);continue}y||(h in o?w.push(h,0,o[h]):typeof e[h]==`function`?w.push(h,2,e[h]()):w.push(h,1,c||e[h])),a.push(h)}}C&&ca(this)},render:function(e,t){if(t.tween._time||!ro())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:Ss,aliases:mo,getSetter:function(e,t,n){var r=mo[t];return r&&r.indexOf(`,`)<0&&(t=r),t in ao&&t!==ns&&(e._gsap.x||Ss(e,`x`))?n&&no===n?t===`scale`?To:wo:(no=n||{})&&(t===`scale`?Eo:es):e.style&&!_(e.style[t])?So:~t.indexOf(`-`)?Co:ea(e,t)},core:{_removeProperty:_s,_getMatrix:ac}};Ca.utils.checkPrefix=ds,Ca.core.getStyleSaver=os,(function(e,t,n,r){var i=be(e+`,`+t+`,`+n,function(e){ao[e]=1});be(t,function(e){xn.units[e]=`deg`,nc[e]=1}),mo[i[13]]=e+`,`+t,be(r,function(e){var t=e.split(`:`);mo[t[1]]=i[t[0]]})})(`x,y,z,scale,scaleX,scaleY,xPercent,yPercent`,`rotation,rotationX,rotationY,skewX,skewY`,`transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective`,`0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY`),be(`x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective`,function(e){xn.units[e]=`px`}),Ca.registerPlugin(yc);var bc=Ca.registerPlugin(yc)||Ca;bc.core.Tween;let xc={ArrowDown:1,PageDown:1,ArrowUp:-1,PageUp:-1,Home:-1e3,End:1e3},Sc=1001,Cc=1003,wc=1006,Tc=1008,Ec=1009,el=1014,tl=1015,nl=1016,rl=1023,il=1026,al=1027,ol=1030,sl=2300,cl=`srgb`,ll=`srgb-linear`,ul=`linear`,dl=`srgb`;
/**
* @license
* Copyright 2010-2026 Three.js Authors
* SPDX-License-Identifier: MIT
*/
function fl(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function pl(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function ml(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function hl(){let e=ml(`canvas`);return e.style.display=`block`,e}let gl={};function _l(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function vl(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function H(...e){e=vl(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function U(...e){e=vl(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function yl(...e){let t=e.join(` `);t in gl||(gl[t]=!0,H(...e))}function bl(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}let xl={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3};var Sl=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}};let Cl=/* @__PURE__ */ `00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),wl=Math.PI/180,Tl=180/Math.PI;function El(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(Cl[e&255]+Cl[e>>8&255]+Cl[e>>16&255]+Cl[e>>24&255]+`-`+Cl[t&255]+Cl[t>>8&255]+`-`+Cl[t>>16&15|64]+Cl[t>>24&255]+`-`+Cl[n&63|128]+Cl[n>>8&255]+`-`+Cl[n>>16&255]+Cl[n>>24&255]+Cl[r&255]+Cl[r>>8&255]+Cl[r>>16&255]+Cl[r>>24&255]).toLowerCase()}function eu(e,t,n){return Math.max(t,Math.min(n,e))}function tu(e,t){return(e%t+t)%t}function nu(e,t,n){return(1-n)*e+n*t}function ru(e){return 2**Math.floor(Math.log2(e))}function iu(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function au(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=iu(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function ou(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=iu(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var W=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=eu(this.x,e.x,t.x),this.y=eu(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=eu(this.x,e,t),this.y=eu(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(eu(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(eu(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},su=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:H(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(eu(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(lu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(lu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=eu(this.x,e.x,t.x),this.y=eu(this.y,e.y,t.y),this.z=eu(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=eu(this.x,e,t),this.y=eu(this.y,e,t),this.z=eu(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(eu(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return cu.copy(this).projectOnVector(e),this.sub(cu)}reflect(e){return this.sub(cu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(eu(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};let cu=/*@__PURE__*/ new G,lu=/*@__PURE__*/ new su;var uu=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return yl(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(du.makeScale(e,t)),this}rotate(e){return yl(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(du.makeRotation(-e)),this}translate(e,t){return yl(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(du.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};let du=/*@__PURE__*/ new uu,fu=/*@__PURE__*/ new uu().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pu=/*@__PURE__*/ new uu().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),mu=/*@__PURE__*/ function(){let e={enabled:!0,workingColorSpace:ll,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=hu(e.r),e.g=hu(e.g),e.b=hu(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=gu(e.r),e.g=gu(e.g),e.b=gu(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?ul:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[ll]:{primaries:t,whitePoint:r,transfer:ul,toXYZ:fu,fromXYZ:pu,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:cl},outputColorSpaceConfig:{drawingBufferColorSpace:cl}},[cl]:{primaries:t,whitePoint:r,transfer:dl,toXYZ:fu,fromXYZ:pu,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:cl}}}),e}();function hu(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function gu(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}let _u;var vu=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{_u===void 0&&(_u=ml(`canvas`)),_u.width=e.width,_u.height=e.height;let t=_u.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=_u}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=ml(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=hu(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(hu(t[e]/255)*255):t[e]=hu(t[e]);return{data:t,width:e.width,height:e.height}}return H(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}};let yu=0;var bu=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:yu++}),this.uuid=El(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(xu(r[t].image)):e.push(xu(r[t]))}else e=xu(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function xu(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?vu.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(H(`Texture: Unable to serialize Texture.`),{})}let Su=0,Cu=/*@__PURE__*/ new G;var wu=class e extends Sl{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=Sc,i=Sc,a=wc,o=Tc,s=rl,c=Ec,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Su++}),this.uuid=El(),this.name=``,this.source=new bu(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new W(0,0),this.repeat=new W(1,1),this.center=new W(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new uu,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Cu).x}get height(){return this.source.getSize(Cu).y}get depth(){return this.source.getSize(Cu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){H(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?H(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x-=Math.floor(e.x);break;case Sc:e.x=e.x<0?0:1;break;case 1002:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y-=Math.floor(e.y);break;case Sc:e.y=e.y<0?0:1;break;case 1002:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};wu.DEFAULT_IMAGE=null,wu.DEFAULT_MAPPING=300,wu.DEFAULT_ANISOTROPY=1;var Tu=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=eu(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=eu(this.x,e.x,t.x),this.y=eu(this.y,e.y,t.y),this.z=eu(this.z,e.z,t.z),this.w=eu(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=eu(this.x,e,t),this.y=eu(this.y,e,t),this.z=eu(this.z,e,t),this.w=eu(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(eu(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Eu=class extends Sl{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wc,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Tu(0,0,e,t),this.scissorTest=!1,this.viewport=new Tu(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new wu({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:wc,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new bu(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},ed=class extends Eu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},td=class extends wu{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Cc,this.minFilter=Cc,this.wrapR=Sc,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=/* @__PURE__ */ new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},nd=class extends wu{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Cc,this.minFilter=Cc,this.wrapR=Sc,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},rd=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/id.setFromMatrixColumn(e,0).length(),i=1/id.setFromMatrixColumn(e,1).length(),a=1/id.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(od,e,sd)}lookAt(e,t,n){let r=this.elements;return ud.subVectors(e,t),ud.lengthSq()===0&&(ud.z=1),ud.normalize(),cd.crossVectors(n,ud),cd.lengthSq()===0&&(Math.abs(n.z)===1?ud.x+=1e-4:ud.z+=1e-4,ud.normalize(),cd.crossVectors(n,ud)),cd.normalize(),ld.crossVectors(ud,cd),r[0]=cd.x,r[4]=ld.x,r[8]=ud.x,r[1]=cd.y,r[5]=ld.y,r[9]=ud.y,r[2]=cd.z,r[6]=ld.z,r[10]=ud.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],I=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*I,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*I,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*I,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=id.set(r[0],r[1],r[2]).length(),o=id.set(r[4],r[5],r[6]).length(),s=id.set(r[8],r[9],r[10]).length();i<0&&(a=-a),ad.copy(this);let c=1/a,l=1/o,u=1/s;return ad.elements[0]*=c,ad.elements[1]*=c,ad.elements[2]*=c,ad.elements[4]*=l,ad.elements[5]*=l,ad.elements[6]*=l,ad.elements[8]*=u,ad.elements[9]*=u,ad.elements[10]*=u,t.setFromRotationMatrix(ad),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=2e3,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=2e3,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};let id=/*@__PURE__*/ new G,ad=/*@__PURE__*/ new rd,od=/*@__PURE__*/ new G(0,0,0),sd=/*@__PURE__*/ new G(1,1,1),cd=/*@__PURE__*/ new G,ld=/*@__PURE__*/ new G,ud=/*@__PURE__*/ new G,dd=/*@__PURE__*/ new rd,fd=/*@__PURE__*/ new su;var pd=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(eu(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-eu(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(eu(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-eu(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(eu(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-eu(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:H(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return dd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(dd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return fd.setFromEuler(this),this.setFromQuaternion(fd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pd.DEFAULT_ORDER=`XYZ`;var md=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}};let hd=0,gd=/*@__PURE__*/ new G,_d=/*@__PURE__*/ new su,vd=/*@__PURE__*/ new rd,yd=/*@__PURE__*/ new G,bd=/*@__PURE__*/ new G,xd=/*@__PURE__*/ new G,Sd=/*@__PURE__*/ new su,Cd=/*@__PURE__*/ new G(1,0,0),wd=/*@__PURE__*/ new G(0,1,0),Td=/*@__PURE__*/ new G(0,0,1),Ed={type:`added`},ef={type:`removed`},tf={type:`childadded`,child:null},nf={type:`childremoved`,child:null},rf=!0,af=!0;var of=class e extends Sl{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hd++}),this.uuid=El(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new G,n=new pd,r=new su,i=new G(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new rd},normalMatrix:{value:new uu}}),this.matrix=new rd,this.matrixWorld=new rd,this.matrixAutoUpdate=rf,this.matrixWorldAutoUpdate=af,this.matrixWorldNeedsUpdate=!1,this.layers=new md,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _d.setFromAxisAngle(e,t),this.quaternion.multiply(_d),this}rotateOnWorldAxis(e,t){return _d.setFromAxisAngle(e,t),this.quaternion.premultiply(_d),this}rotateX(e){return this.rotateOnAxis(Cd,e)}rotateY(e){return this.rotateOnAxis(wd,e)}rotateZ(e){return this.rotateOnAxis(Td,e)}translateOnAxis(e,t){return gd.copy(e).applyQuaternion(this.quaternion),this.position.add(gd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Cd,e)}translateY(e){return this.translateOnAxis(wd,e)}translateZ(e){return this.translateOnAxis(Td,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vd.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?yd.copy(e):yd.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),bd.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vd.lookAt(bd,yd,this.up):vd.lookAt(yd,bd,this.up),this.quaternion.setFromRotationMatrix(vd),r&&(vd.extractRotation(r.matrixWorld),_d.setFromRotationMatrix(vd),this.quaternion.premultiply(_d.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?U(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ed),tf.child=e,this.dispatchEvent(tf),tf.child=null):U(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ef),nf.child=e,this.dispatchEvent(nf),nf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vd.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vd.multiply(e.parent.matrixWorld)),e.applyMatrix4(vd),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ed),tf.child=e,this.dispatchEvent(tf),tf.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bd,e,xd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bd,Sd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return yl(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),rf}static set DEFAULT_MATRIX_AUTO_UPDATE(e){yl(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),rf=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return yl(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),af}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){yl(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),af=e}};of.DEFAULT_UP=/*@__PURE__*/ new G(0,1,0);var sf=class extends of{constructor(){super(),this.isGroup=!0,this.type=`Group`}};let cf={type:`move`};var lf=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new sf,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new sf,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new sf,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(cf)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new sf;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};let uf={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},df={h:0,s:0,l:0},ff={h:0,s:0,l:0};function pf(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var mf=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=cl){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mu.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=mu.workingColorSpace){return this.r=e,this.g=t,this.b=n,mu.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=mu.workingColorSpace){if(e=tu(e,1),t=eu(t,0,1),n=eu(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=pf(i,r,e+1/3),this.g=pf(i,r,e),this.b=pf(i,r,e-1/3)}return mu.colorSpaceToWorking(this,r),this}setStyle(e,t=cl){function n(t){t!==void 0&&parseFloat(t)<1&&H(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:H(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);H(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=cl){let n=uf[e.toLowerCase()];return n===void 0?H(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hu(e.r),this.g=hu(e.g),this.b=hu(e.b),this}copyLinearToSRGB(e){return this.r=gu(e.r),this.g=gu(e.g),this.b=gu(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=cl){return mu.workingToColorSpace(hf.copy(this),e),Math.round(eu(hf.r*255,0,255))*65536+Math.round(eu(hf.g*255,0,255))*256+Math.round(eu(hf.b*255,0,255))}getHexString(e=cl){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mu.workingColorSpace){mu.workingToColorSpace(hf.copy(this),t);let n=hf.r,r=hf.g,i=hf.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=mu.workingColorSpace){return mu.workingToColorSpace(hf.copy(this),t),e.r=hf.r,e.g=hf.g,e.b=hf.b,e}getStyle(e=cl){mu.workingToColorSpace(hf.copy(this),e);let t=hf.r,n=hf.g,r=hf.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(df),this.setHSL(df.h+e,df.s+t,df.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(df),e.getHSL(ff),df.s===0&&(df.h=ff.h),ff.s===0&&(ff.h=df.h);let n=nu(df.h,ff.h,t),r=nu(df.s,ff.s,t),i=nu(df.l,ff.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}};let hf=/*@__PURE__*/ new mf;mf.NAMES=uf;var gf=class extends of{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pd,this.environmentIntensity=1,this.environmentRotation=new pd,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}};let _f=/*@__PURE__*/ new G,vf=/*@__PURE__*/ new G,yf=/*@__PURE__*/ new G,bf=/*@__PURE__*/ new G,xf=/*@__PURE__*/ new G,Sf=/*@__PURE__*/ new G,Cf=/*@__PURE__*/ new G,wf=/*@__PURE__*/ new G,Tf=/*@__PURE__*/ new G,Ef=/*@__PURE__*/ new G,ep=/*@__PURE__*/ new Tu,tp=/*@__PURE__*/ new Tu,np=/*@__PURE__*/ new Tu;var rp=class e{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),_f.subVectors(e,t),r.cross(_f);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){_f.subVectors(r,t),vf.subVectors(n,t),yf.subVectors(e,t);let a=_f.dot(_f),o=_f.dot(vf),s=_f.dot(yf),c=vf.dot(vf),l=vf.dot(yf),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,bf)!==null&&bf.x>=0&&bf.y>=0&&bf.x+bf.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,bf)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,bf.x),s.addScaledVector(a,bf.y),s.addScaledVector(o,bf.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ep.setScalar(0),tp.setScalar(0),np.setScalar(0),ep.fromBufferAttribute(e,t),tp.fromBufferAttribute(e,n),np.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ep,i.x),a.addScaledVector(tp,i.y),a.addScaledVector(np,i.z),a}static isFrontFacing(e,t,n,r){return _f.subVectors(n,t),vf.subVectors(e,t),_f.cross(vf).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _f.subVectors(this.c,this.b),vf.subVectors(this.a,this.b),_f.cross(vf).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;xf.subVectors(r,n),Sf.subVectors(i,n),wf.subVectors(e,n);let s=xf.dot(wf),c=Sf.dot(wf);if(s<=0&&c<=0)return t.copy(n);Tf.subVectors(e,r);let l=xf.dot(Tf),u=Sf.dot(Tf);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(xf,a);Ef.subVectors(e,i);let f=xf.dot(Ef),p=Sf.dot(Ef);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Sf,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Cf.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Cf,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(xf,a).addScaledVector(Sf,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ip=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(op.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(op.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=op.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,op):op.fromBufferAttribute(r,t),op.applyMatrix4(e.matrixWorld),this.expandByPoint(op);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),sp.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),sp.copy(e.boundingBox)),sp.applyMatrix4(e.matrixWorld),this.union(sp)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,op),op.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(mp),hp.subVectors(this.max,mp),cp.subVectors(e.a,mp),lp.subVectors(e.b,mp),up.subVectors(e.c,mp),!yp(vp,cp,lp,up,hp)))return!1;dp.subVectors(lp,cp),fp.subVectors(up,lp),pp.subVectors(cp,up);let t=[0,-dp.z,dp.y,0,-fp.z,fp.y,0,-pp.z,pp.y,dp.z,0,-dp.x,fp.z,0,-fp.x,pp.z,0,-pp.x,-dp.y,dp.x,0,-fp.y,fp.x,0,-pp.y,pp.x,0];return yp(t,cp,lp,up,hp)?(gp.crossVectors(dp,fp),t=[gp.x,gp.y,gp.z],yp(t,cp,lp,up,hp)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,op).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(op).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ap[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ap[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ap[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ap[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ap[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ap[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ap[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ap[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ap)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}};let ap=[/*@__PURE__*/ new G,/*@__PURE__*/ new G,/*@__PURE__*/ new G,/*@__PURE__*/ new G,/*@__PURE__*/ new G,/*@__PURE__*/ new G,/*@__PURE__*/ new G,/*@__PURE__*/ new G],op=/*@__PURE__*/ new G,sp=/*@__PURE__*/ new ip,cp=/*@__PURE__*/ new G,lp=/*@__PURE__*/ new G,up=/*@__PURE__*/ new G,dp=/*@__PURE__*/ new G,fp=/*@__PURE__*/ new G,pp=/*@__PURE__*/ new G,mp=/*@__PURE__*/ new G,hp=/*@__PURE__*/ new G,gp=/*@__PURE__*/ new G,_p=/*@__PURE__*/ new G,vp=[1,0,0,0,1,0,0,0,1];function yp(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){_p.fromArray(e,a);let o=i.x*Math.abs(_p.x)+i.y*Math.abs(_p.y)+i.z*Math.abs(_p.z),s=t.dot(_p),c=n.dot(_p),l=r.dot(_p);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}let bp=/*@__PURE__*/ new G,xp=/*@__PURE__*/ new W,Sp=0;var Cp=class extends Sl{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sp++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=tl,this.version=0,this._normalizationScale=e===void 0?void 0:iu(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)xp.fromBufferAttribute(this,t),xp.applyMatrix3(e),this.setXY(t,xp.x,xp.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)bp.fromBufferAttribute(this,t),bp.applyMatrix3(e),this.setXYZ(t,bp.x,bp.y,bp.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)bp.fromBufferAttribute(this,t),bp.applyMatrix4(e),this.setXYZ(t,bp.x,bp.y,bp.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bp.fromBufferAttribute(this,t),bp.applyNormalMatrix(e),this.setXYZ(t,bp.x,bp.y,bp.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bp.fromBufferAttribute(this,t),bp.transformDirection(e),this.setXYZ(t,bp.x,bp.y,bp.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?au(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?ou(e,this.array):Math.round(e*t)}},wp=class extends Cp{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Tp=class extends Cp{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Ep=class extends Cp{constructor(e,t,n){super(new Float32Array(e),t,n)}};let em=/*@__PURE__*/ new ip,tm=/*@__PURE__*/ new G,nm=/*@__PURE__*/ new G;var rm=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?em.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;tm.subVectors(e,this.center);let t=tm.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(tm,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(nm.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(tm.copy(e.center).add(nm)),this.expandByPoint(tm.copy(e.center).sub(nm)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}};let im=0,am=/*@__PURE__*/ new rd,om=/*@__PURE__*/ new of,sm=/*@__PURE__*/ new G,cm=/*@__PURE__*/ new ip,lm=/*@__PURE__*/ new ip,um=/*@__PURE__*/ new G,dm=/*@__PURE__*/ new G,fm=/*@__PURE__*/ new G;var pm=class e extends Sl{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=El(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(fl(e)?Tp:wp)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new uu().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return am.makeRotationFromQuaternion(e),this.applyMatrix4(am),this}rotateX(e){return am.makeRotationX(e),this.applyMatrix4(am),this}rotateY(e){return am.makeRotationY(e),this.applyMatrix4(am),this}rotateZ(e){return am.makeRotationZ(e),this.applyMatrix4(am),this}translate(e,t,n){return am.makeTranslation(e,t,n),this.applyMatrix4(am),this}scale(e,t,n){return am.makeScale(e,t,n),this.applyMatrix4(am),this}lookAt(e){return om.lookAt(e),om.updateMatrix(),this.applyMatrix4(om.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(sm).negate(),this.translate(sm.x,sm.y,sm.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Ep(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&H(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ip);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)U(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];cm.setFromBufferAttribute(n),this.morphTargetsRelative?(dm.addVectors(this.boundingBox.min,cm.min),fm.addVectors(this.boundingBox.max,cm.max),this.boundingBox.expandByPoint(dm),this.boundingBox.expandByPoint(fm)):(this.boundingBox.expandByPoint(cm.min),this.boundingBox.expandByPoint(cm.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&U(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rm);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)U(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new G,1/0);else if(e){let n=this.boundingSphere.center;if(cm.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];lm.setFromBufferAttribute(n),this.morphTargetsRelative?(dm.addVectors(cm.min,lm.min),fm.addVectors(cm.max,lm.max),cm.expandByPoint(dm),cm.expandByPoint(fm)):(cm.expandByPoint(lm.min),cm.expandByPoint(lm.max))}cm.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)um.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(um));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)um.fromBufferAttribute(a,t),o&&(sm.fromBufferAttribute(e,t),um.add(sm)),r=Math.max(r,n.distanceToSquared(um))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&U(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){U(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Cp(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new G,s[e]=new G;let l=new G,u=new G,d=new G,f=new W,p=new W,m=new W,h=new G,g=new G;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new G,b=new G,x=new G,S=new G;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Cp(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new G,i=new G,a=new G,o=new G,s=new G,c=new G,l=new G,u=new G;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)um.fromBufferAttribute(e,t),um.normalize(),e.setXYZ(t,um.x,um.y,um.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Cp(a,r,i)}if(this.index===null)return H(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}};let mm=/*@__PURE__*/ new G,hm=/*@__PURE__*/ new G,gm=/*@__PURE__*/ new uu;var _m=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=mm.subVectors(n,t).cross(hm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(mm),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||gm.getNormalMatrix(e),r=this.coplanarPoint(mm).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}};let vm=0;var ym=class extends Sl{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=El(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new mf(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){H(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?H(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new mf().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new _m().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new W().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new W().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}};let bm=/*@__PURE__*/ new G,xm=/*@__PURE__*/ new G,Sm=/*@__PURE__*/ new G,Cm=/*@__PURE__*/ new G;var wm=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bm)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=bm.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bm.copy(this.origin).addScaledVector(this.direction,t),bm.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){xm.copy(e).add(t).multiplyScalar(.5),Sm.copy(t).sub(e).normalize(),Cm.copy(this.origin).sub(xm);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Sm),o=Cm.dot(this.direction),s=-Cm.dot(Sm),c=Cm.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(xm).addScaledVector(Sm,d),f}intersectSphere(e,t){if(e.radius<0)return null;bm.subVectors(e.center,this.origin);let n=bm.dot(this.direction),r=bm.dot(bm)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,bm)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,I=1/w,L=T-P*D,ee=E-F*D,R=O-P*A,te=k-F*A,ne=j-P*N,re=M-F*N,ie=ne*te-re*R,ae=L*re-ee*ne,oe=R*ee-te*L;if(r){if(ie<0||ae<0||oe<0)return null}else if((ie<0||ae<0||oe<0)&&(ie>0||ae>0||oe>0))return null;let se=ie+ae+oe;if(se===0)return null;let ce=I*(ie*D+ae*A+oe*N);return(se>0?ce<0:ce>0)?null:this.at(ce/se,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Tm=class extends ym{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new mf(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pd,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};let Em=/*@__PURE__*/ new rd,eh=/*@__PURE__*/ new wm,th=/*@__PURE__*/ new rm,nh=/*@__PURE__*/ new G,rh=/*@__PURE__*/ new G,ih=/*@__PURE__*/ new G,ah=/*@__PURE__*/ new G,oh=/*@__PURE__*/ new G,sh=/*@__PURE__*/ new G,ch=/*@__PURE__*/ new G,lh=/*@__PURE__*/ new W,uh=/*@__PURE__*/ new W,dh=/*@__PURE__*/ new W,fh=/*@__PURE__*/ new Tu,ph=/*@__PURE__*/ new Tu,mh=/*@__PURE__*/ new G,hh=/*@__PURE__*/ new G;var gh=class extends of{constructor(e=new pm,t=new Tm){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){ph.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(fh.fromBufferAttribute(a[e],t),o?ph.addScaledVector(fh,r):ph.addScaledVector(fh.sub(n),r))}n.add(ph)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),th.copy(n.boundingSphere),th.applyMatrix4(i),eh.copy(e.ray).recast(e.near),th.containsPoint(eh.origin)===!1&&(eh.intersectSphere(th,nh)===null||eh.origin.distanceToSquared(nh)>(e.far-e.near)**2)||(Em.copy(i).invert(),eh.copy(e.ray).applyMatrix4(Em),(n.boundingBox===null||eh.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,eh)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=vh(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=vh(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=vh(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=vh(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function _h(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;hh.copy(s),hh.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(hh);return c<n.near||c>n.far?null:{distance:c,point:hh.clone(),object:e}}function vh(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,rh),e.getVertexAttribute(`position`,c,ih),e.getVertexAttribute(`position`,l,ah);let u=_h(e,t,n,r,rh,ih,ah,mh);if(u){let t=new G;rp.getBarycoord(mh,rh,ih,ah,t),i&&(e.getVertexAttribute(`uv`,s,lh),e.getVertexAttribute(`uv`,c,uh),e.getVertexAttribute(`uv`,l,dh),u.uv=new W().addScaledVector(lh,t.x).addScaledVector(uh,t.y).addScaledVector(dh,t.z)),a&&(e.getVertexAttribute(`uv1`,s,lh),e.getVertexAttribute(`uv1`,c,uh),e.getVertexAttribute(`uv1`,l,dh),u.uv1=new W().addScaledVector(lh,t.x).addScaledVector(uh,t.y).addScaledVector(dh,t.z)),o&&(e.getVertexAttribute(`normal`,s,oh),e.getVertexAttribute(`normal`,c,sh),e.getVertexAttribute(`normal`,l,ch),u.normal=new G().addScaledVector(oh,t.x).addScaledVector(sh,t.y).addScaledVector(ch,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new G,materialIndex:0};rp.getNormal(rh,ih,ah,n.normal),u.face=n,u.barycoord=t}return u}var yh=class extends wu{constructor(e=null,t=1,n=1,r,i,a,o,s,c=Cc,l=Cc,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},bh=class extends Cp{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};let xh=/*@__PURE__*/ new rd,Sh=/*@__PURE__*/ new rd,Ch=[],wh=/*@__PURE__*/ new ip,Th=/*@__PURE__*/ new rd,Eh=/*@__PURE__*/ new gh,eg=/*@__PURE__*/ new rm;var tg=class extends gh{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new bh(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Th)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ip),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xh),wh.copy(e.boundingBox).applyMatrix4(xh),this.boundingBox.union(wh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new rm),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xh),eg.copy(e.boundingSphere).applyMatrix4(xh),this.boundingSphere.union(eg)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Eh.geometry=this.geometry,Eh.material=this.material,Eh.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),eg.copy(this.boundingSphere),eg.applyMatrix4(n),e.ray.intersectsSphere(eg)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,xh),Sh.multiplyMatrices(n,xh),Eh.matrixWorld=Sh,Eh.raycast(e,Ch);for(let e=0,n=Ch.length;e<n;e++){let n=Ch[e];n.instanceId=i,n.object=this,t.push(n)}Ch.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new bh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new yh(new Float32Array(r*this.count),r,this.count,1028,tl));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}};let ng=/*@__PURE__*/ new rm,rg=/*@__PURE__*/ new W(.5,.5),ig=/*@__PURE__*/ new G;var ag=class{constructor(e=new _m,t=new _m,n=new _m,r=new _m,i=new _m,a=new _m){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ng.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ng.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ng)}intersectsSprite(e){ng.center.set(0,0,0);let t=rg.distanceTo(e.center);return ng.radius=.7071067811865476+t,ng.applyMatrix4(e.matrixWorld),this.intersectsSphere(ng)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ig.x=r.normal.x>0?e.max.x:e.min.x,ig.y=r.normal.y>0?e.max.y:e.min.y,ig.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ig)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};let og=/*@__PURE__*/ new rd;var sg=class e{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];og.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new ag),n[e].setFromProjectionMatrix(og,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ag),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},cg=class extends wu{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},lg=class extends wu{constructor(e,t,n=el,r,i,a,o=Cc,s=Cc,c,l=il,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new bu(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ug=class extends lg{constructor(e,t=el,n=301,r,i,a=Cc,o=Cc,s,c=il){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},dg=class extends wu{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},fg=class e extends pm{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Ep(c,3)),this.setAttribute(`normal`,new Ep(l,3)),this.setAttribute(`uv`,new Ep(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new G;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},pg=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){H(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new W:new G);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new G,r=[],i=[],a=[],o=new G,s=new rd;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new G)}i[0]=new G,a[0]=new G;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(eu(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(eu(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},mg=class extends pg{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new W){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},hg=class extends mg{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function gg(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}let _g=/*@__PURE__*/ new G,vg=/*@__PURE__*/ new G,yg=/*@__PURE__*/ new gg,bg=/*@__PURE__*/ new gg,xg=/*@__PURE__*/ new gg;var Sg=class extends pg{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new G){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(vg.subVectors(n[0],n[1]).add(n[0]),s=vg);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(_g.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=_g),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),yg.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),bg.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),xg.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(yg.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),bg.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),xg.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(yg.calc(o),bg.calc(o),xg.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new G().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Cg(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function wg(e,t){let n=1-e;return n*n*t}function Tg(e,t){return 2*(1-e)*e*t}function Eg(e,t){return e*e*t}function e_(e,t,n,r){return wg(e,t)+Tg(e,n)+Eg(e,r)}function t_(e,t){let n=1-e;return n*n*n*t}function n_(e,t){let n=1-e;return 3*n*n*e*t}function r_(e,t){return 3*(1-e)*e*e*t}function i_(e,t){return e*e*e*t}function a_(e,t,n,r,i){return t_(e,t)+n_(e,n)+r_(e,r)+i_(e,i)}var o_=class extends pg{constructor(e=new W,t=new W,n=new W,r=new W){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new W){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(a_(e,n.x,r.x,i.x,a.x),a_(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},s_=class extends pg{constructor(e=new G,t=new G,n=new G,r=new G){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new G){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(a_(e,n.x,r.x,i.x,a.x),a_(e,n.y,r.y,i.y,a.y),a_(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},c_=class extends pg{constructor(e=new W,t=new W){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new W){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},l_=class extends pg{constructor(e=new G,t=new G){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new G){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},u_=class extends pg{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){let n=this.v0,r=this.v1,i=this.v2;return t.set(e_(e,n.x,r.x,i.x),e_(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},d_=class extends pg{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){let n=this.v0,r=this.v1,i=this.v2;return t.set(e_(e,n.x,r.x,i.x),e_(e,n.y,r.y,i.y),e_(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},f_=class extends pg{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new W){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(Cg(a,o.x,s.x,c.x,l.x),Cg(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new W().fromArray(n))}return this}},p_=/*#__PURE__*/ Object.freeze({__proto__:null,ArcCurve:hg,CatmullRomCurve3:Sg,CubicBezierCurve:o_,CubicBezierCurve3:s_,EllipseCurve:mg,LineCurve:c_,LineCurve3:l_,QuadraticBezierCurve:u_,QuadraticBezierCurve3:d_,SplineCurve:f_}),m_=class extends pg{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new p_[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new p_[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},h_=class extends m_{constructor(e){super(),this.type=`Path`,this.currentPoint=new W,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new c_(this.currentPoint.clone(),new W(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new u_(this.currentPoint.clone(),new W(e,t),new W(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new o_(this.currentPoint.clone(),new W(e,t),new W(n,r),new W(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new f_([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new mg(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},g_=class extends h_{constructor(e){super(e),this.uuid=El(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new h_().fromJSON(n))}return this}};function __(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=v_(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=T_(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return b_(a,o,n,s,c,l,0),o}function v_(e,t,n,r,i){let a;if(i===S1(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=y1(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=y1(i/r|0,e[i],e[i+1],a);return a&&d1(a,a.next)&&(b1(a),a=a.next),a}function y_(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(d1(n,n.next)||u1(n.prev,n,n.next)===0)){if(b1(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function b_(e,t,n,r,i,a,o){if(!e)return;!o&&a&&r1(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?S_(e,r,i,a):x_(e))t.push(c.i,e.i,l.i),b1(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=C_(y_(e),t),b_(e,t,n,r,i,a,2)):o===2&&w_(e,t,n,r,i,a):b_(y_(e),t,n,r,i,a,1);break}}}function x_(e){let t=e.prev,n=e,r=e.next;if(u1(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&c1(i,s,a,c,o,l,m.x,m.y)&&u1(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function S_(e,t,n,r){let i=e.prev,a=e,o=e.next;if(u1(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=a1(p,m,t,n,r),v=a1(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&c1(s,u,c,d,l,f,y.x,y.y)&&u1(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&c1(s,u,c,d,l,f,b.x,b.y)&&u1(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&c1(s,u,c,d,l,f,y.x,y.y)&&u1(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&c1(s,u,c,d,l,f,b.x,b.y)&&u1(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function C_(e,t){let n=e;do{let r=n.prev,i=n.next.next;!d1(r,i)&&f1(r,n,n.next,i)&&g1(r,i)&&g1(i,r)&&(t.push(r.i,n.i,i.i),b1(n),b1(n.next),n=e=i),n=n.next}while(n!==e);return y_(n)}function w_(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&l1(o,e)){let s=v1(o,e);o=y_(o,o.next),s=y_(s,s.next),b_(o,t,n,r,i,a,0),b_(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function T_(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=v_(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(o1(o))}i.sort(E_);for(let e=0;e<i.length;e++)n=e1(i[e],n);return n}function E_(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function e1(e,t){let n=t1(e,t);if(!n)return t;let r=v1(n,e);return y_(r,r.next),y_(n,n.next)}function t1(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(d1(e,n))return n;do{if(d1(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&s1(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);g1(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&n1(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function n1(e,t){return u1(e.prev,e,t.prev)<0&&u1(t.next,e,e.next)<0}function r1(e,t,n,r){let i=e;do i.z===0&&(i.z=a1(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,i1(i)}function i1(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function a1(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function o1(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function s1(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function c1(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&s1(e,t,n,r,i,a,o,s)}function l1(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!h1(e,t)&&(g1(e,t)&&g1(t,e)&&_1(e,t)&&(u1(e.prev,e,t.prev)||u1(e,t.prev,t))||d1(e,t)&&u1(e.prev,e,e.next)>0&&u1(t.prev,t,t.next)>0)}function u1(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function d1(e,t){return e.x===t.x&&e.y===t.y}function f1(e,t,n,r){let i=m1(u1(e,t,n)),a=m1(u1(e,t,r)),o=m1(u1(n,r,e)),s=m1(u1(n,r,t));return!!(i!==a&&o!==s||i===0&&p1(e,n,t)||a===0&&p1(e,r,t)||o===0&&p1(n,e,r)||s===0&&p1(n,t,r))}function p1(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function m1(e){return e>0?1:e<0?-1:0}function h1(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&f1(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function g1(e,t){return u1(e.prev,e,e.next)<0?u1(e,t,e.next)>=0&&u1(e,e.prev,t)>=0:u1(e,t,e.prev)<0||u1(e,e.next,t)<0}function _1(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function v1(e,t){let n=x1(e.i,e.x,e.y),r=x1(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function y1(e,t,n,r){let i=x1(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function b1(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function x1(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function S1(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var C1=class{static triangulate(e,t,n=2){return __(e,t,n)}},w1=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];T1(e),E1(n,e);let a=e.length;t.forEach(T1);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,E1(n,t[e]);let o=C1.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function T1(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function E1(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var e0=class e extends pm{constructor(e=new g_([new W(.5,.5),new W(-.5,.5),new W(-.5,-.5),new W(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new Ep(r,3)),this.setAttribute(`uv`,new Ep(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?t0:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new G,b=new G,x=new G}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;w1.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];w1.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||U(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new W(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new W(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let M=[],N,P=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];N=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),N[e]=A(t[e],t[r],t[i]);M.push(N),P=P.concat(N)}let F;if(p===0)F=w1.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);R(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];N=M[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],N[e],a);R(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}F=w1.triangulateShape(e,t)}let I=F.length,L=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],P[e],L):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),R(x.x,x.y,x.z)):R(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],P[t],L):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),R(x.x,x.y,x.z)):R(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);R(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],N[e],r);_?R(i.x,i.y+g[s-1].y,g[s-1].x+n):R(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<I;e++){let n=F[e];te(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<I;e++){let n=F[e];te(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<I;e++){let t=F[e];te(t[2],t[1],t[0])}for(let e=0;e<I;e++){let t=F[e];te(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;ee(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ee(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function ee(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);ne(t+r+n,t+i+n,t+i+a,t+r+a)}}}function R(e,t,n){a.push(e),a.push(t),a.push(n)}function te(e,t,i){re(e),re(t),re(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);ie(o[0]),ie(o[1]),ie(o[2])}function ne(e,t,i,a){re(e),re(t),re(a),re(t),re(i),re(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);ie(s[0]),ie(s[1]),ie(s[3]),ie(s[1]),ie(s[2]),ie(s[3])}function re(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function ie(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return n0(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new p_[i.type]().fromJSON(i)),new e(r,t.options)}};let t0={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new W(a,o),new W(s,c),new W(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new W(o,1-c),new W(l,1-d),new W(f,1-m),new W(h,1-_)]:[new W(s,1-c),new W(u,1-d),new W(p,1-m),new W(g,1-_)]}};function n0(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var r0=class e extends pm{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Ep(p,3)),this.setAttribute(`normal`,new Ep(m,3)),this.setAttribute(`uv`,new Ep(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},i0=class e extends pm{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new G,d=new G,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Ep(p,3)),this.setAttribute(`normal`,new Ep(m,3)),this.setAttribute(`uv`,new Ep(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},a0=class extends ym{constructor(e){super(),this.isShadowMaterial=!0,this.type=`ShadowMaterial`,this.color=new mf(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function o0(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(c0(i))i.isRenderTargetTexture?(H(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(c0(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function s0(e){let t={};for(let n=0;n<e.length;n++){let r=o0(e[n]);for(let e in r)t[e]=r[e]}return t}function c0(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function l0(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function u0(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:mu.workingColorSpace}let d0={clone:o0,merge:s0};var f0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,p0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,m0=class extends ym{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=f0,this.fragmentShader=p0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=o0(e.uniforms),this.uniformsGroups=l0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new mf().setHex(r.value);break;case`v2`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new G().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Tu().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new uu().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new rd().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},h0=class extends m0{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},g0=class extends ym{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new mf(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mf(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new W(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pd,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},_0=class extends g0{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new W(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new mf(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new mf(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new mf(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return eu(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return yl(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){yl(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},v0=class extends ym{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},y0=class extends ym{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function b0(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function x0(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var S0=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},C0=class extends S0{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case 2401:i=e,o=2*t-n;break;case 2402:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case 2401:a=e,s=2*n-t;break;case 2402:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},w0=class extends S0{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},T0=class extends S0{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},E0=class extends S0{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=nv(n,t,g,y,r);i[p]=ev(x,o,_,b,m)}return i}};function ev(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function tv(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function nv(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=ev(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=tv(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var rv=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=b0(t,this.TimeBufferType),this.values=b0(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:b0(e.times,Array),values:b0(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),x0(e.settings)&&(n.settings={inTangents:b0(e.settings.inTangents,Array),outTangents:b0(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new T0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new w0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new C0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new E0(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case sl:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return H(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sl;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;x0(this.settings)&&(iv(this.settings.inTangents,e),iv(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;x0(this.settings)&&(av(this.settings.inTangents,e),av(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(U(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(U(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){U(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){U(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&pl(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){U(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===2302,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,x0(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function iv(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function av(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}rv.prototype.ValueTypeName=``,rv.prototype.TimeBufferType=Float32Array,rv.prototype.ValueBufferType=Float32Array,rv.prototype.DefaultInterpolation=2301;var ov=class extends rv{constructor(e,t,n){super(e,t,n)}};ov.prototype.ValueTypeName=`bool`,ov.prototype.ValueBufferType=Array,ov.prototype.DefaultInterpolation=sl,ov.prototype.InterpolantFactoryMethodLinear=void 0,ov.prototype.InterpolantFactoryMethodSmooth=void 0;var sv=class extends rv{constructor(e,t,n,r){super(e,t,n,r)}};sv.prototype.ValueTypeName=`color`;var cv=class extends rv{constructor(e,t,n,r){super(e,t,n,r)}};cv.prototype.ValueTypeName=`number`;var lv=class extends S0{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)su.slerpFlat(i,0,a,c-o,a,c,s);return i}},uv=class extends rv{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new lv(this.times,this.values,this.getValueSize(),e)}};uv.prototype.ValueTypeName=`quaternion`,uv.prototype.InterpolantFactoryMethodSmooth=void 0;var dv=class extends rv{constructor(e,t,n){super(e,t,n)}};dv.prototype.ValueTypeName=`string`,dv.prototype.ValueBufferType=Array,dv.prototype.DefaultInterpolation=sl,dv.prototype.InterpolantFactoryMethodLinear=void 0,dv.prototype.InterpolantFactoryMethodSmooth=void 0;var fv=class extends rv{constructor(e,t,n,r){super(e,t,n,r)}};fv.prototype.ValueTypeName=`vector`;var pv=class extends of{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new mf(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},mv=class extends pv{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(of.DEFAULT_UP),this.updateMatrix(),this.groundColor=new mf(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}};let hv=/*@__PURE__*/ new rd,gv=/*@__PURE__*/ new G,_v=/*@__PURE__*/ new G;var vv=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new W(512,512),this.mapType=Ec,this.map=null,this.mapPass=null,this.matrix=new rd,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ag,this._frameExtents=new W(1,1),this._viewportCount=1,this._viewports=[new Tu(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;gv.setFromMatrixPosition(e.matrixWorld),t.position.copy(gv),_v.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(_v),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){hv.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(hv,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(hv)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};let yv=/*@__PURE__*/ new G,bv=/*@__PURE__*/ new su,xv=/*@__PURE__*/ new G;var Sv=class extends of{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new rd,this.projectionMatrix=new rd,this.projectionMatrixInverse=new rd,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(yv,bv,xv),xv.x===1&&xv.y===1&&xv.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yv,bv,xv.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(yv,bv,xv),xv.x===1&&xv.y===1&&xv.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yv,bv,xv.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}};let Cv=/*@__PURE__*/ new G,wv=/*@__PURE__*/ new W,Tv=/*@__PURE__*/ new W;var Ev=class extends Sv{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Tl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(wl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Tl*2*Math.atan(Math.tan(wl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Cv.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Cv.x,Cv.y).multiplyScalar(-e/Cv.z),Cv.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Cv.x,Cv.y).multiplyScalar(-e/Cv.z)}getViewSize(e,t){return this.getViewBounds(e,wv,Tv),t.subVectors(Tv,wv)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(wl*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ey=class extends Sv{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ty=class extends vv{constructor(){super(new ey(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ny=class extends pv{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(of.DEFAULT_UP),this.updateMatrix(),this.target=new of,this.shadow=new ty}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ry=class extends of{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ev(-90,1,e,t);r.layers=this.layers,this.add(r);let i=new Ev(-90,1,e,t);i.layers=this.layers,this.add(i);let a=new Ev(-90,1,e,t);a.layers=this.layers,this.add(a);let o=new Ev(-90,1,e,t);o.layers=this.layers,this.add(o);let s=new Ev(-90,1,e,t);s.layers=this.layers,this.add(s);let c=new Ev(-90,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},iy=class extends Ev{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};let ay=/* @__PURE__ */ RegExp(`[\\[\\]\\.:\\/]`,`g`),oy=/* @__PURE__ */ RegExp(`^((?:[^\\[\\]\\.:\\/]+[\\/:])*)([^\\[\\]:\\/]+)?(?:\\.([^\\[\\]\\.:\\/]+)(?:\\[(.+)\\])?)?\\.([^\\[\\]\\.:\\/]+)(?:\\[(.+)\\])?$`),sy=[`material`,`materials`,`bones`,`map`],cy=[`__proto__`,`constructor`,`prototype`];var ly=class{constructor(e,t,n){let r=n||uy.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},uy=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(ay,``)}static parseTrackName(e){let t=oy.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);sy.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){H(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(cy.includes(r)||cy.includes(n.objectIndex)||cy.includes(i)||cy.includes(a)){U(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){U(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){U(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){U(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){U(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){U(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){U(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){U(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){U(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){U(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){U(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){U(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function dy(e,t,n,r){let i=fy(r);switch(n){case 1021:return e*t;case 1028:case 1029:return e*t/i.components*i.byteLength;case ol:case 1031:return e*t*2/i.components*i.byteLength;case 1022:return e*t*3/i.components*i.byteLength;case rl:case 1033:return e*t*4/i.components*i.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function fy(e){switch(e){case Ec:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case nl:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case el:case 1013:case tl:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}uy.Composite=ly,uy.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},uy.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},uy.prototype.GetterByBindingType=[uy.prototype._getValue_direct,uy.prototype._getValue_array,uy.prototype._getValue_arrayElement,uy.prototype._getValue_toArray],uy.prototype.SetterByBindingTypeAndVersioning=[[uy.prototype._setValue_direct,uy.prototype._setValue_direct_setNeedsUpdate,uy.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[uy.prototype._setValue_array,uy.prototype._setValue_array_setNeedsUpdate,uy.prototype._setValue_array_setMatrixWorldNeedsUpdate],[uy.prototype._setValue_arrayElement,uy.prototype._setValue_arrayElement_setNeedsUpdate,uy.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[uy.prototype._setValue_fromArray,uy.prototype._setValue_fromArray_setNeedsUpdate,uy.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?H(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);
/**
* @license
* Copyright 2010-2026 Three.js Authors
* SPDX-License-Identifier: MIT
*/
function py(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function my(e){let t=/* @__PURE__ */ new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}let hy={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`};var gy=class extends ed{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new cg(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new fg(5,5,5),i=new m0({name:`CubemapFromEquirect`,uniforms:o0(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new gh(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=wc),new ry(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},_y=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ry(1,10,null),this._boxMesh=new gh(new fg(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=xy(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=by(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xy(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=by(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function vy(e,t,n){return new gy(e,{minFilter:Tc,generateMipmaps:t,type:nl,colorSpace:ll,depthBuffer:n})}function yy(e,t,n){return new m0({name:e,uniforms:t,vertexShader:hy.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function by(e){return yy(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function xy(e){return yy(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Sy=class{constructor(e){this._cubeMapGenerator=new _y(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(ru(6/i),16),256),o=Math.min(2*a,256),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=vy(a,!1,!1),n.texture.minFilter=wc);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Cy());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ru(n),256),512);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=vy(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Cy(){return yy(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}let K={common:{diffuse:{value:/*@__PURE__*/ new mf(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:/*@__PURE__*/ new uu},alphaMap:{value:null},alphaMapTransform:{value:/*@__PURE__*/ new uu},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:/*@__PURE__*/ new uu}},envmap:{envMap:{value:null},envMapRotation:{value:/*@__PURE__*/ new uu},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:/*@__PURE__*/ new uu}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:/*@__PURE__*/ new uu}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:/*@__PURE__*/ new uu},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:/*@__PURE__*/ new uu},normalScale:{value:/*@__PURE__*/ new W(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:/*@__PURE__*/ new uu},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:/*@__PURE__*/ new uu}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:/*@__PURE__*/ new uu}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:/*@__PURE__*/ new uu}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:/*@__PURE__*/ new mf(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:/*@__PURE__*/ new mf(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:/*@__PURE__*/ new uu},alphaTest:{value:0},uvTransform:{value:/*@__PURE__*/ new uu}},sprite:{diffuse:{value:/*@__PURE__*/ new mf(0xffffff)},opacity:{value:1},center:{value:/*@__PURE__*/ new W(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:/*@__PURE__*/ new uu},alphaMap:{value:null},alphaMapTransform:{value:/*@__PURE__*/ new uu},alphaTest:{value:0}}},wy={basic:{uniforms:/*@__PURE__*/ s0([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.fog]),vertexShader:hy.meshbasic_vert,fragmentShader:hy.meshbasic_frag},lambert:{uniforms:/*@__PURE__*/ s0([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:/*@__PURE__*/ new mf(0)},envMapIntensity:{value:1}}]),vertexShader:hy.meshlambert_vert,fragmentShader:hy.meshlambert_frag},phong:{uniforms:/*@__PURE__*/ s0([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:/*@__PURE__*/ new mf(0)},specular:{value:/*@__PURE__*/ new mf(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:hy.meshphong_vert,fragmentShader:hy.meshphong_frag},standard:{uniforms:/*@__PURE__*/ s0([K.common,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.roughnessmap,K.metalnessmap,K.fog,K.lights,{emissive:{value:/*@__PURE__*/ new mf(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:hy.meshphysical_vert,fragmentShader:hy.meshphysical_frag},toon:{uniforms:/*@__PURE__*/ s0([K.common,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.gradientmap,K.fog,K.lights,{emissive:{value:/*@__PURE__*/ new mf(0)}}]),vertexShader:hy.meshtoon_vert,fragmentShader:hy.meshtoon_frag},matcap:{uniforms:/*@__PURE__*/ s0([K.common,K.bumpmap,K.normalmap,K.displacementmap,K.fog,{matcap:{value:null}}]),vertexShader:hy.meshmatcap_vert,fragmentShader:hy.meshmatcap_frag},points:{uniforms:/*@__PURE__*/ s0([K.points,K.fog]),vertexShader:hy.points_vert,fragmentShader:hy.points_frag},dashed:{uniforms:/*@__PURE__*/ s0([K.common,K.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:hy.linedashed_vert,fragmentShader:hy.linedashed_frag},depth:{uniforms:/*@__PURE__*/ s0([K.common,K.displacementmap]),vertexShader:hy.depth_vert,fragmentShader:hy.depth_frag},normal:{uniforms:/*@__PURE__*/ s0([K.common,K.bumpmap,K.normalmap,K.displacementmap,{opacity:{value:1}}]),vertexShader:hy.meshnormal_vert,fragmentShader:hy.meshnormal_frag},sprite:{uniforms:/*@__PURE__*/ s0([K.sprite,K.fog]),vertexShader:hy.sprite_vert,fragmentShader:hy.sprite_frag},background:{uniforms:{uvTransform:{value:/*@__PURE__*/ new uu},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:hy.background_vert,fragmentShader:hy.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:/*@__PURE__*/ new uu}},vertexShader:hy.backgroundCube_vert,fragmentShader:hy.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:hy.cube_vert,fragmentShader:hy.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:hy.equirect_vert,fragmentShader:hy.equirect_frag},distance:{uniforms:/*@__PURE__*/ s0([K.common,K.displacementmap,{referencePosition:{value:/*@__PURE__*/ new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:hy.distance_vert,fragmentShader:hy.distance_frag},shadow:{uniforms:/*@__PURE__*/ s0([K.lights,K.fog,{color:{value:/*@__PURE__*/ new mf(0)},opacity:{value:1}}]),vertexShader:hy.shadow_vert,fragmentShader:hy.shadow_frag}};wy.physical={uniforms:/*@__PURE__*/ s0([wy.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:/*@__PURE__*/ new uu},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:/*@__PURE__*/ new uu},clearcoatNormalScale:{value:/*@__PURE__*/ new W(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:/*@__PURE__*/ new uu},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:/*@__PURE__*/ new uu},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:/*@__PURE__*/ new uu},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:/*@__PURE__*/ new uu},sheen:{value:0},sheenColor:{value:/*@__PURE__*/ new mf(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:/*@__PURE__*/ new uu},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:/*@__PURE__*/ new uu},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:/*@__PURE__*/ new uu},transmissionSamplerSize:{value:/*@__PURE__*/ new W},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:/*@__PURE__*/ new uu},attenuationDistance:{value:0},attenuationColor:{value:/*@__PURE__*/ new mf(0)},specularColor:{value:/*@__PURE__*/ new mf(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:/*@__PURE__*/ new uu},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:/*@__PURE__*/ new uu},anisotropyVector:{value:/*@__PURE__*/ new W},anisotropyMap:{value:null},anisotropyMapTransform:{value:/*@__PURE__*/ new uu}}]),vertexShader:hy.meshphysical_vert,fragmentShader:hy.meshphysical_frag};let Ty={r:0,b:0,g:0},Ey=/*@__PURE__*/ new rd,e2=/*@__PURE__*/ new uu;e2.set(-1,0,0,0,1,0,0,0,1);function t2(e,t,n,r,i,a){let o=new mf(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=/* @__PURE__ */ new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new Sy(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(Ty,u0(e)),n.buffers.color.setClear(Ty.r,Ty.g,Ty.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new gh(new fg(1,1,1),new m0({name:`BackgroundCubeMaterial`,uniforms:o0(wy.backgroundCube.uniforms),vertexShader:wy.backgroundCube.vertexShader,fragmentShader:wy.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Ey.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(e2),l.material.toneMapped=mu.getTransfer(i.colorSpace)!==dl,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new gh(new r0(2,2),new m0({name:`BackgroundMaterial`,uniforms:o0(wy.background.uniforms),vertexShader:wy.background.vertexShader,fragmentShader:wy.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=mu.getTransfer(i.colorSpace)!==dl,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=/* @__PURE__ */ new WeakMap,m!==null&&(m.dispose(),m=null)}}}function n2(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=d(null),a=i,o=!1;function s(){return e.createVertexArray()}function c(t){return e.bindVertexArray(t)}function l(t){return e.deleteVertexArray(t)}function u(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let c=e.isInstancedMesh===!0?e.id:0,l=o[c];l===void 0&&(l={},o[c]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let f=u[a];return f===void 0&&(f=d(s()),u[a]=f),f}function d(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function f(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function p(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function m(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function h(e){g(e,0)}function g(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function _(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function v(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function y(n,r,i,a){m();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)g(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)h(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)v(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)g(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)h(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)v(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}_()}function b(){x(),o=!0,a!==i&&(a=i,c(a.object))}function x(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,s,l){let d=!1,m=u(n,s,i,r);a!==m&&(a=m,c(a.object)),(d=f(n,s,i,l))&&p(n,s,i,l),l!==null&&t.update(l,e.ELEMENT_ARRAY_BUFFER),(d||o)&&(o=!1,y(n,r,i,s),l!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(l).buffer))},reset:b,resetDefaultState:x,dispose:function(){b();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)l(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)l(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)l(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)l(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:m,enableAttribute:h,disableUnusedAttributes:_}}function r2(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function i2(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(H(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&H(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&H(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function a2(e){let t=this,n=null,r=0,i=!1,a=!1,o=new _m,s=new uu,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}let o2=/*@__PURE__*/ new G,s2=/*@__PURE__*/ new mf;var c2=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new _y(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=o2}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(s2));let h=new ry(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(256,ru(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?256:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=vy(e,!1,!1),n=Math.log2(e)-3;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=vy(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=l2(),this._integrationMaterial=u2());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/16);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-3)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(256*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=d2());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function l2(){return yy(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function u2(){return yy(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:16}},`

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
	`)}function d2(){return yy(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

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
	`)}function f2(e){let t=/* @__PURE__ */ new WeakMap,n=/* @__PURE__ */ new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new gy(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new c2(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new c2(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=/* @__PURE__ */ new WeakMap,n=/* @__PURE__ */ new WeakMap,r!==null&&(r.dispose(),r=null)}}}function p2(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&yl(`WebGLRenderer: `+e+` extension not supported.`),t}}}function m2(e,t,n,r){let i={},a=/* @__PURE__ */ new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?Tp:wp)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function h2(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function g2(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:U(`WebGLInfo: Unknown draw mode:`,r)}}}}function _2(e,t,n){let r=/* @__PURE__ */ new WeakMap,i=new Tu;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],p=0;e===!0&&(p=1),n===!0&&(p=2),a===!0&&(p=3);let m=o.attributes.position.count*p,h=1;m>t.maxTextureSize&&(h=Math.ceil(m/t.maxTextureSize),m=t.maxTextureSize);let g=new Float32Array(m*h*4*u),_=new td(g,m,h,u);_.type=tl,_.needsUpdate=!0;let v=p*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=m*h*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new W(m,h)},r.set(o,d);function f(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,f)}o.addEventListener(`dispose`,f)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function v2(e,t,n,r,i){let a=/* @__PURE__ */ new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=/* @__PURE__ */ new WeakMap}}}let y2={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function b2(e,t,n,r,i,a){let o=new ed(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new pm;u.setAttribute(`position`,new Ep([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Ep([0,2,0,0,2,0],2));let d=new h0({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new gh(u,d),p=new ey(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new ed(t,n,{type:nl,depthBuffer:!1,stencilBuffer:!1}),c=new ed(t,n,{type:nl,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new lg(t,n),a===!0&&(l.format=al,l.type=1020)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},mu.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=y2[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}let x2=/*@__PURE__*/ new wu,S2=/*@__PURE__*/ new lg(1,1),C2=/*@__PURE__*/ new ug(1),w2=/*@__PURE__*/ new td,T2=/*@__PURE__*/ new nd,E2=/*@__PURE__*/ new cg,e4=[],t4=[],n4=/* @__PURE__ */ new Float32Array(16),r4=/* @__PURE__ */ new Float32Array(9),i4=/* @__PURE__ */ new Float32Array(4);function a4(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=e4[i];if(a===void 0&&(a=new Float32Array(i),e4[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function o4(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function s4(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function c4(e,t){let n=t4[t];n===void 0&&(n=new Int32Array(t),t4[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function l4(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function u4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(o4(n,t))return;e.uniform2fv(this.addr,t),s4(n,t)}}function d4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(o4(n,t))return;e.uniform3fv(this.addr,t),s4(n,t)}}function f4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(o4(n,t))return;e.uniform4fv(this.addr,t),s4(n,t)}}function p4(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(o4(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),s4(n,t)}else{if(o4(n,r))return;i4.set(r),e.uniformMatrix2fv(this.addr,!1,i4),s4(n,r)}}function m4(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(o4(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),s4(n,t)}else{if(o4(n,r))return;r4.set(r),e.uniformMatrix3fv(this.addr,!1,r4),s4(n,r)}}function h4(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(o4(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),s4(n,t)}else{if(o4(n,r))return;n4.set(r),e.uniformMatrix4fv(this.addr,!1,n4),s4(n,r)}}function g4(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function _4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(o4(n,t))return;e.uniform2iv(this.addr,t),s4(n,t)}}function v4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(o4(n,t))return;e.uniform3iv(this.addr,t),s4(n,t)}}function y4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(o4(n,t))return;e.uniform4iv(this.addr,t),s4(n,t)}}function b4(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function x4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(o4(n,t))return;e.uniform2uiv(this.addr,t),s4(n,t)}}function S4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(o4(n,t))return;e.uniform3uiv(this.addr,t),s4(n,t)}}function C4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(o4(n,t))return;e.uniform4uiv(this.addr,t),s4(n,t)}}function w4(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function T4(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?w4(S2):x2,n.setTexture2D(t||a,i)}function E4(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||T2,i)}function e3(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?w4(C2):E2,n.setTextureCube(t||a,i)}function t3(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||w2,i)}function n3(e){switch(e){case 5126:return l4;case 35664:return u4;case 35665:return d4;case 35666:return f4;case 35674:return p4;case 35675:return m4;case 35676:return h4;case 5124:case 35670:return g4;case 35667:case 35671:return _4;case 35668:case 35672:return v4;case 35669:case 35673:return y4;case 5125:return b4;case 36294:return x4;case 36295:return S4;case 36296:return C4;case 35678:case 36198:case 36298:case 36306:case 35682:return T4;case 35679:case 36299:case 36307:return E4;case 35680:case 36300:case 36308:case 36293:return e3;case 36289:case 36303:case 36311:case 36292:return t3}}function r3(e,t){e.uniform1fv(this.addr,t)}function i3(e,t){let n=a4(t,this.size,2);e.uniform2fv(this.addr,n)}function a3(e,t){let n=a4(t,this.size,3);e.uniform3fv(this.addr,n)}function o3(e,t){let n=a4(t,this.size,4);e.uniform4fv(this.addr,n)}function s3(e,t){let n=a4(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function c3(e,t){let n=a4(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function l3(e,t){let n=a4(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function u3(e,t){e.uniform1iv(this.addr,t)}function d3(e,t){e.uniform2iv(this.addr,t)}function f3(e,t){e.uniform3iv(this.addr,t)}function p3(e,t){e.uniform4iv(this.addr,t)}function m3(e,t){e.uniform1uiv(this.addr,t)}function h3(e,t){e.uniform2uiv(this.addr,t)}function g3(e,t){e.uniform3uiv(this.addr,t)}function _3(e,t){e.uniform4uiv(this.addr,t)}function v3(e,t,n){let r=this.cache,i=t.length,a=c4(n,i),o;o4(r,a)||(e.uniform1iv(this.addr,a),s4(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?w4(S2):x2;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function y3(e,t,n){let r=this.cache,i=t.length,a=c4(n,i);o4(r,a)||(e.uniform1iv(this.addr,a),s4(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||T2,a[e])}function b3(e,t,n){let r=this.cache,i=t.length,a=c4(n,i),o;o4(r,a)||(e.uniform1iv(this.addr,a),s4(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?w4(C2):E2;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function x3(e,t,n){let r=this.cache,i=t.length,a=c4(n,i);o4(r,a)||(e.uniform1iv(this.addr,a),s4(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||w2,a[e])}function S3(e){switch(e){case 5126:return r3;case 35664:return i3;case 35665:return a3;case 35666:return o3;case 35674:return s3;case 35675:return c3;case 35676:return l3;case 5124:case 35670:return u3;case 35667:case 35671:return d3;case 35668:case 35672:return f3;case 35669:case 35673:return p3;case 5125:return m3;case 36294:return h3;case 36295:return g3;case 36296:return _3;case 35678:case 36198:case 36298:case 36306:case 35682:return v3;case 35679:case 36299:case 36307:return y3;case 35680:case 36300:case 36308:case 36293:return b3;case 36289:case 36303:case 36311:case 36292:return x3}}var C3=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=n3(t.type)}},w3=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=S3(t.type)}},T3=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}};let E3=/(\w+)(\])?(\[|\.)?/g;function e6(e,t){e.seq.push(t),e.map[t.id]=t}function t6(e,t,n){let r=e.name,i=r.length;for(E3.lastIndex=0;;){let a=E3.exec(r),o=E3.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){e6(n,l===void 0?new C3(s,e,t):new w3(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new T3(s),e6(n,e)),n=e}}}var n6=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);t6(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function r6(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}let i6=0;function a6(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}let o6=/*@__PURE__*/ new uu;function s6(e){mu._getMatrix(o6,mu.workingColorSpace,e);let t=`mat3( ${o6.elements.map(e=>e.toFixed(4))} )`;switch(mu.getTransfer(e)){case ul:return[t,`LinearTransferOETF`];case dl:return[t,`sRGBTransferOETF`];default:return H(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function c6(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+a6(e.getShaderSource(t),r)}return i}function l6(e,t){let n=s6(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}let u6={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function d6(e,t){let n=u6[t];return n===void 0?(H(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}let f6=/*@__PURE__*/ new G;function p6(){return mu.getLuminanceCoefficients(f6),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${f6.x.toFixed(4)}, ${f6.y.toFixed(4)}, ${f6.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function m6(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(_6).join(`
`)}function h6(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function g6(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function _6(e){return e!==``}function v6(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function y6(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}let b6=/^[ \t]*#include +<([\w\d./]+)>/gm;function x6(e){return e.replace(b6,S6)}function S6(e,t){let n=hy[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return x6(n)}let C6=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function w6(e){return e.replace(C6,T6)}function T6(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function E6(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}let eb={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function tb(e){return eb[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}let nb={302:`ENVMAP_MODE_REFRACTION`};function rb(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:nb[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}let ib={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function ab(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:ib[e.combine]||`ENVMAP_BLENDING_NONE`}function ob(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=tb(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=rb(n),d=ab(n),f=m6(n),p=h6(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(_6).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(_6).join(`
`)).length>0&&(g+=`
`)):(h=[E6(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(_6).join(`
`),g=[E6(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:hy.tonemapping_pars_fragment,n.toneMapping===0?``:d6(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,hy.colorspace_pars_fragment,l6(`linearToOutputTexel`,n.outputColorSpace),p6(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(_6).join(`
`)),o=x6(o),o=v6(o,n),o=y6(o,n),s=x6(s),s=v6(s,n),s=y6(s,n),o=w6(o),s=w6(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=r6(i,i.VERTEX_SHADER,v),x=r6(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=c6(i,b,`vertex`),n=c6(i,x,`fragment`);U(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):H(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new n6(i,m),w=g6(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,37297)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=i6++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}let sb=0;var cb=class{constructor(){this.shaderCache=/* @__PURE__ */ new Map,this.materialCache=/* @__PURE__ */ new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=/* @__PURE__ */ new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new lb(e),t.set(e,n)),n}},lb=class{constructor(e){this.id=sb++,this.code=e,this.usedTimes=0}};function ub(e){return e===1030||e===37490||e===36285}function db(e,t,n,r,i,a){let o=new md,s=new cb,c=/* @__PURE__ */ new Set,l=[],u=/* @__PURE__ */ new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision))!==i.precision&&H(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`);let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0,E,D,O,k;if(_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3),x){let e=wy[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,F=!!i.matcap,I=!!b,L=I&&b.isPMREMTexture===!0,ee=!!i.aoMap,R=!!i.lightMap,te=!!i.bumpMap&&i.wireframe===!1,ne=!!i.normalMap,re=!!i.displacementMap,ie=!!i.emissiveMap,ae=!!i.metalnessMap,oe=!!i.roughnessMap,se=i.anisotropy>0,ce=i.clearcoat>0,le=i.diffuseRoughness>0,ue=i.dispersion>0,de=i.retroreflectivity>0,fe=i.iridescence>0,pe=i.sheen>0,me=i.transmission>0,he=se&&!!i.anisotropyMap,ge=ce&&!!i.clearcoatMap,_e=ce&&!!i.clearcoatNormalMap,ve=ce&&!!i.clearcoatRoughnessMap,ye=le&&!!i.diffuseRoughnessMap,z=fe&&!!i.iridescenceMap,be=fe&&!!i.iridescenceThicknessMap,B=pe&&!!i.sheenColorMap,xe=pe&&!!i.sheenRoughnessMap,V=!!i.specularMap,Se=!!i.specularColorMap,Ce=!!i.specularIntensityMap,we=me&&!!i.transmissionMap,Te=me&&!!i.thicknessMap,Ee=!!i.gradientMap,et=!!i.alphaMap,tt=i.alphaTest>0,nt=!!i.alphaHash,rt=!!i.extensions,it=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(it=e.toneMapping);let at=L?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,ot={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:mu.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:F,envMap:I,envMapMode:I&&b.mapping,envMapPMREM:L,envMapMaxLod:L?at.length-1:null,envMapSize:L?at[0].width:null,aoMap:ee,lightMap:R,bumpMap:te,normalMap:ne,displacementMap:re,emissiveMap:ie,normalMapObjectSpace:ne&&i.normalMapType===1,normalMapTangentSpace:ne&&i.normalMapType===0,packedNormalMap:ne&&i.normalMapType===0&&ub(i.normalMap.format),metalnessMap:ae,roughnessMap:oe,anisotropy:se,anisotropyMap:he,clearcoat:ce,clearcoatMap:ge,clearcoatNormalMap:_e,clearcoatRoughnessMap:ve,diffuseRoughness:le,diffuseRoughnessMap:ye,dispersion:ue,retroreflection:de,iridescence:fe,iridescenceMap:z,iridescenceThicknessMap:be,sheen:pe,sheenColorMap:B,sheenRoughnessMap:xe,specularMap:V,specularColorMap:Se,specularIntensityMap:Ce,transmission:me,transmissionMap:we,thicknessMap:Te,gradientMap:Ee,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:et,alphaTest:tt,alphaHash:nt,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:ee&&p(i.aoMap.channel),lightMapUv:R&&p(i.lightMap.channel),bumpMapUv:te&&p(i.bumpMap.channel),normalMapUv:ne&&p(i.normalMap.channel),displacementMapUv:re&&p(i.displacementMap.channel),emissiveMapUv:ie&&p(i.emissiveMap.channel),metalnessMapUv:ae&&p(i.metalnessMap.channel),roughnessMapUv:oe&&p(i.roughnessMap.channel),anisotropyMapUv:he&&p(i.anisotropyMap.channel),clearcoatMapUv:ge&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:_e&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ye&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:z&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:be&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:B&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:xe&&p(i.sheenRoughnessMap.channel),specularMapUv:V&&p(i.specularMap.channel),specularColorMapUv:Se&&p(i.specularColorMap.channel),specularIntensityMapUv:Ce&&p(i.specularIntensityMap.channel),transmissionMapUv:we&&p(i.transmissionMap.channel),thicknessMapUv:Te&&p(i.thicknessMap.channel),alphaMapUv:et&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(ne||se),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(P||et),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&ne===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:it,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&mu.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ie&&i.emissiveMap.isVideoTexture===!0&&mu.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:rt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(rt&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ot.vertexUv1s=c.has(1),ot.vertexUv2s=c.has(2),ot.vertexUv3s=c.has(3),c.clear(),ot},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=wy[t];n=d0.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new ob(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function fb(){let e=/* @__PURE__ */ new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=/* @__PURE__ */ new WeakMap}}}function pb(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function mb(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function hb(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||pb),r.length>1&&r.sort(t||mb),i.length>1&&i.sort(t||mb)}}}function gb(){let e=/* @__PURE__ */ new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new hb,e.set(t,[i])):n>=r.length?(i=new hb,r.push(i)):i=r[n],i},dispose:function(){e=/* @__PURE__ */ new WeakMap}}}function _b(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new G,color:new mf};break;case`SpotLight`:n={position:new G,direction:new G,color:new mf,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new G,color:new mf,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new G,skyColor:new mf,groundColor:new mf};break;case`RectAreaLight`:n={color:new mf,position:new G,halfWidth:new G,halfHeight:new G}}return e[t.id]=n,n}}}function vb(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}let yb=0;function bb(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function xb(e){let t=new _b,n=vb(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new G,a=new rd,o=new rd;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(bb);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=K.LTC_FLOAT_1,r.rectAreaLTC2=K.LTC_FLOAT_2):(r.rectAreaLTC1=K.LTC_HALF_1,r.rectAreaLTC2=K.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=yb++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function Sb(e){let t=new xb(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function Cb(e){let t=/* @__PURE__ */ new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Sb(e),t.set(n,[a])):r>=i.length?(a=new Sb(e),i.push(a)):a=i[r],a},dispose:function(){t=/* @__PURE__ */ new WeakMap}}}let wb=[/*@__PURE__*/ new G(1,0,0),/*@__PURE__*/ new G(-1,0,0),/*@__PURE__*/ new G(0,1,0),/*@__PURE__*/ new G(0,-1,0),/*@__PURE__*/ new G(0,0,1),/*@__PURE__*/ new G(0,0,-1)],Tb=[/*@__PURE__*/ new G(0,-1,0),/*@__PURE__*/ new G(0,-1,0),/*@__PURE__*/ new G(0,0,1),/*@__PURE__*/ new G(0,0,-1),/*@__PURE__*/ new G(0,-1,0),/*@__PURE__*/ new G(0,-1,0)],Eb=/*@__PURE__*/ new rd,e8=/*@__PURE__*/ new G,t8=/*@__PURE__*/ new G;function n8(e,t,n){let r=new ag,i=new W,a=new W,o=new Tu,s=new v0,c=new y0,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new m0({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new W},radius:{value:4}},vertexShader:`void main() {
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
}`}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new pm;m.setAttribute(`position`,new Cp(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new gh(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(H(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){H(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){H(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new ed(i.x,i.y,{format:ol,type:nl,minFilter:wc,magFilter:wc,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new lg(i.x,i.y,tl),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=il,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Cc,d.map.depthTexture.magFilter=Cc}else l.isPointLight?(d.map=new gy(i.x),d.map.depthTexture=new ug(i.x,el)):(d.map=new ed(i.x,i.y),d.map.depthTexture=new lg(i.x,i.y,el)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=il,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=wc,d.map.depthTexture.magFilter=wc):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Cc,d.map.depthTexture.magFilter=Cc);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),e8.setFromMatrixPosition(l.matrixWorld),e.position.copy(e8),t8.copy(e.position),t8.add(wb[t]),e.up.copy(Tb[t]),e.lookAt(t8),e.updateMatrixWorld(),n.makeTranslation(-e8.x,-e8.y,-e8.z),Eb.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(Eb,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new ed(i.x,i.y,{format:ol,type:nl}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function r8(e,t){let n=new function(){let t=!1,n=new Tu,r=null,i=new Tu(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ne(e.DEPTH_TEST):re(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=xl[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ne(e.STENCIL_TEST):re(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=/* @__PURE__ */ new WeakMap,s={},c={},l={},u=/* @__PURE__ */ new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new mf(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},F=e.getParameter(e.SCISSOR_BOX),I=e.getParameter(e.VIEWPORT),L=new Tu().fromArray(F),ee=new Tu().fromArray(I);function R(t,n,r,i){let a=/* @__PURE__ */ new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let te={};te[e.TEXTURE_2D]=R(e.TEXTURE_2D,e.TEXTURE_2D,1),te[e.TEXTURE_CUBE_MAP]=R(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),te[e.TEXTURE_2D_ARRAY]=R(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),te[e.TEXTURE_3D]=R(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ne(e.DEPTH_TEST),r.setFunc(3),se(!1),ce(1),ne(e.CULL_FACE),oe(0);function ne(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function re(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ie={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ie[103]=e.MIN,ie[104]=e.MAX;let ae={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function oe(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(re(e.BLEND),p=!1);else if(p===!1&&(ne(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:U(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:U(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:U(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:U(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ie[n],ie[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ae[r],ae[i],ae[o],ae[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function se(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function ce(t){t===0?re(e.CULL_FACE):(ne(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function le(t,n,i){t?(ne(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):re(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ne,disable:re,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:oe,setMaterial:function(t,a){t.side===2?re(e.CULL_FACE):ne(e.CULL_FACE);let o=t.side===1;a&&(o=!o),se(o),t.blending===1&&t.transparent===!1?oe(0):oe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),le(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ne(e.SAMPLE_ALPHA_TO_COVERAGE):re(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:se,setCullFace:ce,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:le,setScissorTest:function(t){t?ne(e.SCISSOR_TEST):re(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||te[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=/* @__PURE__ */ new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},scissor:function(t){L.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),L.copy(t))},viewport:function(t){ee.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ee.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=/* @__PURE__ */ new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new mf(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,L.set(0,0,e.canvas.width,e.canvas.height),ee.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function i8(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new W,u=/* @__PURE__ */ new WeakMap,d=/* @__PURE__ */ new Set,f,p=/* @__PURE__ */ new WeakMap,m=/* @__PURE__ */ new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):ml(`canvas`)}function v(e,t,n){let r=1,i=_e(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),H(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&H(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];H(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||H(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?ul:mu.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,H(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),N(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&M(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function M(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function N(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let P=0;function F(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function I(t,i){let a=r.get(t);if(t.isVideoTexture&&he(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)H(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)H(`WebGLRenderer: Texture marked for update but image is incomplete`);else{oe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function L(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?se(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ee={1e3:e.REPEAT,[Sc]:e.CLAMP_TO_EDGE,1002:e.MIRRORED_REPEAT},R={[Cc]:e.NEAREST,1004:e.NEAREST_MIPMAP_NEAREST,1005:e.NEAREST_MIPMAP_LINEAR,[wc]:e.LINEAR,1007:e.LINEAR_MIPMAP_NEAREST,[Tc]:e.LINEAR_MIPMAP_LINEAR},te={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ne(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&yl(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=Cc,s=s!==1003&&s!==1006&&a.mipmaps.length>0?1004:Cc),e.texParameteri(n,e.TEXTURE_WRAP_S,ee[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ee[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ee[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,R[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,R[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,te[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function re(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=F(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&M(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ie(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ae(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ie(n.start,r.width,4),c=ie(t.start,r.width,4);n.start<=i+1&&a===c&&ie(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function oe(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=re(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=mu.getPrimaries(mu.workingColorSpace),r=o.colorSpace===``?null:mu.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=ge(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);ne(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===al,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&ae(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=dy(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=dy(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=_e(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=_e(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function se(t,o,s){if(o.image.length!==6)return;let c=re(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=mu.getPrimaries(mu.workingColorSpace),r=o.colorSpace===``?null:mu.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=ge(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(ne(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===al,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=_e(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ce(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),me(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,pe(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function le(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;me(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,pe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,pe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);me(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,pe(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,pe(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ue(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?L(i.depthTexture,0):I(i.depthTexture,0);let u=c.__webglTexture,d=pe(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)me(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)me(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function de(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ue(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ue(i.__webglFramebuffer[0],t,0):ue(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),le(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),le(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let fe=[];function pe(e){return Math.min(i.maxSamples,e.samples)}function me(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function he(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function ge(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(mu.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&H(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):U(`WebGLTextures: Unsupported texture color space:`,n)),t}function _e(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=P;return e>=i.maxTextures&&H(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),P+=1,e},this.resetTextureUnits=function(){P=0},this.getTextureUnits=function(){return P},this.setTextureUnits=function(e){P=e},this.setTexture2D=I,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?oe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?oe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=L,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ce(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&de(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&me(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=pe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),le(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ne(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ce(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ce(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ne(c,a),ce(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ne(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ce(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ce(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&de(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(me(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(fe.length=0,fe.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&fe.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,fe))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=me,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function a8(e,t){return{convert:function(n,r=``){let i,a=mu.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var o8=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new dg(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new m0({vertexShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new gh(new r0(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},s8=class extends Sl{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new o8,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new W,C=null,w=null,T=new Ev;T.viewport=new Tu;let E=new Ev;E.viewport=new Tu;let D=[T,E],O=new iy,k=null,A=null;function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,I.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function P(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new lf,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new lf,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new lf,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&H(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&H(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?al:il,a=_.stencil?1020:el);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new ed(d.textureWidth,d.textureHeight,{format:rl,type:Ec,depthTexture:new lg(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ed(f.framebufferWidth,f.framebufferHeight,{format:rl,type:Ec,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),I.setContext(r),I.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;P(O,i);for(let e=0;e<a.length;e++)P(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Tl*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,O,i)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let F=null,I=new py;I.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new Ev,o.layers.enable(n),o.viewport=new Tu,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new dg,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}F&&F(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){F=e},this.dispose=function(){}}};let c8=/*@__PURE__*/ new rd,l8=/*@__PURE__*/ new uu;l8.set(-1,0,0,0,1,0,0,0,1);function u8(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(c8.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(l8),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function a(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function o(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function s(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function c(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function l(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function u(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function d(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function f(e,t){t.matcap&&(e.matcap.value=t.matcap)}function p(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,u0(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,t,n,m,h){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?r(e,t):t.isMeshLambertMaterial?(r(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(r(e,t),l(e,t)):t.isMeshPhongMaterial?(r(e,t),c(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(r(e,t),u(e,t),t.isMeshPhysicalMaterial&&d(e,t,h)):t.isMeshMatcapMaterial?(r(e,t),f(e,t)):t.isMeshDepthMaterial?r(e,t):t.isMeshDistanceMaterial?(r(e,t),p(e,t)):t.isMeshNormalMaterial?r(e,t):t.isLineBasicMaterial?(i(e,t),t.isLineDashedMaterial&&a(e,t)):t.isPointsMaterial?o(e,t,n,m):t.isSpriteMaterial?s(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}}}function d8(e,t,n,r){let i={},a={};function o(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function s(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)c(t[n],e,n,a);else c(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function c(t,n,r,i){if(u(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=p(i,!0);l(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else l(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function l(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function u(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)d(i[n],e,n)===!0&&(t=!0);return t}return d(i,r,a)}function d(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function f(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=p(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function p(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?H(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):H(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function m(t){let n=t.target;n.removeEventListener(`dispose`,m),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(e,n){let c=i[e.id];c===void 0&&(f(e),c=o(e),i[e.id]=c,e.addEventListener(`dispose`,m));let l=n.program;r.updateUBOMapping(e,l);let u=t.render.frame;a[e.id]!==u&&(s(e),a[e.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}let f8=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),p8=null;function m8(){return p8===null&&(p8=new yh(f8,16,16,ol,nl),p8.name=`DFG_LUT`,p8.minFilter=wc,p8.magFilter=wc,p8.wrapS=Sc,p8.wrapT=Sc,p8.generateMipmaps=!1,p8.needsUpdate=!0),p8}var h8=class{constructor(e={}){let{canvas:t=hl(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Ec}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=/* @__PURE__ */ new Set([1033,1031,1029]),g=/* @__PURE__ */ new Set([Ec,el,1012,1020,1017,1018]),_=/* @__PURE__ */ new Uint32Array(4),v=/* @__PURE__ */ new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=cl;let j=0,M=0,N=null,P=-1,F=null,I=new Tu,L=new Tu,ee=null,R=new mf(0),te=0,ne=t.width,re=t.height,ie=1,ae=null,oe=null,se=new Tu(0,0,ne,re),ce=new Tu(0,0,ne,re),le=!1,ue=new ag,de=new sg,fe=!1,pe=!1,me=new rd,he=new G,ge=new Tu,_e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ve=!1;function ye(){return N===null?ie:1}let z=n;function be(e,n){return t.getContext(e,n)}let B,xe,V,Se,Ce,we,Te,Ee,et,tt,nt,rt,it,at,ot,st,ct,lt,ut,dt,ft,pt,mt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,_t,!1),t.addEventListener(`webglcontextrestored`,vt,!1),t.addEventListener(`webglcontextcreationerror`,yt,!1),z===null){let t=`webgl2`;if((z=be(t,e))===null)throw be(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ht()}catch(e){throw t.removeEventListener(`webglcontextlost`,_t,!1),t.removeEventListener(`webglcontextrestored`,vt,!1),t.removeEventListener(`webglcontextcreationerror`,yt,!1),U(`WebGLRenderer: `+e.message),e}function ht(){B=new p2(z),B.init(),ft=new a8(z,B),xe=new i2(z,B,e,ft),V=new r8(z,B),xe.reversedDepthBuffer&&d&&V.buffers.depth.setReversed(!0),O=z.createFramebuffer(),k=z.createFramebuffer(),A=z.createFramebuffer(),Se=new g2(z),Ce=new fb,we=new i8(z,B,V,Ce,xe,ft,Se),Te=new f2(T),Ee=new my(z),pt=new n2(z,Ee),et=new m2(z,Ee,Se,pt),tt=new v2(z,et,Ee,pt,Se),lt=new _2(z,xe,we),ot=new a2(Ce),nt=new db(T,Te,B,xe,pt,ot),rt=new u8(T,Ce),it=new gb,at=new Cb(B),ct=new t2(T,Te,V,tt,p,s),st=new n8(T,tt,xe),mt=new d8(z,Se,xe,V),ut=new r2(z,B,Se),dt=new h2(z,B,Se),Se.programs=nt.programs,T.capabilities=xe,T.extensions=B,T.properties=Ce,T.renderLists=it,T.shadowMap=st,T.state=V,T.info=Se}m!==1009&&(w=new b2(m,t.width,t.height,o,r,i));let gt=new s8(T,z);function _t(e){e.preventDefault(),_l(`WebGLRenderer: Context Lost.`),E=!0}function vt(){_l(`WebGLRenderer: Context Restored.`),E=!1;let e=Se.autoReset,t=st.enabled,n=st.autoUpdate,r=st.needsUpdate,i=st.type;ht(),Se.autoReset=e,st.enabled=t,st.autoUpdate=n,st.needsUpdate=r,st.type=i}function yt(e){U(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function bt(e){let t=e.target;t.removeEventListener(`dispose`,bt),function(e){(function(e){let t=Ce.get(e).programs;t!==void 0&&(t.forEach(function(e){nt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&nt.releaseShaderCache(e)})(e),Ce.remove(e)}(t)}function xt(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),fe===!0&&ot.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,on(e,t,r),e.side=0,e.needsUpdate=!0,on(e,t,r),e.side=2):on(e,t,r)}this.xr=gt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let e=B.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=B.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(e){e!==void 0&&e!==ie&&(ie=e,this.setSize(ne,re,!1))},this.getSize=function(e){return e.set(ne,re)},this.setSize=function(e,n,r=!0){gt.isPresenting?H(`WebGLRenderer: Can't change size while VR device is presenting.`):(ne=e,re=n,t.width=Math.floor(e*ie),t.height=Math.floor(n*ie),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ne*ie,re*ie).floor()},this.setDrawingBufferSize=function(e,n,r){ne=e,re=n,ie=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)U(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){H(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(I)},this.getViewport=function(e){return e.copy(se)},this.setViewport=function(e,t,n,r){e.isVector4?se.set(e.x,e.y,e.z,e.w):se.set(e,t,n,r),V.viewport(I.copy(se).multiplyScalar(ye()).round())},this.getScissor=function(e){return e.copy(ce)},this.setScissor=function(e,t,n,r){e.isVector4?ce.set(e.x,e.y,e.z,e.w):ce.set(e,t,n,r),V.scissor(L.copy(ce).multiplyScalar(ye()).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(e){V.setScissorTest(le=e)},this.setOpaqueSort=function(e){ae=e},this.setTransparentSort=function(e){oe=e},this.getClearColor=function(e){return e.copy(ct.getClearColor())},this.setClearColor=function(){ct.setClearColor(...arguments)},this.getClearAlpha=function(){return ct.getClearAlpha()},this.setClearAlpha=function(){ct.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=ct.getClearColor(),r=ct.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,z.clearBufferuiv(z.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,z.clearBufferiv(z.COLOR,0,v))}else r|=z.COLOR_BUFFER_BIT}t&&(r|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&z.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,_t,!1),t.removeEventListener(`webglcontextrestored`,vt,!1),t.removeEventListener(`webglcontextcreationerror`,yt,!1),w!==null&&w.dispose(),ct.dispose(),it.dispose(),at.dispose(),we.dispose(),Ce.dispose(),Te.dispose(),tt.dispose(),et.dispose(),pt.dispose(),mt.dispose(),nt.dispose(),gt.dispose(),gt.removeEventListener(`sessionstart`,Ct),gt.removeEventListener(`sessionend`,wt),Tt.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=_e);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=_e),we.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:mu.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Te.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=Ce.get(r),b=x.state.lights;if(fe===!0&&(pe===!0||e!==F)){let t=e===F&&r.id===P;ot.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==ot.numPlanes||v.numIntersection!==ot.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===an(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=Ce.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=on(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):on(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(V.useProgram(w.program)&&(k=O=E=!0),r.id!==P&&(P=r.id,O=!0),E||F!==e){V.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(z,`projectionMatrix`,e.projectionMatrix),A.setValue(z,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(z,he.setFromMatrixPosition(e.matrixWorld)),xe.logarithmicDepthBuffer&&A.setValue(z,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(z,`isOrthographic`,e.isOrthographicCamera===!0),F!==e&&(F=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(z,`sunShadowMap`,b.state.sunShadowMap,we),b.state.directionalShadowMap.length>0&&A.setValue(z,`directionalShadowMap`,b.state.directionalShadowMap,we),b.state.spotShadowMap.length>0&&A.setValue(z,`spotShadowMap`,b.state.spotShadowMap,we),b.state.pointShadowMap.length>0&&A.setValue(z,`pointShadowMap`,b.state.pointShadowMap,we)),i.isSkinnedMesh){A.setOptional(z,i,`bindMatrix`),A.setOptional(z,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(z,`boneTexture`,e.boneTexture,we))}i.isBatchedMesh&&(A.setOptional(z,i,`batchingTexture`),A.setValue(z,`batchingTexture`,i._matricesTexture,we),A.setOptional(z,i,`batchingIdTexture`),A.setValue(z,`batchingIdTexture`,i._indirectTexture,we),A.setOptional(z,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(z,`batchingColorTexture`,i._colorsTexture,we));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&lt.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(z,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=m8()),O){if(A.setValue(z,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,k),a&&r.fog===!0&&rt.refreshFogUniforms(j,a),rt.refreshMaterialUniforms(j,r,ie,re,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}n6.upload(z,sn(v),j,we)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(n6.upload(z,sn(v),j,we),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(z,`center`,i.center),A.setValue(z,`modelViewMatrix`,i.modelViewMatrix),A.setValue(z,`normalMatrix`,i.normalMatrix),A.setValue(z,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];mt.update(n,w),mt.bind(n,w)}}return w}(e,t,n,r,i);V.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=et.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;pt.setup(i,r,s,n,c);let h,g=ut;if(c!==null&&(h=Ee.get(c),(g=dt).setIndex(h)),i.isMesh)r.wireframe===!0?(V.setLineWidth(r.wireframeLinewidth*ye()),g.setMode(z.LINES)):g.setMode(z.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),V.setLineWidth(e*ye()),i.isLineSegments?g.setMode(z.LINES):i.isLineLoop?g.setMode(z.LINE_LOOP):g.setMode(z.LINE_STRIP)}else i.isPoints?g.setMode(z.POINTS):i.isSprite&&g.setMode(z.TRIANGLES);if(i.isBatchedMesh){if(B.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ee.get(c).bytesPerElement:1,o=Ce.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(z,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=at.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),pe=this.localClippingEnabled,(fe=ot.init(this.clippingPlanes,pe))===!0&&ot.setGlobalState(this.clippingPlanes,t),D!==null&&st.render(x.state.shadowsArray,n,t);let r=/* @__PURE__ */ new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];xt(o,n,t,e),r.add(o)}else xt(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=Ce.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}B.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let St=null;function Ct(){Tt.stop()}function wt(){Tt.start()}let Tt=new py;function Et(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?de:ue;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ge.setFromMatrixPosition(e.matrixWorld).applyMatrix4(me);let i=tt.update(e),a=e.material;a.visible&&b.push(e,i,a,n,ge.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?de:ue;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=tt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ge.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ge.copy(e.boundingSphere.center)),ge.applyMatrix4(e.matrixWorld).applyMatrix4(me)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,ge.z,s,t)}}else a.visible&&b.push(e,i,a,n,ge.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Et(i[e],t,n,r)}function en(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),fe===!0&&ot.setGlobalState(T.clippingPlanes,n),r&&V.viewport(I.copy(r)),i.length>0&&nn(i,t,n),a.length>0&&nn(a,t,n),o.length>0&&nn(o,t,n),V.buffers.depth.setTest(!0),V.buffers.depth.setMask(!0),V.buffers.color.setMask(!0),V.setPolygonOffset(!1)}function tn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=B.has(`EXT_color_buffer_half_float`)||B.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new ed(1,1,{generateMipmaps:!0,type:e?nl:Ec,minFilter:Tc,samples:Math.max(4,xe.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:mu.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||I;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(R),(te=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),ve&&ct.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),fe===!0&&ot.setGlobalState(T.clippingPlanes,r),nn(e,n,r),we.updateMultisampleRenderTarget(a),we.updateRenderTargetMipmap(a),B.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,rn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(we.updateMultisampleRenderTarget(a),we.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(R,te),d!==void 0&&(r.viewport=d),T.toneMapping=u}function nn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&rn(o,t,n,s,l,c)}}function rn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function an(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function on(e,t,n){t.isScene!==!0&&(t=_e);let r=Ce.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=nt.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=nt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Te.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,bt),l=/* @__PURE__ */ new Map,r.programs=l,r.programVariants=/* @__PURE__ */ new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return cn(e,s),d}else s.uniforms=nt.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=nt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=ot.uniform),cn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=an(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function sn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=n6.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function cn(e,t){let n=Ce.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function ln(e){let t=Ce.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=xe.textureFormatReadable(e.format),t.__typeReadable=xe.textureTypeReadable(e.type)),t}Tt.setAnimationLoop(function(e){St&&St(e)}),typeof self<`u`&&Tt.setContext(self),this.setAnimationLoop=function(e){St=e,gt.setAnimationLoop(e),e===null?Tt.stop():Tt.start()},gt.addEventListener(`sessionstart`,Ct),gt.addEventListener(`sessionend`,wt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){U(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=gt.enabled===!0&&gt.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(t),t=gt.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=at.get(e,C.length),x.init(t),x.state.textureUnits=we.getTextureUnits(),C.push(x),me.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?de.setFromArrayCamera(t):ue.setFromProjectionMatrix(me,2e3,t.reversedDepth),pe=this.localClippingEnabled,fe=ot.init(this.clippingPlanes,pe),b=it.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,gt.enabled===!0&&gt.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&Et(e,t,-1/0,T.sortObjects)}Et(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(ae,oe),(ve=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1)&&ct.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),fe===!0&&ot.beginShadows();let i=x.state.shadowsArray;if(st.render(i,e,t),fe===!0&&ot.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)tn(n,r,e,i[t]);ve&&ct.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];en(b,e,n,n.viewport)}}else r.length>0&&tn(n,r,e,t),ve&&ct.render(e),en(b,e,t)}N!==null&&M===0&&(we.updateMultisampleRenderTarget(N),we.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),pt.resetDefaultState(),P=-1,F=null,C.pop(),C.length>0?(x=C[C.length-1],we.setTextureUnits(x.state.textureUnits),fe===!0&&ot.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()},this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=Ce.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),Ce.get(e.texture).__webglTexture=t,Ce.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=Ce.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=Ce.get(e);if(o.__useDefaultFramebuffer!==void 0){V.bindFramebuffer(z.FRAMEBUFFER,o.__webglFramebuffer),I.copy(e.viewport),L.copy(e.scissor),ee=e.scissorTest,V.viewport(I),V.scissor(L),V.setScissorTest(ee),P=-1;return}if(o.__webglFramebuffer===void 0)we.setupRenderTarget(e);else if(o.__hasExternalTextures)we.rebindTextures(e,Ce.get(e.texture).__webglTexture,Ce.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&Ce.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);we.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=Ce.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&we.useMultisampledRTT(e)===!1?Ce.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,I.copy(e.viewport),L.copy(e.scissor),ee=e.scissorTest}else I.copy(se).multiplyScalar(ie).round(),L.copy(ce).multiplyScalar(ie).round(),ee=le;if(n!==0&&(r=O),V.bindFramebuffer(z.FRAMEBUFFER,r)&&V.drawBuffers(e,r),V.viewport(I),V.scissor(L),V.setScissorTest(ee),i){let r=Ce.get(e.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=Ce.get(e.textures[r]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=Ce.get(e.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,t.__webglTexture,n)}P=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=Ce.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=V.getBoundFramebuffer(z.READ_FRAMEBUFFER);V.bindFramebuffer(z.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+s);let u=ln(o);if(u.__formatReadable===!1){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&z.readPixels(t,n,r,i,ft.convert(c),ft.convert(l),a)}finally{V.bindFramebuffer(z.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=Ce.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=V.getBoundFramebuffer(z.READ_FRAMEBUFFER);V.bindFramebuffer(z.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+s);let f=ln(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,p),z.bufferData(z.PIXEL_PACK_BUFFER,a.byteLength,z.STREAM_READ),z.readPixels(t,n,r,i,ft.convert(u),ft.convert(d),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),V.bindFramebuffer(z.READ_FRAMEBUFFER,o);let m=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await bl(z,m,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,p),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,a),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(p),z.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;we.setTexture2D(e,0),V.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,n,0,0,o,s,i,a),V.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=ft.convert(t.format),_=ft.convert(t.type),v;t.isData3DTexture?(we.setTexture3D(t,0),v=z.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(we.setTexture2DArray(t,0),v=z.TEXTURE_2D_ARRAY):(we.setTexture2D(t,0),v=z.TEXTURE_2D),V.activeTexture(z.TEXTURE0),V.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,t.flipY),V.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),V.pixelStorei(z.UNPACK_ALIGNMENT,t.unpackAlignment);let y=V.getParameter(z.UNPACK_ROW_LENGTH),b=V.getParameter(z.UNPACK_IMAGE_HEIGHT),x=V.getParameter(z.UNPACK_SKIP_PIXELS),S=V.getParameter(z.UNPACK_SKIP_ROWS),C=V.getParameter(z.UNPACK_SKIP_IMAGES);V.pixelStorei(z.UNPACK_ROW_LENGTH,h.width),V.pixelStorei(z.UNPACK_IMAGE_HEIGHT,h.height),V.pixelStorei(z.UNPACK_SKIP_PIXELS,l),V.pixelStorei(z.UNPACK_SKIP_ROWS,u),V.pixelStorei(z.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=Ce.get(e),r=Ce.get(t),h=Ce.get(n.__renderTarget),g=Ce.get(r.__renderTarget);V.bindFramebuffer(z.READ_FRAMEBUFFER,h.__webglFramebuffer),V.bindFramebuffer(z.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ce.get(e).__webglTexture,i,d+n),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ce.get(t).__webglTexture,a,m+n)),z.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,z.DEPTH_BUFFER_BIT,z.NEAREST);V.bindFramebuffer(z.READ_FRAMEBUFFER,null),V.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||Ce.has(e)){let n=Ce.get(e),r=Ce.get(t);V.bindFramebuffer(z.READ_FRAMEBUFFER,k),V.bindFramebuffer(z.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,n.__webglTexture,i),T?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,r.__webglTexture,a),i===0?T?z.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):z.copyTexSubImage2D(v,a,f,p,l,u,o,s):z.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,z.COLOR_BUFFER_BIT,z.NEAREST);V.bindFramebuffer(z.READ_FRAMEBUFFER,null),V.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?z.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?z.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):z.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):z.texSubImage2D(z.TEXTURE_2D,a,f,p,o,s,g,_,h);V.pixelStorei(z.UNPACK_ROW_LENGTH,y),V.pixelStorei(z.UNPACK_IMAGE_HEIGHT,b),V.pixelStorei(z.UNPACK_SKIP_PIXELS,x),V.pixelStorei(z.UNPACK_SKIP_ROWS,S),V.pixelStorei(z.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&z.generateMipmap(v),V.unbindTexture()},this.initRenderTarget=function(e){Ce.get(e).__webglFramebuffer===void 0&&we.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?we.setTextureCube(e,0):e.isData3DTexture?we.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?we.setTexture2DArray(e,0):we.setTexture2D(e,0),V.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,V.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return 2e3}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=mu._getDrawingBufferColorSpace(e),t.unpackColorSpace=mu._getUnpackColorSpace()}};let g8=Math.PI*2,_8=Math.PI/180,v8=new G(0,1,0),{sin:q,cos:y8,abs:b8,min:x8,max:J,exp:S8,sqrt:C8,sign:w8}=Math,T8=e=>e<0?0:e>1?1:e,Y=(e,t,n)=>e+(t-e)*n,X=(e,t,n)=>{let r=T8((n-e)/(t-e));return r*r*(3-2*r)},E8=e=>new mf(e).toArray(),ex=(e,t,n,r)=>(e[0]=t[0]+(n[0]-t[0])*r,e[1]=t[1]+(n[1]-t[1])*r,e[2]=t[2]+(n[2]-t[2])*r,e),tx=e=>()=>{e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return(((t=t+Math.imul(t^t>>>7,61|t)^t)^t>>>14)>>>0)/4294967296};function nx(e){let t=e.length,n=[],r=[];for(let r=0;r<t-1;r++)n.push((e[r+1][1]-e[r][1])/(e[r+1][0]-e[r][0]));for(let e=0;e<t;e++)r.push(e===0?n[0]:e===t-1?n[t-2]:n[e-1]*n[e]<=0?0:2*n[e-1]*n[e]/(n[e-1]+n[e]));return n=>{if(n<=e[0][0])return e[0][1];if(n>=e[t-1][0])return e[t-1][1];let i=0;for(;n>e[i+1][0];)i++;let a=e[i+1][0]-e[i][0],o=(n-e[i][0])/a,s=o*o,c=s*o;return(2*c-3*s+1)*e[i][1]+(c-2*s+o)*a*r[i]+(3*s-2*c)*e[i+1][1]+(c-s)*a*r[i+1]}}let rx={coral:E8(`#ee736a`),coralDeep:E8(`#bd5047`),coralTip:E8(`#fb8d83`),coralIn:E8(`#ff9a86`),heart:E8(`#ffc46b`),stem:E8(`#5a6b0e`),stemLow:E8(`#52640c`),leaf:E8(`#485a08`),leafTop:E8(`#53670b`),leafEdge:E8(`#6f831c`),sprout:E8(`#8fae3a`),sepal:E8(`#56690c`),sepalTip:E8(`#8a9b2a`),dryPetal:E8(`#cfa68f`),dryEdge:E8(`#8f6540`),dryLeaf:E8(`#a08f4d`),dryLeafEdge:E8(`#8a6a35`),dryStem:E8(`#8d8440`),pistil:E8(`#b9c765`),anther:E8(`#d9791f`),filament:E8(`#f6dc9c`),seed:E8(`#e0a566`),seedDark:E8(`#a8683a`),soil:E8(`#5a3b2b`),soilTop:E8(`#7a5240`)};var ix=class{constructor(e){this.parts=[];let t=0,n=[];for(let[r,i]of e){this.parts.push({start:t,rows:r,seg:i});for(let e=0;e<r-1;e++)for(let r=0;r<i;r++){let a=t+e*i+r,o=t+e*i+(r+1)%i;n.push(a,a+i,o,o,a+i,o+i)}t+=r*i}this.pos=new Float32Array(t*3),this.nor=new Float32Array(t*3),this.col=new Float32Array(t*3),this.uv=new Float32Array(t*4),this.mat=new Float32Array(t*3);let r=this.geometry=new pm;r.setIndex(n);for(let[e,t,n]of[[`position`,this.pos,3],[`normal`,this.nor,3],[`color`,this.col,3],[`aUv`,this.uv,4],[`aMat`,this.mat,3]])r.setAttribute(e,new Cp(t,n).setUsage(35048));r.boundingSphere=new rm(new G(0,.1,0),1)}normals(e){let{start:t,rows:n,seg:r}=this.parts[e],i=this.pos,a=this.nor;for(let e=0;e<n;e++){let o=(t+x8(e+1,n-1)*r)*3,s=(t+J(e-1,0)*r)*3,c=(t+e*r)*3;for(let e=0;e<r;e++){let t=c+(e+1)%r*3,n=c+(e+r-1)%r*3,l=o+e*3,u=s+e*3,d=c+e*3,f=i[t]-i[n],p=i[t+1]-i[n+1],m=i[t+2]-i[n+2],h=i[l]-i[u],g=i[l+1]-i[u+1],_=i[l+2]-i[u+2],v=g*m-_*p,y=_*f-h*m,b=h*p-g*f,x=1/(C8(v*v+y*y+b*b)||1);a[d]=v*x,a[d+1]=y*x,a[d+2]=b*x}}}done(){for(let e in this.geometry.attributes)this.geometry.attributes[e].needsUpdate=!0}};let ax=e=>e.replace(`#include <shadowmap_pars_fragment>`,hy.shadowmap_pars_fragment.replace(/shadow = \(\s*texture\( shadowMap[\s\S]*?\) \* 0\.2;/,`shadow = 0.0; for (int i = 0; i < 14; i++) shadow += texture(shadowMap, vec3(shadowCoord.xy + vogelDiskSample(i, 14, phi) * radius, shadowCoord.z)) / 14.0;`));function ox(e){let t=new _0({vertexColors:!0,roughness:.56,sheen:.35,sheenRoughness:.55,sheenColor:new mf(.5,.36,.3),specularIntensity:.7});return t.customProgramCacheKey=()=>`tulip`+(e?`bow`:``),t.onBeforeCompile=t=>{t.vertexShader=`attribute vec4 aUv; attribute vec3 aMat; varying vec4 vS; varying vec3 vM;
`+(e?t5:``)+t.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 vS = aUv; vM = aMat;`+(e?n5:``)),e&&(t.vertexShader=t.vertexShader.replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
`+r5).replace(`#include <color_vertex>`,`#include <color_vertex>
`+i5)),t.fragmentShader=`varying vec4 vS; varying vec3 vM;
float gH = 0.0, gLine = 0.0;
vec3 bumped(vec3 p, vec3 n, float h) {
  vec3 sx = dFdx(p), sy = dFdy(p), r1 = cross(sy, n), r2 = cross(n, sx); float det = dot(sx, r1);
  return normalize(abs(det) * n - sign(det) * (dFdx(h) * r1 + dFdy(h) * r2));
}
`+ax(t.fragmentShader).replace(`#include <color_fragment>`,`#include <color_fragment>
        float u = vS.x, v = vS.y;
        if (vS.w > .5 && vS.w < 1.5) { // petal: fine veins that run from the base to the tip, one soft fold in the middle
          float w = u * 5.0 + sin(v * 6.0 + u * 7.0) * .22 + sin(u * 23.0) * .16, f = 1.0 - smoothstep(.12, .45, fwidth(w));
          gLine = pow(.5 + .5 * cos(w * 6.2832), 4.0) * f * smoothstep(.02, .3, v) * (1.0 - smoothstep(.6, .98, abs(u))) * (1.0 - .6 * v);
          float fold = exp(-u * u * 90.0) * smoothstep(.1, .4, v) * (1.0 - smoothstep(.75, 1.0, v));
          gH = -gLine * .00010 - fold * .0007;
          diffuseColor.rgb *= 1.0 - .055 * gLine - .05 * fold;
        } else if (vS.w > 1.5) { // leaf: a middle rib and side veins that lean towards the tip
          float w = v * 11.0 - abs(u) * 2.4, f = 1.0 - smoothstep(.1, .4, fwidth(w)), blade = smoothstep(.16, .34, v) * (1.0 - smoothstep(.8, 1.0, v));
          gLine = pow(.5 + .5 * cos(w * 6.2832), 6.0) * f * blade * smoothstep(.04, .2, abs(u)) * (1.0 - smoothstep(.65, .95, abs(u)));
          float rib = exp(-u * u * 260.0) * blade;
          gH = -gLine * .00018 - rib * .0011;
          diffuseColor.rgb *= 1.0 - .045 * gLine - .22 * rib;
        }`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
 if (vS.w > .5) normal = bumped(-vViewPosition, normal, gH);`).replace(`#include <aomap_fragment>`,`
        float seam = vM.z * (vS.z < 0.0 ? 1.0 : exp(-vS.z * 11.0) * .55 + exp(-vS.z * 60.0) * .45);
        float ao = clamp(vM.y * (1.0 - .56 * seam), 0.0, 1.0);
        vec3 aoC = pow(vec3(ao), 1.0 - .5 * clamp(diffuseColor.rgb, 0.0, 1.0)); // light that bounces between petals stays coral
        reflectedLight.indirectDiffuse *= aoC; reflectedLight.directDiffuse *= mix(vec3(1.0), aoC, .82); reflectedLight.indirectSpecular *= ao; reflectedLight.directSpecular *= ao;
        if (vS.w > .5 && vS.w < 1.5) reflectedLight.indirectDiffuse += diffuseColor.rgb * vec3(.34, .10, .08) * vM.x;
        #if NUM_DIR_LIGHTS > 0
          { // sunlight that shines through the thin petals and leaves
            vec3 L = directionalLights[0].direction; vec3 tint = pow(max(diffuseColor.rgb, vec3(.0001)), vec3(1.25)) * 1.25;
            float back = clamp(dot(-normal, L) * .75 + .25, 0.0, 1.0), glow = pow(clamp(dot(geometryViewDir, -normalize(L + normal * .35)), 0.0, 1.0), 4.0);
            reflectedLight.directDiffuse += tint * directionalLights[0].color * RECIPROCAL_PI * (back * .55 + glow * 1.2) * vM.x * ao;
          }
        #endif`)},t}45*_8;let sx=54*_8,cx=[[0,.018],[.017,.034],[.036,.0485],[.064,.066],[.0895,.0768],[.106,.0814],[.1286,.0816],[.1566,.0757],[.1846,.0628],[.2125,.0452],[.235,.0262],[.25,.0125],[.258,.004]],lx=(()=>{let e=nx(cx),t=t=>e(t)*.945,n=[],r=0;for(let e=0;e<=400;e++){let i=.258*e/400,a=t(i);e&&(r+=Math.hypot(a-n[e-1].r,i-n[e-1].h)),n.push({h:i,r:a,len:r})}let i=[],a=[],o=0;for(let e=0;e<=40;e++){let t=r*e/40;for(;o<399&&n[o+1].len<t;)o++;let s=n[J(0,o-5)],c=n[x8(400,o+6)];i.push(Math.atan2(c.r-s.r,c.h-s.h)),a.push(n[o].r)}return{ang:i,rad:a,len:r}})(),ux=e=>C8(J(2e-4,1-J(0,(e-.86)/.14)**2.4)),dx=nx([[0,.36],[.15,.6],[.3,.84],[.46,1],[.58,.97],[.7,.75],[.82,.48],[.92,.32],[1,.25]]),fx=nx([[0,.3],[.15,.56],[.32,.85],[.5,1],[.64,.98],[.78,.8],[.9,.52],[1,.27]]),px=e=>e<.5?e*4/3:1-4/3*(1-e)**2,mx=[nx([[0,80],[.12,66],[.3,41],[.55,34],[.8,46],[1,78]]),nx([[0,68],[.12,50],[.3,27],[.55,19],[.8,25],[1,48]])],hx=nx([[0,.27],[.07,.16],[.2,.16],[.3,.42],[.42,.82],[.54,1],[.66,.94],[.8,.64],[.92,.29],[.98,.1],[1,.01]]),gx=nx([[0,.22],[.15,.2],[.3,.62],[.5,.98],[.65,1],[.82,.78],[.93,.45],[.985,.2],[1,.02]]),_x=[{at:.335,az:-80,roll:52,len:.345,w:.048,a:[21,32,76],t:[.08,.62],first:1},{at:.24,az:76,roll:-50,len:.28,w:.041,a:[20,36,72],t:[.1,.66],first:1},{at:.612,az:-82,roll:50,len:.365,w:.046,a:[21,38,68],t:[.35,.78]},{at:.598,az:80,roll:-46,len:.35,w:.042,a:[24,40,72],t:[.38,.8]}],vx=nx([[0,0],[.1,.002],[.2,.006],[.3,.004],[.4,-.006],[.5,-.012],[.6,-.01],[.7,.001],[.8,.006],[.9,.004],[1,0]]),yx=nx([[0,0],[.07,.012],[.16,.075],[.25,.15],[.37,.36],[.5,.62],[.64,.84],[.75,.94],[1,.965]]),bx=e=>{let t=x8(39.999,e*40),n=Math.floor(t);return Y(lx.ang[n],lx.ang[n+1],t-n)},xx=e=>{let t=x8(39.999,e*40),n=Math.floor(t);return Y(lx.rad[n],lx.rad[n+1],t-n)};function Sx(e={}){let t={detail:1,...e},n=t.detail,r=e=>J(8,Math.round(e*n/2)*2),i={stage:0,health:1,bend:0,wind:1,bloom1:1,bloom2:1,bloom3:1,bloom4:1,sway:1,soil:1,face:1,fade:1,drop:0,x:0,y:0,z:0,size:1,turn:0,...Cx(e)},a=new sf,o=t.material||ox(),s=(e,t=a)=>{let n=new gh(e.geometry,o);return n.castShadow=n.receiveShadow=!0,n.frustumCulled=!1,t.add(n),n},c=new ix([[J(20,Math.round(58*n))+6,r(22)]]),l=s(c),u=_x.map((e,t)=>{let n=new ix([[r(34),r(26)]]),i=new sf;return a.add(i),{d:e,i:t,s:n,g:i,m:s(n,i),sx:0,vx:0,sz:0,vz:0,key:``}}),d=new sf;a.add(d);let f=r(36),p=r(34),m=new ix(Array(8).fill([f,p])),h=s(m,d),g=new ix([,,,,].fill([r(22),r(18)])),_=s(g,d),v=new ix([[14,14],...[,,,].fill([8,8]),...Array(8).fill([5,6]),...Array(8).fill([8,8])]),y=s(v,d);Tx(v);let b=new sf;a.add(b);let x=s(Ex(n),b),S=s(e5(),a),C={p:/* @__PURE__ */ new Float32Array(177),qs:Array.from({length:59},()=>new su)},w={x:0,z:0,vx:0,vz:0,hx:0,hz:0,hvx:0,hvz:0,lx:0,lz:0},T={x:0,z:0},E=``,D=``,O=``,k=0,A=0,j=0,M=!0,N=new G,P=new G,F=new su,I=new su,L=new pd;function ee(e,t){let n=1-i.health,r=i.stage,a=X(.76,1,r)*(i.bloom1+i.bloom2+i.bloom3+i.bloom4)/4,o=(vx(x8(1,e+.002))-vx(J(0,e-.002)))/.004*1.05,s=.05*q(e*5);o+=X(.02,.1,r)*(1-X(.12,.27,r))*X(.35,1,e)*2.5;let c=n*(.55+.45*n);o+=c*(.2*e+X(.5,1,e)*2.3),s+=c*X(.45,1,e)*.45,s+=i.face*a*X(.6,1,e)*.92*(1-n*.8);let l=.3*e+.7*e*e,u=e*e*e;o+=w.x*l+w.hx*u,s+=w.z*l+w.hz*u,t.x=o,t.z=s}let R={x:0,z:0};function te(){j=yx(i.stage);let e=0,t=0,n=0,r=j/58;for(let i=0;i<=58;i++){ee(i/58,R);let a=Math.hypot(R.x,R.z),o=168*_8,s=a>1e-5?1/a:0;a>o&&(a=o),N.set(q(a)*R.x*s,y8(a),q(a)*R.z*s),C.qs[i].setFromUnitVectors(v8,N),C.p[i*3]=e,C.p[i*3+1]=t,C.p[i*3+2]=n,e+=N.x*r,t+=N.y*r,n+=N.z*r}}let ne=(e,t,n)=>{let r=T8(e)*58,i=x8(57,Math.floor(r)),a=r-i,o=i*3;t.set(Y(C.p[o],C.p[o+3],a),Y(C.p[o+1],C.p[o+4],a),Y(C.p[o+2],C.p[o+5],a)),n&&n.slerpQuaternions(C.qs[i],C.qs[i+1],a)},re=_x.map(()=>0);function ie(){let{rows:e,seg:t}=c.parts[0],n=c.pos,r=c.col,a=c.uv,o=c.mat,s=i.stage,u=1-i.health,d=X(.42,.72,s),f=Y(.34,1,X(.1,.62,s)),p=1-X(.25,.55,s),m=[0,0,0],h=new G,g=new G,_=e-6;for(let i=0;i<e;i++){let e=i>=_?(i-_+1)/6:0,c=x8(1,i/(_-1));ne(c,h,F);let l=c*j,v=j-l,y=.0137*f*Y(1.06,.98,c);y+=d*(.022*S8(-((v/.03)**2))+.003*S8(-((v/.08)**2)))*Y(.35,1,d),_x.forEach((e,t)=>{let n=X(e.t[0],e.t[1],s);n>0&&(y+=.0019*n*S8(-(((l-re[t]*j-.004)/.03)**2)))}),c<.1&&(y*=1+.12*(1-c/.1)),y*=1-.42*(1-d)*S8(-((v/(.02+.09*j))**2));let b=e?y*.45*q(e*Math.PI/2):0;e&&(y*=J(.02,y8(e*Math.PI/2))),ex(m,rx.stemLow,rx.stem,c),ex(m,m,rx.sprout,p*.55),ex(m,m,rx.dryStem,u*.75);let x=Y(.55,1,X(0,.06,l))*Y(1,.8,d*S8(-((v/.03)**2)));for(let e=0;e<t;e++){let s=e/t*g8,l=i*t+e,d=y*(1+.035*y8(s*3+c*6))*(1-u*.16*(1+y8(s*2+c*9))*.5);g.set(y8(s)*d,b,q(s)*d).applyQuaternion(F),n[l*3]=h.x+g.x,n[l*3+1]=h.y+g.y,n[l*3+2]=h.z+g.z,r[l*3]=m[0],r[l*3+1]=m[1],r[l*3+2]=m[2],a[l*4+1]=c,o[l*3]=.12,o[l*3+1]=x}}c.normals(0),c.done(),l.visible=j>.004}function ae(e){let{d:t,s:n}=e,{rows:r,seg:a}=n.parts[0],o=n.pos,s=n.col,c=n.uv,l=n.mat,u=i.stage,d=T8((1-i.health)*(1+.12*(e.i%2))),f=X(t.t[0],t.t[1],u);if(e.m.visible=f>.002,!e.m.visible)return;let p=t.first?1-X(.24,.5,u):0,m=t.first?Y(.06,1,f**Y(.95,1.5,p))*Y(1,1.35,p):Y(.03,1,f**1.3),h=Y(t.len,.27,p)*m,g=Y(t.w,.043,p)*m*Y(1,1.65,p)*(1-.3*d),_=Y(.0056,.0034,p)*Y(.5,1,f),v=Y(Y(.75,.3,f),.16,p)+.5*d,y=(1-f)*!t.first,b=w8(t.az),x=[0,0,0],S=r-1,C=0,w=0;for(let n=0;n<r;n++){let r=1-(1-n/S)**1.35,i=e=>{let n=t.a,r=e<.5?Y(n[0],n[1],e*2):Y(n[1],n[2],(e-.5)*2)+10*J(0,e-.8)/.2;return(Y(Y(r,38+44*e,p),6+10*e,y)+d*Y(88,Y(150,118,1-e)-r*.4,X(0,.5,e)))*_8};if(n){let e=1-(1-(n-1)/S)**1.35,t=(r-e)/3;for(let n=0;n<3;n++){let r=i(e+t*(n+.5));C+=q(r)*t*h,w+=y8(r)*t*h}}let u=i(r);q(u),y8(u);let f=-y8(u),m=q(u),T=J(4e-4,g*Y(hx(r),gx(r),p)),E=1-X(.12,.3,r),D=Y(_*C8(J(.02,1-r**6)),T*.92,E)*(r>.995?.3:1),O=t.roll*_8*X(.05,.5,r)*Y(1,.35,p)*(1-.45*d)+d*.5*r*b,k=y8(O),A=q(O),j=v*(1-E)*(1-.35*r),M=d*.9;for(let t=0;t<a;t++){let i=t/a*g8,u=y8(i),h=q(i),g=n*a+t,_=b8(u),y=u*T,b=h*D*(E>.5?1:.35+.65*C8(J(0,1-_**4)))+(C8(u*u+.012)-.11)*T*j;b+=-.12*T*(1-E)*u*u*u*u*(1-d)+M*T*u*u*.5+(1-E)*T*(.05+d*.22)*q(r*11+(u>0?1.4:0)+e.i)*_,y*=1-M*.3*u*u;let S=y*k-b*A,O=y*A+b*k;o[g*3]=C+f*O,o[g*3+1]=w+m*O,o[g*3+2]=S;let N=X(-.3,.5,h),P=X(.78,1,_)*(1-E);ex(x,rx.leaf,rx.leafTop,.25+.75*N*(.4+.6*r)),ex(x,x,rx.stem,E),ex(x,x,rx.leafEdge,P*.35),ex(x,x,rx.sprout,p*.8),ex(x,x,rx.dryLeaf,d*.72),ex(x,x,rx.dryLeafEdge,d*.8*J(P,X(.7,1,r))),s[g*3]=x[0],s[g*3+1]=x[1],s[g*3+2]=x[2],c[g*4]=u,c[g*4+1]=r,c[g*4+2]=9,c[g*4+3]=2,l[g*3]=.75*(1-E),l[g*3+1]=Y(.62,1,X(0,.28,r))*Y(1,.82,v*(1-_)*N*(1-E)),l[g*3+2]=0}}n.normals(0),n.done()}let oe=/* @__PURE__ */ new Float32Array(8),se=/* @__PURE__ */ new Float32Array(8),ce=[.915,.885,.93,.945,.985,.9,.93,.905],le=[0,2,-2,1,-1,2.5,-1.5,.5],ue=/* @__PURE__ */ new Float32Array(41),de=/* @__PURE__ */ new Float32Array(41),fe=/* @__PURE__ */ new Float32Array(41),pe=0,me=0,he=0,ge=0;function _e(){let e=i.stage,t=1-i.health,n=[i.bloom1,i.bloom2,i.bloom3,i.bloom4],r=X(.755,1,e);me=Y(.1,1,X(.5,.76,e)),he=Y(.3,1,X(.4,.7,e))*X(.36,.46,e),ge=0;for(let e=0;e<4;e++){let a=T8([n[2],n[1],n[0],n[3]][e]),o=r*a*(1-.5*t)+.1*t*(.5+.5*r);oe[e*2]=o,oe[e*2+1]=o*Y(.8,1,a),ge+=o/4,se[e*2]=se[e*2+1]=i.fade*r*(1-X(.12,.72,a))*.72}let a=pe=30*_8*ge,o=[0,0,0],s=m.pos,c=m.col,l=m.uv,u=m.mat,g=p,_=f-1;for(let e=0;e<8;e++){let n=m.parts[e].start,r=e%2,i=e===0?X(.45,0,1-t):0,d=oe[e],p=X(0,1,d),h=oe[(e+7)%8],v=lx.len*Y(ce[e],.94+ce[e]*.06,p)*(1+.3*p)*(1-.12*J(t,se[e])),y=.0735*(1+.56*p)*(r?.93:1)*(1-.2*t),b=(-8+e*45+le[e]*(1-p))*_8+a,x=q(b),S=y8(b),C=mx[r],w=Y(.018,r?.016:.027,p),T=i*-.012;for(let n=0;n<=40;n++){let r=n/40,a=X(0,1,T8(d*1.35-.35*(1-r))),o=x8(39.999,r*40*ce[e]),s=Math.floor(o),c=Y(Y(lx.ang[s],lx.ang[s+1],o-s),C(r)*_8*Y(1,.8,t),a)+i*Y(1.5,.5,r)+t*.1*q(e*2.3)*r;fe[n]=c,ue[n]=w,de[n]=T,w+=q(c)*v/40,T+=y8(c)*v/40}for(let a=0;a<f;a++){let d=px(a/_),f=d*40,m=x8(39,Math.floor(f)),v=f-m,b=Y(fe[m],fe[m+1],v),C=Y(ue[m],ue[m+1],v),w=Y(de[m],de[m+1],v),T=J(p,i),E=y8(b),D=-q(b),O=Y(1,E,T),k=Y(0,D,T);{let e=1/Math.hypot(O,k);O*=e,k*=e}let A=ux(d),j=y*Y(dx(d),fx(d),p)*A,M=J(.022,xx(d*ce[e])),N=1/Y(1/M,Y(15,r?6.5:4.2,X(0,.45,d)),X(0,.8,T)),P=Y(.003+.0022*X(.7,.92,d),.0027,T)*A,F=x8(j/N,2.7);for(let i=0;i<g;i++){let f=i/g*g8,m=y8(f),_=q(f),v=n+a*g+i,y=m*F,b=q(y),E=y8(y),D=_*P+Y(.0056*m+.003*m*m*m,r?-.004:.004,T)*A+.002*(1-m*m)*(1-T)*A;D+=(T*.006*X(.35,.9,d)+t*.008*d)*q(d*8+e*1.7+(m>0?2:0))*m*m*A-T*.01*m*m*m*m*X(.5,1,d)*A;let j=C-O*N*(1-E)+O*E*D,M=N*b+b*D,I=w-k*N*(1-E)+k*E*D,L=(j*x+M*S)*me,ee=(j*S-M*x)*me;s[v*3]=L,s[v*3+1]=I*me,s[v*3+2]=ee;let R=X(-.25,.25,_),te=b8(m);if(ex(o,rx.coralDeep,rx.coral,X(0,.42,d)),ex(o,o,rx.coralTip,X(.55,1,d)*.45+X(.75,1,te)*.2),R<1){let e=ex([0,0,0],rx.heart,rx.coralIn,X(.04,.42,d));ex(e,e,rx.coral,J(X(.4,1,d)*.5,1-T)),ex(o,e,o,R)}let ne=J(t*(.95-.15*t),se[e]);ex(o,o,rx.dryPetal,ne),ex(o,o,rx.dryEdge,J(t,se[e])*.75*J(X(.7,1,te),X(.72,1,d))),c[v*3]=o[0],c[v*3+1]=o[1],c[v*3+2]=o[2];let re=(F*(r?1/.93:.93)-(45+(le[e]-le[(e+7)%8])*(1-p))*_8)/J(.05,F),ie=1-X(.02,.3,J(T,h));l[v*4]=m,l[v*4+1]=d,l[v*4+2]=(m-re)*F/sx,l[v*4+3]=1,u[v*3]=Y(.14,.62,T)*X(.05,.4,d),u[v*3+1]=Y(Y(.42,1,X(.04,.5,d))*Y(R,1,J(.25+.7*X(.7,.92,d),ge*.85))*(1-.72*X(.86,1,m)*R*(1-X(.8,.95,d))),Y(Y(.45,1,X(0,.5,d)),1,R*.5),T),u[v*3+2]=ie*R*X(0,.1,d)*(1-X(.93,1,d))}}m.normals(e)}m.done(),h.visible=e>.505,be(t,e);let v=X(.05,.6,ge);y.visible=v>.01,y.scale.setScalar(J(.01,Y(.5,1,v))),y.position.y=.006,d.position.set(0,0,0)}let ve=[[33,31,29,22],[36,37,17,2],[34,32,20,10],[36,34,28,66]],ye=[.13,.163,.145,.158],z=[-9,70,172,280];function be(e,t){let n=g.pos,r=g.col,i=g.uv,a=g.mat,{rows:o,seg:s}=g.parts[0],c=[0,0,0],l=1-X(.545,.635,t);_.visible=he>.02;let u=nx([[0,.42],[.18,.68],[.4,1],[.6,.86],[.8,.5],[.92,.23],[.975,.1],[1,.01]]);for(let t=0;t<4;t++){let d=g.parts[t].start,f=z[t]*_8+pe,p=q(f),m=y8(f),h=ve[t],_=ye[t]*he*Y(1,.16/ye[t],l),v=.0345*he,y=nx([[0,h[0]],[.35,h[1]],[.7,h[2]],[1,h[3]]]),b=Y(.0085,.01,l)*he,x=Y(-.046,-.012,l)*he,S=0;for(let t=0;t<o;t++){let f=1-(1-t/(o-1))**1.3,h=ge,g=t=>(Y(y(t),bx(t)/_8*1.04,l)+h*Y(12,58,t)+e*40*t*t)*_8;for(let e=0;e<3&&t;e++){let t=g(S+(f-S)*(e+.5)/3);b+=q(t)*(f-S)/3*_,x+=y8(t)*(f-S)/3*_}S=f;let C=g(f),w=y8(C),T=-q(C),E=J(4e-4,Y(v*u(f),xx(f)*_/lx.len*1,l)),D=J(.013*he,b)*Y(1,1.5,f),O=x8(E/D,1.25),k=.0046*he*Y(.35,1,X(0,.4,f))*C8(J(.03,1-f**7))*(f>.995?.3:1),A=Y(1,w,.5),j=Y(0,T,.5);for(let o=0;o<s;o++){let u=o/s*g8,h=y8(u),g=q(u),_=d+t*s+o,v=h*O,y=g*k+.0035*he*(1-b8(h))*X(0,.3,f),S=b-A*D*(1-y8(v))+A*y8(v)*y,C=(D+y)*q(v),w=x-j*D*(1-y8(v))+T*y;n[_*3]=S*p+C*m,n[_*3+1]=w,n[_*3+2]=S*m-C*p;let E=X(-.2,.3,g);ex(c,rx.stem,rx.sepal,X(.1,.4,f)),ex(c,c,rx.sepalTip,J(X(.45,1,f)*.75,X(.72,1,b8(h))*.55)),ex(c,c,rx.sprout,l*.35),ex(c,c,rx.dryLeaf,e*.75),ex(c,c,rx.dryLeafEdge,e*.7*X(.6,1,f)),r[_*3]=c[0],r[_*3+1]=c[1],r[_*3+2]=c[2],i[_*4]=h,i[_*4+1]=f,i[_*4+2]=9,i[_*4+3]=0,a[_*3]=.45*X(.2,.8,f),a[_*3+1]=Y(.8,1,b8(f-.25)*1.33)*Y(.55,1,E),a[_*3+2]=0}}g.normals(t)}g.done()}function B(e){let t=J(1,Math.ceil(e/.009)),n=e/t,r=i.stage,a=X(.12,.6,r),o=i.bend*w8(i.wind||1)*x8(1,b8(i.wind||1));for(let e=0;e<t;e++){A+=n;let e=.72+.2*q(A*2.3)+.13*q(A*5.1+1.3)+.08*q(A*8.7),t=i.sway*(1-i.bend*.5),r=a*(o*e*1.16+t*(.045*q(A*.83)+.022*q(A*1.57+2))+T.x*.22),s=a*(b8(o)*.16*q(A*1.9+1)*e+t*(.03*q(A*.69+1)+.014*q(A*1.31))+T.z*.16),c=2.6+3.2*b8(o),l=(r-w.x)*38-w.vx*c,d=(s-w.z)*38-w.vz*c;w.vx+=l*n,w.vz+=d*n,w.x+=w.vx*n,w.z+=w.vz*n,w.hvx+=(-l*.3+o*e*22*a-w.hx*95-w.hvx*4.2)*n,w.hvz+=(-d*.3-w.hz*95-w.hvz*4.2)*n,w.hx+=w.hvx*n,w.hz+=w.hvz*n;for(let e of u){let t=70+e.i*9,r=i.sway*.035*q(A*(1.3+e.i*.23)+e.i*2),a=w8(e.d.az),s=b8(o)*(.16*q(A*(9+e.i)+e.i)+.1);e.vx+=(-(l*.055)*a+(r-o*.5*a+s)*t-e.sx*t-e.vx*3.4)*n,e.sx+=e.vx*n,e.vz+=((r*.6+b8(o)*.12*q(A*7+e.i*1.7))*t-e.sz*t-e.vz*3.4)*n,e.sz+=e.vz*n}}}let xe=()=>[i.stage,i.health,i.bloom1,i.bloom2,i.bloom3,i.bloom4,i.fade].map(e=>e.toFixed(4)).join();i.update=(e,t)=>{let n=w.x+w.hx*3+w.z*7+u[0].sx*11+u[3].sz*5;if(t||B(x8(e,.05)),t){let e=i.bend+`,`+i.wind;e!==D&&(D=e,i.settle())}i.drop!==k&&(k=i.drop,M=!0);let r=xe(),a=r!==E,o=a||M||b8(n-(w.x+w.hx*3+w.z*7+u[0].sx*11+u[3].sz*5))>1e-6;if(E=r,M=!1,o){let e=i.stage;te(),_x.forEach((t,n)=>{re[n]=Y(.985,t.at,X(t.first?.22:.42,t.first?.56:.76,e))}),ie(),(a||!O)&&(u.forEach(ae),_e(),O=1);for(let e of u)e.m.visible&&(ne(re[e.i],e.g.position,F),L.set(0,(e.d.az-90)*_8,0),I.setFromEuler(L),e.g.quaternion.copy(F).multiply(I).multiply(I.setFromEuler(L.set(e.sz*.8,0,-e.sx))));ne(1,d.position,d.quaternion),P.set(0,.004,0).applyQuaternion(d.quaternion),d.position.add(P),_.position.y=.004;let t=1-X(.06,.24,e);S.visible=t>.01&&i.soil>.01,S.position.set(.004,Y(-.03,.047,X(0,1,t))+i.drop,.014),S.rotation.set(.2+i.drop*3,.5,1.15+(1-t)*.5+i.drop*5),S.scale.setScalar(Y(.7,1.4,t)),l.position.y=0}b.visible=i.soil>.01;let s=J(.001,i.soil);return b.scale.x===s?Se()||o:(b.scale.setScalar(s),Se()||!0)};let V=``;function Se(){let e=i.x+`,`+i.y+`,`+i.z+`,`+i.size+`,`+i.turn;return e!==V&&(V=e,a.position.set(i.x,i.y,i.z),a.scale.setScalar(i.size),a.rotation.y=i.turn,!0)}return i.look=(e,t=0)=>{T.x=T8(b8(e))*w8(e),T.z=T8(b8(t))*w8(t)},i.push=(e=.5,t=0)=>{w.vx+=e*3,w.vz+=t*3},i.settle=()=>{Object.keys(w).forEach(e=>{w[e]=0});let e=i.bend*(i.wind||1);w.x=e*.95,w.hx=e*.2;for(let t of u)t.vx=t.vz=t.sz=0,t.sx=-e*.5*w8(t.d.az);M=!0},i.scores=e=>Object.fromEntries(e.map((e,t)=>[`bloom`+(t+1),T8(e/100)])),i.tip=(e,t=new G)=>{let n=[4,2,0,6][e-1],{start:r,rows:i,seg:o}=m.parts[n],s=(r+Math.round(i*.86)*o+Math.round(o/4))*3;return a.updateWorldMatrix(!0,!0),h.localToWorld(t.fromArray(m.pos,s))},i.top=(e=new G)=>(a.updateWorldMatrix(!0,!0),d.localToWorld(e.set(0,.13*me,0))),i.object=a,i.fit={x:0,y:.66,w:.82,h:1.46},i.parts={stemM:l,leaves:u,petalM:h,sepalM:_,heartM:y,soilM:x,seedM:S,head:d},i.dispose=()=>{a.userData.gone||(a.userData.gone=!0,a.traverse(e=>e.geometry?.dispose()),t.material||o.dispose())},i.update(0,!0),i}let Cx=e=>Object.fromEntries(Object.entries(e).filter(([e])=>/^(stage|health|bend|wind|bloom\d|sway|soil|face|fade|drop|x|y|z|size|turn)$/.test(e)));function wx(e,t,n,r,{squash:i=1,trans:a=.3,ao:o=1}={}){let{start:s,rows:c,seg:l}=e.parts[t],u=e.pos,d=new G,f=new G,p=new G,m=new G,h=[0,1,2,3].map(e=>nx(n.map((t,r)=>[r/(n.length-1),t[e]])));for(let t=0;t<c;t++){let n=t/(c-1),g=h[3](n);d.set(h[0](n),h[1](n),h[2](n)),f.set(h[0](x8(1,n+.02))-h[0](J(0,n-.02)),h[1](x8(1,n+.02))-h[1](J(0,n-.02)),h[2](x8(1,n+.02))-h[2](J(0,n-.02))).normalize(),p.set(+(b8(f.y)>.9),b8(f.y)>.9?0:1,0).cross(f).normalize(),m.crossVectors(f,p);for(let c=0;c<l;c++){let f=c/l*g8,h=s+t*l+c,_=y8(f)*g,v=q(f)*g*i;for(let e=0;e<3;e++)u[h*3+e]=d.getComponent(e)+m.getComponent(e)*_+p.getComponent(e)*v;let y=Array.isArray(r[0])?ex([0,0,0],r[0],r[1],n):r;e.col.set(y,h*3),e.uv.set([0,n,9,0],h*4),e.mat.set([a,o,0],h*3)}}e.normals(t)}function Tx(e){wx(e,0,[[0,-.01,0,.012],[0,.02,0,.0125],[0,.055,0,.0105],[0,.085,0,.0098],[0,.096,0,.009],[0,.1,0,5e-4]],[rx.stem,rx.pistil],{ao:.85});for(let t=0;t<3;t++){let n=t/3*g8+.4,r=q(n),i=y8(n);wx(e,1+t,[[r*.001,.094,i*.001,6e-4],[r*.004,.101,i*.004,.006],[r*.013,.103,i*.013,.0068],[r*.02,.097,i*.02,.0045],[r*.023,.093,i*.023,5e-4]],rx.pistil,{squash:.8,trans:.5})}for(let t=0;t<8;t++){let n=t/8*g8+.15,r=q(n),i=y8(n),a=t%2?.072:.086,o=t%2?.034:.041;wx(e,4+t,[[r*.012,0,i*.012,.0026],[r*o*.72,a*.5,i*o*.72,.0022],[r*o,a,i*o,.0016]],rx.filament),wx(e,12+t,[[r*o,a-.006,i*o,5e-4],[r*(o+.001),a+.001,i*(o+.001),.0058],[r*(o+.004),a+.014,i*(o+.004),.0066],[r*(o+.008),a+.027,i*(o+.008),.0046],[r*(o+.01),a+.033,i*(o+.01),5e-4]],[rx.anther,rx.heart],{trans:.1})}e.done()}function Ex(e){let t=tx(12),n=new ix([[Math.round(26*J(.6,e)),Math.round(56*J(.5,e))],...Array(10).fill([7,9])]),{rows:r,seg:i}=n.parts[0],a=[0,0,0],o=e=>1+.03*q(e*3+.6)+.02*q(e*5+2),s=(e,t)=>{let n=x8(1,e);return .05*(1-n*n)**1.25*(1-.06*q(t*3+n*5))+(.0042*q(t*5+n*9)+.0026*q(t*11-n*15))*X(.12,.4,n)*(1-n)-.017*S8(-((e/.22)**2))};for(let e=0;e<r;e++){let t=e/(r-1),c=J(.004,1-t);for(let r=0;r<i;r++){let l=r/i*g8,u=e*i+r,d=.16*c*o(l),f=s(c,l);n.pos.set([y8(l)*d,e?f:-.004,q(l)*d],u*3),ex(a,rx.soil,rx.soilTop,X(0,.045,f)+.15*q(l*7+c*20)),n.col.set(a,u*3),n.uv.set([0,t,9,0],u*4),n.mat.set([0,Y(.55,1,X(0,.3,t))*Y(.62,1,X(.02,.24,c)),0],u*3)}}n.normals(0);for(let e=0;e<10;e++){let r=t()*g8,i=e<5?Y(.07,.11,t()):Y(.105,.138,t()),a=Y(.0035,.0075,t()),c=s(i/.16/o(r),r)+a*.3,l=y8(r)*i,u=q(r)*i;wx(n,1+e,[[l-a,c,u,4e-4],[l-a*.75,c+a*.1,u,a*.62],[l,c+a*.16,u,a*.92],[l+a*.7,c,u+a*.1,a*.66],[l+a,c-a*.1,u,4e-4]],t()>.5?rx.soil:rx.soilTop,{squash:.8,trans:0,ao:.9})}return n.done(),n}function e5(){let e=new ix([[22,18]]);return wx(e,0,[[0,-.0205,0,4e-4],[0,-.0185,0,.0082],[0,-.01,0,.015],[0,.002,0,.0158],[0,.014,0,.0104],[0,.025,0,.0046],[0,.031,0,6e-4]],[rx.seedDark,rx.seed],{squash:.82,trans:.05}),e.done(),e}let t5=`attribute vec4 aBow; uniform float uStem; // how far, direction, dryness, time offset
vec4 bowAt(float y) { // position of the stem line at height y (xy) and its lean (z)
  float b = aBow.x, h = min(y, uStem) / 10.0; vec2 p = vec2(0.0); float a = 0.0;
  for (int i = 0; i < 10; i++) { float s = (float(i) + .5) * h / uStem; a = b * (.32 * s + 2.15 * smoothstep(.45, 1.0, s)); p += vec2(sin(a), cos(a)) * h; }
  float s1 = min(y, uStem) / uStem; a = b * (.32 * s1 + 2.15 * smoothstep(.45, 1.0, s1)); p += vec2(sin(a), cos(a)) * max(0.0, y - uStem) ;
  return vec4(p, a, 0.0);
}
`,n5=`{ vec4 bw = bowAt(max(position.y, 0.0)); vec2 d = vec2(cos(aBow.y), sin(aBow.y)); float al = dot(position.xz, d); vec2 rest = position.xz - d * al;
  float x = bw.x + al * cos(bw.z), yy = bw.y - al * sin(bw.z) + min(position.y, 0.0); transformed = vec3(d.x * x + rest.x, yy, d.y * x + rest.y); }`,r5=`{ vec4 bw = bowAt(max(position.y, 0.0)); vec2 d = vec2(cos(aBow.y), sin(aBow.y)); float al = dot(objectNormal.xz, d); vec2 rest = objectNormal.xz - d * al; float c = cos(bw.z), s = sin(bw.z);
  float x = al * c + objectNormal.y * s, yy = objectNormal.y * c - al * s; objectNormal = vec3(d.x * x + rest.x, yy, d.y * x + rest.y); }`,i5=`vColor.rgb = mix(vColor.rgb, aUv.w > .5 && aUv.w < 1.5 ? vec3(.62, .36, .27) * (.55 + .75 * vColor.g) : vec3(.30, .26, .10), aBow.z);`;function a5(e=100,t={}){let n={order:`columns`,gap:.42,jitter:.13,...t},r=Math.ceil(C8(e)),i=Math.ceil(e/r),a=tx(41),o=new sf,s=Sx({stage:.78,detail:.32,sway:0,soil:0}),c=o5(s,.46);s.dispose();let l=ox(!0),u=new v0,d={value:.46};(e=>{let t=e.onBeforeCompile;e.onBeforeCompile=(n,r)=>{t.call(e,n,r),n.uniforms.uStem=d}})(l),u.customProgramCacheKey=()=>`tulipbowdepth`,u.onBeforeCompile=e=>{e.uniforms.uStem=d,e.vertexShader=t5+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
`+n5)};let f=new tg(c,l,e);f.customDepthMaterial=u,f.castShadow=f.receiveShadow=!0,f.frustumCulled=!1,o.add(f);let p=r*n.gap/2+.16,m=i*n.gap*1.12/2+.16,h=new g_;h.moveTo(-p+.22,-m);for(let[e,t,n]of[[p-.22,-m+.22,-90],[p-.22,m-.22,0],[-p+.22,m-.22,90],[-p+.22,-m+.22,180]])h.absarc(e,t,.22,n*_8,(n+90)*_8,!1);let g=new e0(h,{depth:.11,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:4,curveSegments:10}).rotateX(-Math.PI/2).translate(0,-.14,0),_=new g0({color:`#fcd0b0`,roughness:.95}),v=new gh(g,_);v.receiveShadow=!0,o.add(v);let y=new bh(new Float32Array(e*4),4).setUsage(35048);c.setAttribute(`aBow`,y);let b=new rd,x=new su,S=new G,C=new G,w=new mf,T=Array.from({length:e},(e,t)=>{let o=t%r,s=Math.floor(t/r),c=a()*g8,l=(o-(r-1)/2+(a()-.5)*n.jitter*2)*n.gap,u=((i-1)/2-s+(a()-.5)*n.jitter*2)*n.gap*1.12,d=Y(.93,1.08,a());return b.compose(S.set(l,0,u),x.setFromAxisAngle(v8,c),C.setScalar(d)),f.setMatrixAt(t,b),f.setColorAt(t,w.setRGB(Y(.93,1.05,a()),Y(.93,1.05,a()),Y(.93,1.03,a()))),{i:t,col:o,row:s,x:l,z:u,turn:c,b:0,v:0,to:0,wait:0,dry:0,ph:a()*g8,lean:Y(-.5,.5,a())+.25}}),E=(()=>{let e=tx(5),t=T.map(e=>e.i);for(let n=t.length-1;n;n--){let r=Math.floor(e()*(n+1));[t[n],t[r]]=[t[r],t[n]]}return t})(),D={columns:T.map(e=>e.i).sort((e,t)=>T[e].col-T[t].col||T[e].row-T[t].row),rows:T.map(e=>e.i),scatter:E},O={sway:1,order:n.order,n:0,x:0,y:0,z:0,size:1,turn:0,object:o,fit:{x:0,y:.12,w:r*n.gap*1.27,h:r*n.gap*.95},pitch:40,fov:22,light:{dir:[.75,1.5,.8],shadow:.2}},k=0,A=!0;return O.show=(t,{now:n=!1,order:a=O.order}={})=>{O.n=t=J(0,x8(e,Math.round(t))),O.order=a;let o=new Set((D[a]||D.columns).slice(0,t)),s=0;for(let e of T){let t=+!!o.has(e.i);(t!==e.to||n)&&(e.to=t,e.wait=n?0:(t?e.col:r-e.col)*.075+(i-e.row)*.018+e.ph*.012,n&&(e.b=t,e.v=0,e.dry=t)),s+=t}return A=!0,s},O.breeze=(e=1)=>{for(let t of T)t.gust={t:-t.col*.09-t.ph*.01,k:e};A=!0},O.update=(e,t)=>{let n=o.position.x!==O.x||o.position.y!==O.y||o.position.z!==O.z||o.scale.x!==O.size||o.rotation.y!==O.turn;if(n&&(o.position.set(O.x,O.y,O.z),o.scale.setScalar(O.size),o.rotation.y=O.turn),t){if(!A)return n;for(let e of T)e.b=e.dry=e.to,e.v=e.wait=0,e.gust=null}e=x8(e,.05),k+=e;let r=J(1,Math.ceil(e/.012)),i=e/r,a=A;A=!1;for(let n of T){if(n.wait>0)n.wait-=e,a=!0;else{for(let e=0;e<r;e++)n.v+=((n.to-n.b)*46-n.v*(n.to?5.2:6.2))*i,n.b+=n.v*i;(b8(n.v)>.001||b8(n.to-n.b)>.001)&&(a=!0),n.dry+=(n.to-n.dry)*(1-S8(-e*3.4))}let o=0;if(n.gust){n.gust.t+=e;let t=n.gust.t;t>0&&(o=n.gust.k*.16*S8(-t*2.2)*q(t*7)),t>3&&(n.gust=null),a=!0}let s=O.sway&&!t?O.sway*(.02*q(k*1.1+n.x*2.2+n.z)+.012*q(k*1.9+n.ph)):0;y.setXYZW(n.i,n.b+s+o,n.turn+n.lean,T8(n.dry)*.82,0)}return O.sway&&!t&&(a=!0),a&&(y.needsUpdate=!0),a||n},O.count=()=>T.filter(e=>e.to).length,O.plants=T,O.dispose=()=>{o.userData.gone||(o.userData.gone=!0,c.dispose(),l.dispose(),u.dispose(),f.dispose(),g.dispose(),_.dispose())},O}function o5(e,t){let n=new pm,r={position:[],normal:[],color:[],aUv:[],aMat:[]},i=[],a=0,o=new G,s=new G,c=new uu;e.object.updateMatrixWorld(!0);let{stemM:l,leaves:u,petalM:d,sepalM:f}=e.parts,p=e.parts.head.position.y;for(let[e,n]of[[l,0],[u[0].m,1],[u[1].m,1],[d,2],[f,2]]){let l=e.geometry.attributes;c.getNormalMatrix(e.matrixWorld);let u=l.position.count,d=n===2?1.22:n===1?.84:1.2,f=t/p;for(let i=0;i<u;i++){o.fromBufferAttribute(l.position,i).applyMatrix4(e.matrixWorld),s.fromBufferAttribute(l.normal,i).applyMatrix3(c).normalize(),n===2?o.y=t+(o.y-p)*d:n===1?o.y*=.56:o.y*=f,o.x*=d,o.z*=d,r.position.push(o.x,o.y,o.z),r.normal.push(s.x,s.y,s.z);for(let e of[`color`,`aMat`])r[e].push(l[e].getX(i),l[e].getY(i),l[e].getZ(i));r.aUv.push(l.aUv.getX(i),l.aUv.getY(i),l.aUv.getZ(i),l.aUv.getW(i))}for(let t=0;t<e.geometry.index.count;t++)i.push(e.geometry.index.getX(t)+a);a+=u}for(let[e,t]of Object.entries(r))n.setAttribute(e,new Ep(t,e===`aUv`?4:3));return n.setIndex(i),n}let s5=e=>`#include <normal_fragment_maps>
 normal = normalize(normal + vMV * vec3(vO.xy * ${e}, 0.0));
 #ifdef USE_CLEARCOAT
 nonPerturbedNormal = normal;
 #endif`,c5=(e,t)=>{e.customProgramCacheKey=()=>`bulge`+t,e.onBeforeCompile=e=>{e.vertexShader=`varying vec3 vO; varying mat3 vMV;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 vO = position; vMV = mat3(modelViewMatrix);`),e.fragmentShader=`varying vec3 vO; varying mat3 vMV;
`+e.fragmentShader.replace(`#include <normal_fragment_maps>`,s5(t))}};function l5(e={}){let t={meet:0,sway:1,x:0,y:0,z:0,size:1,turn:0,tilt:0,spread:1,...e},n=new sf,r=(e,t,n)=>{let r=n/2;return e.moveTo(-r+t,-r),e.lineTo(r-t,-r),e.quadraticCurveTo(r,-r,r,-r+t),e.lineTo(r,r-t),e.quadraticCurveTo(r,r,r-t,r),e.lineTo(-r+t,r),e.quadraticCurveTo(-r,r,-r,r-t),e.lineTo(-r,-r+t),e.quadraticCurveTo(-r,-r,-r+t,-r),e},i={bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:5,curveSegments:6,steps:1},a=r(new g_,.006,.976);a.holes.push(r(new h_,.006,.67+.024));let o=new e0(a,{depth:.126,...i}).translate(0,0,-.063),s=new e0(r(new g_,.006,.575-.024),{depth:.126,...i}).translate(0,0,-.063),c=new _0({color:`#2a63ee`,roughness:.38,clearcoat:.5,clearcoatRoughness:.25,envMapIntensity:.7});c5(c,.22);let l={uHalf:{value:new G(.2875,.2875,.075)},uDens:{value:7.2}},u=e=>{let t=new _0({color:`#fb7a1e`,roughness:.12,clearcoat:1,clearcoatRoughness:.05,transparent:!0,depthWrite:!1,depthTest:!1,side:e,envMapIntensity:1.2});return t.customProgramCacheKey=()=>`glass`+e,t.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace(`#include <normal_fragment_maps>`,s5(`.55`)),Object.assign(t.uniforms,l),t.vertexShader=`varying vec3 vO, vE; varying mat3 vMV;
`+t.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 vO = position; vMV = mat3(modelViewMatrix); vE = (inverse(modelMatrix) * vec4(cameraPosition, 1.0)).xyz;`),t.fragmentShader=`varying vec3 vO, vE; varying mat3 vMV; uniform vec3 uHalf; uniform float uDens;
`+t.fragmentShader.replace(`#include <opaque_fragment>`,e===1?`vec3 oe = abs(vO) / uHalf; float rim = smoothstep(.945, .985, max(oe.x, oe.y)), sp = dot(totalSpecular, vec3(.333)); outgoingLight = diffuseColor.rgb * mix(.9, .55, rim) + totalSpecular * .4; diffuseColor.a = clamp(.08 + rim * .55 + sp * .3, 0.0, 1.0);
#include <opaque_fragment>`:`vec3 rd = normalize(vO - vE), t2 = (sign(rd) * uHalf - vO) / (abs(rd) + 1e-5) * 1.0; vec3 tt = (sign(rd) * uHalf - vO) / (rd + sign(rd) * 1e-5); float len = max(.148, min(tt.x, min(tt.y, tt.z))); float a = 1.0 - exp(-uDens * len); vec3 oe = abs(vO) / uHalf; float rim = smoothstep(.93, 1.0, max(oe.x, oe.y)) ; a += rim * .16;
 vec3 body = mix(diffuseColor.rgb * 1.02, diffuseColor.rgb * .92, smoothstep(.6, .95, a)); vec3 spec = totalSpecular + clearcoatSpecularDirect + clearcoatSpecularIndirect; float sl = clamp(max(spec.r, max(spec.g, spec.b)), 0.0, 1.0); a = clamp(a, .3, .92); float full = a + sl * (1.0 - a); outgoingLight = (body * (.42 + .58 * clamp(dot(reflectedLight.directDiffuse, vec3(.5)) + .7, 0.0, 1.2)) * a + spec) / max(full, .001); diffuseColor.a = full;
#include <opaque_fragment>`)},t},d=new gh(o,c),f=new sf,p=new gh(s,u(1)),m=new gh(s,u(0));p.renderOrder=1,m.renderOrder=2,f.add(p,m),d.castShadow=d.receiveShadow=!0,n.add(d,f);let h=0,g=``,_={x:0,y:0,tx:0,ty:0};return t.look=(e,t=0)=>{_.tx=e,_.ty=t},t.update=(e,r)=>{e=x8(e,.05),r||(h+=e);let i=1-S8(-e*5);_.x+=(_.tx-_.x)*i,_.y+=(_.ty-_.y)*i;let a=t.meet,o=(1-a)*t.spread,s=r?0:t.sway*(.35+.65*(1-a)),c=q(h*.9)*s,l=q(h*.75+1.6)*s;n.position.set(t.x,t.y,t.z),n.scale.setScalar(t.size),n.rotation.set(t.tilt-_.y*.12,t.turn+_.x*.16,0),d.position.set(-.86*o,.12*o+c*.02,0),d.rotation.set(o*.32+c*.03,o*.75+l*.035,o*.2),f.position.set(.352+1*o,-.31-.1*o+l*.024,.18+o*.25),f.rotation.set(-o*.28+l*.03,-o*.85+c*.04,-o*.26);let u=[t.x,t.y,t.z,t.size,t.turn,t.tilt,a,c,l,_.x,_.y].map(e=>e.toFixed(4)).join(),p=u!==g;return g=u,p},t.spot=(e=-.12)=>({x:t.x+(.352+e)*t.size,y:t.y+(-.31-.27)*t.size,z:t.z+.18*t.size}),t.object=n,t.fit={x:.06,y:-.05,w:1.35,h:1.3},t.parts={frame:d,glass:f},t.dispose=()=>{n.userData.gone||(n.userData.gone=!0,o.dispose(),s.dispose(),c.dispose(),p.material.dispose(),m.material.dispose())},t.update(0,!0),t}let u5={dir:[1,.85,.72],key:`#fff1e0`,keyK:3.3,sky:`#eef3ff`,ground:`#d9c4b4`,fill:.7,env:.4,rim:.45,shadow:.3,shadowColor:`#1b2a55`},d5=()=>{try{let e=document.createElement(`canvas`).getContext(`webgl2`);return e?(e.getExtension(`WEBGL_lose_context`)?.loseContext(),!0):!1}catch{return!1}};function f5(e){let t=new gf,n=new gh(new i0(20,32,16),new Tm({side:1,vertexColors:!0})),r=n.geometry.attributes.position,i=new Float32Array(r.count*3),a=new mf(.62,.62,.64),o=new mf(1,1,1.02),s=new mf(.42,.38,.35),c=new mf;for(let e=0;e<r.count;e++){let t=r.getY(e)/20;t>0?c.lerpColors(a,o,t):c.lerpColors(a,s,-t),c.toArray(i,e*3)}n.geometry.setAttribute(`color`,new Cp(i,3)),t.add(n);let l=(e,n,r,i,a,o,s=0)=>{let c=new gh(new r0(e,n),new Tm({color:new mf(o,o,o),side:2}));c.position.set(r,i,a),c.lookAt(0,0,0),c.rotateZ(s),t.add(c)};l(9,7,9,9,7,5),l(2.4,12,-13,3,2,2.6),l(10,2,0,13,-7,4),l(1.7,11,-1.9,1.7,14,5,-.6),l(.5,11,.3,.1,14.4,5,-.6);let u=new c2(e),d=u.fromScene(t,.02);return u.dispose(),t.traverse(e=>{e.geometry?.dispose(),e.material?.dispose()}),d}function p5(){let e=new a0({transparent:!0,depthWrite:!1}),t={uFoot:{value:1},uSoft:{value:1}};e.customProgramCacheKey=()=>`softground`,e.onBeforeCompile=e=>{Object.assign(e.uniforms,t),e.vertexShader=`varying vec3 vW;
`+e.vertexShader.replace(`#include <worldpos_vertex>`,`#include <worldpos_vertex>
 vW = (modelMatrix * vec4(position, 1.0)).xyz;`),e.fragmentShader=`varying vec3 vW; uniform float uFoot, uSoft;
`+e.fragmentShader.replace(`gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );`,`
      float lit = 1.0; float d = length(vW.xz);
      #if NUM_DIR_LIGHT_SHADOWS > 0 && defined( SHADOWMAP_TYPE_PCF )
        vec3 sc = vDirectionalShadowCoord[0].xyz / vDirectionalShadowCoord[0].w; float rad = mix(.008, .004 + .045 * smoothstep(.0, 1.1, d), uFoot) * uSoft, phi = interleavedGradientNoise(gl_FragCoord.xy) * 6.2832; lit = 0.0;
        for (int i = 0; i < 20; i++) lit += texture(directionalShadowMap[0], vec3(sc.xy + vogelDiskSample(i, 20, phi) * rad, sc.z - .002)) / 20.0;
        if (any(lessThan(sc.xy, vec2(0.0))) || any(greaterThan(sc.xy, vec2(1.0)))) lit = 1.0;
      #endif
      gl_FragColor = vec4(color, opacity * max((1.0 - lit) * (1.0 - smoothstep(.12, .72, d) * uFoot), 0.0));`)};let n=new gh(new r0(8,8).rotateX(-Math.PI/2),e);return n.receiveShadow=!0,n.renderOrder=-1,n.userData.U=t,n}function m5(e,t={}){let n=matchMedia(`(prefers-reduced-motion: reduce)`),r={maxRatio:2,shadowSize:1024,still:n.matches,...t},i=new h8({canvas:e,antialias:!0,alpha:!0,powerPreference:`high-performance`});i.toneMapping=7,i.shadowMap.enabled=!0,i.shadowMap.type=1,i.autoClear=!1,i.setClearColor(0,0),i.setScissorTest(!0);let a=f5(i),o=[],s=0,c=0,l=0,u=!0,d=!0,f=!1;e.addEventListener(`webglcontextrestored`,()=>{a=f5(i),o.forEach(e=>{e.scene.environment=a.texture}),d=!0}),t.still===void 0&&n.addEventListener(`change`,()=>{p.still=n.matches,d=!0});let p={renderer:i,still:r.still,frames:0,place(e,n,i={}){let s=[].concat(n),c=s[0],l=new gf,u=new Ev(20,1,.1,60);l.environment=a.texture;let f=new ny,p=new ny,m=new mv;f.castShadow=!0,f.shadow.mapSize.set(r.shadowSize,r.shadowSize),f.shadow.radius=9,f.shadow.bias=-.0012,f.shadow.normalBias=.004,l.add(f,f.target,p,m);let h={el:e,list:s,scene:l,cam:u,on:!1,fit:{...c.fit},pitch:c.pitch??6,yaw:0,fov:c.fov??18,pad:.28,ground:!0,soft:1,active:!0,...i,light:{...u5,...c.light,...t.light,...i.light}};i.fit&&(h.fit={...c.fit,...i.fit});let g=h.groundMesh=p5();l.add(g),s.forEach(e=>l.add(e.object));let _=``,v=new G,y=new G;return h.aim=e=>{let t=e.width/J(1,e.height),n=h.fit,r=J(n.h,n.w/t);1+2*h.pad;let i=r/2/Math.tan(h.fov/2*_8),a=h.pitch*_8,o=h.yaw*_8;u.fov=2*Math.atan(Math.tan(h.fov/2*_8)*(e.height+2*h.padPx)/e.height)/_8,u.aspect=(e.width+2*h.padPx)/(e.height+2*h.padPx),u.near=J(.05,i-5),u.far=i+8,v.set(n.x,n.y,0),u.position.set(v.x+q(o)*y8(a)*i,v.y+q(a)*i,y8(o)*y8(a)*i),u.lookAt(v),u.updateProjectionMatrix(),u.updateMatrixWorld();let s=h.light;f.color.set(s.key),f.intensity=s.keyK,m.color.set(s.sky),m.groundColor.set(s.ground),m.intensity=s.fill,l.environmentIntensity=s.env,p.color.set(s.sky),p.intensity=s.rim,p.position.set(-s.dir[0],.5,-s.dir[2]*.9);let d=J(r,n.w)*.72;f.target.position.copy(v),f.position.copy(v).add(y.fromArray(s.dir).normalize().multiplyScalar(d*3));let b=f.shadow.camera;b.right!==d&&(b.left=b.bottom=-d,b.right=b.top=d,b.near=.1,b.far=d*6,b.updateProjectionMatrix()),g.visible=!!h.ground&&s.shadow>.003,g.material.opacity=s.shadow,g.material.color.set(s.shadowColor),g.userData.U.uFoot.value=+!c.plants,g.userData.U.uSoft.value=h.soft;let x=[n.x,n.y,n.w,n.h,h.pitch,h.yaw,h.fov,h.soft,s.dir,s.key,s.keyK,s.sky,s.ground,s.fill,s.env,s.rim,s.shadow,s.shadowColor,e.width|0,e.height|0].join(),S=x!==_;return _=x,S},h.pixel=(t,n={})=>{let r=h.rect||e.getBoundingClientRect();y.copy(t).project(u);let i=h.padPx||0;return n.x=r.left-i+(y.x+1)/2*(r.width+2*i),n.y=r.top-i+(1-y.y)/2*(r.height+2*i),n},h.remove=()=>{o=o.filter(e=>e!==h),s.forEach(e=>l.remove(e.object)),f.shadow.dispose?.(),f.dispose(),g.geometry.dispose(),g.material.dispose(),d=!0},h.padPx=0,o.push(h),d=!0,h},tick(t){if(f||document.hidden)return;let n=l?x8(.05,J(0,t-l)):.016;l=t;let a=e.clientWidth,m=e.clientHeight;if(!a||!m)return;let h=x8(devicePixelRatio||1,r.maxRatio);(a!==s||m!==c||i.getPixelRatio()!==h)&&(s=a,c=m,i.setPixelRatio(h),i.setSize(a,m,!1),d=!0);let g=d,_=!1;d=!1;let v=e.getBoundingClientRect(),y=/* @__PURE__ */ new Set;for(let e of o){let t=e.el.getBoundingClientRect(),r={left:t.left-v.left,top:t.top-v.top,width:t.width,height:t.height},i=e.padPx=Math.round(e.pad*J(t.width,t.height)),o=e.on,s=e.rect;if(e.on=e.active&&t.width>2&&t.height>2&&r.top-i<m&&r.top+t.height+i>0&&r.left-i<a&&r.left+t.width+i>0,e.on!==o&&(g=!0),e.on){_=!0,e.rect=r,s&&s.top===r.top&&s.left===r.left&&s.width===r.width&&s.height===r.height||(g=!0),e.aim(r)&&(g=!0);for(let t of e.list)y.has(t)||(y.add(t),t.update(n,p.still)&&(g=!0))}}if(_!==u&&(u=_,e.style.visibility=_?``:`hidden`),g){p.frames++,i.setScissor(0,0,a,m),i.setViewport(0,0,a,m),i.clear();for(let e of o)if(e.on){let t=e.padPx,n=e.rect,r=n.left-t,o=m-(n.top+n.height+t),s=n.width+2*t,c=n.height+2*t;i.setViewport(r,o,s,c),i.setScissor(J(0,r),J(0,o),x8(a,r+s)-J(0,r),x8(m,o+c)-J(0,o)),i.clearDepth(),i.render(e.scene,e.cam)}}},warm(e){e.aim({width:99,height:99}),e.list.forEach(e=>e.update(0,!0)),i.setViewport(0,0,1,1),i.setScissor(0,0,1,1),i.clearDepth(),i.render(e.scene,e.cam),d=!0},redraw(){d=!0},dispose(){f||(f=!0,[...o].forEach(e=>e.remove()),a.dispose(),i.dispose())}};return p}let h5={seed:`still/seed.webp`,sprout:`still/sprout.webp`,stem:`still/stem.webp`,bud:`still/bud.webp`,bloom:`still/bloom.webp`,wilted:`still/wilted.webp`,field:`still/field-0.webp`,logo:`still/logo.webp`,hero:`still/hero.webp`},g5=e=>`still/field-${[0,29,41,48,54,60].reduce((t,n)=>b8(n-e)<b8(t-e)?n:t)}.webp`,_5=({stage:e=.75,health:t=1}={})=>t<.45&&e>.6?h5.wilted:[h5.seed,h5.sprout,h5.stem,h5.bud,h5.bloom][Math.round(T8(e)*4)],Z=(e,t=document)=>t.querySelector(e),v5=(e,t=document)=>[...t.querySelectorAll(e)],y5=(e,t=0,n=1)=>e<t?t:e>n?n:e,b5=(e,t,n)=>e+(t-e)*n,x5=e=>e*e*(3-2*e);function S5(e,t,n=.45){let r=new IntersectionObserver(e=>{e.some(e=>e.isIntersecting&&(e.intersectionRatio>=n||e.intersectionRect.height>innerHeight*n))&&(r.disconnect(),t())},{threshold:[0,.1,.2,.3,.45,.6,.8]});r.observe(e)}function C5(e,t){let n=v5(`[role=tab]`,e),r=(e,r)=>{n.forEach((t,n)=>{let r=n===e;t.setAttribute(`aria-selected`,r),t.tabIndex=r?0:-1;let i=document.getElementById(t.getAttribute(`aria-controls`));i&&(i.hidden=!r)}),r&&n[e].focus(),t?.(e)};return n.forEach((e,t)=>{e.addEventListener(`click`,()=>r(t)),e.addEventListener(`keydown`,e=>{let i={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];i&&(e.preventDefault(),e.stopPropagation(),r((t+i+n.length)%n.length,!0))})}),r}let w5=[],T5=window.requestIdleCallback||(e=>setTimeout(e,60)),E5=0,e7=scrollY,t7=!1,n7=()=>{performance.now()-E5>90&&w5.shift()?.(),w5.length&&setTimeout(()=>T5(n7),160)},r7=()=>{t7||(t7=!0,n7())},i7=e=>{w5.push(e)};addEventListener(`scroll`,()=>{Math.abs(scrollY-e7)>4&&(E5=performance.now()),e7=scrollY,t7||setTimeout(r7,700)},{passive:!0}),setTimeout(r7,5200);let a7={},o7={},s7=null,c7=!1,l7=[],u7=()=>!s7;function d7(e,t,n=_5){let r=new Image,i={stage:.75,health:1,bend:0,n:0,...t};r.alt=``,r.className=`still`,e.append(r);let a=()=>{let e=n(i);r.getAttribute(`src`)!==e&&(r.src=e)},o={look(){},push(){},settle(){},breeze(){},tip:()=>null,top:()=>null,scores:e=>Object.fromEntries(e.map((e,t)=>[`bloom`+(t+1),e/100])),show(e){return i.n=e,a(),e}};for(let e of[`stage`,`health`,`bend`])Object.defineProperty(o,e,{enumerable:!0,get:()=>i[e],set:t=>{i[e]=t,a()}});for(let e of[`wind`,`sway`,`bloom1`,`bloom2`,`bloom3`,`bloom4`,`meet`])o[e]=t?.[e]??0;return a(),o}let f7={light:{dir:[1,.85,.72]},fit:{},pixel:()=>null};function p7(e,t,n,r,i){if(!t)return;let a=!1,o=s=>{if(a)return;a=!0,l7.splice(l7.findIndex(e=>e.make===o),1);let c,l=f7;s7?r?.build?{f:c,v:l}=r.build(t):((c=Sx(n)).settle(),l=s7.place(t,c,r)):c=r?.picture?d7(t,n,r.picture):d7(t,n),s&&s7&&s7.warm(l),e&&(a7[e]=c,o7[e]=l),i?.(c,l)};l7.push({el:t,make:o})}let m7=e=>s7?.tick(e),h7=[[`email`,`Email`,`Missing homework`,`Learning`],[`portal`,`Portal`,`Low grade`,`Learning`],[`app`,`App`,`Behavior incident`,`Behavior`],[`text`,`Text`,`Lunchtime worries`,`Feelings / SEL`],[`paper`,`Paper`,`Late arrival`,`Logistics`],[`flyer`,`Flyer`,`School event`,`Logistics`]],g7=[[`text`,`Text`,4],[`email`,`Email`,2],[`app`,`App`,1],[`paper`,`Paper`,0],[`flyer`,`Flyer`,5],[`email`,`Email`,4],[`portal`,`Portal`,0],[`text`,`Text`,2]],_7=([e,t,n])=>`<span class="fr ${e===`app`?`note`:e}"><i><svg><use href="#i-${e}"/></svg>${t}</i><b>${n}</b><s></s><s></s></span>`,v7=document.querySelector(`link[href$="app.css"]`)?.href||location.href,y7=new URL(v7.endsWith(`app.css`)?`../fonts/`:`./fonts/`,v7);for(let[e,t,n]of[[`Inter`,`inter-latin-var`,`100 900`],[`Nunito`,`nunito-latin-700`,`700`],[`Quicksand`,`quicksand-latin-400`,`400`],[`Vazirmatn`,`vazirmatn-arabic-400`,`400`]])document.fonts.add(new FontFace(e,`url("${y7}${t}.woff2")`,{weight:n,display:`swap`}));let b7=`BlinkMacSystemFont,-apple-system,"SF Pro Text",Inter,sans-serif`,x7={tick:`M5 12.5l4.5 4.5L19 7.5`,arrow:`M5 12h14M12 5l7 7-7 7`,clock:`M12 6v6l4 2M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0z`,alert:`M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0zM12 8v4M12 16h.01`,trend:`M16 7h6v6M22 7l-8.5 8.5-5-5L2 17`,book:`M12 7v14M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z`,done:`M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0zM8.5 12.5l2.5 2.5 5-5.5`,chosen:`M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0zM9 12l2 2 4-4`,phone:`M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM12 18h.01`,mail:`M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM22 7l-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7`,heart:`M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5`,speech:`M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z`,spark:`M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594zM20 2v4M22 4h-4M6 20a2 2 0 1 1-4 0 2 2 0 0 1 4 0z`},S7=(e,t=16)=>`<svg class="kt-i" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path pathLength="1" d="${x7[e]}"/></svg>`,Q=(e,t,n=``,r=`div`)=>{let i=document.createElement(r);return i.className=t,i.innerHTML=n,r===`button`&&(i.type=`button`),e.append(i),i},C7=(e,[t,n,r,i])=>(Object.assign(e.style,{left:t+`px`,top:n+`px`,width:r+`px`,height:i+`px`}),e),w7=(e,t)=>e.dataset.small?t.replace(`.webp`,`-1x.webp`):t,T7=(e,t,n,r=``)=>{let i=C7(Q(e,`kt-cut `+r),n),a=new Image;return Object.assign(a,{alt:``,draggable:!1,decoding:`sync`,src:w7(e.closest(`.ka`),t)}),a.dataset.pic=t,a.style.cssText=`left:${-n[0]}px;top:${-n[1]}px`,i.append(a),i},E7=(e,t,n)=>{let r=C7(Q(e,`kt-cut`),t);return r.style.background=n,r},e9=e=>{let t=document.createElement(`style`);t.textContent=e,document.head.append(t)};function t9({gsap:e,reduced:t,say:n},r,i,a,o,{stay:s=2.2,cls:c=``}={}){let l=E7(r,i,a);l.className+=` kt-answer kt-text `+c,l.innerHTML=S7(`tick`)+`<span>${o}</span>`,n(o);let u=()=>{d.kill(),l.remove()},d=e.timeline({onComplete:()=>s&&u()}),f=+!t;return d.fromTo(l,{autoAlpha:0},{autoAlpha:1,duration:.18*f}).fromTo(l.querySelector(`path`),{strokeDashoffset:1},{strokeDashoffset:0,autoRound:!1,duration:.35*f,ease:`power2.out`},.08*f),s&&d.to(l,{autoAlpha:0,duration:.25*f},`+=`+s),u}e9(`.kt-text { -webkit-font-smoothing:antialiased; -moz-osx-font-smoothing:grayscale; } .kt-cut { position:absolute; overflow:hidden; } .kt-cut img { position:absolute; width:1512px; height:auto; } .kt-i { flex:none; display:block; }
.kt-answer { display:flex; align-items:center; justify-content:center; gap:8px; color:#fff; font:500 14px/16px ${b7}; letter-spacing:.29px; pointer-events:none; } .kt-answer.big { font:400 16px/18px ${b7}; letter-spacing:.48px; } .kt-answer path { stroke-dasharray:1; }
.kt-tap { transition:background-color .18s; } .kt-tap:hover { background-color:rgba(16,42,67,.07); } .kt-tap:active { background-color:rgba(16,42,67,.14); }`);let $={page:`#fbfdff`,pale:`#e8effd`,mint:`#e7f8f2`,green:`#0d9568`,track:`#f3f5f7`,blue:`#2563eb`,orange:`#f97316`,text:`#4a5565`};function n9(e,t){let{gsap:n,layer:r,reduced:i,view:a}=e,o=[],s=([,e,,t],n)=>e+t<n.top-8||e>n.top+n.h+8;return r.closest(`.ka-scroll`).addEventListener(`scroll`,()=>{if(i||e.touring||r.parentNode.hidden)return;let t=a();for(let e of o)s(e.rect,t)&&e.wait()},{passive:!0}),{scene:function(t,a,s,c=r){let l=Q(c,`pa-scene`),u=n.timeline({paused:!0,delay:.12,onComplete:()=>{l.hidden=!0}}),d={rect:a,waits:!1,wait(){d.waits=!0,l.hidden=!1,u.pause(0)},rest(){d.waits=!1,u.pause(0),l.hidden=!0},run(){let e=!d.waits,t=l.querySelectorAll(`.pa-num b`);if(d.wait(),d.waits=!1,e){let e=n.timeline().fromTo(l,{opacity:0},{opacity:1,duration:.15});t.length&&e.fromTo(t,{opacity:0},{opacity:1,duration:.15},.15)}u.restart(!0)}};return s(l,u),u.progress(1,!0),d.rest(),o.push(d),i||(e.enter(a,()=>{d.waits&&d.run()}),e.enter(t,e=>{(d.waits||e)&&d.run()})),d},wait:()=>{if(!i)for(let e of o)e.wait()},rest:()=>o.forEach(e=>e.rest())}}function r9(e,t,[n,r],i,{disc:a=`#b5e9d8`,bg:o=$.page}={}){E7(e,[n-12.5,r-12.5,25,25],o);let s=C7(Q(e,`pa-tick`,`<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="${a}"/><path pathLength="1" d="M5.7 11.3L10 15.58L18.3 7.29" fill="none" stroke="${o}" stroke-width="2"/></svg>`),[n-10,r-10,20,20]);t.fromTo(s,{scale:.4,autoAlpha:0},{scale:1,autoAlpha:1,duration:.3,ease:`power2.out`},i).fromTo(s.querySelector(`path`),{strokeDashoffset:1},{strokeDashoffset:0,autoRound:!1,duration:.3,ease:`power1.inOut`},i+.15)}function i9(e,t,[n,r,i,a],o,s,c=$.page){let l=Math.floor(r);E7(e,[n-4,l-4,i+8,a+9],c);let u=C7(Q(e,`pa-bar`,`<i></i>`),[n,l,i,a]);u.style.translate=`0 ${r-l}px`,u.firstChild.style.width=o+`px`,t.fromTo(u.firstChild,{xPercent:-101},{xPercent:0,duration:1,ease:`power3.out`},s)}function a9(e,t,[n,r],i,a,{size:o=12,family:s=`Inter`,weight:c=400,gap:l=0,color:u=$.text,bg:d=$.page,from:f=0,time:p=1}={}){let m=Q(e,`pa-num kt-text`,`<span>${i}</span><b>${f}</b>`);Object.assign(m.style,{left:n+`px`,top:r+`px`,font:`${c} ${o}px/${Math.round(o*1.15)+(o<13?2:0)}px ${s}`,letterSpacing:l+`px`,color:u,background:d}),t.fromTo(m.lastChild,{textContent:f},{textContent:i,snap:{textContent:1},duration:p,ease:`power2.out`},a)}function o9(e,t,n,r,i,{y:a=14,bg:o=$.page}={}){E7(e,r,o),t.fromTo(T7(e,n,r),{y:a,autoAlpha:0},{y:0,autoAlpha:1,duration:.55,ease:`power2.out`},i)}function s9(e,t,n,r=`pa-lift`){E7(e.layer,n,$.page);let i=Q(e.layer,`pa-card `+r);return T7(i,t,n),i}function c9(e,t,n,r,i,{color:a=$.blue,line:o=!1,then:s=()=>{}}={}){let[c,l,u,d]=r,f=null,p=()=>{f?.(),f=null,m.setAttribute(`aria-pressed`,!1)},m=e.button(n,r,()=>{if(f)return p();f=t9(e,t,[c+8,l+4,u-16,d-8],o?`#fff`:a,i,{stay:0,cls:o?`pa-line`:``}),m.setAttribute(`aria-pressed`,!0),s()},{cls:`kt-tap pa-btn`,parent:t});return m.setAttribute(`aria-pressed`,!1),p}let l9=(e,t,n)=>c9(e,t,`Request conversation`,[1158,n,277,32],`Requested`,{color:`#f97415`});function u9(e,{y:t,wordY:n,bg:r,list:i,pick:a}){let o=Q(e.layer,`pa-chips kt-text`),s=i[0];E7(o,[s[2]-2,t-2,i.at(-1)[2]+i.at(-1)[3]-s[2]+4,44],r).className+=` pa-back`;let c=i.map(([r,i,a,s,c])=>{let l=e.button(i,[a,t,s,40],()=>u(r),{cls:`pa-chip`,parent:o});return l.innerHTML=`<span style="left:${c-a-2}px;top:${n-t-2}px">${i}</span>`,[r,l]}),l=e=>c.forEach(([t,n])=>n.setAttribute(`aria-pressed`,t===e)),u=e=>{o.classList.add(`on`),o.offsetWidth,l(e),a(e)};return l(s[0]),{reset(){l(s[0]),o.classList.remove(`on`)}}}e9(`.pa-scene,.pa-card { position:absolute; left:0; top:0; width:0; height:0; } .pa-scene { pointer-events:none; } .pa-scene button { pointer-events:auto; }
.pa-tick,.pa-bar,.pa-num { position:absolute; } .pa-tick svg { display:block; width:100%; height:100%; } .pa-tick path { stroke-dasharray:1; }
.pa-bar { overflow:hidden; border-radius:9px; background:${$.track}; } .pa-bar i { display:block; height:100%; border-radius:9px; background:${$.green}; }
.pa-num { padding-left:2px; margin-left:-2px; white-space:nowrap; } .pa-num span { visibility:hidden; } .pa-num b { position:absolute; right:0; top:0; font:inherit; }
.pa-card { transition:transform .25s ease-out,opacity .35s ease-out; } .pa-card.dim { opacity:.24; } .pa-btn { border-radius:12px; } .pa-btn.pa-btn:disabled { pointer-events:none; } .kt-answer.pa-line { color:${$.blue}; }
@media (hover:hover) { .pa-lift:hover { transform:translateY(-2px); } }
.pa-chips { position:absolute; left:0; top:0; width:0; height:0; } .pa-chip { box-sizing:border-box; border:2px solid ${$.blue}; border-radius:20px; background:#fff; color:${$.blue}; font:400 14px/16px ${b7}; letter-spacing:.3px; transition:background-color .2s,color .2s; } .pa-chip span { position:absolute; white-space:nowrap; }
.pa-chip[aria-pressed=true] { background:${$.blue}; color:#fff; } .pa-chips:not(.on) .pa-chip { border-color:transparent; background:none; color:transparent; transition:none; } .pa-chips:not(.on) .pa-back { visibility:hidden; } .pa-chips.on .pa-chip:not([aria-pressed=true]):hover { background:#eef3fe; }
.ka-still .pa-card,.ka-still .pa-chip { transition:none; }`);let d9={stories:[320,140,1140,28],story:[312,172,554,324],week:[870,172,594,324],homework:[312,518,300,26],reading:[309,545,363,315],math:[685,545,385,315],writing:[1083,545,386,315],announcement:[312,875,300,27],schedule:[309,902,391,238],resources:[700,902,382,238],trip:[1082,902,378,238],events:[312,1155,300,26],culture:[309,1181,388,246],science:[697,1181,370,246],art:[1081,1181,371,246],talk:[309,1464,1160,136]},f9={stories:[`story`,`week`],homework:[`reading`,`math`,`writing`],announcement:[`schedule`,`resources`,`trip`],events:[`culture`,`science`,`art`]},p9={learning:[`story`,`week`,`reading`,`math`,`writing`,`resources`,`science`],behaviour:[`story`,`week`],feelings:[`story`,`week`,`culture`,`talk`],logistics:[`schedule`,`trip`,`culture`,`science`,`art`]},m9={id:`home`,title:`Home`,nav:`home`,h:1672,img:`./img/app/home.webp`,alt:`KinderLink app, Home: stories from the class, homework with progress, announcements and events for Amira Johnson`,parts:{story:[326,181,526,301,5],week:[884,181,567,301,5],homework:[318,519,1141,328],announcements:[318,876,1132,250],events:[318,1155,1125,258],talk:[318,1471,1141,116]},tour:[{part:`story`,wait:1.3},{part:`week`,wait:1.3},{part:`homework`,near:[309,545,363,315],wait:1.5},{part:`announcements`,near:[1082,902,378,238],wait:1},{part:`events`,near:[309,1181,388,246],tap:[656,1397],wait:.8},{part:`talk`,near:[1040,1471,419,116],tap:[1392,1541],wait:1}],build(e){let{scene:t,wait:n,rest:r}=n9(e,m9.parts),i=[],a=Object.fromEntries(Object.entries(d9).map(([t,n])=>[t,s9(e,m9.img,n,f9[t]?``:`pa-lift`)])),o=u9(e,{y:72,wordY:81.5,bg:$.page,list:[[`all`,`All`,318,52,336],[`learning`,`Learning`,378.2,91.8,395.5],[`behaviour`,`Behavior`,478.2,100,499],[`feelings`,`Feelings / SEL`,586.4,126.6,602.5],[`logistics`,`Logistics`,720.7,93.4,738]],pick:s});function s(e){let t=n=>e===`all`||(f9[n]?f9[n].some(t):p9[e].includes(n));for(let e in a)a[e].classList.toggle(`dim`,!t(e))}C7(Q(a.story,`hm-heart`,`<svg viewBox="0 0 32 32"><path d="M22.5 4c-2 0-3.9.8-5.3 2.2L16 7.4l-1.1-1.1C12 3.3 7.2 3.3 4.3 6.2l-.1.1c-3 3-3 7.8 0 10.8L16 29l11.8-11.9c3-3 3-7.8 0-10.8C26.4 4.8 24.5 4 22.5 4z"/></svg>`),[350,354,20,20]),C7(Q(a.story,`hm-likes kt-text`,`<span>22</span><span>23</span>`),[373,355,18,18]);let c=e.button(`Like this story`,[344,352,90,25],()=>{let t=c.getAttribute(`aria-pressed`)!==`true`;c.setAttribute(`aria-pressed`,t),a.story.classList.toggle(`liked`,t),e.say(t?`23 likes`:`22 likes`)},{parent:a.story});return c.setAttribute(`aria-pressed`,!1),e.button(`Talk about this at home`,[344,429,182,22],()=>e.go(`routines`,{part:`summary`}),{cls:`kt-tap`,parent:a.story}),e.button(`Open full weekly digest`,[908,403.5,397,36],()=>e.go(`digest`),{cls:`kt-tap pa-btn`,parent:a.week}),t(`week`,[908,263,410,116],(e,t)=>[273,305,337,369].forEach((n,r)=>r9(e,t,[918,n],.15+r*.14,{bg:`#fff`})),a.week),[[339,303,121,560],[716,324,129.5,958]].forEach(([e,n,r,i],o)=>t(`homework`,[e,796,n,32],(t,a)=>{i9(t,a,[e,818,n,8],r,.2+o*.15),a9(t,a,[i,798],40,.2+o*.15)},[a.reading,a.math][o])),[[`Reading`,343,709,a.reading],[`Math`,720,741,a.math],[`Writing`,1118,741,a.writing]].forEach(([t,n,r,i])=>e.button(t+`, details`,[n,r,74,20],()=>e.go(`routines`,{part:`companion`}),{cls:`kt-tap`,parent:i})),[[`Important Schedule Reminder`,435,1076,a.schedule],[`Classroom Resources`,825,1084,a.resources]].forEach(([t,n,r,a])=>{let o=C7(Q(a,`hm-read`,`<svg viewBox="0 0 12 12"><path pathLength="1" d="M2.9 5.9L5 8L9.1 3.9"/></svg>`),[n,r,12,12]),s=e.button(`Mark as read: `+t,[n-101,r-5,118,22],()=>c(!o.classList.contains(`on`)),{cls:`kt-tap`,parent:a}),c=e=>{o.classList.toggle(`on`,e),s.setAttribute(`aria-pressed`,e)};c(!1),i.push(()=>c(!1))}),i.push(c9(e,a.trip,`Sign permission slip`,[1235,1010,195,32],`Signed`),c9(e,a.trip,`Add to calendar: Field trip`,[1235,1050,195,32],`Added`,{line:!0}),l9(e,a.talk,1513)),[[`Cultural Celebration Day`,a.culture,330,169.5,507.5,169.5],[`Science Discovery Day`,a.science,715.5,161,884.5,161.5],[`Art Showcase Evening`,a.art,1101.2,161,1270.2,161.5]].forEach(([t,n,r,a,o,s])=>{i.push(c9(e,n,`Attend online: `+t,[r,1369.4,a,31.4],`Joined`),c9(e,n,`Add to calendar: `+t,[o,1369.4,s,31.4],`Added`,{line:!0}))}),{play:n,reset(){r(),o.reset(),s(`all`),i.forEach(e=>e()),c.setAttribute(`aria-pressed`,!1),a.story.classList.remove(`liked`)}}}};e9(`.hm-heart,.hm-likes,.hm-read { position:absolute; } .hm-heart { background:#fff; opacity:0; } .hm-heart svg { display:block; fill:${$.orange}; } .liked .hm-heart { opacity:1; } .liked .hm-heart svg { animation:hm-beat .35s ease-out; } @keyframes hm-beat { from { transform:scale(.7); } 55% { transform:scale(1.12); } }
.hm-likes { overflow:hidden; background:#fff; color:#000; letter-spacing:.3px; visibility:hidden; } .hm-likes span { display:block; padding:1px 0 1px 1px; transition:transform .3s ease-out; } .liked .hm-likes { visibility:visible; } .liked .hm-likes span { transform:translateY(-18px); }
.hm-read { border-radius:1px; background:${$.blue}; opacity:0; transition:opacity .15s; } .hm-read svg { display:block; fill:none; stroke:#fff; stroke-width:1.3; } .hm-read path { stroke-dasharray:1; stroke-dashoffset:1; } .hm-read.on { opacity:1; } .hm-read.on path { stroke-dashoffset:0; transition:stroke-dashoffset .3s ease-out .08s; }
.ka-still .hm-heart svg { animation:none; } .ka-still .hm-likes span,.ka-still .hm-read,.ka-still .hm-read path { transition:none!important; }`);let h9=`M-40 9C-30 9 -20 -1 -9 -1C0 -1 8 6.1 18 6.1C27 6.1 36 0 45 0C56 0 67 9.9 78 9.9C87 9.9 95 0 108 0C117 0 124 3.6 130 6.3`,g9=[[834.3,310,h9,$.mint,[882.5,350],98,[893,342],[842,366,114,134]],[995.3,318.5,h9,$.mint,[1044,348],92,[1055,340],[1003,364,114,138]],[1156.3,361,h9,$.page,[1205,340],70,[1216,332],[1160,371,121,128]],[1317.3,310,`M0 2C3 0 6 0 10 0H117A12 12 0 0 1 129 9`,$.mint,[1362,340],100,[1372,332],[1325,364,114,110]]];function _9(e,t,n,[r,i,a,o,s,c,[l,u],d],f){let p=513-i,m=[Math.floor(r)-13,284,155,262];E7(e,m,$.page);let h=C7(Q(e,`dg-glass`,`<svg width="129" height="${p}"><path fill="${$.mint}" d="${a}V${p}H-40Z"/></svg>`),[r,i,128.8,p]),g=Q(e,`pa-scene`),_=f+.5;t.fromTo(h.firstChild,{y:p+2},{y:0,duration:1,ease:`power3.out`},f),a===h9&&t.fromTo(h.querySelector(`path`),{x:34},{x:0,duration:1.1,ease:`power2.out`},f),T7(g,n,[Math.floor(s[0])-12,s[1]-12,66,24]),T7(g,n,d),r9(g,t,s,_,{disc:`#10b981`,bg:o}),a9(g,t,[l,u],c,_,{size:14,family:b7,gap:.25,bg:o,from:10,time:.7}),t.fromTo(g,{autoAlpha:0},{autoAlpha:1,duration:.3,ease:`none`},_).fromTo(T7(e,n,m),{autoAlpha:0},{autoAlpha:1,duration:.3,ease:`none`},f+1.2)}function v9({id:e,title:t,alt:n,h:r,ticks:i,academic:a,habits:o,next:s,days:c,go:l,ask:u,extra:d=[]}){let[f,p]=a[1],[[m,h],[g,_]]=o,v={id:e,title:t,nav:`home`,h:r,img:`./img/app/${e}.webp`,alt:n,parts:{highlights:[318,247,471,297],points:[821,247,638,297],academic:[318,573,1141,f+p-573],weeks:[318,152,1141,66],habits:[318,m-27,554,g+_-m+16],next:[904,m-27,554,78+c*24]},tour:[{part:`highlights`,wait:1.2},{part:`points`,wait:2.1},{part:`academic`,near:[318,597,571,210],wait:1.3},{part:`habits`,wait:1},{part:`next`,wait:1.1},...d],build(e){let{scene:t,wait:n,rest:r}=n9(e,v.parts),o=(e,n,r)=>t(e,n,(e,t)=>o9(e,t,v.img,n,r));for(let[t,n,r]of[[`Back to Home`,[318,68,34,32],`home`],[`Home`,[314,103,45,20],`home`],l])e.button(t,n,()=>e.go(r),{cls:`kt-tap`});t(`highlights`,[344,306,420,160],(e,t)=>i.forEach((n,r)=>r9(e,t,[354,n],.15+r*.14))),t(`points`,[834,310,612,203],(e,t)=>g9.forEach((n,r)=>_9(e,t,v.img,n,.1+r*.16))),a.forEach(([e,t],n)=>[309,893].forEach((r,i)=>o(`academic`,[r,e-3,576,t+6],.05+n*.16+i*.08))),o(`habits`,[309,m,576,h],.05),o(`habits`,[309,g,576,_],.17),t(`next`,[924,s,518,c*24],(e,t)=>{for(let n=0;n<c;n++){let r=[924,s+n*24,520,24];E7(e,r,$.pale),t.fromTo(T7(e,v.img,r),{x:-10,autoAlpha:0},{x:0,autoAlpha:1,duration:.45,ease:`power2.out`},.1+n*.1)}});let d=l9(e,e.layer,u);return{play:n,reset(){r(),d()}}}};return v}let y9=v9({id:`digest`,title:`Weekly Digest, March 2 to 9`,h:1666,alt:`KinderLink app, Weekly Digest for March 2 to 9: highlights, points for the Weekly Bloom, academic progress, work habits and next week`,ticks:[320,352,384,416],academic:[[616,185],[821,219]],habits:[[1099,163],[1262,168]],next:1125,days:4,go:[`Previous week`,[334,170,136,30],`digest-prev`],ask:1520,extra:[{part:`weeks`,near:[318,152,570,66],tap:[452,193],wait:1.7}]}),b9=v9({id:`digest-prev`,title:`Weekly Digest, February 22 to March 1`,h:1722,alt:`KinderLink app, Weekly Digest for February 22 to March 1: highlights, points for the Weekly Bloom, academic progress, work habits and next week`,ticks:[330,372,414,456],academic:[[616,219],[855,219]],habits:[[1133,185],[1318,168]],next:1159,days:5,go:[`Next week`,[1332,170,112,30],`digest`],ask:1576});e9(`.dg-glass { position:absolute; overflow:hidden; border-radius:0 0 12px 12px; } .dg-glass svg { display:block; overflow:visible; }`);let x9=[[267,744,90],[327,685,86],[387,631,80],[447,793,99]],S9=[[`Math`,828,835,809,852.5],[`Science`,934,756,777,959.5],[`English`,1047,823,859,1071],[`Art`,1145,777,756,1169.5],[`Social Studies`,1263,747,771,1288],[`Writing`,1370,788,816,1394.5]],C9=[822,740,604,260],w9={id:`storyline`,title:`Storyline`,nav:`storyline`,h:1472,img:`./img/app/storyline.webp`,alt:`KinderLink app, Storyline: the Weekly Bloom flower with four areas of growth, the accumulative grade B+, grades by subject and 86% attendance`,parts:{bloom:[326,72,1125,500],grade:[318,599,1141,462],total:[318,635,417,426],gpa:[766,635,693,426],attendance:[318,1093,1141,164]},tour:[{part:`bloom`,near:[326,112,540,460],wait:2.3},{part:`grade`,near:[318,635,417,426],wait:1.4},{part:`grade`,near:[318,635,417,426],tap:[702,1034],wait:0},{part:`grade`,near:[766,635,693,426],wait:2.3},{part:`attendance`,near:[318,1093,413,164],wait:1.6}],build(e){let{gsap:t,layer:n,reduced:r}=e,{scene:i,wait:a,rest:o}=n9(e,w9.parts),s=w9.img.replace(`.webp`,`-bloom.webp`),c=[350,164,172,384],l=(e,t)=>C7(Q(e,`st-step`,`<img src="${s}" alt="" draggable="false" style="left:${-172*t}px">`),c);l(n,2);let u=i(`bloom`,c,(e,t)=>{T7(e,w9.img,c),[0,1,2].forEach(n=>t.fromTo(l(e,n),{opacity:0},{opacity:1,duration:.45,ease:`none`},.4+n*.5))});e.button(`Weekly Bloom: see it grow again`,[338,160,196,392],()=>r||u.run()),i(`bloom`,[599,247,831,208],(e,t)=>x9.forEach(([n,r,i],a)=>{i9(e,t,[599,n,831,8],r,.3+a*.14),a9(e,t,[1405,n-20],i,.3+a*.14,{time:1.1})})),e.button(`Open full weekly digest`,[591,519,397,36],()=>e.go(`digest`),{cls:`kt-tap pa-btn`});let d=i(`grade`,[331,910,395,92],(e,t)=>{o9(e,t,w9.img,[328,908,132,92],.15,{y:18}),a9(e,t,[549,902],75,.15,{size:90,family:b7,gap:.85,color:`#364153`,time:1.2})}),f=i(`grade`,[828,747,592,250],(e,t)=>{E7(e,C9,$.pale),S9.forEach(([,n,r,i],a)=>[[n,r,$.orange],[n+28,i,`#bbcffa`]].forEach(([n,r,i],o)=>{let s=C7(Q(e,`st-bar`,`<i></i>`),[n,r,22,997-r]);s.firstChild.style.background=i,t.fromTo(s.firstChild,{yPercent:101},{yPercent:0,duration:.8,ease:`power3.out`},.15+a*.07+o*.05)}))}),p=Q(n,`st-chart`);E7(p,C9,$.pale);let m=null,h=S9.map(([e,t,,,n])=>{let r=Q(p,`pa-scene`);T7(r,w9.img,[t-3,740,56,260]);let i=C7(Q(p,`st-name kt-text`,e),[n-60,1007,120,22]);return i.innerHTML=`<b>${e===`Writing`?`writing`:e}</b>`,[r,i]}),g=t=>{t>=0&&f.rest(),p.classList.toggle(`on`,t>=0),h.forEach(([e,n],r)=>{e.classList.toggle(`up`,r===t),n.classList.toggle(`up`,r===t)}),t>=0&&e.say(S9[t][0])},_=()=>{m?.kill(),m=null,g(-1)};S9.forEach(([t,n],r)=>{let i=e.button(t,[n-24,736,98,296],()=>{m?.kill(),g(r)},{cls:`st-tap`});i.addEventListener(`pointerenter`,e=>{e.pointerType===`mouse`&&(m?.kill(),g(r))}),i.addEventListener(`pointerleave`,e=>{e.pointerType===`mouse`&&g(-1)}),i.addEventListener(`blur`,()=>g(-1))});let v=()=>{if(_(),r)return;let n=e.touring?[0,3,4]:S9.keys();m=t.timeline();for(let e of n)m.call(g,[e]).to({},{duration:.75});m.call(_)};e.button(`Grade break down`,[571,1013,150,24],v,{cls:`kt-tap`}),i(`attendance`,[330,1153,389,95],(e,t)=>{E7(e,[322,1146,222,108],$.page);let n=`M-93.57 -4.9A93.7 93.7 0 0 1 93.57 -4.9`,r=C7(Q(e,`st-arc`,`<svg width="210" height="98"><g transform="translate(104.5 93.4) scale(1 .896)" fill="none" stroke-width="16.6" stroke-linecap="round"><path d="${n}" stroke="#ebf4ff"/><path pathLength="1" d="${n}" stroke="${$.green}"/></g></svg>`),[328,1151,210,98]);t.fromTo(r.querySelectorAll(`path`)[1],{strokeDashoffset:.97},{strokeDashoffset:1-.788,autoRound:!1,duration:1.2,ease:`power3.out`},.15),a9(e,t,[565,1166],86,.15,{size:24,family:b7,weight:500,gap:.2,time:1.2})}),i(`attendance`,[968,1120,472,30],(e,t)=>[[983.2,$.mint,$.green],[1060.6,$.mint,$.green],[1342,`#fef2e8`,$.orange],[1424.7,`#fef2e8`,$.orange]].forEach(([n,r,i],a)=>{E7(e,[n-18.5,1116.5,37,37],r);let o=C7(Q(e,`st-eye`),[n-14.3,1120.7,28.6,28.6]);o.style.background=i,t.fromTo(o,{scaleY:1},{scaleY:.08,duration:.12,ease:`power1.in`},.9+(a>1)*.35).to(o,{scaleY:1,duration:.2,ease:`power2.out`})}));let y=l9(e,n,1345);return e.onLeave(_),{play:a,part(e){e===`gpa`&&v(),e===`total`&&!r&&d.run()},reset(){o(),_(),y()}}}};e9(`.st-step { position:absolute; overflow:hidden; pointer-events:none; } .st-step img { position:absolute; top:0; width:516px; height:384px; }
.st-bar { position:absolute; overflow:hidden; border-radius:4px; } .st-bar i { display:block; height:100%; border-radius:4px; }
.st-chart { position:absolute; left:0; top:0; width:0; height:0; pointer-events:none; opacity:0; } .st-chart.on { opacity:1; } .st-chart .pa-scene { transition:transform .12s ease-out,opacity .12s ease-out; } .st-chart.on .pa-scene:not(.up) { opacity:.35; } .st-chart .pa-scene.up { transform:translateY(-6px); transition-duration:.2s; transition-delay:.12s; } /* the old subject goes back first, then the next one comes */
.st-name { position:absolute; display:grid; place-items:center; opacity:0; transition:opacity .12s; } .st-name.up { opacity:1; transition:opacity .18s .12s; } .st-name b { padding:0 9px; border-radius:11px; background:${$.blue}; color:#fff; font:400 12px/22px Inter; white-space:nowrap; } .st-tap { cursor:default; }
.st-arc,.st-eye { position:absolute; } .st-eye { border-radius:50%; } .st-arc svg { display:block; overflow:visible; } .st-arc path + path { stroke-dasharray:1; }`);let T9=[`7:00 AM`,`7:15 AM`,`7:30 AM`,`7:45 AM`,`8:00 AM`],E9=`7:45 AM`,eS=[[`Tough`,[1138,259,70,57],[1173,276]],[`Pretty smooth`,[1306,414,90,68],[1346,440.2]],[`Great`,[1138,594,70,58],[1173,612.2]],[`A bit hard`,[976,422,64,68],[1008.2,449.2]]],tS=Math.PI/180,nS=(e,t)=>`${+(e*Math.sin(t*tS)).toFixed(2)} ${+(-e*Math.cos(t*tS)).toFixed(2)}`,rS=[[-79.5,-79.5,1,`#d1d5db`],[70.5,-79.5,-1,`#dddee2`],[78,78.5,1,`#d1d5db`],[-79.5,79,-1,`#dddee2`]];function iS(e,t,n){let{gsap:r,layer:i,reduced:a}=e,o=(e,n)=>`<i class="rt-face" style="width:${n}px;height:${n}px"><img src="${t}" alt="" draggable="false" style="width:${n*4}px;left:${-n*e}px"></i>`,s=Q(i,`pa-scene rt-dial`),c=[975,262,422,390];s.dataset.drag=``,C7(Q(s,`rt-pad`),c);let l=Q(s,`pa-scene rt-art kt-text`);E7(l,c,$.page);let u=C7(Q(l,`rt-chip`),[918,212,190,48]),d=eS.map(([e,t,[n,r]],i)=>{if(!i)return C7(Q(l,`rt-pale rt-first`,`${o(0,27)}<span>${e}</span>`),t);let a=T7(l,oS.img,t,`rt-pale`);return E7(a,[0,r-t[1]-20,t[2],38],$.page),C7(Q(a,`rt-own`,o(i,27)),[n-t[0]-13.5,r-t[1]-13.5,27,27]),a}),f=[1023,298,300,300],p=`viewBox="-150.3 -150 300 300"`;C7(Q(l,`rt-ring`,`<svg ${p}><circle r="131.2" fill="#fff"/><circle r="93.2" fill="${$.page}"/></svg>`),f);let m=C7(Q(l,`rt-wheel`,`<svg ${p}>${[0,90,180,270].map(e=>`<path d="M${nS(112.3,e-16.9)}A112.3 112.3 0 0 1 ${nS(112.3,e+16.9)}" stroke="${$.blue}" stroke-width="38.2"/><path d="M${nS(106,e)}L${nS(118.5,e)}" stroke="${e?`#fff`:`#d1d5db`}" stroke-width="5"/>`).join(``)}${rS.map(([e,t,n,r])=>`<path d="M${e-4.4} ${t-4.4*n}l8.8 ${8.8*n}" stroke="${r}" stroke-width="5"/>`).join(``)}</svg>`),f),h=C7(Q(l,`rt-mid`),[1123,398,100,100]);eS.forEach(([t,n,[r,i]],a)=>{let c=e.button(t,n,()=>w(a),{parent:s,cls:`rt-mood`});c.innerHTML=`<span style="position:absolute;left:${r-n[0]-13.5}px;top:${i-n[1]-13.5}px">${o(a,27)}</span>`});let g=C7(Q(s,`ka-hit rt-knob`,``,`button`),[1153,268,40,40]);for(let[e,t]of[[`role`,`slider`],[`aria-label`,`How was this morning?`],[`aria-valuemin`,1],[`aria-valuemax`,4]])g.setAttribute(e,t);let _={a:0},v=0,y=null,b=e=>(Math.round(e/90)%4+4)%4,x=e=>(e%360+540)%360-180,S=()=>{m.style.transform=`rotate(${_.a}deg)`,g.style.transform=`translate(${.3+160*Math.sin(_.a*tS)}px,${160-160*Math.cos(_.a*tS)}px)`};function C(e,t){if(e===v&&!t)return;v=e;let i=eS[e][0];g.setAttribute(`aria-valuenow`,e+1),g.setAttribute(`aria-valuetext`,i),d.forEach((t,n)=>t.classList.toggle(`off`,n===e)),s.querySelectorAll(`.rt-mood`).forEach((t,n)=>{t.hidden=n===e}),h.innerHTML=`<div>${o(e,33)}<span>${i}</span></div>`,u.innerHTML=`<div>${o(e,17)}${i}</div>`,t||(u.classList.toggle(`on`,e>0),n(i),a||r.fromTo([h.firstChild,u.firstChild],{autoAlpha:0,scale:.94},{autoAlpha:1,scale:1,duration:.3,ease:`power2.out`}))}function w(e){s.classList.add(`on`);let t=_.a+x(e*90-_.a);C(e),r.to(_,{a:t,duration:a?0:.8,ease:`power3.out`,overwrite:!0,onUpdate:S,onComplete:S})}let T=t=>{let[n,r]=e.point(t);return{a:Math.atan2(n-1173,448-r)/tS,r:Math.hypot(n-1173,r-448)}};s.addEventListener(`pointerdown`,e=>{let t=T(e);e.target.closest(`.rt-mood`)||t.r<62||(e.preventDefault(),y={a:t.a,from:t.a,moved:!1},s.setPointerCapture(e.pointerId),g.focus({preventScroll:!0,focusVisible:!1}))}),s.addEventListener(`pointermove`,e=>{if(!y)return;let t=T(e).a;if(!y.moved){if(Math.abs(x(t-y.from))<2)return;y.moved=!0,s.classList.add(`on`),r.killTweensOf(_)}_.a+=x(t-y.a),y.a=t,S(),C(b(_.a))});for(let e of[`pointerup`,`pointercancel`])s.addEventListener(e,()=>{if(!y)return;let{moved:e,from:t}=y;y=null,w(b(e?_.a:t))});g.addEventListener(`keydown`,e=>{let t={ArrowRight:1,ArrowDown:1,ArrowLeft:3,ArrowUp:3}[e.key];t&&(e.preventDefault(),w((v+t)%4))});let E=()=>{r.killTweensOf(_),_.a=0,y=null,S(),C(0,!0),s.classList.remove(`on`),u.classList.remove(`on`)};return E(),E}function aS(e,t){let{gsap:n,layer:r,reduced:i}=e,a=null,o=!1,s=C7(Q(r,`rt-time kt-text`),[500,484,146,24]),c=T7(r,oS.img,[770,484,24,24],`rt-arrow`),l=C7(Q(r,`rt-list kt-text`,T9.map((e,t)=>`<button type="button" role="option" id="rt-${t}">${e}${S7(`tick`)}</button>`).join(``)),[374,528,450,198]),u=[...l.children];l.setAttribute(`role`,`listbox`),l.setAttribute(`aria-label`,`Target departure time`),l.hidden=!0;let d=e.button(`Target departure time, select a time`,[374,470,450,52],()=>f(!o),{cls:`rt-field`});function f(e,t){if(e===o)return!1;o=e,d.setAttribute(`aria-expanded`,e),c.classList.toggle(`up`,e),d.classList.toggle(`open`,e);let r=i?0:.2;return e?(l.hidden=!1,n.fromTo(l,{opacity:0,y:-8},{opacity:1,y:0,duration:r,ease:`power2.out`,overwrite:!0}),(u[T9.indexOf(a)]||u[3]).focus({preventScroll:!0})):(n.to(l,{opacity:0,duration:r*.75,overwrite:!0,onComplete:()=>{l.hidden=!0}}),l.contains(document.activeElement)&&d.focus({preventScroll:!0})),!0}function p(e){a=e,s.textContent=e||``,s.classList.toggle(`on`,!!e),u.forEach((t,n)=>t.setAttribute(`aria-selected`,T9[n]===e)),d.setAttribute(`aria-label`,e?`Target departure time, ${e}`:`Target departure time, select a time`),e&&t(e)}d.setAttribute(`aria-haspopup`,`listbox`),d.setAttribute(`aria-expanded`,!1),u.forEach((e,t)=>{e.addEventListener(`click`,()=>{p(T9[t]),f(!1)}),e.addEventListener(`keydown`,e=>{let n={ArrowDown:t+1,ArrowUp:t-1,Home:0,End:u.length-1}[e.key];n!==void 0&&(e.preventDefault(),u[(n+u.length)%u.length].focus({preventScroll:!0}))})}),r.parentNode.addEventListener(`pointerdown`,e=>{o&&!l.contains(e.target)&&e.target!==d&&f(!1)});for(let e of[l,d])e.addEventListener(`focusout`,e=>{let t=e.relatedTarget;t&&!l.contains(t)&&t!==d&&f(!1)});return{close:()=>f(!1),reset(){f(!1),n.killTweensOf(l),l.hidden=!0,p(null)}}}let oS={id:`routines`,title:`Routines`,nav:`routines`,h:1862,img:`./img/app/routines.webp`,alt:`KinderLink app, Routines: departure time, mood of the morning, Homework Companion, Transitions Support, Morning Routine Coach and Today's Summary`,parts:{morning:[318,72,1141,666],companion:[318,762,699,672],transitions:[1031,794,428,528],coach:[318,1450,699,316],summary:[1031,1338,428,417]},tour:[{part:`morning`,near:[374,440,480,300],tap:[782,506],wait:.2},{part:`morning`,near:[374,440,480,300],tap:[760,668],wait:.4},{part:`morning`,near:[960,212,440,440],tap:[1384,474],wait:1.1},{part:`companion`,near:[560,1074,440,212],wait:1.4},{part:`transitions`,wait:1.3},{part:`coach`,wait:1},{part:`summary`,wait:1}],build(e){let{gsap:t,layer:n,reduced:r}=e,{scene:i,wait:a,rest:o}=n9(e,oS.parts),s=oS.img,c=0,l=Q(n,`pa-scene`),u=C7(Q(l,`rt-continue kt-text`,`<span>Continue</span>${S7(`arrow`)}`),[710.7,592,137.9,43]),d=C7(Q(n,`rt-focus kt-text`,`<b></b>`),[631,1512,90,24]),f=c9(e,l,`Continue`,[710.7,592,137.9,43],`Saved`,{then(){d.firstChild.textContent=m,d.classList.add(`on`),clearTimeout(c),c=setTimeout(()=>{e.go(`routines`,{part:`coach`}),r||t.fromTo(d.firstChild,{backgroundColor:`#bbcffa`},{backgroundColor:`rgba(187,207,250,0)`,duration:1.4,delay:.9,ease:`power1.in`})},900)}}),p=l.querySelector(`button`);p.disabled=!0;let m=E9,h=aS(e,t=>{m=t,f(),u.classList.add(`on`),p.disabled=!1,e.say(t)}),g=c9(e,n,`Save morning check-in`,[1186,662,225,44],`Saved`),_=iS(e,s.replace(`.webp`,`-faces.webp`),t=>{g(),e.say(t)}),v=[[338,872,660,202],[338,1074,660,212]],y=Q(n,`pa-scene`);v.forEach(e=>{E7(y,e,`#fff`),T7(y,s,e)}),y.hidden=!0;let b=u9(e,{y:818,wordY:829.5,bg:`#fff`,list:[[`today`,`Today`,342,72.3,358.5],[`week`,`This week`,422.2,103.6,441.5]],pick(){r||(y.hidden=!1,t.fromTo(y.querySelectorAll(`.kt-cut:nth-child(even)`),{autoAlpha:.15,y:8},{autoAlpha:1,y:0,duration:.45,stagger:.08,ease:`power2.out`,overwrite:!0,onComplete:()=>{y.hidden=!0}}))}});i(`companion`,[817,1190,160,28],(e,t)=>{i9(e,t,[817,1209.5,160,8],60,.25,`#fff`),a9(e,t,[895,1189],40,.25,{bg:`#fff`})}),[[867,[922,956]],[999,[1054,1088]],[1131,[1180,1208]]].forEach(([e,t],n)=>i(`transitions`,[1052,e,386,114],(e,r)=>t.forEach((t,i)=>r9(e,r,[1077,t],.15+n*.22+i*.14,{bg:`#e8effd`}))));let x=[[`Pick outfits together on Sunday`,1578],[`2-minute feelings check at breakfast`,1646],[`Doorway goodbye ritual`,1714]].map(([t,r])=>{let i=C7(Q(n,`rt-done`,`<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="12" fill="${$.green}"/><path pathLength="1" d="M6.8 12.4L10.4 16L17.4 8.6"/></svg>`),[357.8,r-12.2,24.4,24.4]),a=e.button(t,[342,r-28,651,56],()=>o(a.getAttribute(`aria-pressed`)!==`true`),{cls:`kt-tap pa-btn`}),o=e=>{a.setAttribute(`aria-pressed`,e),i.classList.toggle(`on`,e)};return o(!1),o});return i(`coach`,[338,1545,660,205],(e,t)=>[1545,1613,1681].forEach((n,r)=>o9(e,t,s,[334,n,667,68],.1+r*.1,{y:10}))),i(`summary`,[1047,1418,396,266],(e,t)=>[[1047,1412,396,58],[1044,1478,402,112],[1044,1590,402,102]].forEach((n,r)=>o9(e,t,s,n,.1+r*.1,{y:10,bg:`#fff`}))),{play:a,close:h.close,reset(){clearTimeout(c),o(),h.reset(),f(),u.classList.remove(`on`),p.disabled=!0,m=E9,t.killTweensOf(d.firstChild),d.classList.remove(`on`),g(),_(),b.reset(),y.hidden=!0,x.forEach(e=>e(!1))}}}};e9(`.rt-dial { pointer-events:auto; --word:400 12px/16px ${b7}; } .rt-dial > *,.rt-art > * { position:absolute; } .rt-pad { cursor:grab; border-radius:40px; } .rt-pad:active { cursor:grabbing; } .rt-art { visibility:hidden; } .rt-dial.on .rt-art { visibility:visible; }
.rt-face { position:relative; display:block; overflow:hidden; border-radius:50%; } .rt-face img { position:absolute; top:0; height:100%; } .rt-own { position:absolute; opacity:.15; } .rt-art svg { display:block; fill:none; stroke-linecap:round; } .rt-ring { border-radius:50%; } .rt-ring circle:first-child { filter:drop-shadow(0 4px 4px rgb(0 0 0/.06)); } .rt-wheel { transform-origin:150.3px 50%; } .rt-dial.on .rt-wheel { will-change:transform; }
.rt-pale { transition:opacity .3s; } .rt-pale.off { opacity:0; } .rt-first { opacity:.15; } .rt-first .rt-face { margin:3.5px auto 6px; } .rt-first span { display:block; text-align:center; font:var(--word); letter-spacing:.15px; color:${$.text}; }
.rt-mood span { opacity:0; transition:opacity .2s; } @media (hover:hover) { .rt-mood:hover span { opacity:.9; } }
.rt-mid { border-radius:50%; background:#fff; } .rt-mid .rt-face { position:absolute; left:33.3px; top:20px; } .rt-mid span { position:absolute; left:50%; top:61px; translate:-50%; padding:3px 8px; border-radius:11px; background:#f5f7fb; white-space:nowrap; font:var(--word); letter-spacing:.15px; color:#4a5565; }
.rt-chip { background:${$.page}; } .rt-chip:not(.on) { visibility:hidden; } .rt-chip div { position:absolute; left:2px; top:2px; display:flex; align-items:center; gap:4px; height:44px; padding:0 9px 0 8.5px; border-radius:22px; background:#e0ebff; color:#4979f5; font:400 16px/18px ${b7}; letter-spacing:.48px; white-space:nowrap; transform-origin:0 50%; }
.rt-knob { box-sizing:border-box; border-radius:50%; cursor:grab; } .rt-dial.on .rt-knob { border:4px solid ${$.blue}; background:radial-gradient(circle,${$.orange} 3.7px,#fff 4.3px); box-shadow:0 4px 8px rgb(0 0 0/.25); }
.rt-time,.rt-list,.rt-continue,.rt-focus,.rt-done { position:absolute; } .rt-time { visibility:hidden; background:#fff; text-align:center; font:400 16px/24px ${b7}; letter-spacing:.48px; } .rt-time.on { visibility:visible; } .rt-field { border-radius:16px; transition:box-shadow .2s; } .rt-field:hover { box-shadow:inset 0 0 0 2px #bbcffa; } .rt-field.open { box-shadow:inset 0 0 0 2px ${$.blue}; } .rt-arrow { transform-origin:12.6px 12.3px; transition:transform .25s ease-out; } .rt-arrow.up { transform:rotate(180deg); }
.rt-list { z-index:3; box-sizing:border-box; padding:6px; border:2px solid #e5e7eb; border-radius:16px; background:#fff; box-shadow:0 14px 30px rgb(16 42 67/.12); } .rt-list button { position:relative; display:block; box-sizing:border-box; width:100%; height:36px; padding:0 52px 0 0; border:0; border-radius:10px; background:none; color:#102a43; font:400 16px/18px ${b7}; letter-spacing:.48px; cursor:pointer; } .rt-list button:hover,.rt-list button:focus { background:#e9effd; outline:none; } .rt-list button:focus-visible { box-shadow:inset 0 0 0 2px ${$.blue}; }
.rt-list .kt-i { position:absolute; right:26px; top:10px; opacity:0; } .rt-list [aria-selected=true] { color:${$.blue}; } .rt-list [aria-selected=true] .kt-i { opacity:1; }
.rt-continue { border-radius:12px; background:${$.blue}; color:#fff; opacity:0; transition:opacity .25s; } .rt-continue.on { opacity:1; } .rt-continue span { position:absolute; left:23.3px; top:9.5px; font:400 16px/18px ${b7}; letter-spacing:.46px; } .rt-continue .kt-i { position:absolute; left:97.3px; top:14px; }
.rt-focus { background:${$.page}; visibility:hidden; } .rt-focus.on { visibility:visible; } .rt-focus b { position:absolute; left:-1px; top:0; padding:2.5px 3.5px; border-radius:6px; white-space:nowrap; font:400 16px/18px ${b7}; letter-spacing:.5px; }
.rt-done { opacity:0; transition:opacity .15s; pointer-events:none; } .rt-done svg { display:block; fill:none; stroke:#fff; stroke-width:2.2; } .rt-done path { stroke-dasharray:1; stroke-dashoffset:1; } .rt-done.on { opacity:1; } .rt-done.on path { stroke-dashoffset:0; transition:stroke-dashoffset .3s ease-out .08s; }
.ka-still :is(.rt-pale,.rt-continue,.rt-arrow,.rt-done,.rt-done path) { transition:none!important; }`);let sS=`#fbfdff`;function cS(e,t,{strip:n,end:r,bubbles:i,sent:a,keep:o}){let{gsap:s,layer:c,reduced:l}=e,u=null,d=null,f=null,p=!1,m=()=>{d?.kill(),u?.remove(),d=u=null,p=!0};return{arrive:function(e=0){if(p||l)return;m(),u=Q(c,`ms-arrive`);let r=i.slice(e),a=Math.max(n[1],Math.min(r[0].at[1],r[0].time[1])-8);d=s.timeline({delay:e?1-r[0].from:0,onComplete:m}),E7(u,[n[0],a,n[2],n[1]+n[3]-a],sS);for(let{at:e,time:n,from:i,typing:a}of r){if(a){let t=C7(Q(u,`ms-dots`,`<i></i><i></i><i></i>`),[e[0],e[1],62,34]);d.fromTo(t,{autoAlpha:0,y:6},{autoAlpha:1,y:0,duration:.2},i-.85).to(t,{autoAlpha:0,duration:.12},i-.06)}d.fromTo(T7(u,t,e),{autoAlpha:0,y:10},{autoAlpha:1,y:0,duration:.4,ease:`power2.out`},i).fromTo(T7(u,t,n),{autoAlpha:0},{autoAlpha:1,duration:.3},i+.15)}},settle:m,add:function(i,u){m(),f||(f=C7(Q(c,`ms-strip`),n),f.dataset.scroll=``,f.style.background=sS,T7(f,t,[n[0],n[1],n[2],r-n[1]]).style.cssText+=`;position:relative;left:0;top:0`,o&&(f.append(o),Object.assign(o.style,{left:-n[0]+`px`,top:-n[1]+`px`})));let d=Q(f,`ms-new kt-text `+a,`<span class="ms-note"><svg class="ms-ticks" width="20" height="9" viewBox="0 0 20 9" aria-hidden="true"><path d="M.8 5.2 4 8.2c.7.5 1.4.5 2 0L13.2 .8M6.3 6.6 8 8.2c.7.5 1.4.5 2 0L19.2 .8"/></svg>Sent</span><p dir="auto" lang="${u}"></p>`);d.querySelector(`p`).textContent=i,s.fromTo(d,{autoAlpha:0,y:12},{autoAlpha:1,y:0,duration:l?0:.4,ease:`power2.out`}),s.fromTo(d.querySelector(`path`),{strokeDashoffset:40},{strokeDashoffset:0,duration:l?0:.5,delay:l?0:.3}),s.to(f,{scrollTop:f.scrollHeight-f.clientHeight,duration:l?0:.45,ease:`power2.out`}),e.say(`Message sent`)},reset(){m(),s.killTweensOf(f),o&&(c.append(o),o.style.left=o.style.top=0),f?.remove(),f=null,p=!1}}}function lS(e,t,n,r){let i=C7(Q(t,`ms-input kt-text`,``,`input`),n),a={n:0};i.setAttribute(`aria-label`,`Message`),i.autocomplete=`off`;let o=()=>i.classList.toggle(`full`,!!i.value),s=t=>{e.gsap.killTweensOf(a),i.value=t,o()};return i.addEventListener(`input`,()=>{e.gsap.killTweensOf(a),o()}),i.addEventListener(`keydown`,e=>{e.key===`Enter`&&!e.isComposing&&r()}),{input:i,set:s,type(t){if(s(``),e.reduced)return s(t);a.n=0,e.gsap.to(a,{n:t.length,duration:Math.min(1.5,t.length*.022),ease:`none`,onUpdate:()=>{i.value=t.slice(0,Math.round(a.n)),o()}})}}}let uS=[[`All`,`spark`,0,0,56.16],[`Academic`,`book`,64.16,0,99.42],[`Behavior`,`alert`,171.58,0,93.27],[`Wellbeing`,`heart`,0,38,99.47],[`Praise`,`trend`,107.47,38,78.92],[`Follow-up`,`speech`,0,76,100.05],[`After absence`,`clock`,108.05,76,123.03]],dS=[[`Academic`,`Academic concern – gentle version`,`I wanted to reach out about something I've noticed in class...`,242],[`Behavior`,`Behavior – check-in, not blame`,`I noticed [student] has been having a tough time with...`,247],[`Wellbeing`,`Emotional check-in`,`I've noticed [student] seems a bit quieter than usual...`,233],[`Praise`,`Positive news – share the win`,`I had to share some great news about [student] today!`,213],[`Follow-up`,`Follow-up after previous conversation`,`I wanted to follow up on our conversation about...`,233],[`After absence`,`Welcome back after absence`,`Welcome back! We missed [student] in class...`,221],[`Academic`,`Homework support needed`,`I noticed [student] has been finding homework challenging...`,202],[`Behavior`,`Pattern noticed – partnership approach`,`I've noticed a pattern with [student] and wanted to partner with you...`,228]],fS=[[`Amira`,`3 late arrivals this week`,`Attendance`,`clock`,`#2563eb`,`#e9effd`,100.8],[`David`,`4 missing homework assignments in 2 weeks`,`Homework`,`book`,`#2563eb`,`#f7c94821`,96.53],[`Lena`,`3 'sad' check-ins in a row`,`Emotions`,`heart`,`#ff6f59`,`#ff6f5921`,88.39],[`Marcus`,`Difficulty during transitions (3 incidents)`,`Behavior`,`alert`,`#ff6f59`,`#ff6f5921`,85.16]];function pS(e,t,n){let{gsap:r,over:i,reduced:a,say:o}=e,s=+!a,c=!1,l=null,u=Q(i,`wa-shade`,``,`button`),d=Q(i,`wa kt-text`);u.setAttribute(`aria-label`,`Close the templates`),d.tabIndex=-1,d.dataset.scroll=``,d.setAttribute(`role`,`dialog`),d.setAttribute(`aria-label`,`Warm Alerts Templates`),d.innerHTML=`<section class="wa-card" style="left:18px;top:16px;width:344px;height:634px"><h3>Warm Alerts Templates</h3><p class="wa-lead">Start with partnership-based language for sensitive topics</p>
    <div class="wa-kinds">${uS.map(([e,t,n,r,i])=>`<button type="button" class="wa-kind" aria-pressed="${e===`All`}" style="left:${n}px;top:${r}px;width:${i}px">${S7(t,12)}${e}</button>`).join(``)}</div>
    <div class="wa-list" data-scroll>${dS.map(([e,t,n,r])=>`<article data-kind="${e}"><h4>${t}</h4><p style="width:${r}px">${n}</p><button type="button" class="wa-insert">Insert into message${S7(`arrow`,12)}</button></article>`).join(``)}</div></section>
    <section class="wa-card two" style="left:16px;top:666px;width:348px;height:834px"><h3>Suggested Check-ins</h3><p class="wa-sub">Students who may need a gentle check-in this week</p>
    ${fS.map(([e,t,n,r,i,a,o])=>`<article><div><h4>${e}</h4><p>${t}</p></div><span style="color:${i};background:${a};width:${o}px">${S7(r)}${n}</span><button type="button" class="wa-send" aria-label="Send care check-in, ${e}">${S7(`speech`)}<b>Send care check-in</b></button></article>`).join(``)}
    <p class="wa-hint">${S7(`spark`)}Patterns are detected automatically. Early, warm outreach helps prevent bigger issues and builds trust with families.</p></section>`;let f=d.querySelector(`.wa-list`),p=[...d.querySelectorAll(`.wa-kind`)],m=[...f.children],h=[...d.querySelectorAll(`.wa-send`)],g=h[0].innerHTML;function _(t){return c?(c=!1,e.modal(!1),r.to(d,{x:400,duration:t?0:.2*s,ease:`power1.in`,overwrite:`auto`,onComplete:()=>r.set(d,{autoAlpha:0})}),r.to(u,{autoAlpha:0,duration:t?0:.2*s,overwrite:!0}),t||l?.focus({preventScroll:!0}),!0):!1}function v(e,t){p.forEach(t=>t.setAttribute(`aria-pressed`,t.textContent===e));let n=()=>{m.forEach(t=>{t.hidden=e!==`All`&&t.dataset.kind!==e}),f.scrollTop=0};if(t||a)return n();r.timeline().to(m,{opacity:0,duration:.12,overwrite:!0}).add(n).fromTo(m,{y:8},{opacity:1,y:0,duration:.28,ease:`power2.out`,clearProps:`transform,opacity`})}function y(e){e.ariaDisabled!==`true`&&(e.ariaDisabled=`true`,e.innerHTML=S7(`tick`)+`<b>Sent</b>`,o(`Sent`),r.fromTo(e.children,{opacity:0},{opacity:1,duration:.18*s}),r.fromTo(e.querySelector(`path`),{strokeDasharray:1,strokeDashoffset:1},{strokeDashoffset:0,autoRound:!1,duration:.35*s,ease:`power2.out`}))}r.set([d,u],{autoAlpha:0}),u.onclick=()=>_(),p.forEach(e=>{e.onclick=()=>v(e.textContent)}),h.forEach(e=>{e.onclick=()=>y(e)});let b=e=>{_(),t(dS[e][2])};return m.forEach((e,t)=>{e.querySelector(`button`).onclick=()=>{l=n,b(t)}}),{show:function(t=0,n){let i=Math.min(t,d.scrollHeight-d.clientHeight);c?r.to(d,{scrollTop:i,duration:.5*s,ease:`power2.inOut`}):(c=!0,e.modal(!0),l=n||null,d.scrollTop=i,r.set(d,{autoAlpha:1}),r.fromTo(d,{x:400},{x:0,duration:.2*s,ease:`power1.out`,overwrite:`auto`}),r.to(u,{autoAlpha:1,duration:.2*s,overwrite:!0}),o(`Warm Alerts Templates`)),n&&d.focus({preventScroll:!0})},hide:_,put:b,spot:(e,t)=>[1132+e,t-d.scrollTop],reset(){_(!0),v(`All`,!0),d.scrollTop=0,h.forEach(e=>{e.ariaDisabled=null,e.innerHTML=g})}}}let mS={id:`messages`,title:`Messages, teacher`,nav:`messages`,h:1217,img:`./img/app/messages.webp`,alt:`KinderLink app, Messages, teacher: the inbox with five parents and the conversation with Mr. Amin Bakhshi`,parts:{chat:[761,72,698,927],templates:[1150,16,344,634],checkins:[1148,666,348,834]},tour:[{tap:[970,908],do:`openTemplates`,hold:0,wait:.1},{part:`templates`,wait:1.7},{part:`templates`,tap:e=>e.at(168,352),do:`insertFirst`,wait:.1,off:!0},{see:[776,560,683,420],tap:[1414,966],do:`send`,wait:.9},{part:`checkins`,see:[1148,132,348,440],wait:2.3},{on:`messages-parent`,part:`translate`,wait:3.7}],build(e){let{layer:t,button:n}=e,r=mS.img,i=null,a=cS(e,r,{strip:[762,139,696,734],end:801,sent:`teacher`,bubbles:[{at:[776,148,274,116],time:[1056,148,52,16],from:.9,typing:!0},{at:[1057,299,379,142],time:[970,296,82,20],from:1.4},{at:[776,476,274,92],time:[1056,476,50,16],from:2.35,typing:!0},{at:[1057,603,379,190],time:[969,600,83,20],from:2.8}]}),o=()=>{let e=s.input.value.trim();if(!e)return s.input.focus({preventScroll:!0});s.set(``),a.add(e,`en`)},s=lS(e,t,[796,944,480,26],o),c=pS(e,t=>{a.settle(),e.reveal([776,877,660,112]),s.type(t)},s.input);return n(`Warm Alerts Templates`,[1388,90,40,36],e=>c.show(0,e),{cls:`kt-tap`}),n(`Use Warm Alert Template`,[776,877,217,36],e=>c.show(0,e),{cls:`kt-tap ms-round`}),n(`Send`,[1386,938,38,38],o,{cls:`kt-tap ms-dot`}),n(`Request conversation`,[1158,1087,277,32],()=>{i??=t9(e,t,[1180,1089,233,28],`#f97316`,`Requested`,{stay:0})},{cls:`kt-tap ms-round`}),e.enter(`chat`,()=>a.arrive()),{begin:()=>a.arrive(3),openTemplates:()=>c.show(0),insertFirst:()=>c.put(0),send:o,close:()=>c.hide(),at:(e,t)=>[...c.spot(e,t),`window`],part(e){e===`chat`?c.hide():(a.settle(),c.show(e===`checkins`?650:0))},rect:t=>t===`templates`?[1150,16,344,634]:t===`checkins`?[1148,666-Math.min(650,Math.max(0,1516-e.view().h)),348,Math.min(834,e.view().h-24)]:null,reset(){a.reset(),s.set(``),c.reset(),i?.(),i=null}}}},hS={English:[`en`,`Thank you so much, we’ll practice that at home.`],French:[`fr`,`Merci beaucoup, nous allons nous exercer à la maison.`],Spanish:[`es`,`Muchas gracias, lo practicaremos en casa.`],Chinese:[`zh`,`非常感谢，我们会在家练习的。`],Korean:[`ko`,`정말 감사합니다. 집에서 연습하겠습니다.`],Persian:[`fa`,`خیلی ممنون، حتما توی خونه تمرین میکنیم`],Arabic:[`ar`,`شكرًا جزيلًا، سنتدرّب على ذلك في المنزل.`],Turkish:[`tr`,`Çok teşekkür ederiz, evde bunu çalışacağız.`]},gS=[{text:[786,306,359,100],link:[796,408,116,26],fa:`سلام! ممنون که پیام دادید. امیرا در مجموع خوب پیش می‌رود. به‌خصوص موقع خواندن خیلی فعال است و امروز در گفت‌وگوی کلاس دربارهٔ داستان هم داوطلب شد که دیدنش خیلی خوشایند بود.`},{text:[786,610,359,146],link:[796,760,116,26],fa:`بله، حتماً. مورد فوری‌ای نیست، ولی یکی از چیزهایی که دارد در آن پیشرفت می‌کند، باحوصله‌تر حل کردن تمرین‌های ریاضی است. مفاهیم را می‌فهمد، اما عجله کردن می‌تواند باعث اشتباه‌های کوچک شود.
یک راه ساده برای کمک در خانه این است که تشویقش کنید بعد از هر مسئله مکث کند و جواب‌هایش را بررسی کند. همین یک «لحظهٔ بازبینی» کوتاه خیلی خوب جواب می‌دهد.`}],_S={id:`messages-parent`,title:`Messages, parent`,nav:`messages`,h:1217,img:`./img/app/messages-parent.webp`,alt:`KinderLink app, Messages, parent: the conversation with the math teacher, with “Translate” under every received message`,parts:{chat:[761,72,698,826],translate:[776,828,660,106]},tour:[{see:[761,290,698,300],tap:[902,432],do:`translateFirst`,wait:2.2},{part:`translate`,wait:4},{see:[761,560,698,330],tap:[1424,870],do:`send`,wait:1.4}],build(e){let{gsap:t,layer:n,reduced:r,button:i}=e,a=_S.img,o=+!r,s=null,c=`Persian`,l=!1,u=!1,d=null,f=Q(n,`ms-keep`),p=cS(e,a,{strip:[762,139,696,689],end:801,sent:`parent`,keep:f,bubbles:[{at:[1162,148,274,116],time:[1074,146,84,18],from:.3},{at:[776,299,379,142],time:[1161,299,50,16],from:1.4,typing:!0},{at:[1162,476,274,92],time:[1076,474,82,18],from:1.9},{at:[776,603,379,190],time:[1161,603,50,16],from:2.85,typing:!0}]}),m=gS.map(({text:e,link:n,fa:r})=>{let a=C7(Q(f,`ms-fa kt-text`,`<p dir="rtl" lang="fa"></p>`),e),s=C7(Q(f,`ms-turn`,S7(`arrow`)),[n[0]+95,n[1]+6,16,16]);a.firstChild.textContent=r;let c=!1;t.set([a,s],{autoAlpha:0}),t.set(a.firstChild,{opacity:0});let l=(e,n)=>{c=e;let r=n?0:o;u.setAttribute(`aria-pressed`,c),t.to(a,{autoAlpha:+c,duration:.18*r,delay:c?0:.1*r}),t.to(a.firstChild,{opacity:+c,duration:(c?.3:.12)*r,delay:c?.14*r:0}),c&&t.set(s,{autoAlpha:1}),t.to(s.firstChild,{rotation:c?180:0,duration:.3*r,ease:`power2.out`,onComplete:()=>t.set(s,{autoAlpha:+c})})},u=i(`Translate into Persian`,n,()=>{p.settle(),l(!c)},{cls:`kt-tap`,parent:f});return{set:l,get on(){return c}}}),h=C7(Q(n,`pf`),[776,828,660,56]),g=Q(n,`pf-foot`);g.innerHTML=`<div></div>`,n.insertBefore(g,h);let _=T7(h,a,[796,840,250,32]),v=T7(h,a,[1316,844,24,26]);Object.assign(_.style,{left:`20px`,top:`12px`}),Object.assign(v.style,{left:`540px`,top:`16px`});let[y,b,x]=Q(h,`pf-tools`,`<svg width="103" height="21.5" viewBox="0 0 103 21.5" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path stroke="#cecece" stroke-width="1.5" d="M.75 8.4v1.7c0 4.22 3.43 7.65 7.65 7.65m0 0c4.22 0 7.65-3.43 7.65-7.65V8.4m-7.65 9.35v3M7.01 5.18c.9-.33 1.88-.33 2.78 0M7.6 7.3c.53-.14 1.08-.14 1.61 0M8.4 14.25c2.21 0 4-1.79 4-4v-5.5c0-2.21-1.79-4-4-4s-4 1.79-4 4v5.5c0 2.21 1.79 4 4 4z"/><path stroke-width="1.33" d="M57.257 16.587 55.224 12.53l-2.033 4.057M53.562 15.865h3.344M47.71 4.407h-3.857M45.772 3.761v.646M46.741 4.398c0 1.663-1.302 3.012-2.898 3.012M47.71 7.41c-.694 0-1.321-.371-1.758-.96M41.05 13.1c0 3.676 2.973 6.65 6.65 6.65l-.997-1.662M60.05 7.4c0-3.676-2.973-6.65-6.65-6.65l.998 1.663M55.224 19.75c-2.66 0-4.826-2.156-4.826-4.826 0-2.66 2.156-4.826 4.826-4.826 2.66 0 4.826 2.156 4.826 4.826 0 2.67-2.156 4.826-4.826 4.826zM43.919.75h3.724c1.966 0 2.916.95 2.869 2.869v3.724c.047 1.966-.903 2.916-2.869 2.869h-3.724C42 10.25 41.05 9.3 41.05 7.333V3.61C41.05 1.7 42 .75 43.919.75z"/><path d="M100.07 6.259 91.51 1.979c-5.75-2.88-8.11-.52-5.23 5.23l.87 1.74c.25.51.25 1.1 0 1.61l-.87 1.73c-2.88 5.75-.53 8.11 5.23 5.23l8.56-4.28c3.84-1.92 3.84-5.06 0-6.98zM96.84 10.499h-5.4c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h5.4c.41 0 .75.34.75.75s-.34.75-.75.75z"/></svg>`).querySelector(`svg`).children,S=Q(h,`pf-row kt-text`,`<span>Translate to${S7(`arrow`)}</span><div class="pf-langs" data-scroll>${Object.keys(hS).map(e=>`<button type="button">${e}</button>`).join(``)}</div>`),C=S.lastChild,w=lS(e,h,[20,15,480,26],()=>k());w.input.placeholder=`Message`,t.set([h,g],{autoAlpha:0});function T(n=o){C.firstChild.classList.remove(`press`);let r=!u,i={duration:.32*n,ease:`power2.out`,overwrite:`auto`},a=r?[-35,10,10]:[0,0,0];t.to(h,{height:l?106:56,...i}),t.to(g.firstChild,{y:l?50:0,...i}),[y,b,x].forEach((e,n)=>t.to(e,{x:a[n],...i})),t.to(v,{autoAlpha:+r,duration:.15*n}),t.to(b,{stroke:l?`#2563eb`:`#bfbfbf`,...i}),t.to(x,{fill:l?`#bfbfbf`:`#2563eb`,...i}),t.to(S,{autoAlpha:+l,y:l?0:-8,...i}),!l&&S.contains(document.activeElement)&&A.focus({preventScroll:!0}),S.inert=!l,e.outline(`translate`,[776,828,660,l?106:56]),A.setAttribute(`aria-expanded`,l),t.to(_,{autoAlpha:+(c===`Persian`),duration:.2*n}),t.to(w.input,{autoAlpha:+(c!==`Persian`),duration:.25*n,delay:c===`Persian`?0:.08*n})}let E=()=>{u||(T(0),u=!0,t.set([h,g],{autoAlpha:1}))};function D(e=!l){d?.kill(),E(),(!e||c)&&(l=e,T())}function O(t){d?.kill(),E(),c=t,l=!1,w.input.lang=hS[t][0],w.input.dir=t===`Arabic`?`rtl`:`ltr`,w.set(t===`Persian`?``:hS[t][1]),T(),e.say(t)}function k(){d?.kill(),E();let e=c===`Persian`?hS.Persian[1]:w.input.value.trim();if(!e)return w.input.focus({preventScroll:!0});p.add(e,c?hS[c][0]:`en`),c=``,l=!1,w.set(``),w.input.dir=`ltr`,T()}[...C.children].forEach(e=>{e.onclick=()=>O(e.textContent)});let A=i(`Translate to`,[1352,838,36,36],()=>D(),{cls:`kt-tap ms-dot`});return A.after(h),i(`Send`,[1396,838,36,36],k,{cls:`kt-tap ms-dot`}),i(`Request conversation`,[1158,1026,277,32],()=>{s??=t9(e,n,[1180,1028,233,28],`#f97316`,`Requested`,{stay:0})},{cls:`kt-tap ms-round`}),e.enter(`chat`,()=>p.arrive()),{begin:()=>p.arrive(3),translateFirst:()=>{p.settle(),m[0].set(!0)},send:k,part(e){e===`translate`&&(p.settle(),c!==`Persian`&&O(`Persian`),D(!0),r||(d=t.timeline({delay:.35}).call(()=>C.firstChild.classList.add(`press`),null,1.5).call(O,[`English`],1.8)))},reset(){d?.kill(),p.reset(),m.forEach(e=>e.on&&e.set(!1,!0)),c=`Persian`,l=u=!1,w.set(``),T(0),t.set([h,g],{autoAlpha:0}),s?.(),s=null}}}};e9(`.ms-arrive { inset:0; pointer-events:none; } .ms-ticks { fill:none; stroke:#2563eb; stroke-width:1.3; stroke-linecap:round; stroke-linejoin:round; stroke-dasharray:40; }
.ms-dots { position:absolute; display:flex; align-items:center; justify-content:center; gap:6px; border-radius:16px 16px 16px 0; background:#dee9fc; } .ms-dots i { width:7px; height:7px; border-radius:50%; background:#2563eb; animation:ms-dot 1s infinite ease-in-out; } .ms-dots i:nth-child(2) { animation-delay:.15s; } .ms-dots i:nth-child(3) { animation-delay:.3s; }
@keyframes ms-dot { 0%,60%,100% { opacity:.3; transform:none; } 30% { opacity:1; transform:translateY(-3px); } }
.ms-strip { overflow:hidden auto; scrollbar-width:none; overscroll-behavior:contain; box-sizing:border-box; padding-bottom:8px; } .ms-strip::-webkit-scrollbar { display:none; }
.ms-new { display:flex; justify-content:flex-end; gap:7px; margin:12px 22px 0 0; } .ms-new p { box-sizing:border-box; margin:0; color:#fff; white-space:pre-line; overflow-wrap:anywhere; } .ms-note { display:flex; gap:10px; height:14px; font:400 12px/14px ${b7}; letter-spacing:.12px; color:#000; }
.ms-new.teacher p { width:379px; padding:10px 22px; border-radius:16px 16px 0 16px; background:#2463eb; font:500 14px/16px ${b7}; letter-spacing:.29px; }
.ms-new.parent:last-child { margin-bottom:6px; } .ms-new.parent p { width:274px; padding:10px 22px; border-radius:16px 0 16px 16px; background:#326bff; font:700 13px/18px Nunito,sans-serif; }
.ms-new p:lang(fa) { font:500 13.5px/20px Vazirmatn,sans-serif; }
.ms-input { position:absolute; box-sizing:border-box; margin:0; padding:0 2px; border:0; outline:0; border-radius:4px; background:none; color:#a1a1a1; caret-color:#2563eb; font:700 13px/18px Nunito,sans-serif; } .ms-input.full { background:#fff; } .ms-input::placeholder { color:#a1a1a1; opacity:1; } .ms-input:focus-visible { box-shadow:0 2px 0 -1px #2563eb; }
.ms-round { border-radius:14px; } .ms-dot { z-index:3; border-radius:50%; } .ms-keep { position:absolute; left:0; top:0; } .ms-keep > * { position:absolute; }
.ms-fa { background:#e9effd; pointer-events:none; } .ms-fa p { margin:0; text-wrap:pretty; padding:3px 12px 0; white-space:pre-line; font:400 13.5px/20px Vazirmatn,sans-serif; color:#505660; } .ms-turn { background:#e9effd; color:#2563eb; pointer-events:none; }
.pf { z-index:2; box-sizing:border-box; border-radius:30px; background:#fff; box-shadow:5px 4px 20px #00000021; overflow:hidden; } .pf-tools { position:absolute; left:535.05px; top:17.25px; pointer-events:none; } .pf-tools svg { display:block; overflow:visible; }
.pf-row { position:absolute; left:22px; top:58px; display:flex; align-items:center; gap:10px; color:#2563eb; } .pf-row > span { display:flex; gap:2px; font:400 14px/16px ${b7}; letter-spacing:.29px; white-space:nowrap; }
.pf-langs { display:flex; gap:10px; width:506px; overflow:auto hidden; scrollbar-width:none; } .pf-langs::-webkit-scrollbar { display:none; } .pf-langs button { flex:none; padding:7px 15px; border:1px solid #2563eb; border-radius:14px; background:none; color:#2563eb; font:400 12px/14px ${b7}; letter-spacing:.12px; cursor:pointer; } .pf-langs button { transition:background-color .15s,color .15s; } .pf-langs :is(button:hover,button:focus-visible,.press) { background:#2563eb; color:#fff; outline:0; }
.pf-foot { left:761px; top:800px; width:712px; height:160px; overflow:hidden; background:${sS}; pointer-events:none; } .pf-foot div { position:absolute; top:-140px; width:698px; height:238px; border-radius:16px; background:${sS}; box-shadow:0 4px 8px #0000000d; }
.wa-shade { inset:0; width:100%; height:100%; margin:0; padding:0; border:0; background:rgba(16,42,67,.16); cursor:default; }
.wa { right:0; top:0; width:380px; height:100%; overflow:hidden auto; scrollbar-width:none; overscroll-behavior:contain; background:#fff; box-shadow:-6px 0 28px rgba(16,42,67,.12); outline:0; } .wa::-webkit-scrollbar,.wa-list::-webkit-scrollbar { display:none; } .wa::after { content:""; position:absolute; top:1500px; width:1px; height:16px; }
.wa h3,.wa h4,.wa p { margin:0; font-weight:400; } .wa button { margin:0; font:inherit; cursor:pointer; } .wa button:focus-visible { outline:3px solid #f97316; outline-offset:2px; }
.wa-card { position:absolute; box-sizing:border-box; padding:20px; border-radius:16px; background:#fff; box-shadow:0 4px 8px #0000000d; } .wa-card.two { box-shadow:0 1px 3px #0000001a,0 1px 2px #0000001a; } .wa-card h3 { margin-top:-1px; font:500 18px/20px ${b7}; letter-spacing:.64px; color:#30333a; } .wa-card.two h3 { margin-top:0; color:#102a43; }
.wa-lead { position:absolute; left:20px; top:52px; width:271px; font:400 14px/20px Inter,sans-serif; letter-spacing:-.09px; color:#6b7280; } .wa-kinds { position:absolute; left:20px; top:108px; }
.wa-kind { position:absolute; box-sizing:border-box; display:flex; align-items:center; gap:6px; height:30px; padding:0 0 0 12px; border:1px solid #2563eb; border-radius:15px; background:#fefeff; color:#2563eb; white-space:nowrap; transition:background-color .18s,color .18s; } .wa .wa-kind { font:400 12px/16px Inter,sans-serif; letter-spacing:-.03px; } .wa-kind:first-child { padding-left:11px; } .wa-kind[aria-pressed=true] { background:#2563eb; color:#fff; } .wa-kind[aria-pressed=false]:hover { background:#e9effd; }
.wa-list { position:absolute; left:20px; top:230px; width:308px; height:404px; overflow:hidden auto; scrollbar-width:none; border-radius:0 0 16px 16px; } .wa article { position:relative; box-sizing:border-box; border:1px solid #e6e6e6; border-radius:14px; background:#fff; box-shadow:0 4px 8px #0000000d; }
.wa-list article { margin-bottom:8px; padding:12px; } .wa-list article[hidden] { display:none; } .wa-list h4 { min-height:20px; margin-bottom:8px; font:400 14px/16px ${b7}; letter-spacing:.29px; color:#30333a; } .wa-list article:last-child h4 { width:193px; height:40px; } .wa-list article p { height:33.6px; margin-bottom:8px; font:400 12px/14px ${b7}; letter-spacing:.12px; color:#6b7280; transform:translateY(-1px); }
.wa-insert { display:flex; align-items:center; gap:4px; width:153.7px; height:28px; padding:0 12px; border:0; border-radius:10px; background:#2563eb; color:#fff; white-space:nowrap; transition:background-color .18s; } .wa .wa-insert { font:500 12px/16px Inter,sans-serif; letter-spacing:.08px; } .wa-insert .kt-i { margin-left:auto; transition:transform .18s; } .wa-insert:hover,.wa-send:not([aria-disabled=true]):hover { background:#1c4ab0; } .wa-insert:hover .kt-i { transform:translateX(2px); }
.wa-sub { width:271px; font:400 14px/16px ${b7}; letter-spacing:.29px; color:#6b7280; padding:4px 0 32px; }
.two article { display:grid; grid-template-columns:1fr auto; margin-bottom:12px; padding:16px 16px 16px; } .two article > div { min-height:56px; margin-bottom:8px; } .two h4 { height:28px; font:400 16px/18px ${b7}; letter-spacing:.48px; color:#102a43; } .two article p { max-width:176px; font:400 14px/16px ${b7}; letter-spacing:.29px; color:#6b7280; } .two article:nth-of-type(even) > div { min-height:76px; } .two article:nth-of-type(even) p { width:153px; }
.two article > span { box-sizing:border-box; display:flex; align-items:center; gap:4px; height:24px; padding:0 0 0 8px; border-radius:12px; font:400 12px/16px Inter,sans-serif; letter-spacing:.08px; white-space:nowrap; } .two article:nth-of-type(n) .kt-i { stroke-width:2; }
.wa-send { grid-column:1/3; display:flex; align-items:center; justify-content:center; gap:8px; height:36px; padding:0; border:0; border-radius:10px; background:#2563eb; color:#fefeff; transition:background-color .18s; } .wa-send[aria-disabled=true] { cursor:default; } .wa .wa-send b { font:400 14px/20px Quicksand,sans-serif; letter-spacing:-.045px; }
.wa-hint { position:absolute; left:20px; top:736px; box-sizing:border-box; width:308px; height:78px; padding:12px 27px 0 36px; border-radius:14px; background:#e0ebff; font:400 12px/18px Inter,sans-serif; color:#505660; } .wa-hint .kt-i { position:absolute; left:12px; top:14px; color:#2563eb; }`);let vS=`Welcome to our classroom! I'm so excited to have your child as part of our learning community this year. In our class, we value curiosity, kindness, and growth. Every child brings something special, and I can't wait to discover what makes your child unique.

I believe families are true partners in education. You know your child best, and I want to learn from you. Together, we'll help your child thrive—academically, socially, and emotionally.

Looking forward to a wonderful year together!`,yS=[[`Within 24 hours`,374,966,133],[`Within 48 hours`,515,966,139],[`Within 3 days`,662,966,122]],bS=[[`After`,417.86,166,`6:00 PM`,[`5:00 PM`,`6:00 PM`,`7:00 PM`,`8:00 PM`]],[`Before`,677.55,165,`8:00 AM`,[`7:00 AM`,`7:30 AM`,`8:00 AM`,`8:30 AM`]]],xS=[[`English`,350,121.45],[`Spanish`,479.45,121.11],[`Somali`,608.56,110.11]],SS=[[`App notifications`,2231,`phone`,!0],[`Email delivery`,2303,`mail`,!0],[`SMS for selected families`,2375,`speech`,!1]],CS=[[`Automatically translate all messages and digests`,350,2116,!0,`#4979f5`],[`Larger text for all family messages`,886,2020,!1,`#2563eb`],[`Enable 'Read-aloud' for digests and messages`,886,2107,!0,`#2563eb`],[`High-contrast mode`,886,2195,!1,`#2563eb`]],wS=[[376,78,e=>e+`%`],[730.66,12,e=>e],[1085.33,3,e=>e+` / 24`]],TS={id:`settings`,title:`Accounts & Settings`,nav:`settings`,h:2732,img:`./img/app/settings.webp`,alt:`KinderLink app, Accounts & Settings: First-Week Trust Builder, Family Engagement Snapshot, Language & Accessibility`,parts:{trust:[334,120,1072,328],welcome:[334,452,1072,780],engagement:[318,1278,1104,550],language:[318,1852,1104,784]},tour:[{part:`trust`,near:[440,260,460,130],tap:[858,337],wait:2.1},{part:`welcome`,near:[340,490,540,250],tap:[1180,690],do:`write`,wait:2.7},{part:`engagement`,near:[350,1440,700,190],wait:1.5},{part:`language`,near:[860,1960,560,280],tap:[926,2044],wait:.3},{part:`language`,near:[334,2480,420,110],tap:[582,2553],wait:1}],build(e){let{gsap:t,layer:n,reduced:r,button:i,say:a}=e,o=TS.img,s=+!r,c=[],l=C7(Q(n,`st-video kt-text`,`${S7(`arrow`,48)}${S7(`done`,48)}<i><b></b></i><span>No video yet</span><span>Added</span>`),[454,286,120,82]),[u,d,f,p,m]=l.children,h=null;u.innerHTML=`<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M17 8l-5-5-5 5M12 3v12"/>`;let g=u.lastChild,_=()=>{h?.kill(),h=null,t.set(l,{autoAlpha:0}),t.set([d,f,m],{autoAlpha:0}),t.set([u,p],{autoAlpha:1}),t.set(g,{y:0}),t.set(f.firstChild,{scaleX:0})};_(),c.push(_),i(`Record / Upload video`,[678,308,202,38],()=>{_(),t.set(l,{autoAlpha:1}),h=t.timeline({onComplete:()=>a(`Added`)}).to(p,{autoAlpha:0,duration:.15}).to(f,{autoAlpha:1,duration:.2}).to(f.firstChild,{scaleX:1,duration:1.3,ease:`power1.inOut`},.2).to(g,{y:-1.8,duration:.325,repeat:3,yoyo:!0,ease:`sine.inOut`},.2).to([u,f],{autoAlpha:0,duration:.2},1.6).to([d,m],{autoAlpha:1,duration:.2},1.75).fromTo(d.firstChild,{strokeDashoffset:1},{strokeDashoffset:0,autoRound:!1,duration:.6,ease:`power2.out`},1.75),r&&h.progress(1)},{cls:`kt-tap st-10`});let v=C7(Q(n,`st-text kt-text`,``,`textarea`),[352,538,1036,196]),y=null;v.setAttribute(`aria-label`,`Welcome message`),v.spellcheck=!1;let b=()=>{y&&(y.tl.kill(),y.rest.remove(),y=null,v.value=vS)},x=()=>{if(v.value||y)return;if(r){v.value=vS;return}let e=vS.indexOf(`!`)+1,i={v:0},a=C7(Q(n,`st-text st-rest kt-text`),[352,538,1036,196]);for(let t of[vS.slice(0,e),...vS.slice(e).split(/(?<=\n\n)/)])Q(a,``,``,`span`).textContent=t;y={rest:a,tl:t.timeline({onComplete:b}).to(i,{v:e,duration:1,ease:`none`,onUpdate:()=>{v.value=vS.slice(0,Math.round(i.v))}}).fromTo([...a.children].slice(1),{opacity:0},{opacity:1,duration:.25,stagger:.2,ease:`none`},`+=.1`)}};v.addEventListener(`click`,x),v.addEventListener(`keydown`,e=>{e.key!==`Tab`&&b()}),c.push(()=>{b(),v.value=``});let S=Q(n,`st-times`),C=yS.map(([e,t,n,r],i)=>{let o=C7(Q(S,`st-time kt-text`,e,`button`),[t,n,r,40]);return o.onclick=()=>{w(i),a(e)},o}),w=e=>{S.classList.add(`on`),C.forEach((t,n)=>t.setAttribute(`aria-pressed`,e===n))},T=()=>{w(0),S.classList.remove(`on`)};T(),c.push(T);let E=null,D=()=>{if(!E)return!1;let e=E;return E=null,t.to(e.turn,{rotation:0,duration:.2*s}),e.field.setAttribute(`aria-expanded`,!1),t.to(e.box,{autoAlpha:0,y:-6,duration:.15*s,onComplete:()=>e.box.remove()}),e.box.contains(document.activeElement)&&e.field.focus({preventScroll:!0}),!0};bS.forEach(([e,r,l,u,d])=>{let f=u,p=C7(Q(n,`st-quiet kt-text`),[r+32,1072,68,24]),m=T7(n,o,[Math.round(r)+114,1074,20,20]);p.hidden=!0;let h=e=>{f=e,p.textContent=e,p.hidden=e===u},g=i(e+`, quiet hours`,[r,1058,l,52],()=>{let i=E?.field===g;if(D(),i)return;let o=C7(Q(n,`st-list kt-text`,d.map(e=>`<button type="button" role="option" aria-selected="${e===f}">${e}${e===f?S7(`tick`):``}</button>`).join(``)),[r,1114,l,d.length*38+12]);g.after(o),o.setAttribute(`role`,`listbox`),o.setAttribute(`aria-label`,e),E={box:o,field:g,turn:m},g.setAttribute(`aria-expanded`,!0),t.fromTo(o,{opacity:0,y:-6},{opacity:1,y:0,duration:.2*s,ease:`power2.out`}),t.to(m,{rotation:180,duration:.2*s});let c=[...o.children];c[d.indexOf(f)].focus({preventScroll:!0}),c.forEach((e,t)=>{e.onclick=()=>{h(d[t]),D(),a(d[t])}}),o.addEventListener(`keydown`,e=>{let t={ArrowDown:1,ArrowUp:-1}[e.key];t&&(e.preventDefault(),c[(c.indexOf(document.activeElement)+t+c.length)%c.length].focus({preventScroll:!0}))}),o.addEventListener(`focusout`,e=>{e.relatedTarget&&!o.contains(e.relatedTarget)&&e.relatedTarget!==g&&E?.box===o&&D()})},{cls:`st-14`});g.setAttribute(`aria-haspopup`,`listbox`),g.setAttribute(`aria-expanded`,!1),c.push(()=>h(u))}),n.addEventListener(`pointerdown`,e=>{E&&!E.box.contains(e.target)&&e.target!==E.field&&D()});let O=null,k=()=>{O?.kill(),O=null,n.querySelectorAll(`.st-count`).forEach(e=>e.remove())};c.push(k),e.enter(`engagement`,()=>{if(r)return;k();let e=Q(n,`st-count`);O=t.timeline({onComplete:k}).from(e,{opacity:0,duration:.15},0),wS.forEach(([t,n,r],i)=>{let a={v:0},o=C7(Q(e,`st-number kt-text`,r(0)),[t-2,1484,130,42]);O.from(o,{color:`#30333a00`,duration:.15},.15).to(a,{v:n,duration:1.1,ease:`power2.out`,onUpdate:()=>{o.textContent=r(Math.round(a.v))}},.2+i*.12)});let i=[374,1584,150,22];E7(e,i,`#fff`),O.fromTo(T7(e,o,i),{autoAlpha:0,x:-6},{autoAlpha:1,x:0,duration:.4,ease:`power2.out`},1.05)}),i(`View suggestions for families with low engagement`,[955,1756,435,40],()=>e.go(`messages`,{part:`checkins`}),{cls:`kt-tap st-14`});let A=(e,t,n)=>{let r=t=>{e.setAttribute(e.getAttribute(`role`)===`switch`?`aria-checked`:`aria-pressed`,t),n?.(t)},i=t;r(i),e.addEventListener(`click`,()=>{i=!i,e.classList.add(`on`),r(i)}),c.push(()=>{e.classList.remove(`on`),r(i=t)})};xS.forEach(([e,t,r])=>A(C7(Object.assign(Q(n,`st-lang`,``,`button`),{ariaLabel:e}),[t,2048,r,40]),!1)),SS.forEach(([e,t,r,i])=>A(C7(Q(n,`st-way kt-text`,`${S7(r,20)}<span>${e}</span>${S7(`chosen`,20)}`,`button`),[350,t,504,60]),i)),CS.forEach(([e,t,r,i,a])=>{let o=C7(Q(n,`st-switch`,`<i></i>`,`button`),[t,r,48,28]);o.setAttribute(`role`,`switch`),o.setAttribute(`aria-label`,e),o.style.setProperty(`--on`,a),A(o,i)});for(let[t,r]of[[`Save welcome experience`,1146],[`Save accessibility settings`,2520]]){let a=null;i(t,[350,r,257,42],()=>{a?.(),a=t9(e,n,[364,r+1,229,40],`#4979f5`,`Saved`,{cls:`big`})},{cls:`kt-tap st-14`}),c.push(()=>{a?.(),a=null})}return{write:x,close:D,reset(){D(),c.forEach(e=>e())}}}};e9(`.st-time { box-shadow:0 0 0 2px #e8effd; } .st-way,.st-switch { box-shadow:0 0 0 2px #fff; } /* a thin line in the colour of the ground: it hides the blue edge of the picture below */
.st-10 { border-radius:10px; } .st-14 { border-radius:14px; }
.st-video { background:#e6e6e6; pointer-events:none; } .st-video > * { position:absolute; } .st-video .kt-i { left:36px; top:4px; color:#99a1af; } .st-video .kt-i + .kt-i { color:#2563eb; } .st-video .kt-i + .kt-i path { stroke-dasharray:1; } .st-video i { left:0; top:66px; width:120px; height:4px; border-radius:2px; background:#fff; overflow:hidden; } .st-video b { display:block; height:4px; background:#2563eb; transform-origin:0 50%; } .st-video span { left:1px; top:60px; width:120px; text-align:center; font:400 14px/16px ${b7}; letter-spacing:.29px; color:#6b7280; }
.st-text { box-sizing:border-box; margin:0; padding:14px 18px; border:0; outline:0; border-radius:12px; background:none; resize:none; overflow:hidden; color:#102a43; font:400 16px/24px Inter,sans-serif; letter-spacing:-.31px; } .st-rest { pointer-events:none; white-space:pre-wrap; } .st-rest span:first-child { visibility:hidden; } .st-text:focus-visible { box-shadow:0 0 0 2px #4979f5; }
.st-times { left:0; top:0; } .st-time { position:absolute; box-sizing:border-box; padding:0; border:2px solid #e5e7eb; border-radius:20px; background:#fff; color:#102a43; font:400 14px/16px ${b7}; letter-spacing:.29px; cursor:pointer; opacity:0; transition:background-color .2s,border-color .2s,color .2s; } .st-times.on .st-time { opacity:1; } .st-time[aria-pressed=true] { border-color:#4979f5; background:#4979f5; color:#fff; } .st-time[aria-pressed=false]:hover { background:#e9effd; } .st-time:focus-visible,.st-lang:focus-visible,.st-way:focus-visible,.st-switch:focus-visible { opacity:1; outline:3px solid #f97316; outline-offset:2px; }
.st-quiet { background:#fff; font:400 16px/24px ${b7}; letter-spacing:.48px; color:#6b7280; white-space:nowrap; pointer-events:none; }
.st-list { z-index:4; box-sizing:border-box; padding:4px; border:2px solid #e5e7eb; border-radius:14px; background:#fff; box-shadow:0 8px 20px rgba(16,42,67,.1); } .st-list button { display:flex; align-items:center; justify-content:space-between; box-sizing:border-box; width:100%; height:38px; padding:0 14px 0 26px; border:0; border-radius:9px; background:none; color:#6b7280; font:400 16px/18px ${b7}; letter-spacing:.48px; cursor:pointer; } .st-list button:hover,.st-list button:focus { outline:0; background:#e9effd; color:#102a43; } .st-list [aria-selected=true] { color:#2563eb; }
.st-count { inset:0; pointer-events:none; } .st-number { position:absolute; box-sizing:border-box; padding:3px 0 0 2px; background:#fff; font:400 36px/36px ${b7}; letter-spacing:0; color:#30333a; }
.st-lang { box-sizing:border-box; margin:0; padding:0; border:2px solid transparent; border-radius:20px; background:none; cursor:pointer; transition:border-color .2s; } .st-lang:hover { border-color:#a9c0fa; } .st-lang[aria-pressed=true] { border-color:#4979f5; }
.st-way { box-sizing:border-box; display:flex; align-items:center; gap:12px; margin:0; padding:0 16px; border:2px solid #e5e7eb; border-radius:14px; background:#fef1e8; color:#6b7280; text-align:left; cursor:pointer; opacity:0; transition:background-color .2s,border-color .2s,color .2s; } .st-way.on { opacity:1; } .st-way span { flex:1; font:400 16px/18px ${b7}; letter-spacing:.48px; color:#505660; } .st-way:not(.st-way + .st-way + .st-way) span { margin-top:-6px; } .st-way .kt-i:last-child { opacity:0; transform:scale(.7); transition:opacity .2s,transform .25s; } .st-way[aria-pressed=true] { border-color:#4979f5; background:#e0ebff; color:#4979f5; } .st-way[aria-pressed=true] .kt-i:last-child { opacity:1; transform:none; }
.st-switch { margin:0; padding:0; border:0; border-radius:14px; background:#dddee2; cursor:pointer; opacity:0; transition:background-color .22s; } .st-switch.on { opacity:1; } .st-switch i { position:absolute; left:4px; top:4px; width:20px; height:20px; border-radius:50%; background:#fff; transition:transform .22s cubic-bezier(.3,.7,.3,1); } .st-switch[aria-checked=true] { background:var(--on); } .st-switch[aria-checked=true] i { transform:translateX(20px); }`);var ES=Object.fromEntries([m9,y9,b9,w9,oS,mS,_S,TS].map(e=>[e.id,e]));let eC=matchMedia(`(max-width:700px) and (orientation:portrait)`);function tC({host:e,root:t,key:n,moved:r}){let i,a=null,o=()=>{if(t.parentNode===e)return;e.append(t),r(!1);let n=e.getBoundingClientRect();(n.top<0||n.bottom>innerHeight)&&e.scrollIntoView({block:`center`,behavior:`instant`}),a?.focus({preventScroll:!0})},s=()=>{i=document.createElement(`dialog`),i.className=`ka-large`,i.setAttribute(`aria-label`,`KinderLink app, large`),i.innerHTML=`<div class="ka-top"><p>Turn your phone</p><button type="button">Close</button></div><div class="ka-stage"><div class="ka-box"></div></div>`,document.body.append(i),i.querySelector(`button`).addEventListener(`click`,()=>c()),i.addEventListener(`close`,o),i.addEventListener(`keydown`,e=>{t.contains(e.target)||n(e)}),i.addEventListener(`wheel`,e=>{t.contains(e.target)||e.preventDefault()},{passive:!1})},c=()=>{i?.open&&(o(),i.close())};return{shut:c,open(){i?.open||(i||s(),a=document.activeElement,i.showModal(),i.querySelector(`.ka-box`).append(t),r(!0))}}}let nC=1512,rC=[[`home`,`Home`,150],[`storyline`,`Storyline`,217],[`routines`,`Routines`,284],[`messages`,`Messages`,351],[`settings`,`Accounts & Settings`,418]],iC=[`digest-prev`,`digest`],aC=(e,t,n)=>Math.min(n,Math.max(t,e)),oC=(e,t,n=`div`)=>{let r=document.createElement(n);return r.className=e,t?.append(r),r},sC=/* @__PURE__ */ new Set,cC=(e,t,n,r)=>`left:${e}px;top:${t}px;width:${n}px;height:${r}px`;function lC(e,t={}){let{screen:n=`home`,reduced:r=!1,demo:i=!0,onScreen:a=()=>{},onPart:o=()=>{},onTour:s=()=>{},onActive:c=()=>{}}=t,l=t.only||null,u=oC(`ka`+(r?` ka-still`:``)),d=oC(`ka-scroll`,u),f=oC(`ka-glass`,d),p=oC(`ka-menu`,f,`nav`),m=oC(`ka-room`,d),h=oC(`ka-ring`),g=oC(`ka-dot`,f),_=oC(`ka-bar`,f),v=oC(`ka-live`,u);v.setAttribute(`aria-live`,`polite`),p.setAttribute(`aria-label`,`KinderLink app`),d.tabIndex=0,d.setAttribute(`role`,`group`),e.append(u);for(let[e,t,n]of rC){let r=oC(`ka-hit`,p,`button`);r.type=`button`,r.style=cC(16,n,233,51),r.setAttribute(`aria-label`,t),r.dataset.go=e,r.onclick=()=>B(e)}function y(e){l=e,u.classList.add(`ka-only`),u.style.setProperty(`--x`,-e[0]/e[2]*100+`%`),u.style.setProperty(`--w`,nC/e[2]*100+`%`),N&&!R&&(yt(),le(x()),wt())}let b=()=>!!l&&!R,x=()=>b()?l[1]:0,S=matchMedia(`(max-width:860px)`),C={},w=new AbortController,T=(e,t,n,r)=>e.addEventListener(t,n,{signal:w.signal,...r}),E=1,D=982,O=0,k=0,A=n,j=n,M=null,N=null,P=null,F=null,I=null,L=null,ee=!1,R=!1,te=!1,ne=!0,re=!1,ie=()=>(R||te&&[...sC].at(-1)===it)&&!re&&!document.hidden,ae=()=>Math.max(0,C[N].s.h-D);function oe(e){if(C[e])return C[e];let t=ES[e],n=oC(`ka-page`,m),i=oC(`ka-pic`,n,`img`),a=oC(`ka-layer`,n),o=oC(`ka-over`,f),s=oC(`ka-side`,p),c=[],l=[];i.alt=t.alt,i.width=nC,i.height=t.h;for(let e of[i,oC(``,s,`img`)])e.dataset.pic=t.img,e.src=w7(u,t.img),e.draggable=!1;n.style.height=t.h+`px`,n.hidden=o.hidden=s.hidden=!0;let d={layer:a,over:o,at:cC,gsap:bc,reduced:r,go:(e,t)=>e in ES&&B(e,t),view:()=>({top:O,h:D}),point:gt,get touring(){return V.on},reveal:([,e,,t])=>{if(V.on||b())return;let n=aC(O,e+t+24-D,Math.max(e-24,e+t+24-D));Math.abs(n-O)>1&&de(n)},modal:e=>{n.inert=p.inert=e},outline:(e,t)=>{P===e&&bc.to(h,{...z(t),duration:r?0:.32,ease:`power2.out`})},say:e=>{V.on||(v.textContent=e)},onLeave:e=>l.push(e),enter:(e,n)=>c.push({part:e,rect:Array.isArray(e)?e:t.parts[e],fn:n,on:!1,at:0}),button:(e,t,n,{cls:r=``,parent:i=a}={})=>{let o=oC(`ka-hit `+r,i,`button`);return o.type=`button`,o.style=cC(...t),o.setAttribute(`aria-label`,e),o.addEventListener(`click`,e=>n(o,e)),o}},g=C[e]={s:t,box:n,over:o,side:s,areas:c,leave:l,api:t.build?.(d)||{},ready:!1};return g.loaded=i.decode().catch(()=>{}).then(()=>{g.ready=!0,it()}),r&&c.forEach(e=>e.fn()),g}function se(){let e=C[N];if(e&&(_.style.height=D*D/e.s.h+`px`,_.style.translate=`0 ${O*D/e.s.h}px`,!P||F||V.on||e.api.rect?.(P)||e.s.parts[P]&&ce(e.s.parts[P],.1)||be(null),!r&&!V.on&&e.ready&&ie()))for(let t of e.areas)!t.on&&ce(t.rect,.45)?(t.on=!0,t.at=performance.now(),t.fn(t.part===M)):t.on&&!ce(t.rect,0)&&(t.on=!1)}let ce=(e,t)=>Math.min(e[1]+e[3],O+D)-Math.max(e[1],O)>Math.min(e[3],D)*t,le=e=>{O=e,d.scrollTop=e>ae()-1&&!L?1e6:e*E,se()},ue=()=>{F?.kill(),F=null},de=(e,t={})=>{ue(),k=aC(e,0,ae());let n={y:O};return r||t.now||Math.abs(k-O)<2?(le(k),bc.to(n,{duration:.01})):F=bc.to(n,{y:k,duration:t.time||aC(.5+Math.abs(k-O)/1500,.55,1.3),ease:t.ease||`power2.inOut`,onUpdate:()=>le(n.y),onComplete:()=>{F=null,se()}})},fe=e=>e>0?d.scrollTop+d.clientHeight>d.scrollHeight-1.5:d.scrollTop<1,pe=(e,t=C[N].s.parts[e])=>!t||b()||C[N].api.rect?.(e)?O:aC(Math.min(t[1]+t[3]/2-D/2,t[1]-40),0,ae()),me={z:1,x:0,y:0},he=null,ge=()=>S.matches?2.6:1.6,_e=()=>{d.style.transform=me.z>1.0005?`translate(${me.x*E}px,${me.y*E}px) scale(${me.z})`:``};function ve(e,t=.8){let n=e?aC(Math.min(.85*nC/e[2],.85*D/e[3]),1,ge()):1,r=(t,r,i)=>e?aC(i/2-(t+r/2)*n,i*(1-n),0):0;he?.kill();for(let e of[h,g])e.style.setProperty(`--z`,n);let i=r(e?.[0],e?.[2],nC),a=r(e?.[1],e?.[3],D),o=Math.hypot(i-me.x,a-me.y)<3&&Math.abs(n-me.z)<.01;return he=bc.to(me,{z:n,x:i,y:a,duration:o?.01:t,ease:`power2.inOut`,onUpdate:_e})}let ye=()=>{he?.kill(),Object.assign(me,{z:1,x:0,y:0}),_e()},z=([e,t,n,r,i=10])=>({left:e-i,top:t-i,width:n+2*i,height:r+2*i});function be(e){let t=C[N],n=e&&t.api.rect?.(e),i=n||t?.s.parts[e],a=P;i||(e=null),M=null,e!==a&&(P=e,o(e),I?.kill(),I=bc.timeline().to(h,{opacity:0,duration:a&&!r?.2:0}),i&&I.call(()=>{(n?t.over:t.box).append(h),bc.killTweensOf(h,`left,top,width,height`),bc.set(h,{...z(i),opacity:0})}).to(h,{opacity:1,duration:r?0:.35},F?`+=.2`:`>`))}function B(e,{part:t,now:n}={}){if(e!==N){L?.(),ue(),be(null);let t=C[N],i=oe(e),o=Math.sign(iC.indexOf(e)-iC.indexOf(N))*(iC.includes(e)&&iC.includes(N)),s=O,c=()=>1220*E,l=null;N=e,i.api[V.on||V.left?`reset`:`play`]?.(),i.box.hidden=i.side.hidden=i.over.hidden=!1,i.box.style.zIndex=i.side.style.zIndex=1;for(let e of p.querySelectorAll(`button`))e.dataset.go===i.s.nav?e.setAttribute(`aria-current`,`page`):e.removeAttribute(`aria-current`);d.setAttribute(`aria-label`,`KinderLink app, `+i.s.title);let u=()=>{L=null,l?.kill(),t&&(t.box.hidden=t.side.hidden=!0,t.box.inert=!1,t.leave.forEach(e=>e()),t.areas.forEach(e=>{e.on=!1}),t.api.reset?.());for(let e of[t,i])if(e)for(let t of[e.box,e.side])t.style.zIndex=t.style.opacity=t.style.translate=``;m.style.height=i.s.h*E+`px`};if(t&&(t.over.hidden=!0,(t.box.contains(document.activeElement)||t.over.contains(document.activeElement))&&d.focus({preventScroll:!0}),t.box.inert=!0),!t||r||n||!(te||R))u(),le(o?Math.min(s,ae()):x());else{L=u,m.style.height=Math.max(i.s.h,t.s.h)*E+`px`,o?i.box.style.translate=`${o*c()}px 0`:(t.box.style.translate=`0 ${-s*E}px`,i.box.style.opacity=i.side.style.opacity=0),le(o?Math.min(s,ae()):0);let e={t:0},n=o?()=>{i.box.style.translate=`${o*c()*(1-e.t)}px 0`,t.box.style.translate=`${-o*c()*e.t}px 0`}:()=>{i.box.style.opacity=i.side.style.opacity=e.t};Promise.race([i.loaded,new Promise(e=>setTimeout(e,1500))]).then(()=>{L===u&&(l=bc.to(e,{t:1,duration:o?.7:.32,ease:o?`power3.inOut`:`power1.inOut`,onUpdate:n,onComplete:u}))})}a(e)}t&&xe(t,{now:n})}function xe(e,t){let n=de(pe(e,t?.see),t);return e&&C[N].api.part?.(e),be(e),n}let V={on:!1,left:i&&!r?2:0,tl:null,own:!1,shown:/* @__PURE__ */ new Set},Se=[],Ce=()=>bc.to(g,{opacity:0,duration:.2,overwrite:!0});function we(e){let t=Se[e],n=t?.on||A,r=V.tl=bc.timeline({paused:!rt(),onComplete:()=>i?we(e):t?we(e+1):et(!0)}),i=N!==n&&me.z>1;if(i){C[N].api.close?.(),be(null),r.add(ve(null,.6));return}N!==n&&B(n);let a=C[N];if(!t){a.api.close?.(),be(null),r.add(de(0)).add(ve(),0);return}let o=S.matches&&t.near||t.see,s=pe(t.part,o),c=a.api.rect?.(t.part),l=o||c||a.s.parts[t.part],u=n+`/`+t.part;r.add(xe(t.part,{see:o})),l&&r.add(ve(c?l:[l[0],l[1]-s,l[2],l[3]]),0),t.part&&!V.shown.has(u)&&(V.shown.add(u),r.call(()=>a.areas.forEach(e=>e.part===t.part&&e.fn(!0)),null,`+=.1`));let d=()=>typeof t.tap==`function`?t.tap(a.api):t.tap,f=e=>d()[e]-(e&&d()[2]!==`window`?s:0),p=()=>{V.own=!0;try{t.do?a.api[t.do]?.():Te(a,d())?.click()}finally{V.own=!1}t.off&&be(null)};t.tap?r.call(()=>bc.set(g,{x:f(0)+90/me.z,y:f(1)+110/me.z,opacity:0,scale:1}),null,`+=`+(t.hold??.25)).to(g,{x:()=>f(0),y:()=>f(1),opacity:1,duration:.6,ease:`power2.out`}).to(g,{scale:.7,duration:.13,ease:`power2.out`},`+=.1`).call(p).to(g,{opacity:0,scale:1,duration:.25,ease:`power1.in`},`+=.1`):t.do&&r.call(p,null,`+=.2`),r.to({},{duration:t.wait??1.6})}let Te=(e,[t,n,r])=>[...(r?e.over:e.box).querySelectorAll(`button`)].findLast(e=>{let i=e.getBoundingClientRect(),[a,o]=gt({clientX:i.left,clientY:i.top}),s=r?o-O:o,c=E*me.z;return t>=a&&n>=s&&t<=a+i.width/c&&n<=s+i.height/c});function Ee(e=n){if(A=e,Se=ES[e].tour||[],r||!Se.length)return;let t=V.left;nt(),V.left=t||1,ct(),L?.(),ye(),B(A,{now:!0});for(let e of Se)e.on&&oe(e.on);let i=C[N];i.api.reset?.(),i.api.begin?.(),i.areas.forEach(e=>{e.on=!1}),V.shown.clear(),V.on=!0,u.classList.add(`ka-touring`),le(0),s(!0),V.tl=bc.timeline({paused:!rt(),onComplete:()=>we(0)}).to({},{duration:1.5})}function et(e){V.on&&(V.on=!1,V.left=e?Math.max(0,V.left-1):0,V.tl.kill(),V.tl=null,Ce(),be(null),u.classList.remove(`ka-touring`),ut||tt(),s(!1,!!e))}let tt=()=>{me.z>1&&ve(null,.35)};function nt(){et(),ue(),V.left=0}let rt=()=>ie()&&C[N].ready,it=()=>{V.tl&&V.tl.paused(!rt()),N&&ie()&&se()},at={t:0,size:0,hit:0,free:!1};function ot(e){if(e.ctrlKey||!e.deltaY||(ue(),R))return;let t=performance.now(),n=Math.abs(e.deltaY),r=at.size,i=fe(e.deltaY);t-at.t>180&&(at.free=i,at.hit=0),at.t=t,at.size=n,i&&!at.free&&(at.hit||=t,at.free=t-at.hit>250&&n>r*1.5+4||t-at.hit>500&&n>=r&&n>30,at.free||e.preventDefault())}function st(){nt(),be(null),ee||b()||(ee=!0,u.classList.add(`ka-on`),u.addEventListener(`wheel`,ot,{passive:!1}),vt(),ft||=Object.values(ES).map(e=>Object.assign(new Image,{src:w7(u,e.img)})),c(!0))}function ct(){ee&&!R&&(ee=!1,u.classList.remove(`ka-on`),u.removeEventListener(`wheel`,ot),c(!1))}let lt=0,ut=!1,dt=!1,ft=null;T(u,`pointerdown`,e=>{ut=!0,dt=!!u.querySelector(`[aria-expanded=true]`),e.pointerType===`mouse`||ee?st():V.tl?.pause()},{capture:!0});for(let e of[`pointerup`,`pointercancel`])T(window,e,()=>{ut&&(ut=!1,setTimeout(()=>V.on?it():tt(),60))});function pt(){let e=oC(`ka-tips`,f);u.querySelectorAll(`button:not([aria-current]),input,textarea`).forEach(t=>{let n=t.getBoundingClientRect(),r=document.elementFromPoint(n.left+n.width/2,n.top+n.height/2);if(!n.width||!r||!t.contains(r))return;let[i,a]=gt({clientX:n.left,clientY:n.top}),[o,s]=gt({clientX:n.right,clientY:n.bottom}),c=oC(``,e);c.style.cssText=cC(Math.min(i,o),Math.min(a,s)-O,Math.abs(o-i),Math.abs(s-a)),c.style.borderRadius=getComputedStyle(t).borderRadius}),bc.timeline({onComplete:()=>e.remove()}).fromTo(e,{opacity:0},{opacity:1,duration:.1}).to(e,{opacity:0,duration:.3},`+=.5`)}T(u,`click`,()=>{V.own||st()},{capture:!0}),T(e,`click`,()=>{S.matches&&!R&&!V.own&&xt(!0)}),T(u,`click`,e=>{V.own||dt||!R&&S.matches||e.target.closest(`button,input,textarea,[data-drag]`)||pt()}),T(document,`pointerdown`,e=>{u.contains(e.target)||ct()}),T(document,`keydown`,e=>{e.key===`Tab`&&(lt=performance.now())},{capture:!0}),T(d,`scroll`,()=>{if(!F){if(b()&&Math.abs(d.scrollTop-l[1]*E)>1)return le(l[1]);O=d.scrollTop/E,se()}},{passive:!0}),T(u,`focusin`,e=>{V.on&&performance.now()-lt>400?e.relatedTarget?e.relatedTarget.focus({preventScroll:!0}):e.target.blur():e.target.matches(`:focus-visible`)&&!ut&&st()}),T(u,`focusout`,e=>{u.contains(e.relatedTarget)||ut||u.matches(`:hover`)||ct()});let mt=e=>{if(e.defaultPrevented||e.metaKey||e.ctrlKey||e.altKey||e.key===`Tab`)return;let t=e.target.closest?e.target:u;if(e.key===`Escape`){if(e.preventDefault(),e.stopPropagation(),C[N].api.close?.())return;be(null),R?xt(!1):(nt(),ct(),document.activeElement.blur());return}if(b()||(!ee&&u.contains(t)&&st(),t.closest(`input,textarea,select,[contenteditable],[role=slider],[role=listbox],[role=option],[role=radio],[role=tab],[data-scroll]`)))return;let n=D*.85,r={ArrowDown:e.repeat?46:90,ArrowUp:e.repeat?-46:-90,PageDown:n,PageUp:-n,Home:-1e5,End:1e5}[e.key]??(e.key===` `&&!t.closest(`button,a`)?e.shiftKey?-n:n:0);if(!r)return;let i=aC((F?k:O)+r,0,ae());(F||!fe(r)||e.repeat||R)&&(e.preventDefault(),e.stopPropagation(),fe(r)||de(i,{time:Math.abs(r)<100?.32:.6,ease:`power2.out`}))};T(u,`keydown`,mt);let ht=()=>R&&eC.matches;function gt(e){let t=d.getBoundingClientRect(),n=E*me.z;return ht()?[(e.clientY-t.top)/n,(t.right-e.clientX)/n+O]:[(e.clientX-t.left)/n,(e.clientY-t.top)/n+O]}let _t=null;T(d,`pointerdown`,e=>{if(ht()&&e.isPrimary&&!e.target.closest(`[data-drag],input[type=range]`)){let t=e.target.closest(`[data-scroll]`),n=t?t.scrollTop:O;_t={own:t,x:e.clientX,y:e.clientY,from:n,last:n,t:performance.now(),v:0,moved:!1}}}),T(d,`pointermove`,e=>{if(!_t||!e.isPrimary)return;let t=e.clientX-_t.x,n=e.clientY-_t.y;if(!_t.moved){if(Math.hypot(t,n)<8)return;_t.moved=!0,_t.flat=Math.abs(t)>Math.abs(n)}let r=aC(_t.from+(_t.flat?t:-n)/E,0,_t.own?1e5:ae()),i=performance.now();_t.v=_t.v*.6+(r-_t.last)/Math.max(4,i-_t.t)*.4,_t.last=r,_t.t=i,_t.own?_t.own.scrollTop=r:le(r)});for(let e of[`pointerup`,`pointercancel`])T(d,e,()=>{let e=_t;_t=null,e?.moved&&(!e.own&&performance.now()-e.t<80&&de(O+e.v*320,{time:.9,ease:`power3.out`}),addEventListener(`click`,e=>{e.stopPropagation(),e.preventDefault()},{capture:!0,once:!0,signal:AbortSignal.timeout(60)}))});function vt(){let e=(u.clientWidth||nC)*devicePixelRatio*(R||!i?1:ge())<=nC;if(e!==!!u.dataset.small){e?u.dataset.small=1:delete u.dataset.small;for(let e of u.querySelectorAll(`img[data-pic]`))e.src=w7(u,e.dataset.pic);ft=null}}function yt(){if(!u.clientWidth||!N)return;let e=E;vt(),E=u.clientWidth/nC,D=u.clientHeight/E,e!==E&&L?.(),u.style.setProperty(`--k`,E),u.style.setProperty(`--h`,D),L||(m.style.height=C[N].s.h*E+`px`),F||(k=O),le(aC(O,0,ae())),_e()}let bt=tC({host:e,root:u,key:mt,moved:e=>{R=e,ye(),u.classList.toggle(`ka-alone`,e),St(),l&&!e&&B(n,{now:!0}),wt(),e&&st(),yt(),l&&le(e?l[1]-40:l[1]),e?d.focus({preventScroll:!0}):ct(),it()}}),xt=e=>e?(Ct(),bt.open()):bt.shut(),St=()=>{u.inert=S.matches&&!R};St(),T(S,`change`,St);function Ct(){N||(vt(),E=u.clientWidth/nC||1,D=u.clientHeight/E||982,B(n,{now:!0}),yt(),wt())}function wt(){if(!l||!N)return;let t=b(),r=e.getBoundingClientRect();d.tabIndex=t?-1:0,p.inert=t;for(let e of C[n].box.querySelectorAll(`button`)){let n=e.getBoundingClientRect();e.inert=t&&(n.bottom<r.top||n.top>r.bottom)}}let Tt=new ResizeObserver(yt),Et=new IntersectionObserver(e=>{e.at(-1).isIntersecting&&Ct()},{rootMargin:`120% 0px`}),en=new IntersectionObserver(e=>{let t=e.at(-1).intersectionRatio,n=te;te=t>.45,t<.15&&!R&&(ne=!0,ct(),u.contains(document.activeElement)&&document.activeElement.blur(),N&&N!==j&&!V.on&&B(j,{now:!0})),te&&!n&&ne&&(ne=!1,Ct(),V.left&&!V.on&&Ee()),te!==n&&(te?sC.add(it):sC.delete(it),sC.forEach(e=>e())),it()},{threshold:[0,.15,.46,.6]});l&&y(l);let tn=e.getBoundingClientRect();tn.top<innerHeight*2.2&&tn.bottom>-innerHeight&&Ct(),Tt.observe(u),Et.observe(e),en.observe(e),T(document,`visibilitychange`,it);let nn=e=>(...t)=>(Ct(),e(...t));return{go:nn((e,t={})=>{nt(),t.base&&(j=e),B(e,t),M=t.part}),part:nn(function(e,t){if(nt(),!e)return be(null);let i=ES[N].parts[e]?N:n;if(!ES[i].parts[e])return;let a=i===N;if(B(i,{part:e,now:t}),M=e,a&&!r)for(let t of C[N].areas)t.part===e&&t.on&&performance.now()-t.at>2500&&(t.at=performance.now(),t.fn(!0))}),crop:y,build:Ct,tour:nn(Ee),large:xt,key:mt,play(){re=!1,it()},pause(){re=!0,it()},destroy(){nt(),sC.delete(it),bt.shut(),w.abort();for(let e of[Tt,Et,en])e.disconnect();u.remove()},get screen(){return N},root:u}}let uC=[{mark:2,sign:`✓`,label:`clearly present`},{mark:1,sign:`~`,label:`partial / indirect`},{mark:0,sign:`×`,label:`not present / not a focus`}],dC=[{id:`messaging`,name:`Messaging`},{id:`logistics`,name:`Logistics`,more:`(events/forms/alerts)`},{id:`behaviour`,name:`Behavior points / PBIS`},{id:`portfolio`,name:`Work & photos portfolio`},{id:`feed`,name:`Single unified feed`,only:`a single unified feed`},{id:`digest`,name:`Weekly narrative digest`,only:`a weekly narrative digest`},{id:`sel`,name:`SEL / emotional tools`,only:`complete SEL / emotional tools`,many:!0},{id:`routine`,name:`Home-routine support`,only:`home-routine support`},{id:`translation`,name:`Translation & multi-channel`},{id:`analytics`,name:`Analytics / admin`},{id:`equity`,name:`Equity focus`},{id:`human`,name:`Human escalation`,only:`human escalation`}],fC=[{id:`kinderlink`,ours:!0,name:`KinderLink`,purpose:`Reduce parent stress & strengthen the parent–child–teacher relationship via a school-mediated channel`,marks:[2,2,0,2,2,2,2,2,2,1,2,2],age:`K–6 (elementary)`,site:``},{id:`classdojo`,name:`ClassDojo`,purpose:`Classroom community & behavior management with parent communication`,marks:[2,1,2,2,0,0,1,0,1,0,1,0],age:`K–8 classroom`,site:`https://www.classdojo.com`},{id:`seesaw`,name:`Seesaw`,purpose:`Student-driven learning portfolio & family engagement`,marks:[2,1,0,2,0,0,1,0,1,0,0,0],age:`Pre-K–6`,site:`https://www.seesaw.com`},{id:`parentsquare`,name:`ParentSquare`,purpose:`District-wide unified communications & forms`,marks:[2,2,0,1,1,0,0,0,2,2,1,1],age:`K–12`,site:`https://www.parentsquare.com`},{id:`brightwheel`,name:`Brightwheel`,purpose:`Early-childhood center management + parent communication`,marks:[2,2,0,2,1,0,0,0,1,2,0,0],age:`Early childhood (infant–pre-K)`,site:`https://mybrightwheel.com`},{id:`talkingpoints`,name:`TalkingPoints`,purpose:`Multilingual family engagement & messaging`,marks:[2,2,0,0,0,0,1,0,2,1,2,0],age:`K–12`,site:`https://talkingpts.org`},{id:`remind`,name:`Remind`,purpose:`SMS-first communication between schools, teachers, and families`,marks:[2,2,0,0,0,0,0,0,2,1,1,0],age:`K–12`,site:`https://www.remind.com`},{id:`bloomz`,name:`Bloomz`,purpose:`Classroom community + PBIS/behavior + parent communication`,marks:[2,2,2,2,0,0,1,0,1,1,1,0],age:`K–12`,site:`https://www.bloomz.com`},{id:`panorama`,name:`Panorama (Family Engagement)`,purpose:`Surveys & analytics for SEL, climate, and family engagement`,marks:[0,0,0,0,0,0,0,0,0,2,2,0],age:`K–12 (district level)`,site:`https://www.panoramaed.com`}],pC=e=>`<svg aria-hidden="true"><use href="#i-${[`none`,`bud`,`bloom`][e]}"/></svg>`,mC=e=>uC.find(t=>t.mark===e).label,hC=[`Tough`,`Pretty smooth`,`Great`,`A bit hard`],gC=Math.PI/180,_C=(e,t)=>[e*Math.sin(t*gC),-e*Math.cos(t*gC)].map(e=>+e.toFixed(2)),vC=(e,t,n=t/2,r=n)=>`<svg x="${n-t/2}" y="${r-t/2}" width="${t}" height="${t}" viewBox="${e*40} 0 40 40"><image href="./img/faces.webp" width="160" height="40"/></svg>`;function yC(e){let t=[],n=null;for(let r of Array.isArray(e)?e.filter(Boolean).map(e=>`- `+String(e).trim().replace(/\s*\n\s*/g,` `)):String(e||``).split(`
`)){let e=r.trim(),i=e.match(/^[-–•]\s*(.+)/);e?n&&!i?n.textContent+=` `+e:(n=document.createElement(i?`li`:`p`),n.textContent=i?i[1]:e,i?(t.at(-1)?.tagName!==`UL`&&t.push(document.createElement(`ul`)),t.at(-1).append(n)):t.push(n)):n=null}return t}function bC(){let e=scrollY,t=Z(`.f-bar`);addEventListener(`scroll`,()=>{let n=scrollY;Math.abs(n-e)<6||(t.classList.toggle(`away`,n>e&&n>innerHeight*.2),e=n)},{passive:!0})}function xC(){let e=Z(`.rail`),t=Z(`.r-stem`,e),n=v5(`a`,e),r=v5(`.r-leaf`,e),i=Z(`.r-bud`,e),a=v5(`[data-step]`),o=Z(`.learned`),s=[1,2,3,4].map(e=>a.find(t=>+t.dataset.step===e)).concat(o||[]),c=o||a.at(-1),l=[.105,.33,.555,.78,1],u=-1,d=()=>{let a=innerHeight*.5,o=e=>e.getBoundingClientRect().top,d=c.getBoundingClientRect().bottom,f=o(s[0])<a&&d>a;if(e.classList.toggle(`on`,f),!f)return;let p=0;s.forEach((e,t)=>{o(e)<a&&(p=t)});let m=o(s[p]),h=s[p+1]?o(s[p+1]):d,g=p<4?b5(l[p],l[p+1]-.05,y5((a-m)/(h-m))):1;t.style.strokeDashoffset=1-g,r.forEach((e,t)=>e.classList.toggle(`on`,g>l[t]+.1)),i.classList.toggle(`on`,p===4),e.classList.toggle(`light`,p===4),p!==u&&(u=p,n.forEach((e,t)=>{e.classList.toggle(`past`,t<p),t===p?e.setAttribute(`aria-current`,`step`):e.removeAttribute(`aria-current`)}))};addEventListener(`scroll`,d,{passive:!0}),addEventListener(`resize`,d),d()}function SC(e){let t=Z(`.numbers`),n=v5(`.nums button`,t),r=v5(`.claims p`,t),i=v5(`.sources a`,t),a=Z(`figcaption`,t),o=!1,s=s=>{let c=+s.dataset.n,l=+s.dataset.t;n.forEach(e=>e.setAttribute(`aria-pressed`,e===s)),r.forEach((e,t)=>e.classList.toggle(`on`,t===l)),v5(`[data-half]`,t).forEach(e=>e.classList.toggle(`hl`,e.dataset.half===s.dataset.n)),i.forEach((e,t)=>e.classList.toggle(`on`,t===l)),a.textContent=`${c} of 100`,a7.count=o?c:0,o&&a7.field?.show(c,{now:e})};n.forEach(e=>e.addEventListener(`click`,()=>{o=!0,s(e)})),s(n[0]),S5(t,()=>{o||(o=!0,s(n.find(e=>e.getAttribute(`aria-pressed`)===`true`)))},.5)}function CC(){let e=Z(`.sitemap`),t=Z(`.maps`,e),n=Z(`.lens`,e),r=()=>{t.scrollLeft=(t.scrollWidth-t.clientWidth)*.46};C5(Z(`.switch`,e),r),r(),addEventListener(`load`,r),Z(`[data-act=map]`,e).addEventListener(`click`,()=>Z(`figure:not([hidden]) .zoom`,t).click()),t.addEventListener(`pointermove`,r=>{if(r.pointerType!==`mouse`)return;let i=Z(`figure:not([hidden]) img`,t),a=i.getBoundingClientRect(),o=e.getBoundingClientRect(),s=r.clientX-a.left,c=r.clientY-a.top,l=n.offsetWidth/2,u=n.offsetHeight/2,d=Math.max(1.6,17/(a.width/i.naturalWidth*24));if(s<0||c<0||s>a.width||c>a.height)return e.classList.remove(`look`);e.classList.add(`look`),n.style.cssText=`transform:translate(${r.clientX-o.left-l}px,${r.clientY-o.top-u}px);background-image:url("${i.currentSrc||i.src}");background-size:${a.width*d}px;background-position:${l-s*d}px ${u-c*d}px`}),t.addEventListener(`pointerleave`,()=>e.classList.remove(`look`));let i=Z(`.sides`);C5(Z(`.switch`,i),e=>{i.dataset.side=e?`teachers`:`parents`})}function wC(e){let t=Z(`.maya`),n=!1,r=e=>t.classList.toggle(`worried`,e),i=Z(`[data-pose=worried]`,t);i.tabIndex=0;for(let e of[`pointerenter`,`focus`,`click`])i.addEventListener(e,()=>{n=!0,r(!0)});for(let e of[`pointerleave`,`blur`])i.addEventListener(e,e=>{e.pointerType!==`touch`&&r(!1)});Z(`[data-pose=calm]`,t).addEventListener(`click`,()=>r(!1)),e||S5(t,()=>setTimeout(()=>{n||(r(!0),setTimeout(()=>{n||r(!1)},1900))},2e3),.6)}function TC(e){let t=Z(`.style`),n=Z(`.scene`,t),r=v5(`.hue`,t),i={blue:{key:`#e6edff`,sky:`#a9c2ff`,keyK:2.7,fill:1.2,stage:.76},orange:{key:`#ffc58f`,sky:`#ffe3cc`,keyK:3.8,fill:.9,stage:1},green:{key:`#fff6d8`,sky:`#d5f5df`,keyK:3.4,fill:.9,stage:.86}},a=`blue`,o=t=>{a=t,n.dataset.hue=t,r.forEach(e=>{let n=e.dataset.hue===t;e.classList.toggle(`on`,n),Z(`button`,e).setAttribute(`aria-pressed`,n)});let o=i[t],s=a7.style,c=o7.style;if(!s)return;let l=e||u7()?0:1.1;bc.to(s,{stage:o.stage,duration:l*1.6,ease:`power1.inOut`,overwrite:!0}),c?.light?.key&&bc.to(c.light,{key:o.key,sky:o.sky,keyK:o.keyK,fill:o.fill,duration:l,overwrite:!0}),l&&s.push?.(.18)};r.forEach(e=>e.addEventListener(`click`,()=>{o(e.dataset.hue)})),document.addEventListener(`kl-style`,()=>o(a))}function EC(e){let t=Z(`.bloom`),n=v5(`input`,t),r=v5(`output`,t),i=Z(`[data-act=reset]`,t),a=Z(`.mk.up`,t),o=Z(`.mk.down`,t),s=Z(`.threads path`,t),c=Z(`.threads circle`,t),l=n.map(e=>+e.defaultValue),u=[.42,.36,.46,.32],d=[...l],f=-1,p=0,m=!1,h=null,g=!1,_=()=>{let e=d.reduce((e,t)=>e+t)/400,t=Math.min(...d)/100;return{health:y5((e*.6+t*.4-.15)/.6),stage:.77+.23*y5((e-.3)/.45)}},v=(s=0,c=!1)=>{n.forEach((e,t)=>{e.style.setProperty(`--v`,d[t]/100),c&&(e.value=d[t]),r[t].textContent=Math.round(d[t])+`%`});let u=_(),f=a7.bloom,p=1-u.health;if(a.classList.toggle(`on`,u.health>.74),o.classList.toggle(`on`,u.health<=.74),t.style.setProperty(`--dark`,(p*.5).toFixed(3)),i.disabled=!m||d.every((e,t)=>e===l[t]),!f)return;let h={stage:u.stage,health:u.health,bend:p*.12+1.7*p*u.health,wind:-1,x:-.1*p,...f.scores(d)},g=o7.bloom?.light,v={key:bc.utils.interpolate(`#c9d6ff`,`#fff1e0`,u.health),keyK:b5(2.1,3.3,u.health)};s&&!e&&!u7()?(bc.to(f,{...h,duration:s,ease:`power2.out`,overwrite:!0}),g?.key&&bc.to(g,{...v,duration:s,overwrite:!0})):(bc.killTweensOf(f),Object.assign(f,h),g?.key&&(bc.killTweensOf(g),Object.assign(g,v)))},y=()=>{h&&(h.kill(),h=null,n.forEach((e,t)=>{d[t]=+e.value}))},b=(e,t,n)=>{y();let r={t:0},{lag:i,...a}=n;h=bc.to(r,{t:1,...a,onUpdate(){e.forEach((e,n)=>{d[n]=r.t===1?t[n]:b5(e,t[n],i?x5(y5(r.t*1.36-n*.12)):r.t)}),r.t===1&&(h=null),v(0,!0)}})};n.forEach((e,t)=>{for(let t of[`pointerdown`,`keydown`])e.addEventListener(t,y);e.addEventListener(`input`,()=>{y(),m=!0,d[t]=+e.value,x(t),v(.7)});for(let n of[`focus`,`pointerenter`])e.addEventListener(n,()=>x(t));for(let t of[`blur`,`pointerleave`])e.addEventListener(t,()=>{(document.activeElement!==e||t===`blur`)&&S()})}),i.addEventListener(`click`,()=>{document.activeElement===i&&n[0].focus({preventScroll:!0}),e?(l.forEach((e,t)=>{d[t]=e}),v(0,!0)):b([...d],l,{duration:.9,ease:`power2.out`})});let x=e=>{clearTimeout(p),f=e,t.classList.add(`point`)},S=()=>{clearTimeout(p),p=setTimeout(()=>{f=-1,t.classList.remove(`point`)},900)};bc.ticker.add(()=>{if(f<0)return;let e=a7.bloom?.tip?.(f+1);if(!e||innerWidth<861)return t.classList.remove(`point`);let r=o7.bloom.pixel(e),i=t.getBoundingClientRect(),a=n[f].getBoundingClientRect(),o=a.left-i.left-14,l=a.top-i.top+a.height/2,u=r.x-i.left,d=r.y-i.top;s.setAttribute(`d`,`M${o} ${l}C${o-60} ${l} ${u+90} ${d} ${u} ${d}`),c.setAttribute(`cx`,u),c.setAttribute(`cy`,d)}),!e&&!u7()&&(l.forEach((e,t)=>{d[t]=Math.round(e*u[t])}),S5(t,()=>{!g&&!m&&(g=!0,b([...d],l,{duration:3,delay:.55,ease:`none`,lag:!0}))},.5)),document.addEventListener(`kl-bloom`,()=>v(0,!m)),v(0,!0)}let ew=matchMedia(`(prefers-reduced-motion: reduce)`).matches;bc.ticker.lagSmoothing(300,33),function(){let e=window.KINDERLINK;if(e)for(let t of v5(`[data-slot]`)){let n=yC(e[t.dataset.slot]);n.length?(Z(`dd`,t)||t).replaceChildren(...n):(t.closest(`.learned`)||t).remove()}}();let tw=function({stops:e,when:t=`(min-width:861px) and (min-height:600px) and (hover:hover)`}){let n=document.documentElement,r=matchMedia(t),i=matchMedia(`(prefers-reduced-motion:reduce)`),a=()=>r.matches&&!i.matches,o=()=>n.scrollHeight-innerHeight,s=()=>document.querySelector(`dialog[open]`)||visualViewport?.scale>1.01,c=()=>e().map(e=>typeof e==`number`?{y:e}:e).map(e=>({pace:1,...e,y:Math.round(Math.min(Math.max(e.y,0),o()))})).sort((e,t)=>e.y-t.y).filter((e,t,n)=>!t||e.y-n[t-1].y>2),l=(e,t)=>e.reduce((n,r,i)=>Math.abs(r.y-t)<Math.abs(e[n].y-t)?i:n,0),u=0,d=null,f=1,p=0,m=0,h=0,g=0,_=0,v=-1e4,y=e=>scrollTo({top:e,behavior:`instant`});function b(e){if(Math.abs(scrollY-p)>3){if(e-_>500){u=0,d=null,I();return}p=scrollY}let t=Math.min(.034,Math.max(.001,(e-h)/1e3));h=e;let n=7.2*f;for(let e=t/4;t>1e-6;t-=e)m+=(n*n*(d-p)-2*n*m)*e,p+=m*e;Math.abs(d-p)<.5&&Math.abs(m)<12?(p=d,y(p),u=0,d=null,m=0,v=e):(y(p),p=Math.abs(scrollY-p)<2?p:scrollY,u=requestAnimationFrame(b))}function x(e,{pace:t=1}={}){if(e=Math.round(Math.min(Math.max(e,0),o())),g=l(c(),e),i.matches||Math.abs(e-scrollY)<1){cancelAnimationFrame(u),u=0,d=null,m=0,y(e);return}let n=e-scrollY,r=innerHeight*3.2;Math.abs(n)>r&&(cancelAnimationFrame(u),u=0,y(e-Math.sign(n)*innerHeight)),d=e,f=t,_=performance.now(),u||=(p=scrollY,m=0,h=performance.now(),requestAnimationFrame(b))}function S(e){let t=c(),n=d??scrollY,r=l(t,n),i=t[r].y-n,a=Math.min(Math.max(Math.abs(i)>3&&Math.sign(i)===Math.sign(e)?r:r+e,0),t.length-1);Math.abs(t[a].y-n)>1&&x(t[a].y,{pace:Math.min(t[a].pace,t[r].pace)})}let C=null,w=0,T=-1e4,E=0,D=(e,t)=>{for(let r=e.target;r&&r!==document.body&&r!==n;r=r.parentElement)if(r.scrollHeight>r.clientHeight+1&&/auto|scroll/.test(getComputedStyle(r).overflowY)&&(t>0?r.scrollTop<r.scrollHeight-r.clientHeight-1:r.scrollTop>0))return!0;return!1},O=(e,t)=>({n:t,sum:0,done:!1,inner:D(e,t),peak:0,speed:0,low:1/0,up:0,top:0}),k=e=>{let t=performance.now();C={n:e,sum:0,done:!0,inner:!1,peak:0,speed:0,low:1/0,up:0,top:0},T=t,E=e,w=t+700},A=(e,t)=>{C.done=!0,T=e,E=t,S(t)};addEventListener(`wheel`,e=>{if(!a()||e.defaultPrevented||e.ctrlKey||s()||Math.abs(e.deltaX)>Math.abs(e.deltaY)||!e.deltaY)return;let t=e.timeStamp,n=t-w,r=e.deltaY*(e.deltaMode===1?30:e.deltaMode===2?innerHeight:1),i=Math.sign(r);if(w=t,(!C||n>130||i!==C.n)&&(C=O(e,i)),C.inner){!D(e,i)&&e.cancelable&&e.preventDefault();return}if(e.cancelable&&e.preventDefault(),e.deltaMode!==0||Math.abs(e.wheelDeltaY)>=120&&e.wheelDeltaY%120==0&&Math.abs(e.wheelDeltaY)!==Math.abs(3*e.deltaY)){(i!==E||t-T>420)&&A(t,i);return}let o=Math.abs(r)/Math.min(50,Math.max(7,n));if(C.speed=C.speed?C.speed*.6+o*.4:o,C.sum+=Math.abs(r),C.top=Math.max(C.top,C.speed),!C.done){let e=t-T<650;C.sum>(e?110:36)&&(!e||C.top>1)&&A(t,i)}else C.peak>=0?(C.peak=Math.max(C.peak,C.speed),C.speed<C.peak*.55&&(C.peak=-1,C.low=C.speed)):(C.low=Math.min(C.low,C.speed),C.up=C.speed>C.low*2+.4?C.up+1:0,C.up>2&&t-T>380&&(C=O(e,i),C.speed=o,A(t,i)))},{passive:!1});let j=-1e4,M=-1e4;addEventListener(`keydown`,e=>{if(e.key===`Tab`&&(M=performance.now()),!a()||e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||s())return;let t=e.target.closest?e.target:document.body;if(t.closest(`input,textarea,select,[contenteditable],[role=slider],[role=tab],[role=listbox],[role=application]`))return;let n=e.key===` `?t.closest(`button,a,summary,video`)?0:e.shiftKey?-1:1:xc[e.key];!n||Math.abs(n)===1&&D(e,n)||(e.preventDefault(),e.repeat&&performance.now()-j<420)||(j=performance.now(),Math.abs(n)>1?x(n>0?o():0):S(n))});let N=e=>{let t=e.getBoundingClientRect(),n=c(),r=t.top+scrollY+Math.min(t.height,innerHeight)/2;return n.findLast(e=>e.y<=r)??n[0]};addEventListener(`focusin`,e=>{if(a()&&performance.now()-M<300&&!s()&&!e.target.closest(`.f-bar,[data-fixed]`)){let t=N(e.target);setTimeout(()=>x(t.y))}}),addEventListener(`click`,e=>{let t=e.target.closest?.(`a[href^="#"]`);if(!a()||!t||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey)return;let r=t.getAttribute(`href`).slice(1),i=r?document.getElementById(r):n;if(!i)return;e.preventDefault();let o=c();x(o[l(o,i===n?0:i.getBoundingClientRect().top+scrollY)].y),history.replaceState(null,``,`#`+r)});let P=0,F=!1;function I(){clearTimeout(P),P=setTimeout(()=>{if(!a()||u||F||s())return;let e=c(),t=e[l(e,scrollY)];Math.abs(t.y-scrollY)>1?x(t.y):g=e.indexOf(t)},180)}addEventListener(`scroll`,()=>{u||I()},{passive:!0}),addEventListener(`pointerdown`,e=>{F=e.pointerType===`touch`||e.target===n},{passive:!0});for(let e of[`pointerup`,`pointercancel`,`touchend`,`touchcancel`,`blur`])addEventListener(e,()=>{F&&(F=!1,I())},{passive:!0});addEventListener(`pointermove`,e=>{F&&!e.buttons&&(F=!1,I())},{passive:!0}),addEventListener(`resize`,()=>{if(!a())return;cancelAnimationFrame(u),u=0,d=null;let e=c();y(e[Math.min(g,e.length-1)].y)});let L=()=>n.classList.toggle(`paged`,a());return L(),r.addEventListener(`change`,L),i.addEventListener(`change`,L),I(),window.__scroll={to:x,step:S,index:()=>l(c(),d??scrollY),list:c,on:a,take:k,moving:()=>d!==null||performance.now()-v<150}}({stops:()=>v5(`[data-screen]`).flatMap(e=>{let t=e.getBoundingClientRect(),n=Math.max(0,t.height-innerHeight),r=Math.max(0,Math.ceil((n-2)/(innerHeight*.8))),i=+e.dataset.pace||1;return Array.from({length:r+1},(e,a)=>({y:t.top+scrollY+(r?n*a/r:0),pace:i}))})}),nw=null,rw=0;addEventListener(`scroll`,()=>{clearTimeout(rw),rw=setTimeout(()=>{nw=v5(`[data-screen]`).findLast(e=>e.getBoundingClientRect().top<innerHeight/2)},200)},{passive:!0}),addEventListener(`resize`,()=>{nw&&tw.on()&&scrollTo({top:nw.getBoundingClientRect().top+scrollY,behavior:`instant`})}),function(e){c7=e.reduced;let t=document.documentElement;if(d5())try{s7=m5(Z(`#gl`)),t.classList.add(`gl`)}catch(e){console.info(`Pictures instead of 3D flowers.`,e.message),s7=null}s7||t.classList.add(`flat`);let n=(e,t)=>c7||!s7?Object.assign(e,Object.fromEntries(Object.entries(t).filter(([e])=>![`duration`,`delay`,`ease`,`stagger`,`overwrite`].includes(e)))):bc.to(e,t),r=Z(`[data-plant=hero]`),i=Z(`.hero`);p7(`hero`,r,{stage:1},{picture:()=>h5.hero,build(e){let t=l5({y:.6,meet:+!!c7}),n=Sx({...t.spot(),soil:0,size:1.5,stage:+!!c7}),r=s7.place(e,[t,n],{fit:{x:.0713,y:.5525,w:1.1425,h:1.095},pitch:3,pad:1.55});return a7.logo=t,{f:n,v:r}}},e=>{c7||!s7?i.classList.add(`met`):bc.timeline({delay:.25}).to(a7.logo,{meet:1,duration:1.7,ease:`power3.inOut`}).add(()=>i.classList.add(`met`),1.05).to(e,{stage:1,duration:3.4,ease:`power1.inOut`},1.35).add(()=>e.push(.25),4.4)}),p7(`storm`,Z(`[data-plant=storm]`),{stage:.76,bend:.8,wind:-1,health:.86},{pad:.5,picture:e=>e.bend>.45?h5.wilted:h5.bud});let a=v5(`[data-plant=step]`),o=[],s=!1,c=()=>o.forEach((e,t)=>e&&n(e,{stage:+a[t].dataset.stage,duration:.5+t*.45,delay:.05+t*.1,ease:`power1.inOut`,overwrite:!0}));a.forEach((e,t)=>{p7(``,e,{stage:c7?+e.dataset.stage:0,detail:.6},{pad:.35,fit:{w:.6}},e=>{o[t]=e,a7[`step`+t]=e,s&&c()});let n=e.closest(`a`);for(let e of[`pointerenter`,`focus`])n.addEventListener(e,()=>o[t]?.push(t%2?-.35:.35))}),S5(Z(`.process`),()=>{s=!0,c()},.4),p7(`field`,Z(`[data-plant=field]`),{},{picture:e=>g5(e.n||0),build(e){let t=a5(100);return{f:t,v:s7.place(e,t,{pad:.12})}}},e=>e.show(a7.count||0,{now:!0})),p7(`pains`,Z(`[data-plant=pains]`),{stage:.8,health:.12,sway:.6,x:-.1},{pad:.4,fit:{x:.01,y:.43,w:.7,h:1}}),v5(`.pains li`).forEach((e,t)=>e.addEventListener(`pointerenter`,()=>a7.pains?.push(t<4?.3:-.3))),p7(`reqs`,Z(`[data-plant=reqs]`),{stage:c7?.32:.02,soil:.56},{pad:.3,fit:{x:0,y:.2,w:.5,h:.5},light:{dir:[.55,1.15,.75]}}),p7(`style`,Z(`[data-plant=style]`),{stage:.9},{pad:.3},()=>document.dispatchEvent(new Event(`kl-style`))),p7(`bloom`,Z(`[data-plant=bloom]`),{stage:.76,bloom1:0,bloom2:0,bloom3:0,bloom4:0},{pad:.3,fit:{w:.5}},()=>document.dispatchEvent(new Event(`kl-bloom`))),p7(`learned`,Z(`[data-plant=learned]`),{stage:c7?1:.74},{pad:.4,light:{shadowColor:`#0c1f52`,shadow:.4}},e=>S5(Z(`.learned`),()=>n(e,{stage:1,duration:2.6,ease:`power1.inOut`}))),p7(`contact`,Z(`[data-plant=contact]`),{stage:c7?1:.3},{pad:.4},e=>S5(Z(`.f-foot`),()=>n(e,{stage:1,duration:3.2,delay:.2,ease:`power1.inOut`}),.5)),S5(Z(`.reqs`),()=>{let e=a7.reqs;e&&n(e,{stage:.32,duration:3.6,ease:`none`})},.4),l7[0]?.make(),l7.find(e=>e.el.matches(`.bed`))?.make(!0);let l=new IntersectionObserver(e=>e.forEach(e=>{e.isIntersecting&&(l.unobserve(e.target),l7.find(t=>t.el===e.target)?.make())}),{rootMargin:`70% 0px`});l7.forEach(e=>l.observe(e.el)),s7&&[...l7].forEach(e=>i7(()=>e.make(!0))),addEventListener(`pointermove`,e=>{if(e.pointerType===`touch`)return;let t=e.clientX/innerWidth*2-1,n=e.clientY/innerHeight*2-1;for(let e in a7)a7[e]?.look?.(t,n)},{passive:!0})}({reduced:ew}),function({reduced:e}){bC(),xC(),SC(e),CC(),TC(e),EC(e),v5(`.findings,.reqs,.sketches,.research`).forEach(e=>S5(e,()=>e.classList.add(`in`),.35)),wC(e)}({reduced:ew}),function(){let e=Z(`.m-wrap`),t=Z(`.m-say`);if(!e)return;e.innerHTML=`<table><thead><tr><th scope="col"><span class="sr">Product</span></th>${fC.map((e,t)=>`<th scope="col"${e.ours?` class="ours"`:``}><button type="button" data-p="${t}" aria-pressed="false">${e.ours?`<svg class="m-logo" aria-hidden="true"><use href="#i-logo"/></svg>`:``}${e.name}</button></th>`).join(``)}</tr></thead><tbody>${dC.map((e,t)=>`<tr><th scope="row"><button type="button" data-f="${t}" aria-pressed="false">${e.name}${e.more?` <span>${e.more.replaceAll(`/`,`/<wbr>`)}</span>`:``}</button></th>${fC.map(e=>`<td data-m="${e.marks[t]}"${e.ours?` class="ours"`:``}>${pC(e.marks[t])}<span class="sr">${mC(e.marks[t])}</span></td>`).join(``)}</tr>`).join(``)}</tbody></table>`,Z(`.m-legend`).innerHTML=uC.map(e=>`<span>${pC(e.mark)}${e.label}</span>`).join(``);let n=e=>e.length<3?e.join(` and `):`${e.slice(0,-1).join(`, `)}, and ${e.at(-1)}`,r=e=>e.name.replace(/ \(.*/,``),i=e=>{let t=dC[e],i=fC.filter(t=>t.marks[e]===2),a=fC.filter(t=>t.marks[e]===1),o=fC.filter(t=>!t.marks[e]).map(r),s=a.length?` ${t.many?`They are`:`It is`} partially or indirectly present in ${n(a.map(r))}.`:``;return i.length===1&&i[0].ours&&t.only?`Only ${i[0].name} has <b>${t.only}</b>.${s}`:`<b>${t.name}</b> is clearly present in ${i.length} of ${fC.length} products${i.length<4?` (${n(i.map(r))})`:``}.${s}${o.length&&o.length<3?` It is not present in ${n(o)}.`:``}`},a=v5(`tbody tr`,e),o=v5(`thead th`,e),s=(n,r)=>{if(v5(`button`,e).forEach(e=>e.setAttribute(`aria-pressed`,e.dataset[n]===String(r))),e.dataset.pick=n,a.forEach((e,t)=>{e.classList.toggle(`on`,n===`f`&&t===r),[...e.children].forEach((e,t)=>e.classList.toggle(`col`,n===`p`&&t===r+1))}),o.forEach((e,t)=>{e.classList.toggle(`col`,n===`p`&&t===r+1),e.classList.toggle(`has`,n===`f`&&t>0&&fC[t-1].marks[r]===2)}),n===`f`)t.innerHTML=i(r);else{let e=fC[r];t.innerHTML=`<b>${e.name}</b> <span>Core purpose: ${e.purpose}.</span> <span>Primary age focus: ${e.age}.</span>${e.site?` <a href="${e.site}" target="_blank" rel="noopener">Website</a>`:``}`}};e.addEventListener(`click`,e=>{let t=e.target.closest(`button`),n=e.target.closest(`td`);t?s(`p`in t.dataset?`p`:`f`,+(t.dataset.p??t.dataset.f)):n&&s(`f`,a.indexOf(n.parentElement))}),s(`f`,dC.findIndex(e=>e.id===`routine`))}(),function({reduced:e}){let t=matchMedia(`(max-width:860px)`),n={};for(let i of v5(`[data-app]`)){let a=i.dataset.app,o=i.closest(`section`),[s,c]=[`only`,`onlyPhone`].map(e=>i.dataset[e]?.split(`,`).map(Number)),l=Z(`.low`,i),u=document.createElement(`div`);u.className=`deck`,u.innerHTML=`<p class="cap hint"><span class="out">This is an interactive version of the app. <span class="wide">Click inside the screen to explore it.</span><span class="narrow">Tap the screen to open a larger view.</span></span><span class="in">Scroll inside the screen to see more, or outside it to continue.</span></p>
  <button type="button" class="btn line again" disabled>Play the demo again</button><button type="button" class="btn line big" aria-haspopup="dialog">Open a larger view</button>`,i.prepend(u),i.setAttribute(`aria-label`,`KinderLink app: `+Z(`h2`,o).textContent);let d=Z(`.again`,u),f=v5(`[data-area]`,o),p=v5(`[data-view]`,o),m=null,h=a,g=lC(Z(`.view`,i),{screen:a,only:s,reduced:e,demo:!s,onPart:e=>{m=e,l?.classList.toggle(`on`,e===`total`),v.forEach(t=>t.el.setAttribute(`aria-pressed`,!!e&&t.part===e));let t=f.findIndex(t=>t.dataset.area===e);t>=0&&r(t)},onTour:(e,t)=>{d.disabled=e,t&&f.length&&r(0)},onActive:e=>i.classList.toggle(`inside`,e),onScreen:e=>{p.some(t=>t.dataset.view===e)&&(h=e),p.forEach(t=>t.setAttribute(`aria-pressed`,t.dataset.view===e))}});if(n[o.id]=g,t.matches||i7(g.build),c){let e=()=>g.crop(t.matches?c:s);e(),t.addEventListener(`change`,e),l.addEventListener(`click`,()=>g.large(!0))}d.addEventListener(`click`,()=>g.tour(h)),Z(`.big`,u).addEventListener(`click`,()=>g.large(!0));let _=(n,r)=>{if(d.disabled=e||!!s,n&&n===m)return g.part(null);r?g.go(r,{part:n}):g.part(n),t.matches&&(n===`total`&&l||i).scrollIntoView({block:`center`,behavior:e?`instant`:`smooth`})},v=v5(`[data-spot]`,o).map(e=>{let[t,n]=e.dataset.spot.split(`/`).reverse(),r=()=>_(t,n);return e.classList.add(`spot`),e.setAttribute(`role`,`button`),e.tabIndex=0,e.setAttribute(`aria-pressed`,!1),e.addEventListener(`click`,r),e.addEventListener(`keydown`,e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),r())}),{el:e,part:t}});p.forEach(t=>t.addEventListener(`click`,()=>{d.disabled=e,g.go(t.dataset.view,{base:!0})}));function r(e){f.forEach((t,n)=>{t.classList.toggle(`open`,n===e),Z(`button`,t).setAttribute(`aria-expanded`,n===e)})}f.forEach((e,t)=>{let n=Z(`h3`,e),i=Z(`p`,e),a=document.createElement(`button`),o=document.createElement(`div`);a.type=`button`,a.append(...n.childNodes),a.insertAdjacentHTML(`beforeend`,`<i aria-hidden="true"></i>`),n.append(a),o.className=`fold`,o.id=`area`+t,a.setAttribute(`aria-controls`,o.id),i.replaceWith(o),o.append(i),a.addEventListener(`click`,()=>{r(t),m!==e.dataset.area&&_(e.dataset.area)})}),f.length&&r(0)}for(let e of v5(`a[data-part]`))e.addEventListener(`click`,()=>n[e.hash.slice(1)].part(e.dataset.part))}({reduced:ew}),function(){let e=Z(`.viewer`),t=Z(`.v-pan`),n=Z(`p`,e),r=document.createElement(`img`),i=0,a=0,o=null,s=e=>{let n=(t.scrollLeft+t.clientWidth/2)/r.offsetWidth,o=(t.scrollTop+t.clientHeight/2)/r.offsetHeight;i=Math.min(6400,Math.max(a,i*e)),r.style.width=i+`px`,t.scrollLeft=n*r.offsetWidth-t.clientWidth/2,t.scrollTop=o*r.offsetHeight-t.clientHeight/2},c=o=>{let s=Z(`img`,o),c=o.dataset.alt||s?.alt||``;t.append(r),r.alt=c,n.textContent=c,r.src=o.dataset.full,e.showModal(),t.focus({preventScroll:!0});let l=()=>{let e=r.naturalWidth/r.naturalHeight||1,n=t.clientWidth-32,o=t.clientHeight-32;a=Math.min(n,o*e),i=e<.9?Math.min(n,1300):n<700?n*2.2:a,r.style.width=i+`px`,t.scrollTo(0,0)};r.complete&&r.naturalWidth?l():r.addEventListener(`load`,l,{once:!0})};document.addEventListener(`click`,e=>{let t=e.target.closest(`[data-full]`);t&&c(t)}),v5(`.zoom`).forEach(e=>{let t=Z(`img`,e);e.setAttribute(`aria-label`,`Open a larger view: `+(e.dataset.alt||t.alt))}),v5(`.more`).forEach(e=>e.setAttribute(`aria-label`,e.textContent+`: `+e.dataset.alt)),e.addEventListener(`click`,t=>{let n=t.target.closest(`[data-v]`)?.dataset.v;n===`+`&&s(1.45),n===`-`&&s(1/1.45),n===`x`&&e.close()}),e.addEventListener(`keydown`,e=>{(e.key===`+`||e.key===`=`)&&s(1.3),e.key===`-`&&s(1/1.3)}),e.addEventListener(`wheel`,e=>{!e.ctrlKey&&!(t.contains(e.target)&&t.scrollHeight>t.clientHeight)&&e.preventDefault()},{passive:!1}),e.addEventListener(`close`,()=>r.remove()),t.addEventListener(`pointerdown`,e=>{e.pointerType===`mouse`&&(o=[e.clientX,e.clientY,t.scrollLeft,t.scrollTop],t.setPointerCapture(e.pointerId),e.preventDefault(),t.focus({preventScroll:!0}))}),t.addEventListener(`pointermove`,e=>{o&&t.scrollTo(o[2]-e.clientX+o[0],o[3]-e.clientY+o[1])}),t.addEventListener(`pointerup`,()=>{o=null})}(),function({reduced:e}){let t=Z(`.dial`),n=Z(`#mood`),r=Z(`.mood .now`),i=Z(`[data-act=save]`),a=Z(`.lead`,n);if(!t)return;let o=[[0,-133,26],[132,-14,27],[0,121,28],[-130,-14,27]],s=(e,t,n)=>e.includes(` `)?[e.slice(0,e.lastIndexOf(` `)),e.slice(e.lastIndexOf(` `)+1)].map((e,r)=>`<tspan x="${t}" y="${n+r*15}">${e}</tspan>`).join(``):`<tspan x="${t}" y="${n}">${e}</tspan>`;t.innerHTML=`<defs><filter id="sh" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="2.5" stdDeviation="4" flood-color="#1C4AB0" flood-opacity=".16"/></filter></defs>
    <circle r="85.5" fill="none" stroke="#fff" stroke-width="29" filter="url(#sh)"/>
    ${[45,135,225,315].map(e=>{let[t,n]=_C(78.7,e),[r,i]=_C(92.3,e);return`<path d="M${t} ${n}L${r} ${i}" stroke="#A9B4CC" stroke-width="3.5" stroke-linecap="round"/>`}).join(``)}
    ${hC.map((e,t)=>{let[n,r]=_C(85.5,t*90-17),[i,a]=_C(85.5,t*90+17),[o,s]=_C(78.7,t*90),[c,l]=_C(92.3,t*90);return`<g class="arc" data-m="${t}"><path class="seg" d="M${n} ${r}A85.5 85.5 0 0 1 ${i} ${a}"/><path class="tk" d="M${o} ${s}L${c} ${l}"/></g>`}).join(``)}
    ${hC.map((e,t)=>{let[n,r,i]=o[t];return`<g class="out" data-m="${t}"><rect x="${n-44}" y="${r-18}" width="88" height="54" fill="transparent"/>${vC(t,25,n,r)}<text>${s(e,n,r+i)}</text></g>`}).join(``)}
    <g filter="url(#sh)"><circle r="42" fill="#fff"/></g><g class="mid"></g>
    <g class="hand" role="slider" tabindex="0" aria-label="How was this morning?" aria-valuemin="1" aria-valuemax="4"><circle class="foc" r="21" cy="-122"/><circle r="15" cy="-122" fill="#fff" stroke="#2563EB" stroke-width="3.5" filter="url(#sh)"/><circle r="4" cy="-122" fill="#F97316"/></g>`;let c=Z(`.hand`,t),l=Z(`.mid`,t),u={a:0},d=-1,f=!1,p=0,m=()=>c.setAttribute(`transform`,`rotate(${u.a})`),h=()=>(Math.round(u.a/90)%4+4)%4,g=i=>{i!==d&&(d=i,n.dataset.mood=i,l.innerHTML=`${vC(i,36,0,-9)}<text y="25">${hC[i]}</text>`,r.innerHTML=vC(i,22)+hC[i],t.querySelectorAll(`.arc,.out`).forEach(e=>e.classList.toggle(`on`,+e.dataset.m===i)),c.setAttribute(`aria-valuenow`,i+1),c.setAttribute(`aria-valuetext`,hC[i]),e||bc.fromTo(l,{scale:.8,transformOrigin:`50% 50%`},{scale:1,duration:.5,ease:`back.out(3)`,overwrite:!0}),_())},_=()=>{clearTimeout(p),i.classList.remove(`done`),i.firstElementChild.textContent=`Save morning check-in`,Z(`use`,i).setAttribute(`href`,`#i-arrow`),a.classList.remove(`hl`)},v=(t,n=.9)=>{let r=((t*90-u.a)%360+540)%360-180;e?(u.a+=r,m()):bc.to(u,{a:u.a+r,duration:n,ease:`elastic.out(1,.6)`,overwrite:!0,onUpdate:m}),g(t)},y=e=>{let n=t.getScreenCTM().inverse(),r=new DOMPoint(e.clientX,e.clientY).matrixTransform(n);return{a:Math.atan2(r.x,-r.y)/gC,r:Math.hypot(r.x,r.y)}};t.addEventListener(`pointerdown`,e=>{let n=y(e),r=e.target.closest(`.out,.arc`);r&&!e.target.closest(`.hand`)?v(+r.dataset.m):n.r<60||n.r>150||(f=!0,c.focus({preventScroll:!0}),t.setPointerCapture(e.pointerId),b(e),e.preventDefault())});let b=e=>{let t=((y(e).a-u.a)%360+540)%360-180;bc.killTweensOf(u),u.a+=t,m(),g(h())};t.addEventListener(`pointermove`,e=>{f&&b(e)});for(let e of[`pointerup`,`pointercancel`])t.addEventListener(e,()=>{f&&(f=!1,v(h()))});c.addEventListener(`keydown`,e=>{let t={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1,PageUp:1,PageDown:-1}[e.key],n={Home:0,End:3}[e.key];(t||n!==void 0)&&(e.preventDefault(),v(n??(d+t+4)%4))}),i.addEventListener(`click`,()=>{i.classList.add(`done`),i.firstElementChild.textContent=`Saved`,Z(`use`,i).setAttribute(`href`,`#i-check`),a.classList.add(`hl`),clearTimeout(p),p=setTimeout(_,5e3)}),g(0),m(),e||S5(t,()=>bc.fromTo(u,{a:-38},{a:0,duration:1.5,ease:`elastic.out(1,.4)`,onUpdate:m}),.6)}({reduced:ew}),function({reduced:e,page:t}){let n=Z(`.sky`),r=Z(`.sky-front`),i=Z(`.sky-back`),a=Z(`.feed`),o=Z(`.rows`,a),s=Z(`.chips`,a),c=Z(`#gap`),l=Z(`#problem .say`),u=Z(`[data-act=pause]`),d=matchMedia(`(min-width:861px)`),f=[],p=-1,m=0,h=7.3,g=!0,_={W:0,H:0,L:0},v=[],y={x:-999,y:-999},b=!1,x=-1;function S(e,t,n=1){let a=document.createElement(`div`);return a.className=`msg`,a.innerHTML=_7(e)+(t?`<span class="bk"><svg><use href="#i-${e[0]}"/></svg><b>${e[2]}</b><em>${e[3]}</em></span>`:``),(n?r:i).append(a),a}h7.forEach((e,t)=>{o.append(document.createElement(`span`)),f.push({i:t,slot:t,main:!0,layer:1,el:S(e,!0)})}),g7.forEach((e,t)=>f.push({i:t+6,slot:e[2],main:!1,layer:t%2?1:0,el:S([e[0],e[1],h7[e[2]][2]],!1,t%2)})),f.forEach((e,t)=>{let n=e=>{let n=Math.sin((t+1)*91.7+e*47.3)*9973.1;return n-Math.floor(n)},r=f.filter(t=>t.layer===e.layer),i=r.indexOf(e),a=r.length;Object.assign(e,{lane:(i*(a>6?7:3)%a+.2+n(1)*.6)/a,phase:i/a+n(2)*.3/a,speed:e.layer?.15:.115,spin:(n(3)-.5)*2,tilt:n(4)*6.3,size:e.layer?.92+n(5)*.2:.66+n(5)*.12,ox:0,oy:0,vx:0,vy:0,hit:!1})}),Z(`.rain`).innerHTML=Array.from({length:34},(e,t)=>`<i style="--x:${t*61.8%100}%;--d:${(-t*.37%1.9).toFixed(2)}s;--t:${(.75+t*.37%1*.7).toFixed(2)}s;--h:${46+t*29%70}px"></i>`).join(``),[`All`,...new Set(h7.map(e=>e[3]))].forEach((e,t)=>{let n=document.createElement(`button`);n.type=`button`,n.textContent=e,n.setAttribute(`aria-pressed`,!t),n.addEventListener(`click`,()=>{v5(`button`,s).forEach(e=>e.setAttribute(`aria-pressed`,e===n)),f.forEach(n=>n.el.classList.toggle(`dim`,t>0&&n.main&&h7[n.i][3]!==e)),a7.storm?.push(.12)}),s.append(n)}),a.addEventListener(`focusin`,e=>{d.matches&&(e.stopPropagation(),t.to(c.getBoundingClientRect().top+scrollY))});let C=()=>{let e=r.getBoundingClientRect();_={W:e.width,H:e.height,L:d.matches?l.getBoundingClientRect().right+20-e.left:0};let t=i.getBoundingClientRect();v=[...o.children].map(e=>{let n=e.getBoundingClientRect();return{x:n.left-t.left+n.width/2,y:n.top-t.top+n.height/2,w:n.width}}),r.style.setProperty(`--rw`,v[0].w+`px`),x=-1};C(),addEventListener(`resize`,()=>{C(),k(0)}),document.fonts?.ready.then(()=>{C(),k(0)});let w=()=>{let t=innerHeight,r=n.getBoundingClientRect();b=r.top<t&&r.bottom>0,m=d.matches?y5((1-c.getBoundingClientRect().top/t-.12)/.76):y5((-r.top/Math.max(1,r.height-t)-.25)/.5),e&&(m=+(m>.5))},T={key:`#aebfff`,sky:`#8fa6ee`,keyK:1.7,fill:.95},E={key:`#fff1e0`,sky:`#eef3ff`,keyK:3.3,fill:.7},D=bc.utils.interpolate(T.key,E.key),O=bc.utils.interpolate(T.sky,E.sky);function k(t){let{W:n,H:i,L:a}=_,o=a7.storm,s=o&&p<.9&&o.top?o.top():null,c=s?o7.storm.pixel(s):null,l=r.getBoundingClientRect();for(let r of f){let s=(h*r.speed+r.phase)%1,u=b5(-i*.16,i*1.16,s),f=Math.min(260,n*.3),m=d.matches?118:70,g=b5(a+m,n-m*.4,r.lane)+(.55-s)*f+Math.sin(h*1.3+r.tilt)*12,_=Math.max(g,a+m*.9);if(!e&&t){let e=_+r.ox-y.x,n=u+r.oy-y.y,i=Math.hypot(e,n),a=i<150?(1-i/150)*2600:0;r.vx+=(e/(i||1)*a-r.ox*16-r.vx*5)*t,r.vy+=(n/(i||1)*a-r.oy*16-r.vy*5)*t,r.ox+=r.vx*t,r.oy+=r.vy*t,c&&r.layer&&!r.hit&&p<.4&&Math.hypot(_+r.ox-(c.x-l.left),u+r.oy-(c.y-l.top))<84&&(r.hit=!0,o.push(-.42)),s<.1&&(r.hit=!1)}let b=x5(y5(p*1.55-r.slot*.09-(r.main?0:.02))),x=v[r.slot],S=1-b,C=Math.sin(h*1.1+r.tilt),w=b5(_+r.ox,x.x,b),T=b5(u+r.oy,x.y,b),E=(r.spin*24+C*9-8)*S,D=Math.sin(h*1.7+r.tilt*2)*30*S,O=Math.cos(h*1.2+r.tilt)*34*S+(r.main?180*b:0),k=b5(r.size*(d.matches?1:.8),1,b);r.el.style.transform=`translate3d(${w.toFixed(1)}px,${T.toFixed(1)}px,0) perspective(900px) rotateX(${D.toFixed(2)}deg) rotateY(${O.toFixed(2)}deg) rotateZ(${E.toFixed(2)}deg) scale(${k.toFixed(3)})`;let A=r.main?1:y5((1-b)*2.4-.2);if(r.o!==A&&(r.o=A,r.el.style.opacity=A,r.el.style.visibility=A?``:`hidden`),r.main){let e=b>=.999;e!==r.home&&(r.home=e,r.el.classList.toggle(`home`,e))}}}let A=d.matches?1.15:99;bc.ticker.add(function(t,r){w();let i=Math.min(.05,r/1e3);if(!b){n.classList.remove(`on`);return}n.classList.add(`on`);let o=p;if(p=p<0||e||Math.abs(m-p)<.001?m:p+y5((m-p)*(1-Math.exp(-i*6)),-i*A,i*A),g&&!e&&p<1&&(h+=i),p!==o||x<0){x=1,n.style.setProperty(`--k`,p.toFixed(3));let e=y5(p*1.8-.7);if(a.style.opacity=e,a.style.transform=`translateY(${((1-e)*24).toFixed(1)}px)`,n.classList.toggle(`quiet`,p>.6),o7.storm?.light){let e=o7.storm.light;e.key=D(p),e.sky=O(p),e.keyK=b5(T.keyK,E.keyK,p),e.fill=b5(T.fill,E.fill,p)}}let s=a7.storm;if(s){let t=1-x5(p),n=g&&!e?Math.sin(h*1.9)*.1+Math.sin(h*3.7+1)*.07:0;s.bend=t*y5(.9+n,0,1.08),s.health=1-.14*t,s.stage=.75+.02*p,s.sway=+!!g}(p<1||o<1)&&k(g?i:0)}),addEventListener(`pointermove`,e=>{if(e.pointerType===`touch`)return;let t=r.getBoundingClientRect();y={x:e.clientX-t.left,y:e.clientY-t.top}},{passive:!0}),e&&(u.hidden=!0),u.addEventListener(`click`,()=>{g=!g,u.textContent=g?`Pause the animation`:`Play the animation`,n.classList.toggle(`stop`,!g)})}({reduced:ew,page:tw}),bc.ticker.add(m7);let iw=0;addEventListener(`scroll`,()=>{let e=performance.now();e-iw>100&&(bc.ticker.sleep(),bc.ticker.wake()),iw=e},{passive:!0})})();