"use strict";
const {sqrt,exp,log,log10,sin,floor,min,PI:pi}=Math;
const tools={
1:{keys:["v", "r"],unit:"A",formula:"I = V / R",expression:"v/r",run:({v,r})=>(r>0)?(v/r):NaN},
2:{keys:["i", "r"],unit:"V",formula:"V = I \u00d7 R",expression:"i*r",run:({i,r})=>(r>0)?(i*r):NaN},
3:{keys:["v", "i"],unit:"\u03a9",formula:"R = V / I",expression:"v/i",run:({v,i})=>(i>0)?(v/i):NaN},
4:{keys:["v", "i"],unit:"W",formula:"P = V \u00d7 I",expression:"v*i",run:({v,i})=>(true)?(v*i):NaN},
5:{keys:["i", "r"],unit:"W",formula:"P = I\u00b2R",expression:"i*i*r",run:({i,r})=>(r>0)?(i*i*r):NaN},
6:{keys:["v", "r"],unit:"W",formula:"P = V\u00b2/R",expression:"v*v/r",run:({v,r})=>(r>0)?(v*v/r):NaN},
7:{keys:["r1", "r2"],unit:"\u03a9",formula:"R = R\u2081 + R\u2082",expression:"r1+r2",run:({r1,r2})=>(r1>0&&r2>0)?(r1+r2):NaN},
8:{keys:["r1", "r2"],unit:"\u03a9",formula:"R = R\u2081R\u2082 / (R\u2081 + R\u2082)",expression:"r1*r2/(r1+r2)",run:({r1,r2})=>(r1>0&&r2>0)?(r1*r2/(r1+r2)):NaN},
9:{keys:["v", "r1", "r2"],unit:"V",formula:"Vout = Vin \u00d7 R\u2082/(R\u2081+R\u2082)",expression:"v*r2/(r1+r2)",run:({v,r1,r2})=>(r1>0&&r2>0)?(v*r2/(r1+r2)):NaN},
10:{keys:["i", "r1", "r2"],unit:"A",formula:"I\u2081 = Itotal \u00d7 R\u2082/(R\u2081+R\u2082)",expression:"i*r2/(r1+r2)",run:({i,r1,r2})=>(r1>0&&r2>0)?(i*r2/(r1+r2)):NaN},
11:{keys:["v", "r1", "r2", "rl"],unit:"V",formula:"Vout = Vin \u00d7 (R\u2082 \u2225 RL)/(R\u2081 + R\u2082 \u2225 RL)",expression:"v*(r2*rl/(r2+rl))/(r1+r2*rl/(r2+rl))",run:({v,r1,r2,rl})=>(r1>0&&r2>0&&rl>0)?(v*(r2*rl/(r2+rl))/(r1+r2*rl/(r2+rl))):NaN},
12:{keys:["v", "f", "i"],unit:"\u03a9",formula:"R = (Vs \u2212 Vf)/If",expression:"(v-f)/(i/1000)",run:({v,f,i})=>(v>f&&i>0)?((v-f)/(i/1000)):NaN},
13:{keys:["v", "f", "i"],unit:"W",formula:"P = (Vs \u2212 Vf) \u00d7 If",expression:"(v-f)*i/1000",run:({v,f,i})=>(v>f&&i>0)?((v-f)*i/1000):NaN},
14:{keys:["r", "t"],unit:"\u03a9",formula:"Rmin = Rnom \u00d7 (1 \u2212 t/100)",expression:"r*(1-t/100)",run:({r,t})=>(r>0&&t<=100)?(r*(1-t/100)):NaN},
15:{keys:["r", "t"],unit:"\u03a9",formula:"Rmax = Rnom \u00d7 (1 + t/100)",expression:"r*(1+t/100)",run:({r,t})=>(r>0&&t<=100)?(r*(1+t/100)):NaN},
16:{keys:["rho", "l", "a"],unit:"\u03a9",formula:"R = \u03c1L/A",expression:"rho*l/(a/1000000)",run:({rho,l,a})=>(rho>0&&a>0)?(rho*l/(a/1000000)):NaN},
17:{keys:["i", "r"],unit:"V",formula:"\u0394V = I \u00d7 Rloop",expression:"i*r",run:({i,r})=>(r>=0)?(i*r):NaN},
18:{keys:["i", "r"],unit:"W",formula:"Ploss = I\u00b2Rloop",expression:"i*i*r",run:({i,r})=>(r>=0)?(i*i*r):NaN},
19:{keys:["v", "r"],unit:"A",formula:"I = Vshunt/Rshunt",expression:"v/r",run:({v,r})=>(r>0)?(v/r):NaN},
20:{keys:["r"],unit:"S",formula:"G = 1/R",expression:"1/r",run:({r})=>(r>0)?(1/r):NaN},
21:{keys:["c1", "c2"],unit:"\u00b5F",formula:"C = C\u2081 + C\u2082",expression:"c1+c2",run:({c1,c2})=>(c1>0&&c2>0)?(c1+c2):NaN},
22:{keys:["c1", "c2"],unit:"\u00b5F",formula:"C = C\u2081C\u2082/(C\u2081+C\u2082)",expression:"c1*c2/(c1+c2)",run:({c1,c2})=>(c1>0&&c2>0)?(c1*c2/(c1+c2)):NaN},
23:{keys:["c", "v"],unit:"\u00b5C",formula:"Q = CV",expression:"c*v",run:({c,v})=>(c>0)?(c*v):NaN},
24:{keys:["c", "v"],unit:"J",formula:"E = \u00bdCV\u00b2",expression:"0.5*c/1000000*v*v",run:({c,v})=>(c>0)?(0.5*c/1000000*v*v):NaN},
25:{keys:["r", "c"],unit:"s",formula:"\u03c4 = RC",expression:"r*c/1000",run:({r,c})=>(r>0&&c>0)?(r*c/1000):NaN},
26:{keys:["v", "r", "c", "t"],unit:"V",formula:"Vc = Vs[1 \u2212 exp(\u2212t/RC)]",expression:"v*(1-exp(-t/(r*c/1000)))",run:({v,r,c,t})=>(r>0&&c>0)?(v*(1-exp(-t/(r*c/1000)))):NaN},
27:{keys:["v", "r", "c", "t"],unit:"V",formula:"Vc = V\u2080 exp(\u2212t/RC)",expression:"v*exp(-t/(r*c/1000))",run:({v,r,c,t})=>(r>0&&c>0)?(v*exp(-t/(r*c/1000))):NaN},
28:{keys:["r", "c", "p"],unit:"s",formula:"t = \u2212RC ln(1 \u2212 p/100)",expression:"-r*c/1000*log(1-p/100)",run:({r,c,p})=>(r>0&&c>0&&p<100)?(-r*c/1000*log(1-p/100)):NaN},
29:{keys:["f", "c"],unit:"\u03a9",formula:"Xc = 1/(2\u03c0fC)",expression:"1/(2*pi*f*c/1000000)",run:({f,c})=>(f>0&&c>0)?(1/(2*pi*f*c/1000000)):NaN},
30:{keys:["i", "f", "c"],unit:"V",formula:"\u0394V \u2248 I/(fC)",expression:"i/(f*c/1000000)",run:({i,f,c})=>(f>0&&c>0)?(i/(f*c/1000000)):NaN},
31:{keys:["l1", "l2"],unit:"mH",formula:"L = L\u2081 + L\u2082",expression:"l1+l2",run:({l1,l2})=>(l1>0&&l2>0)?(l1+l2):NaN},
32:{keys:["l1", "l2"],unit:"mH",formula:"L = L\u2081L\u2082/(L\u2081+L\u2082)",expression:"l1*l2/(l1+l2)",run:({l1,l2})=>(l1>0&&l2>0)?(l1*l2/(l1+l2)):NaN},
33:{keys:["l", "i"],unit:"J",formula:"E = \u00bdLI\u00b2",expression:"0.5*l/1000*i*i",run:({l,i})=>(l>0)?(0.5*l/1000*i*i):NaN},
34:{keys:["f", "l"],unit:"\u03a9",formula:"XL = 2\u03c0fL",expression:"2*pi*f*l/1000",run:({f,l})=>(l>0)?(2*pi*f*l/1000):NaN},
35:{keys:["l", "r"],unit:"s",formula:"\u03c4 = L/R",expression:"l/1000/r",run:({l,r})=>(l>0&&r>0)?(l/1000/r):NaN},
36:{keys:["v", "l", "r", "t"],unit:"A",formula:"I = (V/R)[1 \u2212 exp(\u2212tR/L)]",expression:"v/r*(1-exp(-(t/1000)/(l/1000/r)))",run:({v,l,r,t})=>(l>0&&r>0)?(v/r*(1-exp(-(t/1000)/(l/1000/r)))):NaN},
37:{keys:["l", "c"],unit:"Hz",formula:"f\u2080 = 1/(2\u03c0\u221aLC)",expression:"1/(2*pi*sqrt(l/1000*c/1000000))",run:({l,c})=>(l>0&&c>0)?(1/(2*pi*sqrt(l/1000*c/1000000))):NaN},
38:{keys:["r", "f", "l"],unit:"\u03a9",formula:"Z = \u221a(R\u00b2 + XL\u00b2)",expression:"sqrt(r*r+(2*pi*f*l/1000)**2)",run:({r,f,l})=>(r>0&&l>0)?(sqrt(r*r+(2*pi*f*l/1000)**2)):NaN},
39:{keys:["r", "f", "c"],unit:"\u03a9",formula:"Z = \u221a(R\u00b2 + XC\u00b2)",expression:"sqrt(r*r+(1/(2*pi*f*c/1000000))**2)",run:({r,f,c})=>(r>0&&f>0&&c>0)?(sqrt(r*r+(1/(2*pi*f*c/1000000))**2)):NaN},
40:{keys:["r", "f", "l", "c"],unit:"\u03a9",formula:"Z = \u221a[R\u00b2 + (XL \u2212 XC)\u00b2]",expression:"sqrt(r*r+(2*pi*f*l/1000-1/(2*pi*f*c/1000000))**2)",run:({r,f,l,c})=>(r>0&&f>0&&l>0&&c>0)?(sqrt(r*r+(2*pi*f*l/1000-1/(2*pi*f*c/1000000))**2)):NaN},
41:{keys:["v"],unit:"V",formula:"Vrms = Vpeak/\u221a2",expression:"v/sqrt(2)",run:({v})=>(true)?(v/sqrt(2)):NaN},
42:{keys:["v"],unit:"V",formula:"Vpeak = Vrms\u221a2",expression:"v*sqrt(2)",run:({v})=>(true)?(v*sqrt(2)):NaN},
43:{keys:["v"],unit:"V",formula:"Vpp = 2Vpeak",expression:"2*v",run:({v})=>(true)?(2*v):NaN},
44:{keys:["v", "i"],unit:"VA",formula:"S = Vrms Irms",expression:"v*i",run:({v,i})=>(true)?(v*i):NaN},
45:{keys:["v", "i", "p"],unit:"W",formula:"P = Vrms Irms PF",expression:"v*i*p/100",run:({v,i,p})=>(p<=100)?(v*i*p/100):NaN},
46:{keys:["v", "i", "a"],unit:"var",formula:"abs(Q) = VI sin(abs(\u03c6))",expression:"v*i*sin(a*pi/180)",run:({v,i,a})=>(a<=90)?(v*i*sin(a*pi/180)):NaN},
47:{keys:["p", "s"],unit:"ratio",formula:"PF = P/S",expression:"p/s",run:({p,s})=>(s>0&&p<=s)?(p/s):NaN},
48:{keys:["f"],unit:"s",formula:"T = 1/f",expression:"1/f",run:({f})=>(f>0)?(1/f):NaN},
49:{keys:["t"],unit:"Hz",formula:"f = 1/T",expression:"1000/t",run:({t})=>(t>0)?(1000/t):NaN},
50:{keys:["f"],unit:"rad/s",formula:"\u03c9 = 2\u03c0f",expression:"2*pi*f",run:({f})=>(true)?(2*pi*f):NaN},
51:{keys:["r", "c"],unit:"Hz",formula:"fc = 1/(2\u03c0RC)",expression:"1/(2*pi*r*1000*c/1000000000)",run:({r,c})=>(r>0&&c>0)?(1/(2*pi*r*1000*c/1000000000)):NaN},
52:{keys:["r", "c"],unit:"Hz",formula:"fc = 1/(2\u03c0RC)",expression:"1/(2*pi*r*1000*c/1000000000)",run:({r,c})=>(r>0&&c>0)?(1/(2*pi*r*1000*c/1000000000)):NaN},
53:{keys:["f", "fc"],unit:"V/V",formula:"abs(H) = 1/\u221a[1+(f/fc)\u00b2]",expression:"1/sqrt(1+(f/fc)**2)",run:({f,fc})=>(fc>0)?(1/sqrt(1+(f/fc)**2)):NaN},
54:{keys:["f", "fc"],unit:"V/V",formula:"abs(H) = (f/fc)/\u221a[1+(f/fc)\u00b2]",expression:"(f/fc)/sqrt(1+(f/fc)**2)",run:({f,fc})=>(fc>0)?((f/fc)/sqrt(1+(f/fc)**2)):NaN},
55:{keys:["rf", "ri"],unit:"V/V",formula:"Av = \u2212Rf/Rin",expression:"-rf/ri",run:({rf,ri})=>(rf>0&&ri>0)?(-rf/ri):NaN},
56:{keys:["rf", "rg"],unit:"V/V",formula:"Av = 1 + Rf/Rg",expression:"1+rf/rg",run:({rf,rg})=>(rg>0)?(1+rf/rg):NaN},
57:{keys:["a"],unit:"dB",formula:"Av(dB) = 20 log\u2081\u2080(abs(Av))",expression:"20*log10(a)",run:({a})=>(a>0)?(20*log10(a)):NaN},
58:{keys:["a"],unit:"dB",formula:"Gp(dB) = 10 log\u2081\u2080(Pout/Pin)",expression:"10*log10(a)",run:({a})=>(a>0)?(10*log10(a)):NaN},
59:{keys:["g", "a"],unit:"Hz",formula:"BW \u2248 GBW / noise gain",expression:"g*1000000/a",run:({g,a})=>(g>0&&a>=1)?(g*1000000/a):NaN},
60:{keys:["f", "v"],unit:"V/\u00b5s",formula:"SRmin = 2\u03c0fVpeak",expression:"2*pi*f*1000*v/1000000",run:({f,v})=>(true)?(2*pi*f*1000*v/1000000):NaN},
61:{keys:["vi", "vo"],unit:"%",formula:"D = Vout/Vin \u00d7 100",expression:"100*vo/vi",run:({vi,vo})=>(vi>0&&vo>0&&vo<=vi)?(100*vo/vi):NaN},
62:{keys:["vi", "vo"],unit:"%",formula:"D = (1 \u2212 Vin/Vout) \u00d7 100",expression:"100*(1-vi/vo)",run:({vi,vo})=>(vi>0&&vo>=vi)?(100*(1-vi/vo)):NaN},
63:{keys:["vi", "vo"],unit:"%",formula:"D = abs(Vout)/(Vin + abs(Vout)) \u00d7 100",expression:"100*vo/(vi+vo)",run:({vi,vo})=>(vi>0&&vo>0)?(100*vo/(vi+vo)):NaN},
64:{keys:["pii", "po"],unit:"%",formula:"\u03b7 = Pout/Pin \u00d7 100",expression:"100*po/pii",run:({pii,po})=>(pii>0&&po<=pii)?(100*po/pii):NaN},
65:{keys:["vi", "vo", "i", "e"],unit:"A",formula:"Iin = Vout Iout/(Vin \u03b7)",expression:"vo*i/(vi*e/100)",run:({vi,vo,i,e})=>(vi>0&&e>0&&e<=100)?(vo*i/(vi*e/100)):NaN},
66:{keys:["vi", "vo", "i"],unit:"W",formula:"P \u2248 (Vin \u2212 Vout) Iout",expression:"(vi-vo)*i",run:({vi,vo,i})=>(vi>=vo)?((vi-vo)*i):NaN},
67:{keys:["vp", "np", "ns"],unit:"V RMS",formula:"Vs = Vp Ns/Np",expression:"vp*ns/np",run:({vp,np,ns})=>(np>0&&ns>0)?(vp*ns/np):NaN},
68:{keys:["ip", "np", "ns"],unit:"A RMS",formula:"Is = Ip Np/Ns",expression:"ip*np/ns",run:({ip,np,ns})=>(np>0&&ns>0)?(ip*np/ns):NaN},
69:{keys:["i", "r"],unit:"W",formula:"Pcond = Irms\u00b2 RDS(on)",expression:"i*i*r/1000",run:({i,r})=>(r>0)?(i*i*r/1000):NaN},
70:{keys:["v", "i"],unit:"W",formula:"P \u2248 Vf Iavg",expression:"v*i",run:({v,i})=>(true)?(v*i):NaN},
71:{keys:["ton", "t"],unit:"%",formula:"D = ton/T \u00d7 100",expression:"100*ton/t",run:({ton,t})=>(t>0&&ton<=t)?(100*ton/t):NaN},
72:{keys:["v", "d"],unit:"V",formula:"Vavg = Vhigh \u00d7 D",expression:"v*d/100",run:({v,d})=>(d<=100)?(v*d/100):NaN},
73:{keys:["f", "d"],unit:"\u00b5s",formula:"ton = D/f",expression:"1000000/f*d/100",run:({f,d})=>(f>0&&d<=100)?(1000000/f*d/100):NaN},
74:{keys:["v", "n"],unit:"V",formula:"LSB = Vrange/2\u1d3a",expression:"v/(2**n)",run:({v,n})=>(v>0&&n>=1&&n<=32&&n==floor(n))?(v/(2**n)):NaN},
75:{keys:["v", "ref", "n"],unit:"code",formula:"Code = min(2\u1d3a\u22121, floor(Vin/Vrange \u00d7 2\u1d3a))",expression:"min(2**n-1,floor(v/ref*2**n))",run:({v,ref,n})=>(ref>0&&v<=ref&&n>=1&&n<=32&&n==floor(n))?(min(2**n-1,floor(v/ref*2**n))):NaN},
76:{keys:["code", "v", "n"],unit:"V",formula:"Vout = Vrange \u00d7 code/2\u1d3a",expression:"v*code/(2**n)",run:({code,v,n})=>(v>0&&n>=1&&n<=32&&n==floor(n)&&code==floor(code)&&code<2**n)?(v*code/(2**n)):NaN},
77:{keys:["f", "p", "n"],unit:"s",formula:"T = prescaler \u00d7 ticks/fclock",expression:"p*n/f",run:({f,p,n})=>(f>0&&p>=1&&p==floor(p)&&n>=1&&n==floor(n))?(p*n/f):NaN},
78:{keys:["ra", "rb", "c"],unit:"Hz",formula:"f \u2248 1/[ln(2)(RA+2RB)C]",expression:"1/(log(2)*(ra+2*rb)*1000*c/1000000)",run:({ra,rb,c})=>(ra>0&&rb>0&&c>0)?(1/(log(2)*(ra+2*rb)*1000*c/1000000)):NaN},
79:{keys:["ra", "rb"],unit:"%",formula:"D \u2248 (RA+RB)/(RA+2RB) \u00d7 100",expression:"100*(ra+rb)/(ra+2*rb)",run:({ra,rb})=>(ra>0&&rb>0)?(100*(ra+rb)/(ra+2*rb)):NaN},
80:{keys:["r", "c"],unit:"s",formula:"t \u2248 ln(3) RC",expression:"log(3)*r*c/1000",run:({r,c})=>(r>0&&c>0)?(log(3)*r*c/1000):NaN},
81:{keys:["v", "c"],unit:"Wh",formula:"E \u2248 Vnom \u00d7 Ah",expression:"v*c/1000",run:({v,c})=>(v>0&&c>0)?(v*c/1000):NaN},
82:{keys:["c", "i"],unit:"h",formula:"t \u2248 capacity/current",expression:"c/i",run:({c,i})=>(i>0&&c>0)?(c/i):NaN},
83:{keys:["v", "c", "p", "e", "u"],unit:"h",formula:"t \u2248 Vnom Ah \u03b7 \u00d7 usable fraction/Pload",expression:"v*c*e/100*u/100/p",run:({v,c,p,e,u})=>(v>0&&c>0&&p>0&&e>0&&e<=100&&u<=100)?(v*c*e/100*u/100/p):NaN},
84:{keys:["v", "n"],unit:"V",formula:"Vpack = Nseries \u00d7 Vcell",expression:"v*n",run:({v,n})=>(v>0&&n>=1&&n==floor(n))?(v*n):NaN},
85:{keys:["c", "n"],unit:"Ah",formula:"Ahpack \u2248 Nparallel \u00d7 Ahcell",expression:"c*n",run:({c,n})=>(c>0&&n>=1&&n==floor(n))?(c*n):NaN},
86:{keys:["c", "r"],unit:"A",formula:"I = C-rate \u00d7 rated Ah",expression:"c*r",run:({c,r})=>(c>0)?(c*r):NaN},
87:{keys:["p", "t"],unit:"kWh",formula:"E = P \u00d7 t / 1000",expression:"p*t/1000",run:({p,t})=>(true)?(p*t/1000):NaN},
88:{keys:["e", "r"],unit:"\u20b9",formula:"Cost = energy \u00d7 unit rate",expression:"e*r",run:({e,r})=>(true)?(e*r):NaN},
89:{keys:["c", "i"],unit:"h",formula:"tideal = \u0394Ah/I",expression:"c/i",run:({c,i})=>(c>0&&i>0)?(c/i):NaN},
90:{keys:["c", "hi", "lo"],unit:"J",formula:"E = \u00bdC(Vhigh\u00b2 \u2212 Vlow\u00b2)",expression:"0.5*c*(hi*hi-lo*lo)",run:({c,hi,lo})=>(c>0&&hi>=lo)?(0.5*c*(hi*hi-lo*lo)):NaN},
91:{keys:["v", "i"],unit:"W",formula:"Pin = V \u00d7 I",expression:"v*i",run:({v,i})=>(true)?(v*i):NaN},
92:{keys:["t", "n"],unit:"W",formula:"Pshaft = \u03c4 \u00d7 2\u03c0N/60",expression:"t*2*pi*n/60",run:({t,n})=>(true)?(t*2*pi*n/60):NaN},
93:{keys:["d", "n"],unit:"m/s",formula:"v = \u03c0dN/60",expression:"pi*d/1000*n/60",run:({d,n})=>(d>0)?(pi*d/1000*n/60):NaN},
94:{keys:["n", "r"],unit:"RPM",formula:"Nout = Nin / ratio",expression:"n/r",run:({n,r})=>(r>=1)?(n/r):NaN},
95:{keys:["t", "s"],unit:"m",formula:"d = v_sound \u00d7 t/2",expression:"t*s/2000000",run:({t,s})=>(s>0)?(t*s/2000000):NaN},
96:{keys:["v", "lo", "hi", "span"],unit:"units",formula:"y = (V\u2212Vmin)/(Vmax\u2212Vmin) \u00d7 span",expression:"(v-lo)/(hi-lo)*span",run:({v,lo,hi,span})=>(hi>lo&&v>=lo&&v<=hi&&span>0)?((v-lo)/(hi-lo)*span):NaN},
97:{keys:["n", "b"],unit:"s",formula:"t = bytes \u00d7 10 / baud",expression:"10*n/b",run:({n,b})=>(b>0&&n==floor(n))?(10*n/b):NaN},
98:{keys:["f"],unit:"Hz",formula:"fs threshold = 2fmax",expression:"2*f",run:({f})=>(f>0)?(2*f):NaN},
99:{keys:["f"],unit:"m",formula:"\u03bb = c/f",expression:"299792458/(f*1000000)",run:({f})=>(f>0)?(299792458/(f*1000000)):NaN},
100:{keys:["f"],unit:"m",formula:"L = c/(4f)",expression:"299792458/(4*f*1000000)",run:({f})=>(f>0)?(299792458/(4*f*1000000)):NaN}};
const fmt=n=>String(Number(n.toPrecision(8)));
const form=document.getElementById('calculator');
if(form){const t=tools[form.dataset.id],o=document.getElementById('result'),s=document.getElementById('steps');const calculate=()=>{const a={};for(const k of t.keys){const raw=form.elements[k].value;const n=Number(raw);if(!raw.trim()||!Number.isFinite(n)||n<0){o.textContent='Enter finite nonnegative values in every field.';s.textContent='';return;}a[k]=n;}const y=t.run(a);if(!Number.isFinite(y)){o.textContent='Invalid input for this formula. Check the limits in Quick reference.';s.textContent='';return;}o.textContent=fmt(y)+' '+t.unit;s.textContent=t.formula+'  •  Substitution: '+t.expression.replace(/\b[a-z][a-z0-9]*\b/g,k=>Object.hasOwn(a,k)?fmt(a[k]):k)+'  =  '+fmt(y)+' '+t.unit;};form.addEventListener('submit',e=>{e.preventDefault();calculate();});form.addEventListener('reset',()=>{setTimeout(calculate,0);});calculate();}
const search=document.getElementById('search'),category=document.getElementById('category');if(search&&category){const filter=()=>{const q=search.value.trim().toLowerCase();let n=0;document.querySelectorAll('.category').forEach(section=>{let count=0;section.querySelectorAll('.tool').forEach(card=>{const show=(!category.value||section.dataset.category===category.value)&&card.dataset.search.includes(q);card.hidden=!show;if(show)count++;});section.hidden=count===0;n+=count;});document.getElementById('count').textContent=n+' calculator'+(n===1?'':'s')+(n===0?' — try another search.':'');};search.addEventListener('input',filter);category.addEventListener('change',filter);}
if(typeof module!=='undefined')module.exports=tools;

/* Shared theme preference; works without cookies or external services. */
(function(){if(typeof document==='undefined')return;const root=document.documentElement,key='eth-theme';let saved=null;try{saved=localStorage.getItem(key)}catch(_){}let theme=saved==='light'||saved==='dark'?saved:'light';root.dataset.theme=theme;function install(){if(!document.querySelector('.theme-toggle')){const top=document.querySelector('header .top')||document.querySelector('header');if(top){const b=document.createElement('button');b.className='theme-toggle';b.type='button';function refresh(){b.textContent=theme==='dark'?'☀ Day mode':'☾ Night mode';b.setAttribute('aria-label',theme==='dark'?'Switch to light theme':'Switch to dark theme');b.setAttribute('aria-pressed',String(theme==='light'));}refresh();b.addEventListener('click',()=>{theme=theme==='dark'?'light':'dark';root.dataset.theme=theme;try{localStorage.setItem(key,theme)}catch(_){}refresh();});top.appendChild(b);}}}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',install,{once:true});else install();})();

/* Load shared optional analytics preferences. */
(function(){if(typeof document==='undefined'||document.getElementById('eth-analytics-loader'))return;const s=document.createElement('script');s.id='eth-analytics-loader';s.src='/analytics.js';s.async=true;document.head.appendChild(s);})();

/* Site-wide policy links, preserving existing footer and analytics controls. */
(function(){
  if(typeof document==='undefined')return;
  function addPolicyLinks(){
    const foot=document.querySelector('footer .wrap')||document.querySelector('footer');
    if(!foot)return;
    [['/terms.html','Terms & Conditions'],['/disclaimer.html','Disclaimer']].forEach(function(item){
      const exists=Array.from(foot.querySelectorAll('a[href]')).some(function(a){try{return new URL(a.href,document.baseURI).pathname===item[0];}catch(_){return false;}});
      if(exists)return;
      foot.appendChild(document.createTextNode(' · '));
      const a=document.createElement('a');a.href=item[0];a.textContent=item[1];foot.appendChild(a);
    });
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',addPolicyLinks,{once:true});else addPolicyLinks();
})();

;(()=>{
 if(typeof document==='undefined'||document.getElementById('eth-student'))return;
 window.addEventListener('beforeinstallprompt',event=>{window.ethPrompt=event});
 const load=(name,id)=>{const script=document.createElement('script');script.src='/'+name;script.async=false;script.id=id;document.head.append(script)};
 if(/\/(study-|analog-|mcu-|comm-|optical-)/.test(location.pathname))load('chapters.js','eth-notes');
 function ready(){load('student.js','eth-student')}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ready,{once:true});else ready();
})();

/* Evaluate three nearby input values with the same model as the calculator. */
if(form&&typeof document!=='undefined'){
 const t=tools[form.dataset.id];
 const panel=document.createElement('section');
 panel.className='visual';panel.id='compare-values';
 panel.innerHTML='<small>Explore the formula</small><h2>What changes the result?</h2><label>Vary one input<select></select></label><p>All other inputs stay fixed. Bars compare output magnitudes. The numbers include the sign.</p><div aria-live="polite"></div>';
 form.closest('.layout').after(panel);
 const sel=panel.querySelector('select'),body=panel.querySelector('div');
 for(const key of t.keys)sel.add(new Option(form.elements[key].parentElement.textContent.trim(),key));
 function show(){
   const input=Object.fromEntries(t.keys.map(k=>[k,Number(form.elements[k].value)]));
   if(!form.matches(':valid')||!Number.isFinite(t.run(input))){
     body.textContent='Enter valid inputs to compare results.';return;
   }
   const key=sel.value,x=input[key],delta=x*.1;
   const discrete=t.run.toString().includes('floor('+key+')');
   const points=discrete?(x>1?[x-1,x,x+1]:[x,x+1,x+2]):x?[x-delta,x,x+delta]:[0,0.5,1];
   const pairs=points.map(v=>[v,t.run({...input,[key]:v})]);
   const max=Math.max(0,...pairs.map(([v,y])=>Number.isFinite(y)?Math.abs(y):0));
   const table=document.createElement('table');
   const header=table.createTHead().insertRow();
   for(const label of ['Input','Output ('+t.unit+')']){const th=document.createElement('th');th.textContent=label;header.append(th)}
   const rows=table.createTBody();
   for(const [v,y] of pairs){
     const row=rows.insertRow();
     const cell=row.insertCell();cell.textContent=fmt(v)+(x===v?' · current':'');
     if(v===x)row.className='cur';
     const out=row.insertCell();
     if(!Number.isFinite(y)||!Number.isFinite(v)){out.textContent='Outside model';continue}
     out.textContent=fmt(y);const bar=document.createElement('span');bar.className='scale';
     bar.style.width=(max?100*(Math.abs(y)/max):0)+'%';out.append(bar);
   }
   body.replaceChildren(table);
 }
 sel.onchange=show;form.addEventListener('input',()=>{body.textContent='Select Calculate to refresh this comparison.'});
 form.addEventListener('submit',show);form.addEventListener('reset',()=>setTimeout(show,0));show();
}

if(form&&!document.querySelector('script[src="hub26.js"]')){
 const skin=document.createElement('link');skin.rel='stylesheet';skin.href='hub26.css';document.head.append(skin);
 const navigation=document.createElement('script');
 navigation.src='hub26.js';document.head.append(navigation);
}
