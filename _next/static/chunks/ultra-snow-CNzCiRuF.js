import{$ as e,I as t,O as n,V as r,_ as i,a,ei as o,er as s,i as c,j as l,lt as u,ni as d,tr as f,vt as p,y as m}from"./BufferGeometryUtils-D1LbyRxa.js";import{At as h,Ht as g,Kt as _,R as v,b as y,bt as b,cn as x,ft as S,ht as C,i as w,m as T,n as E,p as D,pn as ee,r as O,rt as te,sn as ne,un as re,w as ie}from"./three.module-Dz4_ZHO3.js";import{tt as ae}from"./traffic-C_2ZbiCP.js";import{A as oe,D as k,E as se,M as ce,N as le,O as A,f as ue,j as de,k as j,n as M,t as fe,u as pe}from"./snow-grid-SHJGMKmm.js";function me(){let e=globalThis.scheduler;return e?.postTask?e.postTask(()=>void 0,{priority:`user-visible`}):typeof document>`u`?new Promise(e=>setTimeout(e,0)):new Promise(e=>{let t=new MessageChannel;t.port1.onmessage=()=>{t.port1.close(),t.port2.close(),e()},t.port2.postMessage(null)})}var N=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)},he=[[-3400,2100,2350,4300,2380,.28,1],[3700,2900,2450,4600,2500,-.35,4],[-4200,7e3,3e3,4400,2680,-.25,7],[1200,8600,3400,4400,2820,.3,9],[5700,6500,2700,4400,2520,-.2,12],[-700,-2850,2800,2500,2450,.32,15]],ge=(e,t)=>{let n=Math.floor(e),r=Math.floor(t),i=N(0,1,e-n),a=N(0,1,t-r),o=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)},s=o(n,r),c=o(n+1,r),l=o(n,r+1),u=o(n+1,r+1);return s+(c-s)*i+(l-s)*a+(s-c-l+u)*i*a},_e=(e,t)=>{let n=(n,r)=>1-Math.abs(2*ge(e*n+r,t*n-r*.7)-1);return .62*n(.0012,2)+.28*n(.0025,13)+.1*n(.005,27)};function ve(e,t){let n=f(e,t)-2,r=Math.max(-t-45,t-805,0),i=218+24*(.5+.5*Math.sin(t*.005+.7)),a=Math.max(0,Math.hypot(e,r)-i);if(!a)return n;let o=150*Math.sin(t*.0018)*N(200,1300,a),c=Math.hypot((e-o)/(e<0?1050:900),r/1150),l=.1*Math.sin(t*.0031+e*.0012)+.045*Math.sin(t*.008-e*.0027),u=-1120+(s(t)+1120)*Math.exp(-(c**1.65));u+=180*l*N(0,250,a)*Math.exp(-c*.3);for(let[n,r,i,a,o,s,c]of he){let l=(t-r)/a,d=(e-n)/i;if(Math.abs(l)>1.4||Math.abs(d)>1.6)continue;let f=d+s*l+.11*Math.sin(l*5+c),p=Math.max(0,1-Math.hypot(f,l*.72)),m=_e(e*.76+c*73,t*.76-c*31),h=-1120+o*p**.7*N(0,.12,p)*(.48+.52*m);u=Math.max(u,h)}return n+(u-n)*N(0,620,a)}var P=21e3,ye=3300,F=256,be=-1200,xe=3200,Se=class extends v{constructor(e){super(),this.sheets=[],this.light=!1,this.ultra=!1,this.moodUniforms={moodLight:{value:new y(1,1,1)},moodShow:{value:1}},this.name=`Halfpipe sea of clouds`;let t=new Uint8Array(F*F);for(let e=0;e<F;e++)for(let n=0;n<F;n++){let r=ve(((n+.5)/F-.5)*P,ye+((e+.5)/F-.5)*P);t[e*F+n]=Math.round(255*S.clamp((r-be)/xe,0,1))}this.groundMap=new ie(t,F,F,g),this.groundMap.minFilter=this.groundMap.magFilter=te,this.groundMap.needsUpdate=!0;let n=this.geometry=new h(P,P,48,48);n.rotateX(-Math.PI/2);let r=n.getAttribute(`position`);for(let e=0;e<r.count;e++){let t=r.getX(e),n=r.getZ(e);r.setY(e,16*Math.sin(t*.0013+Math.sin(n*.001))+11*Math.cos(n*.0017-t*4e-4))}n.computeBoundingSphere(),this.fine=n.getIndex();let i=[];for(let e=0;e<48;e+=4)for(let t=0;t<48;t+=4){let n=e*49+t,r=n+196;i.push(n,r,n+4,n+4,r,r+4)}this.coarse=new ne(i,1);for(let t=0;t<3;t++){let r=new C(n,new _({transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0,fog:!0,defines:{},uniforms:{...re.clone(w.fog),noiseMap:{value:e},groundMap:{value:this.groundMap},veil:{value:t},tint:{value:new y(`#f2f6fa`)},shade:{value:new y(`#9dafc4`)},...this.moodUniforms},vertexShader:`varying vec2 vUv; varying vec3 vCloud;
          #include <fog_pars_vertex>
          void main(){vUv=uv;vCloud=(modelMatrix*vec4(position,1.)).xyz;
          vec4 mvPosition=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mvPosition;
          #include <fog_vertex>
          }`,fragmentShader:`varying vec2 vUv; varying vec3 vCloud;
          uniform sampler2D noiseMap; uniform sampler2D groundMap; uniform float veil; uniform vec3 tint; uniform vec3 shade;
          uniform vec3 moodLight; uniform float moodShow;
          #include <fog_pars_fragment>
          void main(){
            vec2 p=vCloud.xz*.00020+vec2(veil*.061,veil*.037);
            vec4 a=texture2D(noiseMap,p);
            float billow=a.r*.78+a.g*.22;
            #ifndef CLOUD_LIGHT
            vec4 b=texture2D(noiseMap,p*2.4+vec2(.37,.61));
            billow=billow*.78+b.g*.22;
            // Fine detail disappears before it becomes subpixel in the distance.
            float detail=1.-smoothstep(.001,.008,max(length(dFdx(p)),length(dFdy(p))));
            billow+= (b.b-.5)*.045*detail;
            #endif
            float rim=smoothstep(0.,.24,1.-length((vUv-.5)*2.));
            vec2 groundUv=(vCloud.xz-vec2(0.,${ye}.))/${P}.+.5;
            float ground=texture2D(groundMap,groundUv).r*${xe}.+(${be}.);
            // Dissolve into the actual slopes before depth testing would cut a
            // sharp shoreline. Irregular clearances keep the bank from a ring.
            rim*=smoothstep(15.,200.+(a.g-.5)*90.,vCloud.y-ground);
            float crest=smoothstep(.25,.76,billow);
            float body=veil<.5 ? .98 : (veil<1.5 ? .58 : .38)*smoothstep(.28,.75,billow);
            vec3 color=mix(shade,tint,crest*.75+.25);
            #ifdef CLOUD_ULTRA
            // One broad light probe gives the upper banks soft shaded volume.
            // It uses the same cached noise and does not raymarch through space.
            float ahead=texture2D(noiseMap,p+vec2(.018,.045)).r;
            float light=clamp(.55+(a.r-ahead)*3.,.12,.95);
            color=mix(shade,tint,clamp(crest*.6+light*.5,.12,1.));
            #endif
            // Higher veils are whiter and less opaque, not a stack of slabs.
            color=mix(color,tint,min(veil*.19,.4));
            // Under a mood (sky-vibes.ts) the clouds take its light, and fade out where it is dark (mood()).
            gl_FragColor=vec4(color*moodLight,body*rim*moodShow);
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
            #include <fog_fragment>
          }`}));r.name=[`Continuous valley cloud`,`Broken cloud bank`,`Soft upper cloud veil`][t],r.position.set(0,[-180,-125,-70][t],ye),r.renderOrder=-4+t,r.userData.noCollision=!0,this.add(r),this.sheets.push(r)}this.applyQuality()}mood(e){let t=this.moodUniforms;if(!e){t.moodLight.value.setRGB(1,1,1),t.moodShow.value=1;return}t.moodLight.value.copy(e),t.moodShow.value=S.smoothstep(e.r*.2126+e.g*.7152+e.b*.0722,.04,.3)}setLight(e){this.light!==e&&(this.light=e,this.applyQuality())}setUltra(e){this.ultra!==e&&(this.ultra=e,this.applyQuality())}dispose(){this.groundMap.dispose()}applyQuality(){this.geometry.setIndex(this.light?this.coarse:this.fine),this.sheets[1].visible=!this.light,this.sheets[2].visible=!this.light&&this.ultra;for(let{material:e}of this.sheets){let t=this.ultra&&!this.light;(e.defines.CLOUD_LIGHT!==void 0!==this.light||e.defines.CLOUD_ULTRA!==void 0!==t)&&(e.defines=this.light?{CLOUD_LIGHT:``}:t?{CLOUD_ULTRA:``}:{},e.needsUpdate=!0)}}},Ce=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)},we=[[-1700,-600,1100,2100,1850],[1900,-900,1300,1900,2250],[-2800,2600,1500,2300,2300],[3e3,3300,1600,2500,2500],[-3600,6700,1700,2700,2600],[3600,7200,1900,2800,2700]];function Te(e,t,n,r){if(r<=0)return n;let i=920-1420*Ce(-500,4600,t)+18*Math.sin(e*.0017+t*.0012);for(let[n,[r,a,o,s,c]]of we.entries()){let l=(t-a)/s,u=(e-r)/o+.16*Math.sin(l*3.1+n),d=Math.max(0,1-Math.hypot(u,l*.7)),f=.78+.15*Math.abs(Math.sin(l*6.1+n))+.07*Math.abs(Math.sin(l*15.3));i=Math.max(i,-470+c*d**.82*f)}let a=Ce(0,720,r);return n+(i-n)*a}var I=new Float32Array(2),L={toneMix:{value:I}},R=1.32/1.06;function Ee(e){I[0]=Math.max(0,Math.min(1,e))}var z=E;if(!z.tonemapping_pars_fragment.includes(`toneMix`)){z.tonemapping_pars_fragment=z.tonemapping_pars_fragment.replace(`vec3 CustomToneMapping( vec3 color ) { return color; }`,`uniform vec2 toneMix;
vec3 CustomToneMapping( vec3 color ) {
	if ( toneMix.x <= 0. ) return AgXToneMapping( color );
	vec3 dusk = NeutralToneMapping( color * ${R.toFixed(5)} );
	return toneMix.x >= 1. ? dusk : mix( AgXToneMapping( color ), dusk, toneMix.x );
}`);for(let e of Object.values(O))Object.assign(e.uniforms,L)}var B=(e,t)=>[e[0][0]*t[0]+e[1][0]*t[1]+e[2][0]*t[2],e[0][1]*t[0]+e[1][1]*t[1]+e[2][1]*t[2],e[0][2]*t[0]+e[1][2]*t[1]+e[2][2]*t[2]],De=[[.6274,.0691,.0164],[.3293,.9195,.088],[.0433,.0113,.8956]],Oe=[[1.6605,-.1246,-.0182],[-.5876,1.1329,-.1006],[-.0728,-.0083,1.1187]],ke=[[.856627153315983,.137318972929847,.11189821299995],[.0951212405381588,.761241990602591,.0767994186031903],[.0482516061458583,.101439036467562,.811302368396859]],Ae=[[1.1271005818144368,-.1413297634984383,-.14132976349843826],[-.11060664309660323,1.157823702216272,-.11060664309660294],[-.016493938717834573,-.016493938717834257,1.2519364065950405]];function je(e,t){let n=-12.47393,r=B(ke,B(De,[e[0]*t,e[1]*t,e[2]*t]));return r=r.map(e=>{e=Math.min(1,Math.max(0,(Math.log2(Math.max(e,1e-10))-n)/(4.026069-n)));let t=e*e,r=t*t;return 15.5*r*t-40.14*r*e+31.96*r-6.868*t*e+.4298*t+.1191*e-.00232}),r=B(Oe,B(Ae,r).map(e=>Math.max(0,e)**2.2)),r.map(e=>Math.min(1,Math.max(0,e)))}function Me(e,t){let n=e.map(e=>e*t),r=Math.min(n[0],n[1],n[2]),i=r<.08?r-6.25*r*r:.04;n=n.map(e=>e-i);let a=Math.max(n[0],n[1],n[2]),o=.76;if(a<o)return n;let s=1-o,c=1-s*s/(a+s-o),l=1-1/(.15*(a-c)+1);return n.map(e=>(e*=c/a,e+(c-e)*l))}function Ne(e,t,n){let r=[e.r,e.g,e.b],i=I[0],a=i>=1?null:je(r,t),o=i<=0?null:Me([r[0]*R,r[1]*R,r[2]*R],t),s=o?a?a.map((e,t)=>e+(o[t]-e)*i):o:a;return n.setRGB(s[0],s[1],s[2])}var V=new Float32Array([0,1,0]),H=new Float32Array(3),Pe=new Float32Array(4),U={airSun:{value:V},airVeil:{value:H},airView:{value:Pe},...L},Fe=new Float32Array(3),Ie=.25,W=`uniform vec3 airSun; uniform vec3 airVeil; uniform vec4 airView;
  float airVeilShare(float s){ float s2=s*s, s4=s2*s2, s8=s4*s4, s16=s8*s8; return s2*.2+s8*.4+s16*s16*s16*.4; }
  vec3 airVeiled(vec3 colour, vec3 ray){
    if(airVeil.r+airVeil.g+airVeil.b<=0.) return colour;
    return colour+airVeil*airVeilShare(max(dot(normalize(ray),airSun),0.))*(1.-colour);
  }`,G={sun:new ee(0,1,0),light:new y,veil:0};function Le(e,t,n){G.sun.copy(e),G.light.copy(t),G.veil=n}var Re=new y;function ze(e,t){V[0]=G.sun.x,V[1]=G.sun.y,V[2]=G.sun.z;let n=Re.copy(G.light).convertLinearToSRGB(),r=e?H:Fe;H.fill(0),Fe.fill(0),r[0]=n.r*G.veil,r[1]=n.g*G.veil,r[2]=n.b*G.veil,Pe[1]=200,Pe[2]=e?1:t?0:2}var Be={off:0,soft:.55,strong:1.2},Ve=d&&new URLSearchParams(window.location.search).get(`air`)===`0`,He=E;if(!Ve&&!He.air_fragment){He.fog_pars_fragment+=`
#if defined( USE_FOG ) && defined( OPAQUE )
	uniform vec4 airView;
#endif
`,He.air_fragment=`
#if defined( USE_FOG ) && defined( OPAQUE )
	if ( airView.z == 2. ) gl_FragColor.a = airView.y / ( vFogDepth + airView.y );
#endif
`;for(let e of Object.values(O))!e.uniforms.fogColor||!e.fragmentShader.includes(`#include <fog_fragment>`)||(Object.assign(e.uniforms,U),e.fragmentShader=e.fragmentShader.replace(`#include <fog_fragment>`,`#include <fog_fragment>
	#include <air_fragment>`));Object.assign(w.fog,U)}var Ue=[{z:300,off:-1150,h:620,r:650,seed:1},{z:420,off:1250,h:700,r:700,seed:2},{z:1e3,off:1100,h:560,r:620,seed:3},{z:1100,off:-1300,h:780,r:750,seed:4},{z:1650,off:-1150,h:650,r:680,seed:5},{z:1750,off:1250,h:600,r:650,seed:6},{z:2250,off:1150,h:720,r:700,seed:7},{z:2350,off:-1250,h:560,r:640,seed:8},{z:2900,off:-1100,h:680,r:680,seed:9},{z:3e3,off:1300,h:760,r:740,seed:10}],We=[{z:-1900,off:200,h:1500,r:1600,seed:13},{z:900,off:-2700,h:1300,r:1500,seed:15},{z:1100,off:2900,h:1400,r:1600,seed:16},{z:2300,off:-2800,h:1500,r:1600,seed:17},{z:2400,off:2700,h:1200,r:1450,seed:18},{z:5800,off:-400,h:1700,r:1900,seed:21},{z:6100,off:2e3,h:1400,r:1600,seed:22}];function Ge(e,t,n){let r=Math.hypot(t,n/1.3)/e.r;if(r>=1.35)return 0;let i=Math.atan2(n,t),a=1+.24*Math.sin(i*3+e.seed*1.7)+.13*Math.sin(i*5+e.seed*2.3)+.06*Math.sin(i*9+e.seed),o=Math.max(0,1-r/a);return e.h*(.65*o**1.18+.35*o**2.1)*(1+.065*Math.sin(i*7+e.seed*3.1)*Math.sin(Math.min(1,r)*Math.PI))}var K=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)};function Ke(e,t){let n=Math.floor(e),r=Math.floor(t),i=(e-n)*(e-n)*(3-2*(e-n)),a=(t-r)*(t-r)*(3-2*(t-r)),o=K(n,r),s=K(n+1,r),c=K(n,r+1),l=K(n+1,r+1);return o+(s-o)*i+(c-o)*a+(o-s-c+l)*i*a}function qe(e,t){let n=0,r=.55,i=1/700;for(let a=0;a<4;a++){let o=1-Math.abs(2*Ke(e*i+a*17.3,t*i-a*9.1)-1);n+=r*o*o,r*=.5,i*=2.05}return n/1.03}var Je=.16;function Ye(e,t,n){let r=0,i=p(Math.max(0,Math.min(u,t)));for(let n of Ue)r=Math.max(r,Ge(n,e-(i+n.off),t-n.z));for(let n of We)r=Math.max(r,Ge(n,e-(p(Math.max(0,Math.min(u,n.z)))+n.off),t-n.z));return r>0&&(r*=1-Je+2*Je*qe(e,t)),n+r}function Xe(e,t,n){let r=0,i=(n,r)=>{let i=(e-(p(Math.max(0,Math.min(u,n.z)))+n.off))/(n.r*(r?1.1:1.35)),a=(t-n.z)/(n.r*1.55),o=n.seed*.71,s=Math.cos(o),c=Math.sin(o),l=a*s+i*c,d=i*s-a*c;if(Math.abs(l)>=1.25)return 0;let f=.1*Math.sin(l*3.7+n.seed),m=Math.max(0,1-Math.abs(d+f)),h=Math.max(0,1-(l/1.25)**2),g=.8+.14*Math.cos(l*5+n.seed)+.06*Math.cos(l*11-n.seed),_=1+.07*Math.sin(d*11+l*4+n.seed)*Math.sin(Math.min(1,m)*Math.PI);return n.h*(r?.98:.76)*m**1.45*h**.85*g*_};for(let e of Ue)r=Math.max(r,i(e,!1));for(let e of We)r=Math.max(r,i(e,!0));return n+r*(.82+.36*qe(e,t))}function*Ze(e,t){let n=e.getAttribute(`position`),r=e.getAttribute(`color`),i=n.count/321,a=new Float32Array(641*i*3),o=new Float32Array(a.length),s=new Uint32Array(640*(i-1)*6),c=0;for(let e=0;e<i;e++){for(let i=0;i<641;i++){let s=e*321+Math.floor(i/2),c=Math.min(s+1,(e+1)*321-1),l=i%2/2,u=n.getX(s)*(1-l)+n.getX(c)*l,d=n.getZ(s),f=e*641+i;a.set([u,t(u,d),d],f*3);for(let e=0;e<3;e++)o[f*3+e]=r.array[s*3+e]*(1-l)+r.array[c*3+e]*l}if(e<i-1)for(let t=0;t<640;){let n=t>=280&&t<360?2:1,r=e*641+t,i=r+641;s.set([r,i,r+n,i,i+n,r+n],c),c+=6,t+=n}e%2==1&&(yield)}let l=new T;return l.setAttribute(`position`,new D(a,3)),l.setAttribute(`color`,new D(o,3)),l.setIndex(new D(s.slice(0,c),1)),l.computeVertexNormals(),l.computeBoundingSphere(),l}var q=(e,t,n)=>S.smoothstep(n,e,t),Qe=-980,$e=m.openAlpine?[]:[[-560,-320,620,1400,1380],[-780,1250,760,1650,1450],[-600,3e3,570,1550,980],[-3e3,4700,2100,1800,2480],[-4100,7800,2300,2300,2920],[-1800,10600,2200,2500,3100],[1200,-1350,1700,1300,2120],[4300,1400,1750,2200,2380],[4400,4500,1600,2e3,2880],[5200,8300,2400,2600,3250],[2800,11500,1900,2300,2930],[300,13800,2500,1800,2700]],et=(e,t)=>Math.sin(e*.0047+t*.0021)*.45+Math.sin(e*.012-t*.0073)*.22+Math.sin(e*.027+t*.018)*.1,J=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)},Y=(e,t)=>{let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a);return S.lerp(S.lerp(J(n,r),J(n+1,r),o),S.lerp(J(n,r+1),J(n+1,r+1),o),s)},X=new Map;function tt(e,n){let r=X.get(e);r||(X.size>=32&&X.delete(X.keys().next().value),r={},X.set(e,r));let i=n<0?`left`:`right`;return r[i]??=t(l(e)+n*M,e)}function Z(e,t,a=!1){if(o)return ae(e,t);let s=e-l(t),u=Math.max(Math.abs(s)-145,-t-230,t-c-180,0);if(m.halfpipe)return ve(e,t);let d=r(e,t);if(i===`apex`){let e=Math.max(0,Math.abs(s)-M),n=Math.sign(s)||1,r=q(0,4,e)*(1-q(400,900,e))*q(Q-160,Q,t)*(1-q(st,st+160,t));if(r!==0){let i=tt(t,n)-e*.065-e*e*48e-5;d=S.lerp(d,i,r)}}if(m.forestLine||m.village){let r=Math.abs(s),i=q(0,420,u),o=n(t)-3+Math.max(0,r-130)**.72*1.5+12*Math.sin(t*.0018+e*.003),l=m.village?Ye(e,t,o):o,f=Math.max(r,-t-180,t-c-180),p=a&&m.village?S.lerp(l,Xe(e,t,o),q(320,700,f)):l;return S.lerp(d,p,i)}if(m.bigAir)return Te(e,t,d,u);if(u<=0)return i===`apex`&&t>A?j(s,t,n(t),d):d;let f=m.openAlpine?0:et(e,t),p=1-q(c+160,c+1850,t),h=Math.exp(-((Math.abs(s)/(s<0?1150:560))**1.65)),g=n(t),_=-1120+(g+1120)*h*p;_+=Math.max(0,f)*130*(1-q(0,1400,Math.abs(s)));for(let n=0;n<$e.length;n++){let[r,i,a,o,s]=$e[n],c=(e-r)/a,l=(t-i)/o;if(Math.abs(c)>1.3||Math.abs(l)>1.3)continue;let u=c+l*(n%2?.32:-.28)+Math.sin(l*4.2+n)*.16,d=Math.hypot(u,l*.76),f=Math.max(0,1-d),p=n<3||n===6,h=m.openAlpine?.65+.24*Math.abs(Math.sin(l*8.5+n*1.7))+.08*Math.abs(Math.sin(l*18.3+c*3)):p?.88+.09*Math.sin(l*4.8+n*1.7)+.035*Math.sin(l*11+c*2):.72+.28*Math.abs(Math.sin(l*8.5+n*1.7))+.1*Math.abs(Math.sin(l*19.3+c*2)),g=m.openAlpine?(Y(e*.002,t*.002)-.5)*.045:(Y(e*.003,t*.003)-.5)*.16+(Y(e*.011,t*.011)-.5)*.055,v=(m.openAlpine?-500:n<3||n===6?100:-1040)+s*(m.openAlpine?.7:n<3||n===6?1:.66)*(f**.93*h+g*Math.sin(f*Math.PI));d<1&&(_=Math.max(_,v))}for(let[n,r,i,a]of m.openAlpine?[]:[[1250,7400,740,430],[2500,9400,550,290],[-600,6600,900,600]])_=Math.max(_,-1100+a*Math.exp(-((e-n)**2+(t-r)**2*.45)/i**2));let v=S.lerp(d,_,q(0,420,u));if(i!==`apex`)return v;let y=oe(s,t,g,v);return t>A?j(s,t,g,y):y}var nt=`#ifdef USE_FOG
  #ifdef FOG_EXP2
  float airRise=max(0.,(vAlpine.y-cameraPosition.y)*.5);
  // Thin air above the valley: peaks retain rock/snow separation even in Performance's nearer village fog.
  float airDensity=min(fogDensity,mix(.00034,.00012,villageUltra))*exp(-airRise/260.);
  airDensity=max(airDensity,.000055);
  float fogFactor=1.-exp(-airDensity*airDensity*vFogDepth*vFogDepth);
  #else
  float fogFactor=smoothstep(fogNear,fogFar,vFogDepth);
  #endif
  gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,fogFactor);
#endif`,rt=`#ifdef USE_FOG
  #ifdef FOG_EXP2
  float valley=1.-smoothstep(-200.,180.,vAlpine.y);
  float airDensity=fogDensity*(.60+valley*1.65);
  float fogFactor=1.-exp(-airDensity*airDensity*vFogDepth*vFogDepth);
  #else
  float fogFactor=smoothstep(fogNear,fogFar,vFogDepth);
  #endif
  gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,fogFactor);
  // The finite outer mesh disappears into the distant air before its boundary.
  float border=min(7200.-abs(vAlpine.x),min(vAlpine.z+2400.,14100.-vAlpine.z));
  gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,1.-smoothstep(0.,1400.,border));
#endif`,it=new y(`#dce5ef`),at=.12;function ot(n,r){if(m.powder)return e(n,r);if(i===`apex`&&r>A)return r<=k&&Math.abs(n-l(r))<=a/2?pt(n,r):Z(n,r);let o=S.clamp((Math.abs(n-l(r))-M)/fe,0,1);return o<=0?e(n,r):S.lerp(t(n,r),Z(n,r)+at,o)}var Q=ue(0),st=ue(pe()),ct=i===`apex`?k:st,lt=2.5,ut=(e,n,r=Z(e,n))=>Math.abs(e-l(n))<M+.01&&n>Q&&n<ct?Math.min(r,t(e,n)-lt):r;function dt(e,t){let n=Math.sign(e-l(t))||1,[r,i]=ce(t),o=(t-r)/(i-r),s=(e,t)=>ut(l(t)+n*e,t),c=s(M,r),u=s(M,i),d=s(a/2,r),f=s(a/2,i),p=S.clamp((n*(e-S.lerp(l(r),l(i),o))-M)/(a/2-M),0,1);return n>0?p+o<=1?c+p*(d-c)+o*(u-c):f+(1-p)*(u-f)+(1-o)*(d-f):p>=o?c+p*(d-c)+o*(f-d):c+o*(u-c)+p*(f-u)}function ft(e,r){let i=t(e,r);return r>A?j(e-l(r),r,n(r),i):i}function pt(e,t){return Math.abs(e-l(t))>M+.01?mt(e,t):ft(e,t)}function mt(e,t){let n=Math.sign(e-l(t))||1,[r,i]=ce(t),o=(t-r)/(i-r),s=S.lerp(l(r),l(i),o)+n*a/2,c=S.lerp(Z(l(r)+n*a/2,r),Z(l(i)+n*a/2,i),o),u=l(t)+n*M,d=S.clamp((e-u)/(s-u),0,1),f=d*d*(3-2*d),p=t>A?S.lerp(f,d,q(A,k,t)):f;return S.lerp(ft(u,t),c,p)}function ht(e,n){let r=Math.sign(e-l(n))||1,i=e=>t(l(e)+r*M,e);if(n>A){let t=e=>Z(l(e)+r*a/2,e),i=Z(e+.5,n)-Z(e-.5,n),o=t(n+.5)-t(n-.5)-i*(l(n+.5)-l(n-.5)),s=Math.hypot(i,1,o);return[-i/s,1/s,-o/s]}let o=-r*.065,s=i(n+.5)-i(n-.5),c=Math.hypot(o,1,s);return[-o/c,1/c,-s/c]}function $(e,t){let[n,r]=ce(t),i=(t-n)/(r-n),o=S.lerp(l(n),l(r),i);return Math.abs(e-o)<=a/2+.002&&t>=Q&&t<=ct}var gt=class extends v{constructor(e){super(),this.villageUltra={value:0},this.villageGround=null,this.villageFine=null,this.villageWantsUltra=!1,this.villageWork=null,this.villageTimer=null,this.cloudSea=null,this.mist=[],this.ridgeMist={value:it.clone()},this.dayMist=new y(`#c3d4df`),this.nightMist=new y(`#293c5b`),this.joins=null,this.name=m.openAlpine?`APEX high alpine ranges above the clouds`:`High alpine bench, fjord and surrounding ranges`;let t=new h(14400,16500,320,390);t.rotateX(-Math.PI/2),t.translate(0,0,5850);let r=t.attributes.position,s=new Float32Array(r.count*3);for(let e=0;e<r.count;e++){let t=r.getZ(e),n=r.getX(e),s=Math.abs(n),c=i===`apex`?de[Math.floor(e/321)]:le(t),u=Math.round(s/45),d=u===11?M:u===12?a/2:o&&u<11?s*M/495:m.halfpipe?u<11?s*M/495:a/2+(s-540)*.27:s*.25,f=Math.sign(n)*(s<2e3?d:500+(s-2e3)*6700/5200);r.setX(e,f+l(c)),r.setZ(e,c)}let u=new y(o?`#f1f5f8`:m.halfpipe?`#f2f6fa`:`#e4edf2`),d=new y(`#f2f6fa`),f=new y(`#364b57`),p=new y(`#213e40`),g=new y(`#7295bb`),v=new y;for(let e=0;e<r.count;e++){let t=r.getX(e),a=r.getZ(e),h=Z(t,a),_=(Z(t+3,a)-Z(t-3,a))/6,y=(Z(t,a+3)-Z(t,a-3))/6,b=Math.hypot(_,y),x=o?q(.72,1.65,b)*.65:m.village?0:m.openAlpine?q(.8,1.8,b)*.28:q(.38,1.12,b+(Y(t*.017,a*.017)-.5)*.42),S=Math.abs(t-l(a)),C=(1-q(-350,240,h))*q(180,850,S)*(1-x*.85);v.copy(u).lerp(f,x*.94).lerp(p,o?0:m.pineForest&&!m.halfpipe?q(180,500,S)*(1-q(1100,1500,h))*.6:m.openAlpine?0:C*.91),m.village&&v.lerp(p,.3*q(160,420,S)*(1-q(170,300,h-n(a)))*(1-x)),o&&v.lerp(g,.28*q(800,4800,S)),m.openAlpine&&v.lerp(g,.55*q(1e3,4200,Math.hypot(S,Math.max(0,-a,a-c)))),!m.openAlpine&&!o&&v.multiplyScalar(.9+.1*Math.sin(t*.013+a*.008)**2),i===`apex`&&v.lerp(d,1-q(130,400,S)),r.setY(e,ut(t,a,h)),s.set([v.r,v.g,v.b],e*3)}if(t.setAttribute(`color`,new D(s,3)),t.computeVertexNormals(),i===`apex`){let e=t.getIndex(),n=[];for(let t=0;t<e.count;t+=3){let i=[e.getX(t),e.getX(t+1),e.getX(t+2)];i.every(e=>$(r.getX(e),r.getZ(e)))||n.push(...i)}t.setIndex(n);let i=t.getAttribute(`normal`);for(let e=0;e<r.count;e++)r.getZ(e)<=k&&Math.abs(Math.abs(r.getX(e)-l(r.getZ(e)))-130)<.02&&i.setXYZ(e,...ht(r.getX(e),r.getZ(e)))}t.computeBoundingSphere();let S=new b({vertexColors:!0,roughness:.95});S.onBeforeCompile=t=>{t.vertexShader=`varying vec3 vAlpine;
`+t.vertexShader,t.vertexShader=t.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
vAlpine=position;`),t.fragmentShader=`varying vec3 vAlpine;
`+(m.village?`uniform float villageUltra;
`:``)+t.fragmentShader,m.village&&(t.uniforms.villageUltra=this.villageUltra),t.fragmentShader=t.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
        float distanceFade=1.-smoothstep(2.,12.,length(fwidth(vAlpine)));
        float strata=${m.openAlpine?`0.`:`sin(vAlpine.y*.19+sin(vAlpine.x*.017)*2.+vAlpine.z*.012)`};
        float rockFace=1.-smoothstep(.48,.80,abs(normalize(cross(dFdx(vAlpine),dFdy(vAlpine))).y));
        diffuseColor.rgb*=1.-rockFace*(.05+.08*strata)*distanceFade;`),e&&se(t,e,{rock:m.openAlpine||m.village,forest:!o&&(!m.openAlpine||m.pineForest),relief:m.village?.28:1,alpineDetail:m.village?this.villageUltra:void 0,strata:!m.halfpipe,snowRelief:m.halfpipe?1.2:void 0,neutralSnow:m.halfpipe}),m.halfpipe&&e&&(t.uniforms.ridgeMist=this.ridgeMist,t.fragmentShader=`uniform vec3 ridgeMist;
`+t.fragmentShader,t.fragmentShader=t.fragmentShader.replace(`#include <opaque_fragment>`,`
          // A soft atmospheric rim on the off-course shoulder. Keep the course,
          // its trees and the distant mountain faces sharp. Opaque depth stays
          // intact: no transparent terrain, dither, particles or extra pass.
          float rimEnd=max(max(-vAlpine.z-45.,vAlpine.z-${c.toFixed(1)}),0.);
          float rimReach=length(vec2(vAlpine.x,rimEnd));
          float rimArea=smoothstep(200.,315.,rimReach)*(1.-smoothstep(1300.,2200.,rimReach));
          float rimFacing=abs(dot(normalize(vMountainNormal),normalize(cameraPosition-vAlpine)));
          float rimAir=(1.-smoothstep(.03,.65,rimFacing))*rimArea*.98;
          outgoingLight=mix(outgoingLight,ridgeMist,rimAir);
          #include <opaque_fragment>`)),(m.village||m.halfpipe)&&(t.fragmentShader=t.fragmentShader.replace(`#include <fog_fragment>`,m.halfpipe?rt:nt)),i===`apex`&&(t.fragmentShader=t.fragmentShader.replace(`float mBreak=`,`float apexScenery=smoothstep(130.,200.,abs(vMountainWorld.x-(7.*sin(vMountainWorld.z*.005)-3.*sin(vMountainWorld.z*.01)))); float mBreak=`).replace(`diffuseColor.rgb*=.95+mBreak*.1;`,`diffuseColor.rgb*=mix(1.,.95+mBreak*.1,apexScenery);`).replace(`mix(4.,22.,mRock)`,`mix(4.,22.,mRock)*apexScenery`))};let w=new C(t,S);w.name=`Sculpted alpine landscape`,w.receiveShadow=!0,this.add(w),m.village&&(this.villageGround=w);let T=[];for(let e=0;e<390;e++)for(let t=0;t<320;){let n=t<96||t>=224?4:t<140||t>=180?2:1,a=t+321*e,o=a+321;(i!==`apex`||![a,o,a+n,o+n].every(e=>$(r.getX(e),r.getZ(e))))&&T.push(a,o,a+n,o,o+n,a+n),t+=n}if(this.joins={geometry:t,fine:t.getIndex(),coarse:new x(T,1)},!m.openAlpine){let e=new b({color:`#315e6b`,metalness:.48,roughness:.25});e.onBeforeCompile=e=>{e.vertexShader=`varying vec3 vWater;
`+e.vertexShader,e.vertexShader=e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
vWater=position;`),e.fragmentShader=`varying vec3 vWater;
`+e.fragmentShader,e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_begin>`,`#include <normal_fragment_begin>
        float fade=1.-smoothstep(6.,35.,length(fwidth(vWater)));
        normal=normalize(normal+vec3(sin(vWater.x*.05+vWater.y*.09)*.025,0.,cos(vWater.x*.026-vWater.y*.08)*.018)*fade);`)};let t=new C(new h(14e3,14600),e);t.rotation.x=-Math.PI/2,t.position.set(0,Qe,6550),t.name=`Fjord below the park`,this.add(t)}let E=`varying vec2 vUv;uniform float strength;uniform vec3 tint;uniform sampler2D noiseMap;varying vec3 vRay;${W}
          // Clouds lying in the valleys below the ranges, soft and see-through like blown powder (Robin, 14 Nov 2026: "skyene også
          // som pulver som er fine og gjennomsiktige og fine former"): billows bent out of broad shapes, thin at their rims, their
          // tops a little whiter. Two looks into the sky's noise.
          void main(){vec4 n=texture2D(noiseMap,vUv*3.1);vec2 q=vUv*9.+(n.gb-.5)*1.6;vec4 m=texture2D(noiseMap,q*.37+.21);
            float body=n.r*.65+m.b*.35, puff=smoothstep(.40,.80,body); puff*=puff;
            float edge=smoothstep(0.,.15,vUv.x)*smoothstep(0.,.15,1.-vUv.x)*smoothstep(0.,.2,vUv.y)*smoothstep(0.,.2,1.-vUv.y);
            gl_FragColor=vec4(tint*mix(.88,1.06,smoothstep(.5,.85,body)),edge*strength*puff);
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
            gl_FragColor.rgb=airVeiled(gl_FragColor.rgb,vRay);
          }`,ee=`varying vec2 vUv;uniform float strength;uniform vec3 tint;varying vec3 vRay;${W}
          float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
          float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
          void main(){vec2 p=vUv*35.;float n=.57*noise(p)+.28*noise(p*2.1)+.15*noise(p*4.3);
            float edge=smoothstep(0.,.12,vUv.x)*smoothstep(0.,.12,1.-vUv.x)*smoothstep(0.,.12,vUv.y)*smoothstep(0.,.12,1.-vUv.y);
            vec3 colour=tint*mix(.78,1.12,smoothstep(.22,.76,n));
            gl_FragColor=vec4(colour,edge*strength*(.48+.52*smoothstep(.24,.63,n)));
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
            gl_FragColor.rgb=airVeiled(gl_FragColor.rgb,vRay);
          }`,O=`varying vec2 vUv;uniform float strength;uniform vec3 tint;varying vec3 vRay;${W}
          void main(){vec2 p=vUv*15.;float cloud=sin(p.x*1.7+sin(p.y*1.2))*sin(p.y*.9-p.x*.4);
          float edge=smoothstep(0.,.15,vUv.x)*smoothstep(0.,.15,1.-vUv.x)*smoothstep(0.,.2,vUv.y)*smoothstep(0.,.2,1.-vUv.y);
          gl_FragColor=vec4(tint,${m.openAlpine?`(.64+.36*smoothstep(-.5,.8,cloud))`:`smoothstep(-.1,.65,cloud)`}*edge*strength);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
          gl_FragColor.rgb=airVeiled(gl_FragColor.rgb,vRay);
        }`;m.halfpipe&&e&&(this.cloudSea=new Se(e),this.add(this.cloudSea));for(let[t,r]of m.halfpipe?[]:m.bigAir?[[260,0],[160,650]]:m.openAlpine?[[190,0],[90,650]]:[[-290,0],[-610,540]]){let i=new _({transparent:!0,depthWrite:!1,side:2,blending:5,blendSrc:204,blendDst:205,blendSrcAlpha:200,blendDstAlpha:201,uniforms:{strength:{value:.15},tint:{value:new y(`#c3d4df`)},noiseMap:{value:e??null},...U},defines:e&&m.openAlpine?{POWDER_CLOUD:``}:{},vertexShader:`varying vec2 vUv;varying vec3 vRay;void main(){vUv=uv;vRay=(modelMatrix*vec4(position,1.)).xyz-cameraPosition;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:e&&m.openAlpine?`#ifdef POWDER_CLOUD
          ${E}
          #else
          ${m.bigAir?ee:O}
          #endif`:m.bigAir?ee:O});i.userData.powderCloud=i.defines.POWDER_CLOUD!==void 0;let a=o?n(c)-80+t-190:t,s=new C(new h(10500,m.openAlpine?12e3:9e3),i);s.rotation.x=-Math.PI/2,s.position.set(350,a,(m.openAlpine?4200:7600)+r),s.name=`Valley inversion haze`,s.renderOrder=-1,this.add(s),this.mist.push(i)}}setBefore(e){for(let t of this.mist){if(!t.userData.powderCloud)continue;let n={...t.defines};e?delete n.POWDER_CLOUD:n.POWDER_CLOUD=``,t.defines=n,t.needsUpdate=!0}}setLight(e){this.joins&&this.joins.geometry.setIndex(e?this.joins.coarse:this.joins.fine),this.cloudSea?.setLight(e)}setUltra(e){this.cloudSea?.setUltra(e)}dispose(){this.cloudSea?.dispose()}setVillageUltra(e){if(!this.villageGround)return;if(this.villageWantsUltra=e,this.villageGround.visible=!(e&&this.villageFine),this.villageFine&&(this.villageFine.visible=e),this.villageUltra.value=+!!e,!e){this.cancelVillageBuild();return}if(this.villageFine||this.villageWork)return;this.villageWork=Ze(this.villageGround.geometry,(e,t)=>ut(e,t,Z(e,t,!0)));let t=()=>{if(this.villageTimer=null,!this.villageWork||!this.villageWantsUltra)return;let e=performance.now()+4;do{let e=this.villageWork.next();if(e.done){this.villageWork=null,this.villageFine=new C(e.value,this.villageGround.material),this.villageFine.name=`Bellevue Ultra alpine ridges`,this.villageFine.receiveShadow=!0,this.add(this.villageFine),this.villageGround.visible=!1;return}}while(performance.now()<e);this.villageTimer=setTimeout(t,0)};this.villageTimer=setTimeout(t,0)}get villageUltraReady(){return!!this.villageFine}cancelVillageBuild(){this.villageTimer!==null&&clearTimeout(this.villageTimer),this.villageTimer=null,this.villageWork?.return(void 0),this.villageWork=null}update(e,t){for(let n of this.mist)n.uniforms.strength.value=n.defines.POWDER_CLOUD===void 0?m.openAlpine?.48+e*.32:.035+e*.17:.5+e*.35,t?n.uniforms.tint.value.copy(this.dayMist).multiply(t):n.uniforms.tint.value.copy(this.nightMist).lerp(this.dayMist,e),t&&(n.uniforms.strength.value*=S.smoothstep(t.r*.2126+t.g*.7152+t.b*.0722,.04,.3));this.cloudSea?.mood(t??null),this.ridgeMist.value.copy(it),t&&this.ridgeMist.value.multiply(t)}},_t=`#f1f6fa`,vt=.93,yt=`
#ifdef SNOW_ULTRA
vec3 ultraHash3(vec3 p){ p=fract(p*vec3(.1031,.1030,.0973)); p+=dot(p,p.yxz+33.33); return fract((p.xxy+p.yxx)*p.zyx); }
float ultraHash(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
float ultraNoise(vec2 p){
  vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(ultraHash(i),ultraHash(i+vec2(1.,0.)),f.x),mix(ultraHash(i+vec2(0.,1.)),ultraHash(i+vec2(1.,1.)),f.x),f.y);
}
// Value and analytic gradient. Differentiating sampled high-frequency height
// across screen quads made powder read as a 2×2 knitted/checker pattern.
vec3 ultraNoiseGradient(vec2 p){
  vec2 i=floor(p),f=fract(p),u=f*f*f*(f*(f*6.-15.)+10.);
  vec2 du=30.*f*f*(f-1.)*(f-1.);
  float a=ultraHash(i),b=ultraHash(i+vec2(1.,0.)),c=ultraHash(i+vec2(0.,1.)),d=ultraHash(i+1.);
  return vec3(mix(mix(a,b,u.x),mix(c,d,u.x),u.y),
    du*vec2(mix(b-a,d-c,u.y),mix(c-a,d-b,u.x)));
}
vec2 ultraPowderSlope(vec2 p,float footprint,float loose){
  // Rotated domains and smoothly joined grains have no visible square cells.
  mat2 rotate=mat2(.8,.6,-.6,.8);
  vec2 q=rotate*p;
  float fineWeight=1.-smoothstep(.008,.035,footprint),broadWeight=loose*(1.-smoothstep(.1,.8,footprint));
  vec2 fine=vec2(0.),broad=vec2(0.);
  // Skip only zero contributions, after the existing fade has finished.
  if(fineWeight>0.) fine=(ultraNoiseGradient(q*11.).yz*.025+ultraNoiseGradient(q*23.+7.).yz*.014)*fineWeight;
  if(broadWeight>0.){
    broad=ultraNoiseGradient(q*vec2(.18,.32)).yz*vec2(.18,.32)*.13;
    broad+=ultraNoiseGradient(q*vec2(1.3,.65)+3.1).yz*vec2(1.3,.65)*.022;
    broad*=broadWeight;
  }
  return transpose(rotate)*(fine+broad);
}
// Height in metres over the surface. Everywhere: grain clumps a few centimetres across. On untracked snow (offPiste): soft
// drifts some metres across and a dozen centimetres deep, and on them the wind's ripples and sastrugi, ridges a metre or
// so apart, a few centimetres high, sharp on the side the wind came from and laid across it. Each fades before it is
// smaller than a pixel (footprint, metres a pixel), so far snow stays calm instead of shimmering.
float ultraRelief(vec2 p, float footprint, float offPiste){
  float clumps=0.,drifts=0.,sastrugi=0.;
  float clumpWeight=1.-smoothstep(.008,.045,footprint),driftWeight=1.-smoothstep(.25,1.4,footprint),ridgeWeight=1.-smoothstep(.04,.3,footprint);
  if(clumpWeight>0.) clumps=((ultraNoise(p*13.)-.5)*.005+(ultraNoise(p*29.+7.)-.5)*.0025)*clumpWeight;
  vec2 q=vec2(p.x*.8+p.y*.6,p.y*.8-p.x*.6);
  if(offPiste>0.&&driftWeight>0.) drifts=(ultraNoise(q*vec2(.18,.32))+ultraNoise(q*vec2(.41,.7)+3.1)*.5-.75)*.16*driftWeight;
  if(offPiste>0.&&ridgeWeight>0.){
    float phase=q.x*3.3+ultraNoise(q*vec2(.35,.9))*6.+ultraNoise(q*1.7)*.8, ridge=fract(phase*.15915494);
    sastrugi=(smoothstep(0.,.18,ridge)*(1.-smoothstep(.18,1.,ridge)))*(ultraNoise(q*vec2(.25,.6)+9.)*.85+.15)*.035*ridgeWeight;
  }
  return clumps+(drifts+sastrugi)*offPiste;
}
// The sun (or the moon) on snow, after three's own lighting of it: the light's colour already carries its shadow.
void ultraSnowSun(const in IncidentLight light, const in vec3 normal, const in vec3 viewDir, const in vec3 world, const in float footprint, const in float coverage, const in PhysicalMaterial material, inout ReflectedLight reflected){
  float nl=dot(normal,light.direction);
  float wrap=max(0.,(nl+.45)/1.45)-max(0.,nl);
  reflected.directDiffuse+=light.color*coverage*wrap*vec3(.5,.74,1.)*.7*BRDF_Lambert(material.diffuseColor);
  float sparkleWeight=1.-smoothstep(.007,.03,footprint);
  if(sparkleWeight<=0.) return;
  // Crystals lie every way up in the top of the snow, so a face somewhere turns the sun into the eye whichever way the rider
  // looks; one cell in three holds a face clear enough to flash. A cell is two centimetres: sparkle shows to some 25 m.
  vec3 cell=floor(world*50.), h=ultraHash3(cell), tilt=ultraHash3(cell+19.19)*2.-1.;
  vec3 facet=normalize(normal*.35+mat3(viewMatrix)*tilt);
  // Most faces are small and flash faintly; a few are large and blaze.
  float glint=pow(max(dot(facet,normalize(light.direction+viewDir)),0.),700.)*step(.66,h.x)*step(0.,dot(facet,normal))*h.y*h.y*h.z;
  reflected.directSpecular+=light.color*coverage*glint*sparkleWeight*60.;
}
#endif
`,bt=`RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );`;function xt(e,t,n,r=`1.`){let i=e.fragmentShader.replace(`#include <lights_fragment_begin>`,E.lights_fragment_begin),a=i.indexOf(bt,i.indexOf(`#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )`));if(a<0)throw Error(`Ultra snow: the sun’s lighting was not found in the snow shader`);i=i.slice(0,a+127)+`\n#ifdef SNOW_ULTRA\nultraSnowSun(directLight, geometryNormal, geometryViewDir, ${t}, ${n}, ${r}, material, reflectedLight);\n#endif\n`+i.slice(a+127),i=i.replace(`#include <lights_physical_pars_fragment>`,`#include <lights_physical_pars_fragment>
`+yt),i=i.replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>\n#ifdef SNOW_ULTRA\nreflectedLight.indirectDiffuse*=mix(vec3(1.),vec3(.86,.95,1.12),${r});\n#endif`),e.fragmentShader=i}function St(e,t,n){return`
    #ifdef SNOW_ULTRA
    {
      vec2 slope=ultraPowderSlope(${e}.xz,${t},${n});
      vec2 gradient=vec2(dot(slope,dFdx(${e}.xz)),dot(slope,dFdy(${e}.xz)));
      vec3 ux=dFdx(-vViewPosition),uy=dFdy(-vViewPosition),u1=cross(uy,normal),u2=cross(normal,ux);
      float udet=dot(ux,u1)*faceDirection;
      normal=normalize(abs(udet)*normal-sign(udet)*(gradient.x*u1+gradient.y*u2));
    }
    #endif`}export{me as C,Ne as S,Fe as _,gt as a,L as b,pt as c,ot as d,dt as f,Ie as g,U as h,xt as i,$ as l,Be as m,vt as n,at as o,W as p,St as r,Z as s,_t as t,ht as u,Le as v,Ee as x,ze as y};