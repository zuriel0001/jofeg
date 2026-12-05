/*
  House wiring estimator: turns a few answers about a building into a rough
  materials list using products from products.js. These are planning figures only;
  a Jofeg electrician confirms the real quantities after a site visit.
  Rules of thumb used:
   - each lighting point or socket takes about 12m of cable run, with live and neutral
     (two rolls of single core) plus a shared earth
   - one 10A lighting MCB per 8 light points, one 16A MCB per 6 sockets, one 32A MCB per AC
   - about 2.5 conduit lengths (3m each) per point
*/
(function(J){
const ceil=Math.ceil;
J.estimate=function({bedrooms=2,rooms=3,outside=2,acs=1}){
  const b=Math.max(0,bedrooms|0),r=Math.max(0,rooms|0),o=Math.max(0,outside|0),a=Math.max(0,acs|0);
  const lights=b+r+o;
  const sockets=b*2+r*2+(r>0?2:0);          // extra pair for the kitchen
  const points=lights+sockets;
  const mcb10=Math.max(1,ceil(lights/8)), mcb16=Math.max(1,ceil(sockets/6)), mcb32=a;
  const ways=mcb10+mcb16+mcb32+2;            // +2 spare ways
  const board=ways<=4?'d1':ways<=8?'d2':'d3';
  const conduits=ceil(points*2.5);
  const list=[
    ['c1',ceil(lights*12/100)*2,'Light circuits, live + neutral'],
    ['c2',ceil(sockets*12/100)*2,'Socket circuits, live + neutral'],
    ['c7',Math.max(1,ceil(points*12/100)),'Earth for all points'],
    a?['c3',ceil(a*15*3/100),'AC circuits']:null,
    ['c5',1,'Meter to board supply'],
    [board,1,`${ways} ways needed (incl. 2 spare)`],
    ['b5',1,'Main switch'],
    ['b6',1,'Earth leakage protection'],
    ['b1',mcb10,'Lighting circuits'],
    ['b2',mcb16,'Socket circuits'],
    a?['b4',mcb32,'One per AC']:null,
    a?['s9',a,'Isolator beside each AC']:null,
    ['s1',Math.max(0,lights-b),'One per light'],
    ['s4',b*2,'Bedroom lights, at door and bed side'],
    ['s6',sockets,'Double sockets'],
    ['k7',lights+sockets,'Box behind each switch and socket'],
    ['l2',b+r,'Indoor bulbs'],
    ['l10',b+r,'Holder for each indoor bulb'],
    o?['l9',o,'Outside security lights']:null,
    ['k1',conduits,'3m lengths'],
    ['k4',ceil(conduits/10),'Packs of 10'],
    ['k5',ceil(conduits/10),'Packs of 10'],
    ['k6',ceil(points/3),'Junction boxes'],
    ['k9',Math.max(1,ceil(conduits/40)),'Packs of 100'],
    ['k10',Math.max(2,ceil(points/8)),'Rolls'],
    ['k12',Math.max(1,ceil(points/12)),'Strips']
  ];
  return {lights,sockets,ways,items:list.filter(x=>x&&x[1]>0)};
};
})(window.Jofeg=window.Jofeg||{});
